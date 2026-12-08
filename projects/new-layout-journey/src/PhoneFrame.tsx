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
          <span className={styles.indicators} style={{ WebkitMaskImage: `url("${statusIcons}")`, maskImage: `url("${statusIcons}")` }} />
        </div>
        {children}
      </div>
    </div>
  )
}
