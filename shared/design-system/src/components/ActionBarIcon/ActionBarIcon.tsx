import type { ButtonHTMLAttributes } from 'react'
import styles from './ActionBarIcon.module.css'

// Label per Figma variant ("actionBarIcon"). The icon is the Figma SVG, colored by the text color.
const ITEMS = {
  'add-photos': { label: 'Add photos', icon: styles.addPhotos },
  templates: { label: 'Templates', icon: styles.templates },
  preview: { label: 'Preview', icon: styles.preview },
  more: { label: 'More', icon: styles.more },
} as const

export type ActionBarIconProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'className'> & {
  variant: keyof typeof ITEMS
  /** Replaces the Figma label. */
  label?: string
  className?: string
}

/** One action of the `ActionBar`. Pressed = `:active`, focused = `:focus-visible`. Figma defines no hover or disabled state. */
export function ActionBarIcon({ variant, label, className, ...rest }: ActionBarIconProps) {
  const item = ITEMS[variant]
  return (
    <button type="button" className={[styles.item, className].filter(Boolean).join(' ')} {...rest}>
      <span className={`${styles.icon} ${item.icon}`} aria-hidden="true" />
      <span className={styles.label}>{label ?? item.label}</span>
    </button>
  )
}
