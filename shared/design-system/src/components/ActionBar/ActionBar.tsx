import type { ReactNode } from 'react'
import styles from './ActionBar.module.css'

export type ActionBarProps = {
  /** `ActionBarIcon`s. */
  children: ReactNode
  className?: string
}

/** The pill with the editing actions below the navbar of the project builder. Width is 100%, so the container sets it (Figma: 288px). */
export function ActionBar({ children, className }: ActionBarProps) {
  return (
    <div className={[styles.actionBar, className].filter(Boolean).join(' ')} role="toolbar">
      {children}
    </div>
  )
}
