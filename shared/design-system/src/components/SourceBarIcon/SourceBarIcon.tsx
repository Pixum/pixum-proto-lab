import type { ButtonHTMLAttributes } from 'react'
import dropbox from '../../icons/dropbox.svg'
import googlePhotos from '../../icons/google-photos.svg'
import iosGallery from '../../icons/ios-gallery.svg'
import onedrive from '../../icons/onedrive.svg'
import styles from './SourceBarIcon.module.css'

type Item = { label: string; symbol: string; image?: undefined } | { label: string; image: string; symbol?: undefined }

// Brand icons are colored images. The others are Material Symbols and follow the text color.
const ITEMS = {
  project: { label: 'Project', symbol: 'perm_media' },
  'ios-gallery': { label: 'Gallery', image: iosGallery },
  'an-gallery': { label: 'Gallery', symbol: 'photo_library' },
  google: { label: 'Photos', image: googlePhotos },
  onedrive: { label: 'OneDrive', image: onedrive },
  dropbox: { label: 'Dropbox', image: dropbox },
  add: { label: 'Sources', symbol: 'add' },
} satisfies Record<string, Item>

export type SourceVariant = keyof typeof ITEMS

export type SourceBarIconProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'children' | 'className' | 'aria-current'
> & {
  variant: SourceVariant
  /** The selected source: blue label and a blue line below. */
  active?: boolean
  className?: string
}

/** One photo source. Needs the icons `perm_media`, `photo_library` and `add`. */
export function SourceBarIcon({ variant, active = false, className, ...rest }: SourceBarIconProps) {
  const item: Item = ITEMS[variant]
  return (
    <button
      type="button"
      className={[styles.item, active && styles.active, className].filter(Boolean).join(' ')}
      aria-current={active ? 'true' : undefined}
      {...rest}
    >
      {item.image ? (
        <img className={styles.image} src={item.image} width={24} height={24} alt="" />
      ) : (
        <span className="material-symbols-rounded" aria-hidden="true">
          {item.symbol}
        </span>
      )}
      <span>{item.label}</span>
    </button>
  )
}
