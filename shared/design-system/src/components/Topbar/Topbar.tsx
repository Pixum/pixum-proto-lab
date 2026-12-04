import type { ReactNode } from 'react'
import styles from './Topbar.module.css'

export type TopbarProps = {
  /** A `Navbar`. */
  children: ReactNode
  className?: string
}

/** The bar at the top of a screen: it fades from white to transparent. Placing it (fixed, sticky) is up to the screen. */
export function Topbar({ children, className }: TopbarProps) {
  return <header className={[styles.topbar, className].filter(Boolean).join(' ')}>{children}</header>
}
