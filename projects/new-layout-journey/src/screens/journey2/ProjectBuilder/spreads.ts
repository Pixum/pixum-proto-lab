import type { Clipart, Sticker } from '../../../cliparts'
import { library } from '../../../layouts/library'
import type { LayoutDef, PageTexts } from '../../../layouts/types'

// 12 spreads = 24 pages, each with one layout id from the landscape library (2 to 5 placeholders, mixed).
const layoutIds = [
  '2-pp', '4-llpl', '5-pllpl', '3-pll', '1', '5-lplpl',
  '3-lpl', '2-ll', '4-pppl', '5-lllll', '2-lp', '3-llp',
  '4-lplp', '5-plppl', '2-pl', '3-ppl', '4-llll', '5-llppp',
  '3-lll', '4-pllp', '5-lpllp', '3-plp', '4-pplp', '5-pplll',
]

// Sample photos (src/assets/photos).
const urls = import.meta.glob<string>('../../../assets/photos/*.webp', { eager: true, query: '?url', import: 'default' })
const photos = Object.entries(urls)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, url]) => url)

// Every page owns 9 fixed photos in a fixed order; a layout with N placeholders shows the first N, whatever their orientation.
// The step 7 shares no factor with 30 photos, so no two pages have the same start.
const PHOTOS_PER_PAGE = 9
const pagePhotos = (page: number) => Array.from({ length: PHOTOS_PER_PAGE }, (_, i) => photos[(page * 7 + i) % photos.length])

const pages = layoutIds.map((id, i) => {
  const layout = library.layoutsById[id]
  return { layout, photos: pagePhotos(i).slice(0, layout.orientations.length) }
})

// Page 1 and the last page are always empty: the content starts on page 2.
const bookPages = pages.map((page, i) => (i === 0 || i === pages.length - 1 ? null : page))

export const spreads = Array.from({ length: bookPages.length / 2 }, (_, i) => bookPages.slice(i * 2, i * 2 + 2))

// `background` is set once the user picks a color for this page only; `texts` once the user adds text.
export type PageContent = { layout: LayoutDef; photos: string[]; background?: string; texts?: PageTexts; clipart?: Clipart; stickers?: Sticker[] }
export type Spreads = (PageContent | null)[][]

// Photos for a layout picked later: the first N of the page's own photos, so a layout change keeps the ones already shown.
export function assignPhotos(layout: LayoutDef, page: number) {
  return pagePhotos(page).slice(0, layout.orientations.length)
}
