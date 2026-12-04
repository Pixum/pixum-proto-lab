import styles from './ImageLabel.module.css'

export type ImageLabelProps = {
  /** The label text, e.g. "Page 1". It is cut off with an ellipsis when too long (the label is at most 85px wide). */
  children: string
  className?: string
}

/** A small label with a check, laid over an image. Needs the icon `check_circle` in the project's icons.json. */
export function ImageLabel({ children, className }: ImageLabelProps) {
  return (
    <span className={[styles.label, className].filter(Boolean).join(' ')}>
      <span className={`material-symbols-rounded ${styles.icon}`} aria-hidden="true">check_circle</span>
      <span className={styles.text}>{children}</span>
    </span>
  )
}
