import styles from './ToolbarZoom.module.css'

export type ToolbarZoomProps = {
  onZoomIn: () => void
  onZoomOut: () => void
  /** Dimmed to 30% and not tappable, e.g. at the maximum zoom. */
  zoomInDisabled?: boolean
  /** Dimmed to 30% and not tappable, e.g. at the minimum zoom. */
  zoomOutDisabled?: boolean
  className?: string
}

/**
 * Floating contextual toolbar with the zoom buttons (plus above minus), from the Figma "toolbar-zoo".
 * Pressed = `:active`, focused = `:focus-visible`. Figma defines no hover state; the dimmed (disabled) state is shown on the plus button only.
 * Position it with the container.
 */
export function ToolbarZoom({ onZoomIn, onZoomOut, zoomInDisabled, zoomOutDisabled, className }: ToolbarZoomProps) {
  return (
    <div role="toolbar" aria-label="Zoom" aria-orientation="vertical" className={[styles.toolbar, className].filter(Boolean).join(' ')}>
      <button type="button" className={styles.button} aria-label="Zoom in" disabled={zoomInDisabled} onClick={onZoomIn}>
        <span className={`${styles.icon} ${styles.add}`} aria-hidden="true" />
      </button>
      <button type="button" className={styles.button} aria-label="Zoom out" disabled={zoomOutDisabled} onClick={onZoomOut}>
        <span className={`${styles.icon} ${styles.remove}`} aria-hidden="true" />
      </button>
    </div>
  )
}
