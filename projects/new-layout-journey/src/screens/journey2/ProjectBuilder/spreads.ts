import { library } from '../../../layouts/library'
import type { LayoutDef, PageTexts } from '../../../layouts/types'

// 12 spreads = 24 pages, each with one layout id from the landscape library (2 to 5 placeholders, mixed).
const layoutIds = [
  '2-pp', '4-llpl', '5-pllpl', '3-pll', '1', '5-lplpl',
  '3-lpl', '2-ll', '4-pppl', '5-lllll', '2-lp', '3-llp',
  '4-lplp', '5-plppl', '2-pl', '3-ppl', '4-llll', '5-llppp',
  '3-lll', '4-pllp', '5-lpllp', '3-plp', '4-pplp', '5-pplll',
]

// Sample photos (src/assets/photos). The file name does not tell the orientation without loading it,
// so the portrait ones are listed by number (the last part of the file name).
// shortcut: a new portrait photo needs its number added here.
const PORTRAIT_NUMBERS = new Set([141, 142, 143, 144, 146, 151, 154, 155, 164, 172, 174, 175, 182, 183])
const urls = import.meta.glob<string>('../../../assets/photos/*.webp', { eager: true, query: '?url', import: 'default' })
const photos = Object.entries(urls)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([path, url]) => ({ url, portrait: PORTRAIT_NUMBERS.has(Number(/_(\d+)\.webp$/.exec(path)?.[1])) }))
const pools = {
  portrait: photos.filter((p) => p.portrait).map((p) => p.url),
  landscape: photos.filter((p) => !p.portrait).map((p) => p.url),
}

// One photo per placeholder in reading order; each takes the next photo of its orientation,
// a pool that runs out starts over. A free-format placeholder ("any") takes a portrait photo.
const next = { portrait: 0, landscape: 0 }
const pages = layoutIds.map((id) => {
  const layout = library.layoutsById[id]
  const photoUrls = layout.orientations.map((o) => {
    const kind = o === 'landscape' ? 'landscape' : 'portrait'
    return pools[kind][next[kind]++ % pools[kind].length]
  })
  return { layout, photos: photoUrls }
})

// Page 1 and the last page are always empty: the content starts on page 2.
const bookPages = pages.map((page, i) => (i === 0 || i === pages.length - 1 ? null : page))

export const spreads = Array.from({ length: bookPages.length / 2 }, (_, i) => bookPages.slice(i * 2, i * 2 + 2))

// `background` is set once the user picks a color for this page only; `texts` once the user adds text.
export type PageContent = { layout: LayoutDef; photos: string[]; background?: string; texts?: PageTexts }
export type Spreads = (PageContent | null)[][]

// Photos for a layout picked later: one per placeholder by orientation, starting at `seed` so pages differ.
export function assignPhotos(layout: LayoutDef, seed: number) {
  return layout.orientations.map((o, i) => {
    const pool = pools[o === 'landscape' ? 'landscape' : 'portrait']
    return pool[(seed + i) % pool.length]
  })
}
