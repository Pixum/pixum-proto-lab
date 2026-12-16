import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { ToolbarEditor } from '@pixum/design-system'
import { blockRect, CAPTION_ROWS, GRID_COLUMNS, gridLines, HEADLINE_ROWS, rowCount, type PageSize } from './geometry'
import { useVariables } from '../variables/store'
import { useLayoutSettings } from './useLayoutSettings'
import { useTextStyle } from './useTextStyle'
import type { LayoutDef, PageTexts, TextSlot, TextStyleName } from './types'
import addIcon from './add-circle.svg'
import styles from './LayoutPage.module.css'
import type { Sticker } from '../cliparts'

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

type ClipartSelect = { selected: boolean; onSelect: () => void; onMove: (x: number, y: number) => void; onDelete: () => void }

// A clipart kept inside its page: the whole tilted image must fit, so near an edge it moves inward by the
// smallest amount instead of leaving the page. Needs the image's proportions, known once it has loaded.
// Once the user has placed it (`free`) it may sit anywhere, also partly outside: only its center stays on the page.
// With `select` it can be tapped (selected, with a delete toolbar) and dragged; the toolbar is hidden while dragging.
function Clipart({ src, x, y, tilt, page, free, select }: { src: string; x: number; y: number; tilt: number; page: PageSize; free: boolean; select?: ClipartSelect }) {
  const [ratio, setRatio] = useState<number>() // natural height / width
  const [drag, setDrag] = useState<{ x: number; y: number }>() // center in px while being dragged
  const layer = useRef<HTMLDivElement>(null)
  const start = useRef<{ px: number; py: number; cx: number; cy: number; moved: boolean }>(undefined)
  const w = CLIPART_WIDTH * page.width
  const h = w * (ratio ?? 1)
  const a = (CLIPART_TILT * Math.PI) / 180
  // Size of the box around the tilted image.
  const boxW = w * Math.cos(a) + h * Math.sin(a)
  const boxH = w * Math.sin(a) + h * Math.cos(a)
  const place = drag ?? (free ? { x, y } : { x: Math.min(Math.max(x, boxW / 2), page.width - boxW / 2), y: Math.min(Math.max(y, boxH / 2), page.height - boxH / 2) })
  const clamp = (v: number, max: number) => Math.min(Math.max(v, 0), max)
  // The page is scaled by the editor's zoom: pointer distances are converted to page px.
  const toPage = () => page.width / layer.current!.getBoundingClientRect().width
  return (
    <>
      <div ref={layer} className={styles.clipLayer}>
        <div
          className={`${styles.clipart} ${select ? styles.clipartSelectable : ''}`}
          data-selected={select?.selected || undefined}
          style={{
            left: `${(place.x / page.width) * 100}%`,
            top: `${(place.y / page.height) * 100}%`,
            width: `${CLIPART_WIDTH * 100}%`,
            transform: `translate(-50%, -50%) rotate(${tilt * CLIPART_TILT}deg)`,
            visibility: ratio ? 'visible' : 'hidden', // not before the size is known, so it never shows outside the page
          }}
          onClick={select && ((e) => e.stopPropagation())}
          onPointerDown={select && ((e) => {
            e.stopPropagation()
            e.currentTarget.setPointerCapture(e.pointerId)
            start.current = { px: e.clientX, py: e.clientY, cx: place.x, cy: place.y, moved: false }
          })}
          onPointerMove={select && ((e) => {
            const s = start.current
            if (!s) return
            const k = toPage()
            const dx = (e.clientX - s.px) * k
            const dy = (e.clientY - s.py) * k
            if (!s.moved && Math.hypot(e.clientX - s.px, e.clientY - s.py) < 4) return // a tap, not a drag
            if (!s.moved) select.onSelect()
            s.moved = true
            setDrag({ x: clamp(s.cx + dx, page.width), y: clamp(s.cy + dy, page.height) })
          })}
          onPointerUp={select && (() => {
            const s = start.current
            start.current = undefined
            if (s && !s.moved) select.onSelect()
            if (s?.moved && drag) select.onMove(drag.x / page.width, drag.y / page.height)
            setDrag(undefined)
          })}
          onPointerCancel={select && (() => { start.current = undefined; setDrag(undefined) })}
        >
          <img src={src} alt="" draggable={false} onLoad={(e) => setRatio(e.currentTarget.naturalHeight / e.currentTarget.naturalWidth || 1)} />
        </div>
      </div>
      {select?.selected && !drag && ratio && (
        <Floating style={{ left: `${(place.x / page.width) * 100}%`, top: `${((place.y - boxH / 2) / page.height) * 100}%` }}>
          <ToolbarEditor onDelete={select.onDelete} />
        </Floating>
      )}
    </>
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
  const ref = useRef<HTMLTextAreaElement>(null)
  // Not autoFocus: that would scroll the page editor, which zooms to the field instead.
  useEffect(() => ref.current?.focus({ preventScroll: true }), [])
  return (
    <textarea
      className={styles.editor}
      ref={ref}
      defaultValue={initialValue}
      // Keeps iOS from showing its autofill bar (key, card, pin), so the style chips take that spot.
      autoComplete="off"
      autoCorrect="off"
      spellCheck={false}
      data-form-type="other"
      style={style}
      onClick={(e) => e.stopPropagation()}
      onBlur={(e) => onCommit(e.currentTarget.value)}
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
  clipart?: { src: string; block: number; x?: number; y?: number } // `x` and `y` (fractions of the page, its center) once the user has dragged it; then `block` only gives the tilt.// `block` is an index in layout.elements: centered in a spacer, on the outer corner of a placeholder
  guides?: boolean // shows the grid cells and the spacers
  labels?: boolean // writes format and size into each placeholder
  background?: string // this page's own background color; without it the global one
  photos?: string[] // photo URLs, one per placeholder in reading order; without them placeholders stay pink
  texts?: PageTexts // texts typed by the user; they replace the sample text and the photo of the block they sit on
  textEdit?: { onCommit: (slot: TextSlot, value: string) => void; onEdit: (slot: TextSlot) => void; initial?: TextSlot; style?: TextStyleName } // while set, every free slot is offered for a text; once one is tapped only that one stays. `initial` edits a placed text right away; `style` overrides the style of the slot being typed in
  stickers?: Sticker[] // cliparts added from the Sticker sheet, placed by their center
  stickerSelect?: (id: number) => ClipartSelect // like clipartSelect, per sticker
  clipartSelect?: ClipartSelect // while set, the clipart can be tapped (selected, with a delete toolbar) and dragged
  textSelect?: { selected: TextSlot | null; onSelect: (slot: TextSlot) => void; onStyle: (style: TextStyleName) => void; onEdit: () => void; onDelete: () => void; toolbar?: ReactNode } // while set, placed texts can be tapped; the selected one gets the toolbar (`toolbar` replaces the default one for texts)
}

// The layout renderer: draws one layout JSON on a page, using the global variables
// (gap, page padding, corner radius, background color). View only.
export default function LayoutPage({ layout, headline = false, caption = false, bodyBlocks, clipart, clipartSelect, stickers, stickerSelect, guides = false, labels = false, photos, background, texts, textEdit, textSelect }: Props) {
  const [editing, setEditing] = useState<TextSlot | null>(null)
  const active = editing ?? textEdit?.initial ?? null // the slot being typed in
  const settings = useLayoutSettings()
  const page = settings.page
  const pageBackground = background ?? settings.background
  const headlineStyle = useTextStyle('headline', background)
  const captionStyle = useTextStyle('caption', background)
  const bodyStyle = useTextStyle('body', background)
  const values = useVariables((s) => s.values)
  const vAlignOf = (slot: 'headline' | 'caption') => ({ alignItems: V_ALIGN[(values[`${styleOf(slot)}VAlign`] as keyof typeof V_ALIGN) ?? 'middle'] })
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
        <img src={addIcon} width={16} height={16} alt="" />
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
            {photoOf.get(el) && <img className={styles.photo} style={textEdit ? { opacity: 0.2 } : undefined} src={photoOf.get(el)} alt="" decoding="async" />}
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
          <div className={`${styles.headline} ${guides ? styles.textGuide : ''}`} style={{ ...headlineRect, ...vAlignOf('headline') }} {...selectable('headline')}>
            <span className={styles.headlineText} style={cssOf[styleOf('headline')]}>
              {headlineText}
            </span>
          </div>
        ))}

      {captionText !== undefined &&
        (active === 'caption' ? (
          editorFor('caption', captionText)
        ) : (
          <div className={`${styles.caption} ${guides ? styles.textGuide : ''}`} style={{ ...captionRect, ...vAlignOf('caption') }} {...selectable('caption')}>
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
        const free = clipart.x !== undefined && clipart.y !== undefined
        return (
          <Clipart src={clipart.src} x={free ? clipart.x! * page.width : p.x} y={free ? clipart.y! * page.height : p.y} tilt={p.tilt} page={page} free={free} select={clipartSelect} />
        )
      })()}

      {stickers?.map((s) => (
        <Clipart key={s.id} src={s.src} x={s.x * page.width} y={s.y * page.height} tilt={0} page={page} free select={stickerSelect?.(s.id)} />
      ))}
    </div>
  )
}
