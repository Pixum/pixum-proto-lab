import type { ButtonHTMLAttributes, ReactNode } from 'react'
import styles from './IconButton.module.css'

// No `disabled`: Figma defines no disabled state for the icon button.
export type IconButtonProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'children' | 'className' | 'disabled' | 'aria-label'
> & {
  /** An icon-only button has no visible text, so the accessible name is required. */
  'aria-label': string
  /** The icon, e.g. <span className="material-symbols-rounded">close</span> */
  children: ReactNode
  size?: 'large' | 'medium' | 'small'
  bordered?: boolean
  className?: string
}

export function IconButton({ size = 'large', bordered = true, className, children, ...rest }: IconButtonProps) {
  const classes = [styles.button, styles[size], bordered ? styles.bordered : styles.borderless, className]
    .filter(Boolean)
    .join(' ')

  return (
    <button type="button" className={classes} {...rest}>
      <span className={styles.circle}>
        <span className={styles.icon} aria-hidden="true">
          {children}
        </span>
      </span>
    </button>
  )
}
