import { IconButton } from '../IconButton/IconButton'
import { ImageLabel } from '../ImageLabel/ImageLabel'
import { Stepper } from '../Stepper/Stepper'
import styles from './ImagePicker.module.css'

export type ImagePickerProps = {
  src: string
  /** Describes the photo. Names the tile for a screen reader. */
  alt: string
  /**
   * What selecting does. `checkbox` marks the tile with a check, `stepper` shows a quantity stepper,
   * `favorite` has a heart button instead (the photo itself is not a button then). Default `checkbox`.
   */
  selection?: 'checkbox' | 'stepper' | 'favorite'
  selected?: boolean
  /** Click on the photo (the heart for `favorite`). */
  onSelect?: () => void
  /** `stepper` only, shown while selected. Default 1. */
  quantity?: number
  onQuantityChange?: (quantity: number) => void
  /** Shows the enlarge button at the bottom left (not for `favorite`). */
  onExpand?: () => void
  /** Small label at the bottom right, e.g. "Page 1". Not shown for `favorite` or a selected `stepper`. */
  label?: string
  /** The photo can not be picked. Dims it and shows `excludedLabel`. */
  excluded?: boolean
  excludedLabel?: string
  className?: string
}

/**
 * A photo in a picker grid. Width is 100% and the tile is square, so the grid sets the size (Figma: 169px and 128px).
 * Needs the icons `open_in_full`, `check`, `favorite` and `cancel` in the project's icons.json.
 */
export function ImagePicker({
  src,
  alt,
  selection = 'checkbox',
  selected = false,
  onSelect,
  quantity = 1,
  onQuantityChange,
  onExpand,
  label,
  excluded = false,
  excludedLabel = 'Excluded',
  className,
}: ImagePickerProps) {
  const favorite = selection === 'favorite'
  const stepper = selection === 'stepper' && selected
  const classes = [styles.picker, selected && !favorite && styles.selected, className].filter(Boolean).join(' ')
  const image = <img className={styles.img} src={src} alt={favorite ? alt : ''} />

  return (
    <div className={classes}>
      {favorite ? (
        <div className={styles.photo}>{image}</div>
      ) : (
        <button type="button" className={styles.photo} aria-label={alt} aria-pressed={selected} disabled={excluded} onClick={onSelect}>
          {image}
        </button>
      )}
      {selected && !favorite && <span className={styles.tint} />}
      {excluded && <span className={styles.scrim} />}

      {selected && selection === 'checkbox' && (
        <span className={styles.check} aria-hidden="true">
          <span className="material-symbols-rounded">check</span>
        </span>
      )}
      {stepper && (
        <Stepper className={styles.stepper} aria-label="Quantity" value={quantity} onChange={(q) => onQuantityChange?.(q)} />
      )}
      {favorite && (
        <IconButton
          className={`${styles.overlayButton} ${styles.heart}`}
          size="small"
          aria-label="Favorite"
          aria-pressed={selected}
          onClick={onSelect}
        >
          <span className={`material-symbols-rounded ${selected ? styles.heartOn : 'icon-outlined'}`}>favorite</span>
        </IconButton>
      )}
      {!favorite && onExpand && (
        <IconButton className={`${styles.overlayButton} ${styles.expand}`} size="small" aria-label="Enlarge" onClick={onExpand}>
          <span className="material-symbols-rounded">open_in_full</span>
        </IconButton>
      )}
      {label && !favorite && !stepper && (
        <span className={styles.label}>
          <ImageLabel>{label}</ImageLabel>
        </span>
      )}
      {excluded && (
        <span className={styles.excluded}>
          <span className={`material-symbols-rounded ${styles.excludedIcon}`} aria-hidden="true">cancel</span>
          {excludedLabel}
        </span>
      )}
    </div>
  )
}
