import styles from './ActionSheet.module.css'

export type ActionSheetProps = {
  /** Accessible name of the sheet. */
  'aria-label': string
  options: { label: string; onClick: () => void }[]
  onCancel: () => void
  cancelLabel?: string
  className?: string
}

/** The look of an action sheet only. Placing it at the bottom over a scrim is up to the screen. Figma: 360px wide. */
export function ActionSheet({ options, onCancel, cancelLabel = 'Cancel', className, ...rest }: ActionSheetProps) {
  return (
    <div role="dialog" aria-modal="true" className={[styles.sheet, className].filter(Boolean).join(' ')} {...rest}>
      <div className={styles.options}>
        {options.map((option, i) => (
          // Labels need not be unique, and the list does not reorder
          <button key={i} type="button" className={styles.item} onClick={option.onClick}>
            {option.label}
          </button>
        ))}
      </div>
      <button type="button" className={`${styles.item} ${styles.cancel}`} onClick={onCancel}>
        {cancelLabel}
      </button>
    </div>
  )
}
