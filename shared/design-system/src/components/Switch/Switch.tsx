import type { InputHTMLAttributes } from 'react'
import styles from './Switch.module.css'

// No `disabled`: Figma defines no disabled state. No visible label either: Figma shows the switch alone.
export type SwitchProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'type' | 'role' | 'className' | 'children' | 'disabled' | 'size' | 'aria-label'
> & {
  /** The switch has no visible text, so the accessible name is required. */
  'aria-label': string
  className?: string
}

export function Switch({ className, ...rest }: SwitchProps) {
  return (
    <label className={[styles.switch, className].filter(Boolean).join(' ')}>
      <input {...rest} type="checkbox" role="switch" className={styles.input} />
      <span className={styles.track} />
    </label>
  )
}
