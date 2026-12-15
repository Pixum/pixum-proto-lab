import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { ToolbarEditor } from '@pixum/design-system'
import { blockRect, CAPTION_ROWS, GRID_COLUMNS, gridLines, HEADLINE_ROWS, rowCount, type PageSize } from './geometry'
import { useVariables } from '../variables/store'
import { useLayoutSettings } from './useLayoutSettings'
import { useTextStyle } from './useTextStyle'
import type { LayoutDef, PageTexts, TextSlot, TextStyleName } from './types'
import addIcon from './add.svg'
import styles from './LayoutPage.module.css'

// Sample text for every body text block, until real text exists.
const BODY_TEXT =
  'We packed the car early and drove into the hills, with no plan except to be outside. ' +
  'By noon we were climbing through the woods, and by evening everyone was tired, muddy and happy. ' +
  'It was the kind of day we will talk about for years.'

// Inner padding of a body text block: 14 px on the 1080 px reference page.
const BODY_PADDING = 14

// Clipart: 15 % of the page width, tilted 10° away from the center.
const CLIPART_WIDTH = 0.15
const CLIPART_TILT = 10

// Where a clipart goes, in px on the reference page: the center of a spacer, or the outer corner of a placeholder
// (the corner farthest from the page center, so it covers as little of the neighbouring photos as possible).
// `tilt` is -1 (leans left) or 1 (leans right): away from the center of the block, or of the page for a spacer.
function clipartPoint(rect: { left: number; top: number; width: number; height: number }, isSpacer: boolean, page: PageSize) {
  const cx = rect.left + rect.width / 2
  if (isSpacer) return { x: cx, y: rect.top + rect.height / 2, tilt: cx < page.width / 2 ? -1 : 1 }
  const corners = [
    [rect.left, rect.top],
    [rect.left + rect.width, rect.top],
    [rect.left, rect.top + rect.height],
    [rect.left + rect.width, rect.top + rect.height],
  ]
  const far = (c: number[]) => Math.hypot(c[0] - page.width / 2, c[1] - page.height / 2)
  const [x, y] = corners.reduce((best, c) => (far(c) > far(best) ? c : best))
  return { x, y, tilt: x < cx ? -1 : 1 }
}

// A clipart kept inside its page: the whole tilted image must fit, so near an edge it moves inward by the
// smallest amount instead of leaving the page. Needs the image's proportions, known once it has loaded.
function Clipart({ src, x, y, tilt, page }: { src: string; x: number; y: number; tilt: number; page: PageSize }) {
  const [ratio, setRatio] = useState<number>() // natural height / width
  const w = CLIPART_WIDTH * page.width
  const h = w * (ratio ?? 1)
  const a = (CLIPART_TILT * Math.PI) / 180
  // Size of the box around the tilted image.
  const boxW = w * Math.cos(a) + h * Math.sin(a)
  const boxH = w * Math.sin(a) + h * Math.cos(a)
  const cx = Math.min(Math.max(x, boxW / 2), page.width - boxW / 2)
  const cy = Math.min(Math.max(y, boxH / 2), page.height - boxH / 2)
  return (
    <img
      className={styles.clipart}
      src={src}
      alt=""
      onLoad={(e) => setRatio(e.currentTarget.naturalHeight / e.currentTarget.naturalWidth || 1)}
      style={{
        left: `${(cx / page.width) * 100}%`,
        top: `${(cy / page.height) * 100}%`,
        width: `${CLIPART_WIDTH * 100}%`,
        transform: `translate(-50%, -50%) rotate(${tilt * CLIPART_TILT}deg)`,
        visibility: ratio ? 'visible' : 'hidden', // not before the size is known, so it never shows outside the page
      }}
    />
  )
}

const V_ALIGN = { top: 'flex-start', middle: 'center', bottom: 'flex-end' } as const

// Position and size as percentages of the page, so the page scales with its width.
function percentStyle(rect: { left: number; top: number; width: number; height: number }, page: PageSize) {
  return {
    left: `${(rect.left / page.width) * 100}%`,
    top: `${(rect.top / page.height) * 100}%`,
    width: `${(rect.width / page.width) * 100}%`,
    height: `${(rect.height / page.height) * 100}%`,
  }
}

