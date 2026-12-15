import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { Bottombar, Chip, ChipGroup, IconButton, Navbar, Tabbar, Toast, Topbar } from '@pixum/design-system'
import LayoutPage from '../../../../layouts/LayoutPage'
import type { LayoutDef, TextSlot, TextStyleName } from '../../../../layouts/types'
import { library } from '../../../../layouts/library'
import { DesignPage } from '../DesignPage/DesignPage'
import { LayoutsSheet } from '../LayoutsSheet/LayoutsSheet'
import { useVariables } from '../../../../variables/store'
import { AddSheet } from './AddSheet'
import { BackgroundSheet } from './BackgroundSheet'
import { StickerSheet } from './StickerSheet'
import { TextToolbar } from './TextToolbar'
import type { Spreads } from '../spreads'
import styles from './PageEditor.module.css'

const FIRST_PAGE = 1
const ZOOM = { duration: 300, easing: 'cubic-bezier(0.32, 0.72, 0, 1)', fill: 'both' } as const

// Zoom to a text field: margin around it, the top share of the layer that the keyboard leaves free, and the largest zoom.
const ZOOM_MARGIN = 16
const KEYBOARD_FREE = 0.45
const MAX_ZOOM = 4

// The style chips offered while typing, as on the Design page's Text tab.
const TEXT_STYLES: { value: TextStyleName; label: string }[] = [
  { value: 'headline', label: 'Headline' },
  { value: 'body', label: 'Body' },
  { value: 'caption', label: 'Caption' },
]
const defaultStyle = (slot: TextSlot): TextStyleName => (slot === 'headline' || slot === 'caption' ? slot : 'body')

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Transform that maps the editor's page rect onto the page rect in the list (origin: top left of the layer).
function zoomTransform(layer: HTMLElement, page: number) {
  const dst = layer.querySelector(`[data-page="${page}"]`)!.getBoundingClientRect()
  const src = document.querySelector(`[data-list-page="${page}"]`)!.getBoundingClientRect()
  const box = layer.getBoundingClientRect()
  const s = src.width / dst.width
  return `translate(${src.left - box.left - (dst.left - box.left) * s}px, ${src.top - box.top - (dst.top - box.top) * s}px) scale(${s})`
}

// Editor for one page. It zooms in from the tapped page in the list and zooms back out to it.
// All spreads sit in one strip that slides sideways when the page changes; the neighbour of the active page is cut off.
// Page numbers are the same as in the list (0 and the last page are empty and not editable).
type Props = { spreads: Spreads; page: number; onPageChange: (page: number) => void; onLayoutChange: (page: number, layout: LayoutDef) => number; onBackgroundChange: (page: number, color: string) => void; onTextAdd: (page: number, slot: TextSlot, value: string) => void; onTextStyle: (page: number, slot: TextSlot, style: TextStyleName) => void; onTextDelete: (page: number, slot: TextSlot) => void; onClipartMove: (page: number, x: number, y: number) => void; onClipartDelete: (page: number) => void; onStickerAdd: (page: number, src: string) => number; onStickerMove: (page: number, id: number, x: number, y: number) => void; onStickerDelete: (page: number, id: number) => void; onClosed: () => void }

