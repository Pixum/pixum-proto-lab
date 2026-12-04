import { useId, useState, type InputHTMLAttributes } from 'react'
import styles from './TextField.module.css'

// The label doubles as the placeholder, so there is no `placeholder`.
export type TextFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'className' | 'size' | 'placeholder'> & {
  label: string
  /** Helper text under the field. */
  description?: string
  /** Error message. Setting it switches the field to the error state and replaces `description`. */
  error?: string
  /** Shows "optional" next to the label. */
  optional?: boolean
  className?: string
}

/** Needs the icons `error`, `block`, `visibility` and `visibility_off` in the project's icons.json. */
export function TextField({ label, description, error, optional = false, type = 'text', className, id, disabled, ...rest }: TextFieldProps) {
  const autoId = useId()
  const inputId = id ?? autoId
  const messageId = `${inputId}-message`
  const [revealed, setRevealed] = useState(false)
  const isPassword = type === 'password'
  const message = error || description

  const classes = [styles.root, error && styles.error, disabled && styles.disabled, className].filter(Boolean).join(' ')
  const optionalText = optional && <span className={styles.optional}>optional</span>

  return (
    <div className={classes}>
      <label htmlFor={inputId} className={styles.label}>
        {label}
        {optionalText}
      </label>
      <div className={styles.box}>
        <div className={styles.field}>
          {/* placeholder=" " makes :placeholder-shown mean "empty", which swaps the label into the field */}
          <input
            {...rest}
            id={inputId}
            type={isPassword && revealed ? 'text' : type}
            placeholder=" "
            disabled={disabled}
            className={styles.input}
            aria-invalid={error ? true : undefined}
            aria-describedby={message ? messageId : undefined}
          />
          <span className={styles.floating} aria-hidden="true">
            {label}
            {optionalText}
          </span>
        </div>
        {error && <span className={`material-symbols-rounded icon-outlined ${styles.errorIcon}`} aria-hidden="true">error</span>}
        {isPassword && !disabled && (
          <button
            type="button"
            className={styles.toggle}
            aria-label={revealed ? 'Hide password' : 'Show password'}
            aria-pressed={revealed}
            onClick={() => setRevealed(!revealed)}
          >
            <span className="material-symbols-rounded" aria-hidden="true">{revealed ? 'visibility_off' : 'visibility'}</span>
          </button>
        )}
        {disabled && <span className={`material-symbols-rounded icon-outlined ${styles.icon}`} aria-hidden="true">block</span>}
      </div>
      {message && (
        <p id={messageId} className={styles.message}>
          {message}
        </p>
      )}
    </div>
  )
}
