import { IconButton } from '../IconButton/IconButton'
import styles from './Toast.module.css'

export type ToastProps = {
  variant?: 'neutral' | 'success' | 'error'
  title: string
  description?: string
  /** Shows the variant's icon. Default true. */
  icon?: boolean
  /** A text button under the description. */
  action?: { label: string; onClick: () => void }
  /** Shows the close button. */
  onClose?: () => void
  className?: string
}

// Neutral and success are announced politely, an error right away.
const ICONS = { neutral: 'info', success: 'check_circle', error: 'block' } as const

/**
 * The look of a toast only. Placing it (floating) and removing it after a while is up to the screen.
 * Needs the icons `info`, `check_circle`, `block` and `close` in the project's icons.json.
 */
export function Toast({ variant = 'neutral', title, description, icon = true, action, onClose, className }: ToastProps) {
  return (
    <div
      role={variant === 'error' ? 'alert' : 'status'}
      className={[styles.toast, styles[variant], className].filter(Boolean).join(' ')}
    >
      {icon && (
        <span className={styles.icon} aria-hidden="true">
          <span className={`material-symbols-rounded ${variant === 'success' ? '' : 'icon-outlined'}`}>{ICONS[variant]}</span>
        </span>
      )}
      <span className={styles.content}>
        <span className={styles.title}>{title}</span>
        {description && <span className={styles.description}>{description}</span>}
        {action && (
          <button type="button" className={styles.action} onClick={action.onClick}>
            {action.label}
          </button>
        )}
      </span>
      {onClose && (
        <>
          {/* Keeps the text clear of the close button, which is placed in the corner */}
          <span className={styles.spacer} aria-hidden="true" />
          <IconButton aria-label="Close" size="small" bordered={false} className={styles.close} onClick={onClose}>
            <span className="material-symbols-rounded">close</span>
          </IconButton>
        </>
      )}
    </div>
  )
}
