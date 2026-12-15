import { useEffect, useMemo, useRef, useState } from 'react'
import { ActionBar, ActionBarIcon, Alert, Bottombar, IconButton, Navbar, Tabbar, Topbar } from '@pixum/design-system'
import { DesignPage } from './DesignPage/DesignPage'
import { PageEditor } from './PageEditor/PageEditor'
import { SpreadList } from './SpreadList/SpreadList'
import { assignPhotos, spreads, type Spreads } from './spreads'
import type { LayoutDef, PageTexts, TextSlot, TextStyleName } from '../../../layouts/types'
import { clipartOf, newSticker, useDesign, type ClipartEdit, type Sticker } from '../../../cliparts'
import { useVariables } from '../../../variables/store'
import styles from './ProjectBuilder.module.css'

export function ProjectBuilder({ onBack, onFinish }: { onBack?: () => void; onFinish?: () => void }) {
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [designOpen, setDesignOpen] = useState(false)
  const [editing, setEditing] = useState<number | null>(null)
  // Layouts picked in the page editor, by page number. The pages come from spreads.ts until a layout is picked.
  const [picked, setPicked] = useState<Record<number, { layout: LayoutDef; photos: string[] }>>({})
  // Background colors picked for one page only, by page number.
  const [backgrounds, setBackgrounds] = useState<Record<number, string>>({})
  // Texts added in the page editor, by page number.
  const [texts, setTexts] = useState<Record<number, PageTexts>>({})
  // Cliparts the user dragged or deleted, by page number. A dragged clipart keeps its place whatever the layout or variables do.
  const [clipartEdits, setClipartEdits] = useState<Record<number, ClipartEdit>>({})
  // Cliparts added from the Sticker sheet, by page number.
  const [stickers, setStickers] = useState<Record<number, Sticker[]>>({})
  const design = useDesign((s) => s.id)
  useEffect(() => setClipartEdits({}), [design])
  // Picking the global background in the Design sheet overwrites the pages' own colors.
  const globalBackground = useVariables((s) => s.values.background as string)
  useEffect(() => setBackgrounds({}), [globalBackground])
  const pages: Spreads = useMemo(
    () => spreads.map((spread, i) => spread.map((page, j) => {
      const content = picked[i * 2 + j] ?? page
      return content && { ...content, background: backgrounds[i * 2 + j], texts: texts[i * 2 + j], clipart: clipartOf(design, i * 2 + j, clipartEdits[i * 2 + j]), stickers: stickers[i * 2 + j] }
    })),
    [picked, backgrounds, texts, design, clipartEdits, stickers],
  )
  const screen = useRef<HTMLDivElement>(null)
  // The page editor and the Design page fill the screen and don't scroll: lock the document (phones) and the phone frame (desktop).
  const locked = editing !== null || designOpen
  useEffect(() => {
    if (!locked) return
    // On phones the frame doesn't scroll; hiding its overflow would make it a scroll container and the editor layer's sticky would never stick.
    const frame = screen.current?.parentElement
    const targets = [document.documentElement, frame && getComputedStyle(frame).overflowY === 'auto' ? frame : null].filter((el): el is HTMLElement => !!el)
    targets.forEach((el) => (el.style.overflow = 'hidden'))
    return () => targets.forEach((el) => (el.style.overflow = ''))
  }, [locked])
  const addText = (page: number, slot: TextSlot, value: string) =>
    setTexts((t) => {
      const cur = t[page] ?? {}
      return { ...t, [page]: typeof slot === 'number' ? { ...cur, body: { ...cur.body, [slot]: value } } : { ...cur, [slot]: value } }
    })
  const setTextStyle = (page: number, slot: TextSlot, style: TextStyleName) =>
    setTexts((t) => ({ ...t, [page]: { ...t[page], styles: { ...t[page]?.styles, [slot]: style } } }))
  // Removes the text and its style. A body text leaves its block free again (the photo or spacer shows), so the layout stays.
  const deleteText = (page: number, slot: TextSlot) =>
    setTexts((t) => {
      const { [slot]: _style, ...styles } = t[page]?.styles ?? {}
      const cur = { ...t[page], styles }
      if (typeof slot === 'number') {
        const { [slot]: _text, ...body } = cur.body ?? {}
        return { ...t, [page]: { ...cur, body } }
      }
      return { ...t, [page]: { ...cur, [slot]: undefined } }
    })
  // Headline and caption stay as they are. Body texts keep the block with their index if the new layout has it free,
  // else take the first free block. With the same number of photos as before, spacers come first so no photo is covered. Texts without room wait in `unplaced`. Returns how many texts newly found no room.
  const pickLayout = (page: number, layout: LayoutDef) => {
    const cur = texts[page] ?? {}
    const entries = [
      ...Object.entries(cur.body ?? {}).map(([i, text]) => ({ index: Number(i), text, style: cur.styles?.[i] })),
      ...(cur.unplaced ?? []).map((u) => ({ index: -1, ...u })),
    ]
    const body: Record<number, string> = {}
    const styles: Record<string, TextStyleName> = Object.fromEntries(Object.entries(cur.styles ?? {}).filter(([k]) => Number.isNaN(Number(k))))
    const spacersFirst = pages[page >> 1][page % 2]?.layout.placeholderCount === layout.placeholderCount
    const isFree = (i: number, spacerOnly: boolean) => i in layout.elements && !(i in body) && (!spacerOnly || layout.elements[i].type === 'spacer')
    const place = (i: number, e: (typeof entries)[number]) => {
      body[i] = e.text
      if (e.style) styles[i] = e.style
    }
    const rest = entries.filter((e) => (isFree(e.index, spacersFirst) ? (place(e.index, e), false) : true))
    const unplaced: NonNullable<PageTexts['unplaced']> = []
    for (const e of rest) {
      const free = [spacersFirst, false].map((only) => layout.elements.findIndex((_, i) => isFree(i, only))).find((i) => i >= 0) ?? -1
      if (free >= 0) place(free, e)
      else unplaced.push({ text: e.text, style: e.style })
    }
    setTexts((t) => ({ ...t, [page]: { ...t[page], body, styles, unplaced } }))
    setPicked((p) => (p[page]?.layout.id === layout.id ? p : { ...p, [page]: { layout, photos: assignPhotos(layout, page) } }))
    return Math.max(0, unplaced.length - (cur.unplaced?.length ?? 0))
  }
  return (
    <div className={styles.screen} ref={screen}>
      <Topbar className={styles.topbar}>
        <Navbar
          type="project-builder"
          onBack={() => onBack?.()}
          backLabel="Zurück"
          actions={
            <IconButton bordered={false} aria-label="Einstellungen">
              <span className="material-symbols-rounded">settings</span>
            </IconButton>
          }
        />
        <div className={styles.actionBar}>
          <ActionBar>
            <ActionBarIcon variant="add-photos" />
            <ActionBarIcon variant="templates" label="Design" onClick={() => setDesignOpen(true)} />
            <ActionBarIcon variant="preview" />
            <ActionBarIcon variant="more" />
          </ActionBar>
        </div>
      </Topbar>
      <main className={styles.content}>
        <SpreadList spreads={pages} onSelect={setEditing} />
      </main>
      <Bottombar className={styles.bottombar}>
        <Tabbar type="project-builder" price="Fotobuch" note="ca. 28 x 21 cm" action={{ label: 'In den Warenkorb', onClick: () => setConfirmOpen(true) }} />
      </Bottombar>
      {/* After the Bottombar: a layer sticks to the bottom only if its natural position is the end of the page. */}
      {designOpen && (
        <div className={styles.designLayer}>
          <DesignPage spreads={pages} onClose={() => setDesignOpen(false)} />
        </div>
      )}
      {confirmOpen && (
        <div className={styles.alertLayer}>
          <Alert
            className={styles.alert}
            title="Bist du fertig?"
            description="Du verlässt diesen Test und musst wieder von vorne starten."
            secondaryAction={{ label: 'Abbrechen', onClick: () => setConfirmOpen(false) }}
            primaryAction={{ label: 'Ja, fertig', onClick: () => onFinish?.() }}
          />
        </div>
      )}
      {editing !== null && <PageEditor spreads={pages} page={editing} onPageChange={setEditing} onLayoutChange={pickLayout} onBackgroundChange={(page, color) => setBackgrounds((b) => ({ ...b, [page]: color }))} onTextAdd={addText} onTextStyle={setTextStyle} onTextDelete={deleteText} onClipartMove={(page, x, y) => setClipartEdits((c) => ({ ...c, [page]: { x, y } }))} onClipartDelete={(page) => setClipartEdits((c) => ({ ...c, [page]: 'deleted' }))} onStickerAdd={(page, src) => { const k = newSticker(src); setStickers((s) => ({ ...s, [page]: [...(s[page] ?? []), k] })); return k.id }} onStickerMove={(page, id, x, y) => setStickers((s) => ({ ...s, [page]: s[page].map((k) => (k.id === id ? { ...k, x, y } : k)) }))} onStickerDelete={(page, id) => setStickers((s) => ({ ...s, [page]: s[page].filter((k) => k.id !== id) }))} onClosed={() => setEditing(null)} />}
    </div>
  )
}
