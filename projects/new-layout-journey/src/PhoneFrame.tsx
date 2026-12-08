import type { ReactNode } from 'react'
import styles from './PhoneFrame.module.css'
import statusIcons from './assets/status-icons.svg'

export function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className={styles.stage}>
      <div className={styles.frame}>
        <div className={styles.statusBar} aria-hidden="true">
          <span className={styles.time}>9:41</span>
          <span className={styles.island} />
          <img className={styles.indicators} src={statusIcons} width={78.4} height={13} alt="" />
        </div>
        {children}
      </div>
    </div>
  )
}
