import type { ReactNode } from 'react'
import styles from './Bottombar.module.css'

export type BottombarProps = {
  /** A `Tabbar`. */
  children: ReactNode
  className?: string
}

/** The bar at the bottom of a screen: translucent white with a hairline above. Placing it (fixed, sticky) is up to the screen. */
export function Bottombar({ children, className }: BottombarProps) {
  return <div className={[styles.bottombar, className].filter(Boolean).join(' ')}>{children}</div>
}
