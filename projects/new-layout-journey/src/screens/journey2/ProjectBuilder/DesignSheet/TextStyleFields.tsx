import { useEffect, useRef, useState, type ReactNode } from 'react'
import { TEXT_STYLE_RANGES, type TextAlign, type TextStyleDef, type VAlign } from '../../../../variables/schema'
import { useVariables } from '../../../../variables/store'
import { AlignBottomIcon, AlignMiddleIcon, AlignTopIcon } from './controls/TextStyleIcons'
import add from './icons/text-add.svg'
import alignCenter from './icons/text-align-center.svg'
import alignLeft from './icons/text-align-left.svg'
import alignRight from './icons/text-align-right.svg'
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

// A row whose tap steps to the next option; the icon shows the current one.
function CycleRow<T extends string>({ title, label, options, value, onChange }: { title: string; label: string; options: Option<T>[]; value: T; onChange: (v: T) => void }) {
  const i = Math.max(0, options.findIndex((o) => o.value === value))
  const current = options[i]
  return (
    <button type="button" className={`${styles.row} ${styles.action}`} aria-label={`${label}: ${current.label}`} onClick={() => onChange(options[(i + 1) % options.length].value)}>
      <span className={styles.title}>{title}</span>
      <span className={styles.control}>{current.icon}</span>
    </button>
  )
}

const { min, max } = TEXT_STYLE_RANGES.size

// The size scale of word processors (Google Docs), within the allowed range. Typing allows any size in between.
const SCALE = [8, 9, 10, 11, 12, 14, 18, 24, 30, 36, 48, 60, 72, 84, 96, 120]

// The Text tab list from Figma for one text style: font, size, color and alignment.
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
  // The text while the field has focus; it is clamped once, on blur or Enter. Empty keeps the size.
  const [typed, setTyped] = useState<string | null>(null)
  const [open, setOpen] = useState(false) // the scale list
  const list = useRef<HTMLUListElement>(null)
  const skipCommit = useRef(false) // set when a pick or Escape already decided the size, so the blur doesn't commit the typed text
  useEffect(() => {
    if (open) list.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' })
  }, [open])
  const pick = (n: number, input: HTMLInputElement | null) => {
    skipCommit.current = true
    setSize(n)
    setTyped(null)
    setOpen(false)
    input?.blur()
  }
  const commitSize = () => {
    const n = parseInt(typed ?? '', 10)
    if (!Number.isNaN(n)) setSize(n)
    setTyped(null)
  }

  return (
    <div className={styles.list}>
      <button type="button" className={`${styles.row} ${styles.action}`} aria-label={`${def.label} Schriftart: ${font}`} aria-haspopup="dialog" onClick={onPickFont}>
        <span className={styles.title}>Schriftart</span>
        <span className={styles.control}>
          <span>{font}</span>
          <span className="material-symbols-rounded" aria-hidden="true">chevron_right</span>
        </span>
      </button>
      <div className={styles.row}>
        <span className={styles.title}>Schriftgröße</span>
        <div className={`${styles.control} ${styles.stepper}`} role="group" aria-label={`${def.label} Schriftgröße`}>
          <button type="button" className={styles.step} aria-label="Schriftgröße verringern" disabled={size <= min} onClick={() => setSize(SCALE.filter((v) => v < size).at(-1) ?? min)}>
            <Icon src={remove} />
          </button>
          <span className={styles.sizeField}>
            <input
              className={styles.size}
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              aria-label={`${def.label} Schriftgröße in pt`}
              value={typed ?? String(size)}
              style={{ width: `${Math.max(2, (typed ?? String(size)).length)}ch` }}
              onFocus={(e) => { setTyped(String(size)); setOpen(true); e.currentTarget.select() }}
              onClick={() => setOpen(true)}
              onChange={(e) => setTyped(e.target.value.replace(/\D/g, ''))}
              onBlur={() => {
                setOpen(false)
                if (skipCommit.current) skipCommit.current = false
                else commitSize()
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') e.currentTarget.blur()
                if (e.key === 'Escape') pick(size, e.currentTarget)
              }}
            />
            <span className={styles.unit} aria-hidden="true">pt</span>
          </span>
          {open && (
            <ul className={styles.scale} ref={list} role="listbox" aria-label={`${def.label} Schriftgrößen`}>
              {SCALE.map((n) => (
                // The pointer down keeps the focus in the field, so a tap picks the size before the blur.
                <li key={n} role="option" aria-selected={n === size} className={styles.scaleItem} onPointerDown={(e) => e.preventDefault()} onClick={() => pick(n, document.activeElement as HTMLInputElement)}>
                  {n}
                </li>
              ))}
            </ul>
          )}
          <button type="button" className={styles.step} aria-label="Schriftgröße erhöhen" disabled={size >= max} onClick={() => setSize(SCALE.find((v) => v > size) ?? max)}>
            <Icon src={add} />
          </button>
        </div>
      </div>
      <label className={`${styles.row} ${styles.action}`}>
        <span className={styles.title}>Farbe</span>
        <span className={styles.control}>
          <span className={styles.colorIcon}>
            <Icon src={fontColor} />
            {/* Covers the underline of the icon, so it shows the current color. */}
            <span className={styles.underline} style={{ background: color }} />
          </span>
        </span>
        <input className={styles.overlay} type="color" aria-label={`${def.label} Farbe`} value={color} onChange={(e) => setValue(`${p}Color`, e.target.value)} />
      </label>
      <CycleRow title="Ausrichtung" label={`${def.label} Ausrichtung`} options={ALIGNMENTS} value={align} onChange={(v) => setValue(`${p}Align`, v)} />
      {def.default.valign && (
        <CycleRow title="Vertikale Ausrichtung" label={`${def.label} vertikale Ausrichtung`} options={V_ALIGNMENTS} value={valign ?? 'top'} onChange={(v) => setValue(`${p}VAlign`, v)} />
      )}
    </div>
  )
}
