import type { ButtonHTMLAttributes } from 'react'
import styles from './BottomBarIcon.module.css'

// Icon and label per Figma variant. Figma labels the blog and inspo variants both "News".
const ITEMS = {
  shop: { icon: 'storefront', label: 'Shop' },
  home: { icon: 'home', label: 'Products' },
  projects: { icon: 'perm_media', label: 'Projects' },
  cart: { icon: 'shopping_cart', label: 'Cart' },
  blog: { icon: 'mail', label: 'News' },
  inspo: { icon: 'emoji_objects', label: 'News' },
} as const

export type BottomBarIconProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'children' | 'className' | 'aria-current'
> & {
  variant: keyof typeof ITEMS
  /** The current page: blue label and filled icon. */
  active?: boolean
  /** Replaces the Figma label. */
  label?: string
  className?: string
}

/** One item of the bottom navigation. Needs the icons `storefront`, `home`, `perm_media`, `shopping_cart`, `mail` and `emoji_objects`. */
export function BottomBarIcon({ variant, active = false, label, className, ...rest }: BottomBarIconProps) {
  const item = ITEMS[variant]
  return (
    <button
      type="button"
      className={[styles.item, active && styles.active, className].filter(Boolean).join(' ')}
      aria-current={active ? 'page' : undefined}
      {...rest}
    >
      <span className={`material-symbols-rounded${active ? '' : ' icon-outlined'}`} aria-hidden="true">
        {item.icon}
      </span>
      <span className={styles.label}>{label ?? item.label}</span>
    </button>
  )
}
