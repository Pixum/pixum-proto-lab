import type { InputHTMLAttributes } from 'react'
import { Flag } from '../Flag/Flag'
import styles from './SingleChoiceItem.module.css'

export type SingleChoiceItemProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'className' | 'children' | 'size' | 'title'> & {
  title: string
  description?: string
  /** An extra line under the description, e.g. a price. */
  detail?: string
  /** A small badge next to the title, e.g. "recommended". */
  flag?: string
  className?: string
}

/**
 * One choice of a group: items with the same `name` form a radio group, and the arrow keys move between them.
 * Selecting only marks the choice. Confirming it (a button elsewhere) is up to the screen.
 */
export function SingleChoiceItem({ title, description, detail, flag, className, ...rest }: SingleChoiceItemProps) {
  return (
    <label className={[styles.item, className].filter(Boolean).join(' ')}>
      <input {...rest} type="radio" className={styles.input} />
      <span className={styles.body}>
        <span className={styles.text}>
          <span className={styles.headline}>
            <span className={styles.title}>{title}</span>
            {flag && <Flag>{flag}</Flag>}
          </span>
          {description && <span className={styles.meta}>{description}</span>}
        </span>
        {detail && <span className={styles.meta}>{detail}</span>}
      </span>
    </label>
  )
}
