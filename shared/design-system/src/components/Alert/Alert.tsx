import { useId } from 'react'
import styles from './Alert.module.css'

type AlertAction = { label: string; onClick: () => void }

export type AlertProps = {
  title: string
  description?: string
  primaryAction: AlertAction
  secondaryAction?: AlertAction
  className?: string
}

/** The look of an alert only. Centering it over a scrim and trapping focus is up to the screen. Figma: 270px wide. */
export function Alert({ title, description, primaryAction, secondaryAction, className }: AlertProps) {
  const titleId = useId()
  const descriptionId = useId()

  return (
    <div
      role="alertdialog"
      aria-modal="true"
      aria-labelledby={titleId}
      aria-describedby={description ? descriptionId : undefined}
      className={[styles.alert, className].filter(Boolean).join(' ')}
    >
      <div className={styles.text}>
        <h2 id={titleId} className={styles.title}>{title}</h2>
        {description && <p id={descriptionId} className={styles.description}>{description}</p>}
      </div>
      <div className={styles.actions}>
        {secondaryAction && (
          <button type="button" className={`${styles.action} ${styles.secondary}`} onClick={secondaryAction.onClick}>
            {secondaryAction.label}
          </button>
        )}
        <button type="button" className={`${styles.action} ${styles.primary}`} onClick={primaryAction.onClick}>
          {primaryAction.label}
        </button>
      </div>
    </div>
  )
}
