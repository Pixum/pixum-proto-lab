import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react'
import { Flag } from '../Flag/Flag'
import styles from './ProductTile.module.css'

type Content = { image: string; flag?: string; className?: string }
type Variant =
  // Image with a pill at the bottom. The flag is blue.
  | { variant?: 'big'; label: string; title?: undefined; description?: undefined }
  // Square image with a title (and optional description) below. The flag is yellow.
  | { variant: 'small'; title: string; description?: string; label?: undefined }

type ButtonAttrs = Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof Content | keyof Variant | 'children'> & { href?: undefined }
type AnchorAttrs = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof Content | keyof Variant | 'children'> & { href: string }

// The whole tile is the click target: an <a> with an href, otherwise a <button>.
// The "pill" of the big tile is therefore not a Button (a button inside a link is invalid HTML).
export type ProductTileProps = Content & Variant & (ButtonAttrs | AnchorAttrs)

export function ProductTile(props: ProductTileProps) {
  const { variant = 'big', image, flag, label, title, description, className, ...rest } = props
  const classes = [styles.tile, styles[variant], className].filter(Boolean).join(' ')

  // The image is decorative: the label or title names the tile.
  const content = (
    <>
      <img className={styles.image} src={image} alt="" />
      {flag && (
        <Flag state={variant === 'big' ? 'primary' : 'secondary'} className={styles.flag}>
          {flag}
        </Flag>
      )}
      {variant === 'big' ? (
        <span className={styles.pill}>{label}</span>
      ) : (
        <span className={styles.text}>
          <span className={styles.title}>{title}</span>
          {description && <span className={styles.description}>{description}</span>}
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
  return (
    <button type="button" className={classes} {...(rest as ButtonAttrs)}>
      {content}
    </button>
  )
}
