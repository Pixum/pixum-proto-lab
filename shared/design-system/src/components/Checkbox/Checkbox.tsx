import { useEffect, useId, useRef, type InputHTMLAttributes, type ReactNode } from 'react'
import styles from './Checkbox.module.css'

// No `disabled`: Figma defines no disabled state for the checkbox.
type NativeAttrs = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'type' | 'className' | 'children' | 'disabled' | 'size' | 'aria-label' | 'aria-invalid'
>

export type CheckboxProps = NativeAttrs & {
  /** Shows a dash instead of a check. Use for a parent whose sub-selections are only partly selected. */
  indeterminate?: boolean
  /** Red border on an empty box. */
  error?: boolean
  className?: string
} & (
    | { label: ReactNode; /** Shown under the label while `error` is set. */ errorMessage?: string; 'aria-label'?: string }
    // Without a visible label the accessible name is required.
    | { label?: undefined; errorMessage?: undefined; 'aria-label': string }
  )

export function Checkbox({ indeterminate = false, error = false, label, errorMessage, className, ...rest }: CheckboxProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const messageId = useId()
  const showMessage = error && Boolean(errorMessage)

  // `indeterminate` is a DOM property, not an attribute. The browser resets it on click, so sync it on every render.
  useEffect(() => {
    if (inputRef.current) inputRef.current.indeterminate = indeterminate
  })

  const classes = [styles.checkbox, label === undefined && styles.iconOnly, className].filter(Boolean).join(' ')

  return (
    <label className={classes}>
      <input
        {...rest}
        ref={inputRef}
        type="checkbox"
        className={styles.input}
        aria-invalid={error || undefined}
        aria-describedby={showMessage ? messageId : undefined}
      />
      <span className={styles.box}>
        <svg className={styles.glyph} width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" focusable="false">
          <path
            className={styles.check}
            d="M7.71 13.29C7.32 13.68 6.69 13.68 6.3 13.29L2.71 9.7C2.32 9.31 2.32 8.68 2.71 8.29C3.1 7.9 3.73 7.9 4.12 8.29L7 11.17L13.88 4.29C14.27 3.9 14.9 3.9 15.29 4.29C15.68 4.68 15.68 5.31 15.29 5.7L11.5 9.495L7.71 13.29Z"
          />
          <path
            className={styles.dash}
            d="M13 10H5C4.45 10 4 9.55 4 9C4 8.45 4.45 8 5 8H13C13.55 8 14 8.45 14 9C14 9.55 13.55 10 13 10Z"
          />
        </svg>
      </span>
      {label !== undefined && (
        <span className={styles.text}>
          {label}
          {showMessage && (
            <span id={messageId} className={styles.errorMessage}>
              {errorMessage}
            </span>
          )}
        </span>
      )}
    </label>
  )
}