// The text field of a slot being typed in: sits on the slot's area, in the slot's text style. Leaving it commits.
function SlotEditor({ style, singleLine, initialValue, onCommit }: { style: CSSProperties; singleLine: boolean; initialValue?: string; onCommit: (value: string) => void }) {
  const ref = useRef<HTMLDivElement>(null)
  // A contenteditable instead of a textarea: iOS shows its autofill bar (key, card, pin) only above form fields.
  // Not autoFocus: that would scroll the page editor, which zooms to the field instead.
  useEffect(() => {
    const el = ref.current!
    el.textContent = initialValue ?? ''
    el.focus({ preventScroll: true })
    getSelection()?.selectAllChildren(el)
    getSelection()?.collapseToEnd()
  }, [initialValue])
  return (
    <div
      className={styles.editor}
      data-slot-editor
      ref={ref}
      contentEditable="plaintext-only"
      suppressContentEditableWarning
      role="textbox"
      aria-multiline={!singleLine}
      autoCorrect="off"
      spellCheck={false}
      style={style}
      onClick={(e) => e.stopPropagation()}
      onBlur={(e) => onCommit(e.currentTarget.innerText.replace(/\n$/, ''))}
      onKeyDown={(e) => {
        if (singleLine && e.key === 'Enter') {
          e.preventDefault()
          e.currentTarget.blur()
        }
      }}
    />
  )
}

// Distance the floating toolbar keeps from the edges of the editor.
const TOOLBAR_MARGIN = 16

// Anchor of the floating toolbar. It moves the toolbar (as --dx and --dy) so it is always completely inside the editor
// layer (the nearest [data-toolbar-bounds]), also while the toolbar changes its width.
function Floating({ style, children }: { style: CSSProperties; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const el = ref.current!
    const bounds = el.closest('[data-toolbar-bounds]')
    if (!bounds) return
    let dx = 0
    let dy = 0
    const fit = () => {
      const r = el.getBoundingClientRect()
      const b = bounds.getBoundingClientRect()
      const left = r.left - dx
      const top = r.top - dy
      dx = Math.min(Math.max(left, b.left + TOOLBAR_MARGIN), b.right - TOOLBAR_MARGIN - r.width) - left
      dy = Math.min(Math.max(top, b.top + TOOLBAR_MARGIN), b.bottom - TOOLBAR_MARGIN - r.height) - top
      el.style.setProperty('--dx', `${dx}px`)
      el.style.setProperty('--dy', `${dy}px`)
    }
    fit()
    const observer = new ResizeObserver(fit)
    observer.observe(el)
    window.addEventListener('resize', fit)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', fit)
    }
  }, [])
  return (
    <div ref={ref} className={styles.toolbar} style={style} onClick={(e) => e.stopPropagation()}>
      {children}
    </div>
  )
}

type Props = {
  layout: LayoutDef
  headline?: boolean // adds the headline rows at the top (grid grows by 2 rows)
  caption?: boolean // adds the caption rows at the bottom (grid grows by 2 rows)
  bodyBlocks?: number[] // indexes in layout.elements of the placeholders or spacers that become body text
  clipart?: { src: string; block: number } // `block` is an index in layout.elements: centered in a spacer, on the outer corner of a placeholder
  guides?: boolean // shows the grid cells and the spacers
  labels?: boolean // writes format and size into each placeholder
  background?: string // this page's own background color; without it the global one
  photos?: string[] // photo URLs, one per placeholder in reading order; without them placeholders stay pink
  texts?: PageTexts // texts typed by the user; they replace the sample text and the photo of the block they sit on
  textEdit?: { onCommit: (slot: TextSlot, value: string) => void; onEdit: (slot: TextSlot) => void; initial?: TextSlot; style?: TextStyleName } // while set, every free slot is offered for a text; once one is tapped only that one stays. `initial` edits a placed text right away; `style` overrides the style of the slot being typed in
  textSelect?: { selected: TextSlot | null; onSelect: (slot: TextSlot) => void; onStyle: (style: TextStyleName) => void; onEdit: () => void; onDelete: () => void; toolbar?: ReactNode } // while set, placed texts can be tapped; the selected one gets the toolbar (`toolbar` replaces the default one for texts)
}

