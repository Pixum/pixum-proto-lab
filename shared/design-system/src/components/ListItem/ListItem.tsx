import type { ButtonHTMLAttributes, ReactNode } from 'react'
import styles from './ListItem.module.css'

export type ListItemProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children' | 'title'> & {
  title: string
  description?: string
  /** An extra line under the text, e.g. a price. */
  detail?: string
  /** The icon glyph, shown in a 40px tile. */
  icon?: ReactNode
  selected?: boolean
  className?: string
}

/** Needs the icon `check` in the project's icons.json. */
export function ListItem({ title, description, detail, icon, selected = false, className, ...rest }: ListItemProps) {
  const classes = [styles.item, selected && styles.selected, className].filter(Boolean).join(' ')

  return (
    <button type="button" className={classes} aria-current={selected ? 'true' : undefined} {...rest}>
      {icon && (
        <span className={styles.icon} aria-hidden="true">
          {icon}
        </span>
      )}
      <span className={styles.body}>
        <span className={styles.text}>
          <span className={styles.title}>{title}</span>
          {description && <span className={styles.meta}>{description}</span>}
        </span>
        {detail && <span className={styles.meta}>{detail}</span>}
      </span>
      {/* The column stays when nothing is selected, so the text does not move */}
      <span className={styles.check} aria-hidden="true">
        {selected && <span className="material-symbols-rounded">check</span>}
      </span>
    </button>
  )
}
