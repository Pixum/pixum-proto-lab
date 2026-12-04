import type { ReactNode } from 'react'
import styles from './Flag.module.css'

export type FlagProps = {
  /** Figma: Primary is blue ("recommended"), Secondary is yellow ("new"). */
  state?: 'primary' | 'secondary'
  children: ReactNode
  className?: string
}

/** A small badge, e.g. "recommended" or "new". */
export function Flag({ state = 'primary', children, className }: FlagProps) {
  return <span className={[styles.flag, styles[state], className].filter(Boolean).join(' ')}>{children}</span>
}
