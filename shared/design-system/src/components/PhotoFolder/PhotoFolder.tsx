import type { ButtonHTMLAttributes } from 'react'
import { FolderThumbnail } from '../FolderThumbnail/FolderThumbnail'
import styles from './PhotoFolder.module.css'

export type PhotoFolderProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'className' | 'title' | 'type'> & {
  /** The cover photo. */
  src: string
  title?: string
  subtitle?: string
  /** default: square, text on the left. highlight: round, text centered. */
  variant?: 'default' | 'highlight'
  className?: string
}

/** A folder of photos, e.g. an album on the device. A button, width is 100% (Figma: 172px default, 136px highlight). */
export function PhotoFolder({ src, title, subtitle, variant = 'default', className, ...rest }: PhotoFolderProps) {
  return (
    <button type="button" className={[styles.folder, variant === 'highlight' && styles.highlight, className].filter(Boolean).join(' ')} {...rest}>
      <FolderThumbnail src={src} shape={variant === 'highlight' ? 'round' : 'square'} />
      {(title || subtitle) && (
        <span className={styles.text}>
          {title && <span className={styles.title}>{title}</span>}
          {subtitle && <span className={styles.subtitle}>{subtitle}</span>}
        </span>
      )}
    </button>
  )
}
