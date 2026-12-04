import type { ReactNode } from 'react'
import styles from './FolderThumbnail.module.css'

export type FolderThumbnailProps = {
  src: string
  /** Decorative by default, because a folder name usually sits next to it. */
  alt?: string
  shape?: 'square' | 'round'
  /** Dims the photo and shows this on top, e.g. "+21" for the photos that are not shown. Round only in Figma. */
  more?: string
  /** Bottom left, e.g. a camera icon. Square only in Figma. */
  icon?: ReactNode
  className?: string
}

/** A folder's cover photo. Width is 100% and it is square, so the container sets the size (Figma: 172px square, 136px round). */
export function FolderThumbnail({ src, alt = '', shape = 'square', more, icon, className }: FolderThumbnailProps) {
  return (
    <div className={[styles.thumbnail, styles[shape], className].filter(Boolean).join(' ')}>
      <img className={styles.img} src={src} alt={alt} />
      {more && (
        <>
          <span className={styles.scrim} />
          <span className={styles.more}>{more}</span>
        </>
      )}
      {icon && <span className={styles.icon}>{icon}</span>}
    </div>
  )
}
