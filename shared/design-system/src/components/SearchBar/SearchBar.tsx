import { useRef, type InputHTMLAttributes } from 'react'
import { IconButton } from '../IconButton/IconButton'
import styles from './SearchBar.module.css'

export type SearchBarProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'value' | 'onChange' | 'type' | 'className' | 'size'
> & {
  value: string
  onChange: (value: string) => void
  /** Shows the cancel button next to the bar while it is focused or has a value. */
  onCancel?: () => void
  /** Default "Search". Also the default accessible name. */
  placeholder?: string
  className?: string
}

/** Needs the icons `search`, `cancel` and `close` in the project's icons.json. */
export function SearchBar({ value, onChange, onCancel, placeholder = 'Search', className, ...rest }: SearchBarProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  return (
    <div role="search" className={[styles.root, value !== '' && styles.filled, className].filter(Boolean).join(' ')}>
      <div className={styles.pill}>
        <span className={`material-symbols-rounded ${styles.search}`} aria-hidden="true">search</span>
        <input
          aria-label={placeholder}
          enterKeyHint="search"
          {...rest}
          ref={inputRef}
          type="search"
          className={styles.input}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
        {value !== '' && (
          <button
            type="button"
            className={styles.clear}
            aria-label="Clear"
            onClick={() => {
              onChange('')
              inputRef.current?.focus()
            }}
          >
            <span className="material-symbols-rounded" aria-hidden="true">cancel</span>
          </button>
        )}
      </div>
      {onCancel && (
        <div className={styles.slot}>
          <div className={styles.slotInner}>
            <IconButton
              aria-label="Cancel"
              className={styles.cancel}
              // Keeps focus in the input on press, so the button does not vanish (it only shows while focused or filled) before the click
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => {
                onCancel()
                inputRef.current?.blur()
              }}
            >
              <span className="material-symbols-rounded">close</span>
            </IconButton>
          </div>
        </div>
      )}
    </div>
  )
}
