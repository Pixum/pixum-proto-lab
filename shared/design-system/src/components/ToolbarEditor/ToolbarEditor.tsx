import { useEffect, useLayoutEffect, useRef, useState, type HTMLAttributes } from 'react'
import styles from './ToolbarEditor.module.css'

export type ToolbarEditorStyle = 'headline' | 'body' | 'caption'

// Figma shows exactly these three text styles.
const STYLES: { value: ToolbarEditorStyle; label: string }[] = [
  { value: 'headline', label: 'Headline' },
  { value: 'body', label: 'Body' },
  { value: 'caption', label: 'Caption' },
]

export type ToolbarEditorProps = Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className' | 'role' | 'onChange'> & {
  /** Without it the edit button is left out, so only delete is shown (e.g. for a clipart). */
  onEdit?: () => void
  onDelete: () => void
  className?: string
} & (
    | {
        /** Text toolbar: the selected text style, shown in the style view. */
        value: ToolbarEditorStyle
        onChange: (value: ToolbarEditorStyle) => void
      }
    // Without a style, only edit and delete are shown (for images).
    | { value?: never; onChange?: never }
  )

/**
 * Floating contextual toolbar for the selected element, from the Figma "toolbar-editor": text style, edit, delete.
 * The text style button morphs the pill into a segmented control (back arrow + Headline, Body, Caption).
 * Pressed = `:active`, focused = `:focus-visible`. Figma defines no hover or disabled state. Position it with the container.
 */
export function ToolbarEditor({ value, onChange, onEdit, onDelete, className, style, ...rest }: ToolbarEditorProps) {
  const withStyles = value !== undefined && onChange !== undefined
  const [picked, setView] = useState<'actions' | 'styles'>('actions')
  // Without text styles there is only the actions view, whatever was picked before (e.g. text toolbar on its styles view, then an image is selected).
  const view = withStyles ? picked : 'actions'
  useEffect(() => {
    if (!withStyles) setView('actions')
  }, [withStyles])
  const actions = useRef<HTMLDivElement>(null)
  const choices = useRef<HTMLDivElement>(null)
  // The pill is as wide as the visible view; the width is animated between the two.
  const [width, setWidth] = useState<number>()
  useLayoutEffect(() => {
    setWidth((view === 'actions' ? actions : choices).current!.offsetWidth)
  }, [view, withStyles])

  return (
    <div role="toolbar" aria-label={withStyles ? 'Text' : 'Image'} className={[styles.toolbar, className].filter(Boolean).join(' ')} style={{ ...style, width }} {...rest}>
      <div ref={actions} className={`${styles.view} ${view === 'actions' ? '' : styles.hidden}`} inert={view !== 'actions'}>
        {withStyles && (
          <button type="button" className={styles.button} aria-label="Text style" onClick={() => setView('styles')}>
            <span className={`${styles.icon} ${styles.fontFamily}`} aria-hidden="true" />
          </button>
        )}
        {onEdit && (
          <button type="button" className={styles.button} aria-label="Edit" onClick={onEdit}>
            <span className={`${styles.icon} ${styles.edit}`} aria-hidden="true" />
          </button>
        )}
        <button type="button" className={styles.button} aria-label="Delete" onClick={onDelete}>
          <span className={`${styles.icon} ${styles.delete}`} aria-hidden="true" />
        </button>
      </div>
      {withStyles && (
      <div ref={choices} className={`${styles.view} ${view === 'styles' ? '' : styles.hidden}`} inert={view !== 'styles'}>
        <button type="button" className={styles.button} aria-label="Back" onClick={() => setView('actions')}>
          <span className="material-symbols-rounded" aria-hidden="true">
            arrow_back
          </span>
        </button>
        <div role="radiogroup" aria-label="Text style" className={styles.chips}>
          {STYLES.map((s) => (
            <button
              key={s.value}
              type="button"
              role="radio"
              aria-checked={s.value === value}
              className={`${styles.chip} ${s.value === value ? styles.selected : ''}`}
              onClick={() => onChange(s.value)}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>
      )}
    </div>
  )
}
