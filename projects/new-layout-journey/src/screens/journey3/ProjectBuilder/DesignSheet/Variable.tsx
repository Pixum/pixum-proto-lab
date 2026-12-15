import type { ReactNode } from 'react'
import styles from './DesignSheet.module.css'

// One setting on the three Design tabs: a label (with its current value and an optional action at the end) above a control.
export function Variable({ label, small = false, value, action, children }: { label: string; small?: boolean; value?: string; action?: ReactNode; children: ReactNode }) {
  return (
    <div className={styles.variable}>
      <div className={styles.labelRow}>
        <span className={small ? styles.labelSmall : styles.label}>{label}</span>
        {value && <span className={styles.value}>{value}</span>}
        {action}
      </div>
      {children}
    </div>
  )
}
