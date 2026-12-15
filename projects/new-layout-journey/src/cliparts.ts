import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// Cliparts per design: src/assets/cliparts/<folder>/<folder>_<name>.png. Fixed per design, no None / A few / A lot setting.
const urls = import.meta.glob<string>('./assets/cliparts/*/*.png', { eager: true, query: '?url', import: 'default' })

// The chosen design, set in "Design wählen". Persisted like the variables, so the look and its cliparts stay together.
export const useDesign = create<{ id: string; setId: (id: string) => void }>()(
  persist((set) => ({ id: '', setId: (id) => set({ id }) }), { name: 'new-layout-journey-design' }),
)

// Draft: [page, block], pages 0-based as in the spreads (the "Seite" number). `block` is an index in layout.elements
// (centered in a spacer, on the outer corner of a placeholder). Pages 1 to 22 hold content.
// Pages 7, 10, 11, 14, 18, 21 and 22 have a spacer and use it; the rest use a placeholder.
const SLOTS: [number, number][] = [
  [1, 3], [2, 4], [4, 0], [5, 2], [6, 1], [7, 1], [10, 2], [11, 0], [13, 1], [14, 1], [16, 0], [18, 0], [21, 2], [22, 2],
]

// Cliparts in slot order; a shorter list starts over.
const SETS: Record<string, { folder: string; names: string[] }> = {
  'design-2': { folder: 'polaroid', names: ['butterfly', 'bear', 'duck', 'shoe-pink', 'ball', 'car', 'pacifier', 'bottle', 'stroller-blue', 'badge-boy', 'plane', 'sock', 'pin-heart', 'badge-girl'] },
  'design-5': { folder: 'freunde', names: ['smiley', 'star', 'heart', 'flower', 'daisy', 'goodvibes', 'friends-logo', 'best-letters', 'camera-friends', 'washi-tape-01', 'washi-tape-02'] },
  'design-7': { folder: 'geburtstag', names: ['gift', 'balloons-trio', 'cake-strawberry', 'drink', 'party-horn', 'cat-hat', 'banner-bday', 'balloons-bunch', 'ribbon-happy-birthday', 'cupcake', 'cake-candles', 'gift-teal', 'glass-champagne', 'glass-wine'] },
}

// The clipart of a page (0-based, as in the spreads) for the given design, if it has one.
export function clipartFor(design: string, page: number) {
  const set = SETS[design]
  const slot = SLOTS.findIndex(([p]) => p === page)
  if (!set || slot < 0) return undefined
  const src = urls[`./assets/cliparts/${set.folder}/${set.folder}_${set.names[slot % set.names.length]}.png`]
  return src ? { src, block: SLOTS[slot][1] } : undefined
}

// A clipart as drawn: `x` and `y` (fractions of the page, its center) once the user has dragged it. Without them it sits on its block.
export type Clipart = { src: string; block: number; x?: number; y?: number }
// What the user did to the clipart of one page: dragged it (kept at that place whatever the layout or variables do) or deleted it.
export type ClipartEdit = { x: number; y: number } | 'deleted'

export function clipartOf(design: string, page: number, edit?: ClipartEdit): Clipart | undefined {
  const base = clipartFor(design, page)
  if (edit === 'deleted') return undefined
  return base && { ...base, ...edit }
}

// Every clipart of every folder, for the Sticker sheet.
export const ALL_CLIPARTS = Object.values(urls)

// A clipart the user added from the Sticker sheet: `x` and `y` are the center, as fractions of the page. It has no layout block.
export type Sticker = { id: number; src: string; x: number; y: number }
let nextStickerId = 0
export const newSticker = (src: string): Sticker => ({ id: nextStickerId++, src, x: 0.5, y: 0.5 })
