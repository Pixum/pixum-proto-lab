import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import styles from './List.module.css'

export type ListProps = {
  children: ReactNode
  /** `error` is the red variant, used for destructive actions. */
  tone?: 'default' | 'error'
  className?: string
}

/** The rounded background that groups rows. Rows are separated by a divider. */
export function List({ children, tone = 'default', className }: ListProps) {
  return <div className={[styles.list, tone === 'error' && styles.error, className].filter(Boolean).join(' ')}>{children}</div>
}

type Content = {
  title: string
  description?: string
  /** The icon glyph, e.g. <span className="material-symbols-rounded">settings</span>. It is shown in a 40px tile. */
  icon?: ReactNode
  className?: string
}
type ButtonAttrs = Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof Content | 'children'> & { href?: undefined }
type AnchorAttrs = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof Content | 'children'> & { href: string }

// A clickable row (link or button) can show a chevron. A row with a control (e.g. a Switch) is not clickable itself,
// because a control inside a link or button is invalid HTML.
type Clickable = (ButtonAttrs | AnchorAttrs) & { chevron?: boolean; trailing?: undefined }
type WithTrailing = { trailing?: ReactNode; chevron?: undefined; href?: undefined; onClick?: undefined }

export type ListRowProps = Content & (Clickable | WithTrailing)

/** Needs the icon `chevron_right` in the project's icons.json when `chevron` is set. */
export function ListRow(props: ListRowProps) {
  const { title, description, icon, chevron, trailing, className, ...rest } = props
  const classes = [styles.row, className].filter(Boolean).join(' ')

  const content = (
    <>
      {icon && (
        <span className={styles.icon} aria-hidden="true">
          {icon}
        </span>
      )}
      <span className={styles.content}>
        <span className={styles.title}>{title}</span>
        {description && <span className={styles.description}>{description}</span>}
      </span>
      {trailing && <span className={styles.trailing}>{trailing}</span>}
      {chevron && (
        <span className={styles.chevron} aria-hidden="true">
          <span className="material-symbols-rounded">chevron_right</span>
        </span>
      )}
    </>
  )

  if ('href' in rest && rest.href !== undefined) {
    return (
      <a className={classes} {...(rest as AnchorAttrs)}>
        {content}
      </a>
    )
  }
  if ('onClick' in rest && rest.onClick) {
    return (
      <button type="button" className={classes} {...(rest as ButtonAttrs)}>
        {content}
      </button>
    )
  }
  return <div className={classes}>{content}</div>
}