export function PageEditor({ spreads, page, onPageChange, onLayoutChange, onBackgroundChange, onTextAdd, onTextStyle, onTextDelete, onClipartMove, onClipartDelete, onStickerAdd, onStickerMove, onStickerDelete, onClosed }: Props) {
  const lastPage = spreads.length * 2 - 2
  const layer = useRef<HTMLDivElement>(null)
  const [closing, setClosing] = useState(false)
  const [layoutsOpen, setLayoutsOpen] = useState(false)
  const [addOpen, setAddOpen] = useState(false)
  const [stickerOpen, setStickerOpen] = useState(false)
  const [backgroundOpen, setBackgroundOpen] = useState(false)
  const [designOpen, setDesignOpen] = useState(false)
  // While true, the current page offers its free slots for a text; any tap outside a slot ends it.
  const [textMode, setTextMode] = useState(false)
  // True once a slot is tapped: the page zooms to the text field until the text is saved.
  const [typing, setTyping] = useState(false)
  // A placed text selected by tapping it (it gets the toolbar), and the placed text being edited from the toolbar.
  const [selected, setSelected] = useState<TextSlot | null>(null)
  const [editSlot, setEditSlot] = useState<TextSlot>()
  // The style picked in the chips above the keyboard for the text being typed, and the style the Design page opens on.
  const [draftStyle, setDraftStyle] = useState<TextStyleName>('body')
  const [designStyle, setDesignStyle] = useState<TextStyleName>()
  const currentTexts = spreads[page >> 1][page % 2]?.texts
  const styleOf = (slot: TextSlot) => currentTexts?.styles?.[slot] ?? defaultStyle(slot)
  // Space the keyboard takes at the bottom, so the chips sit right above it.
  const [keyboard, setKeyboard] = useState(0)
  useEffect(() => {
    const vv = window.visualViewport
    if (!typing || !vv) return setKeyboard(0)
    const update = () => setKeyboard(Math.max(0, window.innerHeight - vv.height - vv.offsetTop))
    update()
    vv.addEventListener('resize', update)
    return () => vv.removeEventListener('resize', update)
  }, [typing])
  // No scrolling while the keyboard is open: the page is zoomed to the text field and must stay put.
  useEffect(() => {
    if (!typing) return
    const stop = (e: TouchEvent) => e.preventDefault()
    const reset = () => window.scrollTo(0, 0)
    document.addEventListener('touchmove', stop, { passive: false })
    window.visualViewport?.addEventListener('scroll', reset)
    return () => {
      document.removeEventListener('touchmove', stop)
      window.visualViewport?.removeEventListener('scroll', reset)
    }
  }, [typing])
  // Shown for a few seconds when a layout change left texts without a block.
  const [unplacedToast, setUnplacedToast] = useState(false)
  useEffect(() => {
    if (!unplacedToast) return
    const id = setTimeout(() => setUnplacedToast(false), 4000)
    return () => clearTimeout(id)
  }, [unplacedToast])
  const [zoom, setZoom] = useState<CSSProperties>()
  const content = useRef<HTMLElement>(null)
  const globalBackground = useVariables((s) => s.values.background as string)
  // The clipart of the current page selected by tapping it (it gets the delete toolbar): true for the design's own, a sticker's id for an added one.
  const [clipartSelected, setClipartSelected] = useState<boolean | number>(false)

  useLayoutEffect(() => {
    if (reducedMotion()) return
    layer.current!.animate(
      { transform: [zoomTransform(layer.current!, page), 'none'], opacity: [0, 1] },
      { ...ZOOM, fill: 'none' },
    )
    // Only on mount: later page changes slide the strip instead.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Zoom the page so the text field fills the free area above the keyboard. Measured before the zoom is applied.
  useLayoutEffect(() => {
    if (!typing) return setZoom(undefined)
    const field = content.current!.querySelector('textarea')
    if (!field) return
    const f = field.getBoundingClientRect()
    const box = layer.current!.getBoundingClientRect()
    const o = content.current!.getBoundingClientRect()
    const top = box.top // the top bar is hidden while typing
    const area = { left: box.left + ZOOM_MARGIN, width: box.width - 2 * ZOOM_MARGIN, top: top + ZOOM_MARGIN, height: box.top + box.height * KEYBOARD_FREE - top - 2 * ZOOM_MARGIN }
    const s = Math.min(area.width / f.width, area.height / f.height, MAX_ZOOM)
    const tx = area.left + area.width / 2 - o.left - s * (f.left + f.width / 2 - o.left)
    const ty = area.top + area.height / 2 - o.top - s * (f.top + f.height / 2 - o.top)
    setZoom({ transform: `translate(${tx}px, ${ty}px) scale(${s})`, transformOrigin: '0 0' })
  }, [typing])

  const endText = () => {
    setTextMode(false)
    setTyping(false)
    setSelected(null)
    setClipartSelected(false)
    setEditSlot(undefined)
  }

  const close = () => {
    if (closing) return
    setClosing(true)
    const el = layer.current!
    el.getAnimations().forEach((a) => a.cancel())
    if (reducedMotion()) return onClosed()
    // The page may be scrolled out of sight in the list; bring it in so the zoom has a place to land.
    document.querySelector(`[data-list-page="${page}"]`)!.scrollIntoView({ block: 'center' })
    el.animate({ transform: ['none', zoomTransform(el, page)], opacity: [1, 0] }, ZOOM).finished.then(onClosed)
  }

  // A random other layout with the same number of photos as the current one.
  const shuffle = () => {
    const current = spreads[page >> 1][page % 2]?.layout
    if (!current) return
    const others = library.layouts.filter((l) => l.placeholderCount === current.placeholderCount && l.id !== current.id)
    if (others.length) setUnplacedToast(onLayoutChange(page, others[Math.floor(Math.random() * others.length)]) > 0)
  }

  const go = (delta: number) => !closing && onPageChange(Math.min(lastPage, Math.max(FIRST_PAGE, page + delta)))
  const x = `calc(-1 * (${page >> 1} * (200% + var(--spread-gap)) + ${page % 2} * 100%))`
  return (
    <div className={styles.layer} ref={layer} data-toolbar-bounds>
      <Topbar className={`${styles.topbar} ${typing ? styles.hidden : ''}`}>
        <Navbar type="page-editor" title={`Seite ${page}`} onClose={close} closeLabel="Schließen" done={{ label: 'Fertig', onClick: close }} />
      </Topbar>
      <main ref={content} className={`${styles.content} ${layoutsOpen || stickerOpen || backgroundOpen ? styles.sheetOpen : ''}`} style={zoom} onClick={endText}>
        <div className={styles.viewport}>
          <div className={styles.sizer}>
            <div className={styles.strip} style={{ transform: `translateX(${x})` }}>
              {spreads.map((spread, i) => (
                <div className={styles.spread} key={i}>
                  {spread.map((p, j) => (
                    <div className={styles.page} key={j} data-page={i * 2 + j}>
                      {p ? <LayoutPage
                          layout={p.layout}
                          photos={p.photos}
                          background={p.background}
                          texts={p.texts}
                          clipart={p.clipart}
                          stickers={p.stickers}
                          stickerSelect={i * 2 + j === page && !textMode ? (id) => ({ selected: clipartSelected === id, onSelect: () => { setSelected(null); setClipartSelected(id) }, onMove: (x, y) => onStickerMove(page, id, x, y), onDelete: () => { onStickerDelete(page, id); setClipartSelected(false) } }) : undefined}
                          clipartSelect={i * 2 + j === page && !textMode ? { selected: clipartSelected === true, onSelect: () => { setSelected(null); setClipartSelected(true) }, onMove: (x, y) => onClipartMove(page, x, y), onDelete: () => { onClipartDelete(page); setClipartSelected(false) } } : undefined}
                          textEdit={textMode && i * 2 + j === page ? { onCommit: (slot, value) => { endText(); if (value) { onTextAdd(page, slot, value); onTextStyle(page, slot, draftStyle) } }, onEdit: (slot) => { setDraftStyle(defaultStyle(slot)); setTyping(true) }, initial: editSlot, style: draftStyle } : undefined}
                          textSelect={!textMode && i * 2 + j === page ? {
                            selected,
                            onSelect: (slot) => { setClipartSelected(false); setSelected(slot) },
                            onStyle: (style) => selected !== null && onTextStyle(page, selected, style),
                            onEdit: () => { setEditSlot(selected ?? undefined); setTextMode(true); setTyping(true) },
                            toolbar: selected !== null && (
                              <TextToolbar
                                onEdit={() => { setDraftStyle(styleOf(selected)); setEditSlot(selected); setTextMode(true); setTyping(true) }}
                                onFont={() => { setDesignStyle(styleOf(selected)); setDesignOpen(true) }}
                                onDelete={() => { onTextDelete(page, selected); setSelected(null) }}
                              />
                            ),
                            onDelete: () => { if (selected !== null) onTextDelete(page, selected); setSelected(null) },
                          } : undefined}
                        /> : <div className={styles.empty} />}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className={styles.arrows} style={typing ? { visibility: 'hidden' } : undefined}>
          <IconButton aria-label="Vorherige Seite" onClick={() => go(-1)}>
            <span className="material-symbols-rounded">arrow_back</span>
          </IconButton>
          <IconButton aria-label="Nächste Seite" onClick={() => go(1)}>
            <span className="material-symbols-rounded">arrow_forward</span>
          </IconButton>
        </div>
      </main>
      {typing && (
        // Pointer down must not take the focus from the text field: its blur would save the text.
        <div className={styles.styleBar} style={{ bottom: keyboard }} onMouseDown={(e) => e.preventDefault()}>
          <ChipGroup aria-label="Textstil" value={draftStyle} onChange={(v) => setDraftStyle(v as TextStyleName)}>
            {TEXT_STYLES.map((s) => (
              <Chip key={s.value} value={s.value}>{s.label}</Chip>
            ))}
          </ChipGroup>
        </div>
      )}
      <Bottombar className={styles.bottombar}>
        <Tabbar
          type="page-editor"
          tabs={[
            { id: 'add', label: 'Hinzufügen', onClick: () => { setSelected(null); setClipartSelected(false); setAddOpen(true) } },
            { id: 'layouts', label: 'Layouts', onClick: () => { setSelected(null); setClipartSelected(false); setLayoutsOpen(true) } },
            { id: 'sticker', label: 'Sticker', onClick: () => { setSelected(null); setClipartSelected(false); setStickerOpen(true) } },
            { id: 'background', label: 'Hintergrund', onClick: () => { setSelected(null); setClipartSelected(false); setBackgroundOpen(true) } },
          ]}
        />
      </Bottombar>
      <LayoutsSheet
        open={layoutsOpen}
        onClose={() => setLayoutsOpen(false)}
        selectedId={spreads[page >> 1][page % 2]?.layout.id}
        onSelect={(layout) => setUnplacedToast(onLayoutChange(page, layout) > 0)}
        onSettings={() => { setLayoutsOpen(false); setDesignOpen(true) }}
        onShuffle={shuffle}
      />
      {designOpen && <DesignPage spreads={spreads} initialStyle={designStyle} onClose={() => { setDesignOpen(false); setDesignStyle(undefined) }} />}
      <StickerSheet open={stickerOpen} onClose={() => setStickerOpen(false)} onAdd={(src) => { setClipartSelected(onStickerAdd(page, src)); setStickerOpen(false) }} />
      <BackgroundSheet
        open={backgroundOpen}
        onClose={() => setBackgroundOpen(false)}
        background={spreads[page >> 1][page % 2]?.background ?? globalBackground}
        onChange={(color) => onBackgroundChange(page, color)}
      />
      {unplacedToast && <Toast className={styles.toast} variant="error" title="Text konnte nicht platziert werden" description="Das Layout hat nicht genug freie Blöcke." onClose={() => setUnplacedToast(false)} />}
      <AddSheet open={addOpen} onClose={() => setAddOpen(false)} onAddText={() => { setAddOpen(false); setTextMode(true) }} />
    </div>
  )
}
