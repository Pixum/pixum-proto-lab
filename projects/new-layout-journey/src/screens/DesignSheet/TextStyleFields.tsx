import type { ReactNode } from 'react'
import { TEXT_STYLE_RANGES, type TextAlign, type TextStyleDef, type VAlign } from '../../variables/schema'
import { useVariables } from '../../variables/store'
import { AlignBottomIcon, AlignMiddleIcon, AlignTopIcon } from './controls/TextStyleIcons'
import add from './icons/text-add.svg'
import alignCenter from './icons/text-align-center.svg'
import alignLeft from './icons/text-align-left.svg'
import alignRight from './icons/text-align-right.svg'
import dropdown from './icons/text-dropdown.svg'
import fontColor from './icons/text-font-color.svg'
import remove from './icons/text-remove.svg'
import styles from './TextStyleFields.module.css'

type Option<T extends string> = { value: T; label: string; icon: ReactNode }

// A one-color 24 px SVG drawn in the text color.
const Icon = ({ src }: { src: string }): ReactNode => (
  <span className={styles.icon} style={{ WebkitMaskImage: `url("${src}")`, maskImage: `url("${src}")` }} aria-hidden="true" />
)

const ALIGNMENTS: Option<TextAlign>[] = [
  { value: 'left', label: 'Links ausrichten', icon: <Icon src={alignLeft} /> },
  { value: 'center', label: 'Zentriert ausrichten', icon: <Icon src={alignCenter} /> },
  { value: 'right', label: 'Rechts ausrichten', icon: <Icon src={alignRight} /> },
]

// No vertical alignment icons in Figma: the project's own, shown at 24 px.
const V_ALIGNMENTS: Option<VAlign>[] = [
  { value: 'top', label: 'Oben ausrichten', icon: <AlignTopIcon /> },
  { value: 'middle', label: 'Mittig ausrichten', icon: <AlignMiddleIcon /> },
  { value: 'bottom', label: 'Unten ausrichten', icon: <AlignBottomIcon /> },
]

// One choice from icon segments, in the Figma box: the selected segment has a 2 px border.
function Segments<T extends string>({ label, options, value, onChange }: { label: string; options: Option<T>[]; value: T; onChange: (v: T) => void }) {
  return (
    <div className={`${styles.box} ${styles.alignment}`} role="radiogroup" aria-label={label}>
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          role="radio"
          aria-checked={value === o.value}
          aria-label={o.label}
          className={`${styles.segment} ${value === o.value ? styles.selected : ''}`}
          onClick={() => onChange(o.value)}
        >
          {o.icon}
        </button>
      ))}
    </div>
  )
}

const { min, max } = TEXT_STYLE_RANGES.size

// The Text tab controls from Figma for one text style: font, size, alignment and color.
// The font field opens the font sheet (onPickFont).
export function TextStyleFields({ def, onPickFont }: { def: TextStyleDef; onPickFont: () => void }) {
  const p = def.prefix
  const font = useVariables((s) => s.values[`${p}Font`] as string)
  const size = useVariables((s) => s.values[`${p}Size`] as number)
  const align = useVariables((s) => s.values[`${p}Align`] as TextAlign)
  const valign = useVariables((s) => s.values[`${p}VAlign`] as VAlign | undefined)
  const color = useVariables((s) => s.values[`${p}Color`] as string)
  const setValue = useVariables((s) => s.setValue)

  const setSize = (n: number) => setValue(`${p}Size`, Math.min(max, Math.max(min, n)))

  return (
    <>
      <div className={styles.row}>
        <button type="button" className={`${styles.box} ${styles.fontField}`} aria-label={`${def.label} Schriftart: ${font}`} aria-haspopup="dialog" onClick={onPickFont}>
          <span>{font}</span>
          <Icon src={dropdown} />
        </button>
        <div className={`${styles.box} ${styles.stepper}`} role="group" aria-label={`${def.label} Schriftgröße`}>
          <button type="button" className={styles.step} aria-label="Schriftgröße verringern" disabled={size <= min} onClick={() => setSize(size - 1)}>
            <Icon src={remove} />
          </button>
          <span className={styles.size} aria-live="polite">{size}</span>
          <button type="button" className={styles.step} aria-label="Schriftgröße erhöhen" disabled={size >= max} onClick={() => setSize(size + 1)}>
            <Icon src={add} />
          </button>
        </div>
      </div>
      <div className={styles.row}>
        <Segments label={`${def.label} Ausrichtung`} options={ALIGNMENTS} value={align} onChange={(v) => setValue(`${p}Align`, v)} />
        <label className={`${styles.box} ${styles.colorField}`}>
          <span className={styles.colorIcon}>
            <Icon src={fontColor} />
            {/* Covers the underline of the icon, so it shows the current color. */}
            <span className={styles.underline} style={{ background: color }} />
          </span>
          <input className={styles.overlay} type="color" aria-label={`${def.label} Farbe`} value={color} onChange={(e) => setValue(`${p}Color`, e.target.value)} />
        </label>
      </div>
      {def.default.valign && (
        <div className={styles.row}>
          <Segments label={`${def.label} vertikale Ausrichtung`} options={V_ALIGNMENTS} value={valign ?? 'top'} onChange={(v) => setValue(`${p}VAlign`, v)} />
        </div>
      )}
    </>
  )
}
