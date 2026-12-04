import type { ButtonHTMLAttributes } from 'react'
import styles from './SelectionPreview.module.css'

export type SelectionPreviewProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'children' | 'className' | 'aria-label'
> & {
  /** The whole preview is a button with only an edit icon as content, so the accessible name is required. */
  'aria-label': string
  /** Image of the front thumbnail. Images come from the project. */
  front: string
  /** Image of a second thumbnail behind the first one. Set it when several photos are selected. */
  back?: string
  className?: string
}

/** Thumbnail of the selected photos with an edit icon. Needs the icon `edit`. */
export function SelectionPreview({ front, back, className, ...rest }: SelectionPreviewProps) {
  return (
    <button
      type="button"
      className={[styles.preview, back ? styles.multiple : styles.single, className].filter(Boolean).join(' ')}
      {...rest}
    >
      {back && (
        <span className={`${styles.thumb} ${styles.back}`}>
          <img className={styles.image} src={back} alt="" />
        </span>
      )}
      <span className={`${styles.thumb} ${styles.front}`}>
        <img className={styles.image} src={front} alt="" />
        <span className={`material-symbols-rounded ${styles.edit}`} aria-hidden="true">
          edit
        </span>
      </span>
    </button>
  )
}
