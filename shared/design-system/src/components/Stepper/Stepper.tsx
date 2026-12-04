import styles from './Stepper.module.css'

export type StepperProps = {
  value: number
  onChange: (value: number) => void
  /** Lowest value. Default 1. */
  min?: number
  /** When set, the minus button turns into a trash button at `min` and calls this. Without it, the minus is inert at `min`. */
  onRemove?: () => void
  /** Names the control, e.g. "Quantity". */
  'aria-label': string
  className?: string
}

/** Needs the icons `add`, `remove` and `delete` in the project's icons.json. */
export function Stepper({ value, onChange, min = 1, onRemove, 'aria-label': ariaLabel, className }: StepperProps) {
  const atMin = value <= min
  const remove = atMin && onRemove !== undefined

  return (
    <div role="group" aria-label={ariaLabel} className={[styles.stepper, className].filter(Boolean).join(' ')}>
      <button
        type="button"
        className={styles.button}
        aria-label={remove ? 'Remove' : 'Decrease'}
        disabled={atMin && !remove}
        onClick={remove ? onRemove : () => onChange(value - 1)}
      >
        <span className="material-symbols-rounded" aria-hidden="true">{remove ? 'delete' : 'remove'}</span>
      </button>
      <span className={styles.value} aria-live="polite">{value}</span>
      <button type="button" className={styles.button} aria-label="Increase" onClick={() => onChange(value + 1)}>
        <span className="material-symbols-rounded" aria-hidden="true">add</span>
      </button>
    </div>
  )
}