// The layout renderer: draws one layout JSON on a page, using the global variables
// (gap, page padding, corner radius, background color). View only.
export default function LayoutPage({ layout, headline = false, caption = false, bodyBlocks, clipart, guides = false, labels = false, photos, background, texts, textEdit, textSelect }: Props) {
  const [editing, setEditing] = useState<TextSlot | null>(null)
  const active = editing ?? textEdit?.initial ?? null // the slot being typed in
  const settings = useLayoutSettings()
  const page = settings.page
  const pageBackground = background ?? settings.background
  const headlineStyle = useTextStyle('headline', background)
  const captionStyle = useTextStyle('caption', background)
  const bodyStyle = useTextStyle('body', background)
  const values = useVariables((s) => s.values)
  const bodyVAlign = useVariables((s) => s.values.bodyVAlign as keyof typeof V_ALIGN)
  // The headline and caption rows exist when they hold a text, and while a slot is being picked (so they can be offered).
  const headlineText = texts?.headline ?? (headline ? 'Time for a trip' : undefined)
  const captionText = texts?.caption ?? (caption ? 'Our family trip in Bad Münstereifel' : undefined)
  // Once a slot is tapped, the rows of the other empty slots go away again.
  const showHeadline = headlineText !== undefined || (!!textEdit && (active === null || active === 'headline'))
  const showCaption = captionText !== undefined || (!!textEdit && (active === null || active === 'caption'))
  const bodyOf = (i: number) => texts?.body?.[i] ?? (bodyBlocks?.includes(i) ? BODY_TEXT : undefined)
  const rows = rowCount(showCaption, showHeadline)
  const rowOffset = showHeadline ? HEADLINE_ROWS : 0
  const rectOf = (slot: TextSlot) =>
    slot === 'headline'
      ? blockRect({ col: 1, row: 1, colSpan: GRID_COLUMNS, rowSpan: HEADLINE_ROWS }, settings, rows)
      : slot === 'caption'
        ? blockRect({ col: 1, row: rows - CAPTION_ROWS + 1, colSpan: GRID_COLUMNS, rowSpan: CAPTION_ROWS }, settings, rows)
        : blockRect(layout.elements[slot], settings, rows, rowOffset)
  const headlineRect = percentStyle(rectOf('headline'), page)
  const captionRect = percentStyle(rectOf('caption'), page)
  // The text style of a slot: the one picked in the toolbar, else the slot's own.
  const styleOf = (slot: TextSlot): TextStyleName => texts?.styles?.[slot] ?? (slot === 'headline' ? 'headline' : slot === 'caption' ? 'caption' : 'body')
  const cssOf = { headline: headlineStyle, caption: captionStyle, body: bodyStyle }
  const slotPadding = (slot: TextSlot) => (typeof slot === 'number' ? `${(BODY_PADDING / page.width) * 100}cqw` : '0 1.3cqw')
  const editorFor = (slot: TextSlot, initialValue?: string) => (
    <SlotEditor
      key={`slot-${slot}`}
      style={{ ...percentStyle(rectOf(slot), page), ...cssOf[(slot === active && textEdit?.style) || styleOf(slot)], padding: slotPadding(slot) }}
      singleLine={typeof slot !== 'number'}
      initialValue={initialValue}
      onCommit={commit(slot)}
    />
  )
  // A placed text can be tapped to select it (the toolbar appears); the selected one is outlined.
  const selectable = (slot: TextSlot) =>
    textSelect
      ? { onClick: (e: React.MouseEvent) => { e.stopPropagation(); textSelect.onSelect(slot) }, 'data-selectable': true, 'data-selected': textSelect.selected === slot || undefined }
      : {}
  const commit = (slot: TextSlot) => (value: string) => {
    setEditing(null)
    textEdit?.onCommit(slot, value.trim())
  }
  // A free slot while picking: dashed outline with an add icon. Once tapped it becomes the text field.
  const slotView = (slot: TextSlot) =>
    active === slot ? (
      editorFor(slot)
    ) : active !== null ? null : (
      <button key={`slot-${slot}`} type="button" className={styles.slot} style={percentStyle(rectOf(slot), page)} aria-label="Text hier einfügen" onClick={(e) => { e.stopPropagation(); setEditing(slot); textEdit?.onEdit(slot) }}>
        <img src={addIcon} width={24} height={24} alt="" />
      </button>
    )
  const lines = gridLines(settings, rows)
  // The radius is in px on the 1080 px reference page; 1cqw is 1 % of the page's own width.
  const radius = `${(settings.radius / page.width) * 100}cqw`
  // The photos follow the reading order of the placeholders: top to bottom, then left to right.
  const photoOf = new Map(
    layout.elements
      .filter((e) => e.type === 'placeholder')
      .sort((a, b) => a.row - b.row || a.col - b.col)
      .map((e, i) => [e, photos?.[i]] as const),
  )

  return (
    <div className={styles.page} style={{ background: pageBackground, aspectRatio: `${page.width} / ${page.height}` }}>
      {guides && (
        // One element with one path for all guide lines (about 94 divs before): much cheaper to update while sliding.
        <svg className={styles.guideLines} viewBox={`0 0 ${page.width} ${page.height}`} preserveAspectRatio="none" aria-hidden="true">
          <path
            d={
              lines.x.map((x) => `M${x} ${settings.paddingY}V${page.height - settings.paddingY}`).join('') +
              lines.y.map((y) => `M${settings.paddingX} ${y}H${page.width - settings.paddingX}`).join('')
            }
          />
        </svg>
      )}

      {layout.elements.map((el, i) => {
        const rect = blockRect(el, settings, rows, rowOffset)
        const style = percentStyle(rect, page)
        const body = bodyOf(i)
        if (body !== undefined) {
          if (active === i) return editorFor(i, body)
          // Clipped and truncated: only the lines that fit the block, the last one ends with an ellipsis.
          const name = styleOf(i)
          const fitting = Math.max(1, Math.floor((rect.height - 2 * BODY_PADDING) / ((values[`${name}Size`] as number) * (values[`${name}LineHeight`] as number))))
          return (
            <div
              key={i}
              className={`${styles.body} ${guides ? styles.textGuide : ''}`}
              style={{ ...style, alignItems: V_ALIGN[bodyVAlign], padding: `${(BODY_PADDING / page.width) * 100}cqw` }}
              {...selectable(i)}
            >
              <div className={styles.bodyText} style={{ ...cssOf[name], WebkitLineClamp: fitting }}>
                {body}
              </div>
            </div>
          )
        }
        if (el.type === 'spacer') return guides ? <div key={i} className={styles.spacer} style={style} /> : null
        return (
          <div key={i} className={styles.placeholder} style={{ ...style, borderRadius: radius }} {...selectable(i)}>
            {photoOf.get(el) && <img className={styles.photo} src={photoOf.get(el)} alt="" decoding="async" />}
            {labels && (
              <>
                {el.format ?? 'any format'}
                <br />
                {el.colSpan}×{el.rowSpan}
              </>
            )}
          </div>
        )
      })}

      {headlineText !== undefined &&
        (active === 'headline' ? (
          editorFor('headline', headlineText)
        ) : (
          <div className={`${styles.headline} ${guides ? styles.textGuide : ''}`} style={headlineRect} {...selectable('headline')}>
            <span className={styles.headlineText} style={cssOf[styleOf('headline')]}>
              {headlineText}
            </span>
          </div>
        ))}

      {captionText !== undefined &&
        (active === 'caption' ? (
          editorFor('caption', captionText)
        ) : (
          <div className={`${styles.caption} ${guides ? styles.textGuide : ''}`} style={captionRect} {...selectable('caption')}>
            <span className={styles.captionText} style={cssOf[styleOf('caption')]}>
              {captionText}
            </span>
          </div>
        ))}

      {textEdit && (
        <>
          {headlineText === undefined && slotView('headline')}
          {captionText === undefined && slotView('caption')}
          {layout.elements.map((_, i) => (bodyOf(i) === undefined ? slotView(i) : null))}
        </>
      )}

      {textSelect?.selected != null && active === null && (() => {
        const slot = textSelect.selected
        const r = rectOf(slot)
        return (
          <Floating style={{ left: `${((r.left + r.width / 2) / page.width) * 100}%`, top: `${(r.top / page.height) * 100}%` }}>
            {typeof slot === 'number' && bodyOf(slot) === undefined ? (
              // An image: the toolbar is only shown, edit and delete do nothing yet.
              <ToolbarEditor onEdit={() => {}} onDelete={() => {}} />
            ) : (
              (textSelect.toolbar ?? <ToolbarEditor value={styleOf(slot)} onChange={textSelect.onStyle} onEdit={textSelect.onEdit} onDelete={textSelect.onDelete} />)
            )}
          </Floating>
        )
      })()}

      {clipart && layout.elements[clipart.block] && (() => {
        const el = layout.elements[clipart.block]
        const p = clipartPoint(blockRect(el, settings, rows, rowOffset), el.type === 'spacer', page)
        return (
          <Clipart src={clipart.src} x={p.x} y={p.y} tilt={p.tilt} page={page} />
        )
      })()}
    </div>
  )
}
