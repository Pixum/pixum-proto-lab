import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import styles from './Button.module.css'

type Content = { children: ReactNode; className?: string }
type ButtonAttrs = Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof Content> & { href?: undefined }
type AnchorAttrs = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof Content>

// Only the combinations that exist in Figma are allowed.
type Shape =
  | { size?: 'medium'; variant?: 'primary' | 'secondary' | 'tertiary'; iconLeft?: ReactNode; iconRight?: ReactNode }
  // Always shows the cart icon. Figma: use only for "Add to cart".
  | { size?: 'medium'; variant: 'highlighted' }
  | { size: 'large'; variant?: 'primary' | 'secondary' }
  | { size: 'link'; variant?: 'primary' }

// A link-size button with an href renders as <a>, otherwise as <button>.
export type ButtonProps = Content &
  ((Shape & ButtonAttrs) | (Extract<Shape, { size: 'link' }> & AnchorAttrs & { href: string }))

export function Button(props: ButtonProps) {
  const { size = 'medium', variant = 'primary', iconLeft, iconRight, className, children, ...rest } = props as ButtonProps & {
    iconLeft?: ReactNode
    iconRight?: ReactNode
  }

  const hasIconLeft = variant === 'highlighted' || Boolean(iconLeft)
  const hasIconRight = Boolean(iconRight)
  const classes = [
    styles.button,
    size === 'link' ? styles.link : `${styles[size]} ${styles[variant]}`,
    hasIconLeft && styles.hasIconLeft,
    hasIconRight && styles.hasIconRight,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  const content = (
    <>
      {variant === 'highlighted' ? (
        <span className={styles.cart} aria-hidden="true" />
      ) : (
        iconLeft && (
          <span className={styles.icon} aria-hidden="true">
            {iconLeft}
          </span>
        )
      )}
      {children}
      {iconRight && (
        <span className={styles.icon} aria-hidden="true">
          {iconRight}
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
