import type { CSSProperties } from 'react'
import { contrastRatio } from '../../../../variables/contrast'
import check from './icons/swatch-check.svg'
import colorpicker from './icons/swatch-colorpicker.svg'
import { Variable } from './Variable'
import styles from './BackgroundTab.module.css'

// The page background colors from Figma, in order.
const COLORS = ['#ffffff', '#000000', '#d6edfc', '#f4dbdf', '#bac9d8', '#638aa6', '#fefdc1', '#c5f7cb', '#fff3e2', '#e7d8b3', '#c0ab79']

const mask = (src: string): CSSProperties => ({ WebkitMaskImage: `url("${src}")`, maskImage: `url("${src}")` })

// The page background color, from the swatches or the native color picker.
export function BackgroundTab({ background, onChange }: { background: string; onChange: (color: string) => void }) {
  return (
    <Variable label="Hintergrundfarbe" value={background.toUpperCase()}>
    <div className={styles.swatches} role="radiogroup" aria-label="Hintergrundfarbe">
      {/* The native color input sits invisibly on top of the picker swatch. */}
      <label className={`${styles.swatch} ${styles.picker}`}>
        <span className={styles.icon} style={mask(colorpicker)} aria-hidden="true" />
        <input className={styles.input} type="color" aria-label="Farbe wählen" value={background} onChange={(e) => onChange(e.target.value)} />
      </label>
      {COLORS.map((c) => {
        const selected = c === background.toLowerCase()
        return (
          <button
            key={c}
            type="button"
            role="radio"
            aria-checked={selected}
            aria-label={c}
            className={`${styles.swatch} ${selected ? styles.selected : ''}`}
            style={{ background: c }}
            onClick={() => onChange(c)}
          >
            {selected && <span className={`${styles.icon} ${contrastRatio('#000000', c) >= contrastRatio('#ffffff', c) ? styles.checkDark : styles.checkLight}`} style={mask(check)} aria-hidden="true" />}
          </button>
        )
      })}
    </div>
    </Variable>
  )
}
