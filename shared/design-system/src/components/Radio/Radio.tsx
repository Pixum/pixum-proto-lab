import type { InputHTMLAttributes, ReactNode } from 'react'
import styles from './Radio.module.css'

// No `disabled`: Figma defines no disabled state for the radio.
type NativeAttrs = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'type' | 'className' | 'children' | 'disabled' | 'size' | 'aria-label'
>

// Radios with the same `name` form a group. Use `checked` + `onChange`, or `defaultChecked`.
export type RadioProps = NativeAttrs & { className?: string } & (
    | { label: ReactNode; 'aria-label'?: string }
    // Without a visible label the accessible name is required.
    | { label?: undefined; 'aria-label': string }
  )

export function Radio({ label, className, ...rest }: RadioProps) {
  const classes = [styles.radio, label === undefined && styles.iconOnly, className].filter(Boolean).join(' ')

  return (
    <label className={classes}>
      <input {...rest} type="radio" className={styles.input} />
      <span className={styles.ring} />
      {label !== undefined && label}
    </label>
  )
}
