import type { ReactNode } from 'react'
import { IconButton } from '../IconButton/IconButton'
import styles from './InlineTip.module.css'

export type InlineTipProps = {
  theme?: 'default' | 'highlight' | 'success'
  title: string
  description?: string
  /** Replaces the default icon (a card glyph). It is colored by the theme and shown 32px wide. Pass `null` for no icon. */
  icon?: ReactNode
  /** A text button under the description. */
  action?: { label: string; onClick: () => void }
  /** Shows the close button. */
  onClose?: () => void
  className?: string
}

/** A tip shown inside the page flow, for example above a form or an editor. Needs the icon `close` in the project's icons.json. */
export function InlineTip({ theme = 'default', title, description, icon, action, onClose, className }: InlineTipProps) {
  return (
    <div role="note" className={[styles.tip, styles[theme], className].filter(Boolean).join(' ')}>
      <div className={styles.main}>
        {icon !== null && (
          <span className={styles.icon} aria-hidden="true">
            {icon ?? <span className={styles.glyph} />}
          </span>
        )}
        <span className={styles.text}>
          <span className={styles.title}>{title}</span>
          {description && <span className={styles.description}>{description}</span>}
          {action && (
            <button type="button" className={styles.action} onClick={action.onClick}>
              {action.label}
            </button>
          )}
        </span>
      </div>
      {onClose && (
        <IconButton aria-label="Close" size="small" bordered={false} className={styles.close} onClick={onClose}>
          <span className="material-symbols-rounded">close</span>
        </IconButton>
      )}
    </div>
  )
}
