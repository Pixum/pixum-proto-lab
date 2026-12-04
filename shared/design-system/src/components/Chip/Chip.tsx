import {
  createContext,
  useContext,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
} from 'react'
import styles from './Chip.module.css'

type GroupState = { value: string | undefined; onChange: (value: string) => void }
const GroupContext = createContext<GroupState | null>(null)

type ChipBase = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'children' | 'className' | 'role' | 'value' | 'aria-pressed' | 'aria-checked'
> & { children: ReactNode; className?: string }

// Alone: a toggle button, controlled by `selected`.
// Inside a ChipGroup: identified by `value`, and the group decides which chip is selected.
export type ChipProps = ChipBase & ({ selected?: boolean; value?: undefined } | { value: string; selected?: undefined })

export function Chip({ selected, value, className, children, onClick, ...rest }: ChipProps) {
  const group = useContext(GroupContext)
  const inGroup = group !== null && value !== undefined
  const isSelected = inGroup ? group.value === value : Boolean(selected)
  const classes = [styles.chip, isSelected && styles.selected, className].filter(Boolean).join(' ')

  return (
    <button
      type="button"
      className={classes}
      // Radio pattern in a group, plain toggle button alone
      role={inGroup ? 'radio' : undefined}
      aria-checked={inGroup ? isSelected : undefined}
      aria-pressed={inGroup ? undefined : isSelected}
      // Roving tabindex: only the selected chip is a tab stop (all of them while nothing is selected)
      tabIndex={inGroup && group.value !== undefined && !isSelected ? -1 : undefined}
      onClick={(e) => {
        onClick?.(e)
        if (inGroup) group.onChange(value)
      }}
      {...rest}
    >
      {isSelected && <span className={styles.check} aria-hidden="true" />}
      {children}
    </button>
  )
}

export type ChipGroupProps = Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'role' | 'className' | 'aria-label'> & {
  'aria-label': string
  /** `value` of the selected chip */
  value?: string
  onChange: (value: string) => void
  children: ReactNode
  className?: string
}

// Single selection. Arrow keys, Home and End move the selection, as in a radio group.
export function ChipGroup({ value, onChange, className, children, onKeyDown, ...rest }: ChipGroupProps) {
  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(e)
    if (e.defaultPrevented || !['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp', 'Home', 'End'].includes(e.key)) return
    const radios = Array.from(e.currentTarget.querySelectorAll<HTMLButtonElement>('[role="radio"]'))
    const current = radios.indexOf(e.currentTarget.ownerDocument.activeElement as HTMLButtonElement)
    if (current === -1) return
    e.preventDefault()
    const step = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1
    const next =
      e.key === 'Home' ? 0 : e.key === 'End' ? radios.length - 1 : (current + step + radios.length) % radios.length
    radios[next].focus()
    radios[next].click()
  }

  return (
    <GroupContext.Provider value={{ value, onChange }}>
      <div role="radiogroup" className={[styles.group, className].filter(Boolean).join(' ')} onKeyDown={handleKeyDown} {...rest}>
        {children}
      </div>
    </GroupContext.Provider>
  )
}
