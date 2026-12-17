// The single list that defines every global variable.
// The sidebar draws its controls from this list; adding a variable = adding one entry.
// Defaults and ranges follow docs/VARIABLE_SYSTEM.md. All px values are measured on the 1440 × 1080 px reference page.

export type VariableValue = number | boolean | string

type Base = { id: string; label: string; group: string }

export type LinkedPairDef = Base & {
  type: 'linkedPair'
  // Two numbers (e.g. horizontal and vertical padding) that can be linked into one.
  // `id` holds the linked state (boolean); the two numbers are stored under firstId and secondId.
  firstId: string
  secondId: string
  firstLabel: string
  secondLabel: string
  options: number[] // the only values a user can choose (4 in the Design sheet)
  unit?: string
  default: { linked: boolean; first: number; second: number }
}

export type VariableDef = Base &
  (
    | { type: 'slider'; default: number; min: number; max: number; step: number; unit?: string }
    | { type: 'number'; default: number; min: number; max: number; step: number; unit?: string }
    | { type: 'choice'; default: number; options: number[]; unit?: string } // only these values, e.g. 4 in the Design sheet
    | { type: 'toggle'; default: boolean }
    | { type: 'select'; default: string; options: string[]; segmented?: boolean } // segmented: buttons instead of a dropdown
    | { type: 'color'; default: string }
  )

// One global text style (Headline, Body or Caption): seven properties in one compact control.
// Ids are prefixed with `prefix`: <prefix>Font, Size, Weight, Color, LineHeight, LetterSpacing, Align.
// Sizes are px on the 1440 px reference page.
export type TextAlign = 'left' | 'center' | 'right'
export type VAlign = 'top' | 'middle' | 'bottom'
export type TextStyleDef = Base & {
  type: 'textStyle'
  prefix: string
  default: {
    font: string
    size: number
    weight: number
    color: string
    lineHeight: number // times the font size
    letterSpacing: number // px
    align: TextAlign
    valign?: VAlign // vertical position in the text box: adds <prefix>VAlign
  }
}

export type AnyVariableDef = VariableDef | LinkedPairDef | TextStyleDef

// Fonts available in the project (src/assets/fonts) and the weights each one has (see src/styles/fonts.css).
const ALL_WEIGHTS = [100, 200, 300, 400, 500, 600, 700, 800, 900]
export const FONT_WEIGHTS: Record<string, number[]> = {
  Inter: ALL_WEIGHTS,
  'Geist Mono': ALL_WEIGHTS,
  Ballet: [400],
  'Bricolage Grotesque': [700, 800],
  'Charis SIL': [400, 700],
  'Instrument Serif': [400],
  'Luckiest Guy': [400],
}
export const FONT_FAMILIES = Object.keys(FONT_WEIGHTS)

// Allowed values of a text style.
export const TEXT_STYLE_RANGES = {
  size: { min: 8, max: 120, step: 1 },
  lineHeight: { min: 0.8, max: 2.4, step: 0.05 },
  letterSpacing: { min: -2, max: 10, step: 0.1 },
}

export const variableSchema: AnyVariableDef[] = [
  // How many pages show their clipart (see docs/LAYOUT_SPECIFICATIONS.md, "Cliparts"). First, so its group is on top of the sidebar.
  { id: 'cliparts', label: 'Cliparts', group: 'Cliparts', type: 'select', default: 'None', options: ['None', 'A few', 'A lot'] },
  // Gap between placeholders; also the gutter of the 24 × 24 grid. Four options, evenly spaced over 0 to 60 px.
  { id: 'gap', label: 'Gap', group: 'Layout', type: 'choice', default: 20, options: [0, 20, 40, 60], unit: 'px' },
  // Four options, evenly spaced over 0 to 210 px: with the maximum gap (60 px) the grid still fits inside the page.
  // Default is linked at 70 px. Equal padding makes the content area taller, so placeholder shapes drift from
  // their target formats (see LAYOUT_SPECIFICATIONS.md).
  {
    id: 'padding',
    label: 'Page padding',
    group: 'Layout',
    type: 'linkedPair',
    firstId: 'paddingX',
    secondId: 'paddingY',
    firstLabel: 'Horizontal',
    secondLabel: 'Vertical',
    options: [0, 70, 140, 210],
    unit: 'px',
    default: { linked: true, first: 70, second: 70 },
  },
  { id: 'radius', label: 'Corner radius', group: 'Layout', type: 'choice', default: 0, options: [0, 20, 40, 60], unit: 'px' },
  { id: 'background', label: 'Background color', group: 'Background', type: 'color', default: '#ffffff' },
    {
    id: 'headline',
    label: 'Überschrift',
    group: 'Headline',
    type: 'textStyle',
    prefix: 'headline',
    default: { font: 'Inter', size: 64, weight: 800, color: '#111111', lineHeight: 0.95, letterSpacing: -0.4, align: 'left', valign: 'middle' },
  },
  {
    id: 'body',
    label: 'Fließtext',
    group: 'Body',
    type: 'textStyle',
    prefix: 'body',
    default: { font: 'Inter', size: 21, weight: 400, color: '#111111', lineHeight: 1.5, letterSpacing: 0, align: 'left', valign: 'middle' },
  },
    {
    id: 'caption',
    label: 'Bildunterschrift',
    group: 'Caption',
    type: 'textStyle',
    prefix: 'caption',
    default: { font: 'Inter', size: 16, weight: 400, color: '#262626', lineHeight: 1.4, letterSpacing: 0, align: 'center', valign: 'middle' },
  },
]

// Every stored value behind one variable definition (a linked pair stores three, a text style seven).
export function variableKeys(def: AnyVariableDef): { key: string; default: VariableValue; unit?: string }[] {
  if (def.type === 'linkedPair') {
    return [
      { key: def.id, default: def.default.linked },
      { key: def.firstId, default: def.default.first, unit: def.unit },
      { key: def.secondId, default: def.default.second, unit: def.unit },
    ]
  }
  if (def.type === 'textStyle') {
    const p = def.prefix
    return [
      { key: `${p}Font`, default: def.default.font },
      { key: `${p}Size`, default: def.default.size, unit: 'px' },
      { key: `${p}Weight`, default: def.default.weight },
      { key: `${p}Color`, default: def.default.color },
      { key: `${p}LineHeight`, default: def.default.lineHeight },
      { key: `${p}LetterSpacing`, default: def.default.letterSpacing, unit: 'px' },
      { key: `${p}Align`, default: def.default.align },
      ...(def.default.valign ? [{ key: `${p}VAlign`, default: def.default.valign }] : []),
    ]
  }
  return [{ key: def.id, default: def.default, unit: 'unit' in def ? def.unit : undefined }]
}

// The allowed values of every stored number that has a fixed set of options (choice variables and linked pairs).
export const choiceOptions: Record<string, number[]> = Object.fromEntries(
  variableSchema.flatMap((def): [string, number[]][] =>
    def.type === 'choice' ? [[def.id, def.options]] : def.type === 'linkedPair' ? [[def.firstId, def.options], [def.secondId, def.options]] : [],
  ),
)

export const defaultValues = (): Record<string, VariableValue> =>
  Object.fromEntries(variableSchema.flatMap(variableKeys).map((k) => [k.key, k.default]))
