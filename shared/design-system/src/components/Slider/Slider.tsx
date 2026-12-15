import type { CSSProperties, InputHTMLAttributes } from 'react'
import styles from './Slider.module.css'

export type SliderOption = {
  value: string
  /** Accessible name of this step, read out as the slider's value. */
  label: string
}

export type SliderProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'value' | 'type' | 'min' | 'max' | 'step' | 'className' | 'aria-label' | 'children'> & {
  'aria-label': string
  /** The steps, from low to high. The knob snaps to them and each one gets a tick. */
  options: SliderOption[]
  /** `value` of the selected option */
  value: string
  onChange: (value: string) => void
  className?: string
}

/**
 * Choose one of a few steps on a track, from the Figma "Sliders": track, fill up to the knob, one tick per step.
 * A native range input sits invisibly on top, so drag, tap and the arrow keys work. Figma defines only the default look: no pressed, hover or disabled.
 */
export function Slider({ options, value, onChange, className, ...rest }: SliderProps) {
  const last = options.length - 1
  const index = Math.max(0, options.findIndex((o) => o.value === value))
  const p = last > 0 ? index / last : 0

  return (
    <div className={[styles.slider, className].filter(Boolean).join(' ')} style={{ '--p': p } as CSSProperties}>
      <span className={styles.track} aria-hidden="true" />
      <span className={styles.fill} aria-hidden="true" />
      <span className={styles.ticks} aria-hidden="true">
        {options.map((o, i) => (
          <span key={o.value} className={styles.tick} style={{ left: `calc(var(--knob) / 2 + (100% - var(--knob)) * ${last > 0 ? i / last : 0})` }} />
        ))}
      </span>
      <span className={styles.knob} aria-hidden="true" />
      <input
        className={styles.input}
        type="range"
        min={0}
        max={last}
        step={1}
        value={index}
        aria-valuetext={options[index]?.label}
        onChange={(e) => onChange(options[Number(e.target.value)].value)}
        {...rest}
      />
    </div>
  )
}
