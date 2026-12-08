// Shape of a layout JSON file (see docs/LAYOUT_SPECIFICATIONS.md).
// Files hold structure and metadata only: no colors, px sizes or fonts.

export type Format = '3:4' | '2:3' | '9:16' | '1:2' | '4:3' | '3:2' | '16:9'

// A block of grid cells. col and row start at 1.
export type GridBlock = { col: number; row: number; colSpan: number; rowSpan: number }

export type LayoutElement =
  | ({ type: 'placeholder'; format?: Format } & GridBlock) // no format = fills the grid, any photo
  | ({ type: 'spacer' } & GridBlock) // invisible empty block

export type LayoutDef = {
  id: string // "<count>-<sequence>", e.g. "3-ppl"; "1" for the single layout
  placeholderCount: number
  orientations: ('portrait' | 'landscape' | 'any')[] // in reading order
  tags: string[]
  elements: LayoutElement[]
}

// Texts typed by the user on one page. `body` is keyed by the index in layout.elements of the block the text replaces.
export type PageTexts = {
  headline?: string
  caption?: string
  body?: Record<number, string>
  unplaced?: { text: string; style?: TextStyleName }[] // body texts the current layout has no free block for; placed again when a layout has room
  styles?: Record<string, TextStyleName> // style picked in the toolbar, by slot ('headline', 'caption' or the element index); without it the slot's own
}

// The global text styles a text can be shown in.
export type TextStyleName = 'headline' | 'body' | 'caption'

// Where a text can go: the headline area at the top, the caption area at the bottom, or an element's block (its index).
export type TextSlot = 'headline' | 'caption' | number
