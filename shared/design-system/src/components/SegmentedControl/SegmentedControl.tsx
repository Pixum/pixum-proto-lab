import type { HTMLAttributes, KeyboardEvent } from 'react'
import styles from './SegmentedControl.module.css'

export type SegmentedControlOption = {
  value: string
  /** With an icon: the accessible name, the segment shows only the icon. Without: the text of the segment. */
  label: string
  /** URL of a one-color SVG (24 x 24). It is drawn in the segment's text color. Leave it out for a text segment. */
  icon?: string
}

export type SegmentedControlProps = Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'role' | 'className' | 'aria-label' | 'children'> & {
  'aria-label': string
  options: SegmentedControlOption[]
  /** `value` of the selected option */
  value: string
  onChange: (value: string) => void
  className?: string
}

/**
 * Single choice from icon or text segments, from the Figma "Segmented Control". Give every option an `icon` (Figma: 4 segments)
 * or none (Figma: 3 text segments).
 * Radio group semantics: arrow keys, Home and End move the selection. Pressed and hover are not defined in Figma.
 */
export function SegmentedControl({ options, value, onChange, className, onKeyDown, ...rest }: SegmentedControlProps) {
  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(e)
    if (e.defaultPrevented || !['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp', 'Home', 'End'].includes(e.key)) return
    const radios = Array.from(e.currentTarget.querySelectorAll<HTMLButtonElement>('[role="radio"]'))
    const current = radios.indexOf(e.currentTarget.ownerDocument.activeElement as HTMLButtonElement)
    if (current === -1) return
    e.preventDefault()
    const step = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1
    const next = e.key === 'Home' ? 0 : e.key === 'End' ? radios.length - 1 : (current + step + radios.length) % radios.length
    radios[next].focus()
    radios[next].click()
  }

  return (
    <div role="radiogroup" className={[styles.control, className].filter(Boolean).join(' ')} onKeyDown={handleKeyDown} {...rest}>
      {options.map((option) => {
        const selected = option.value === value
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={selected}
            aria-label={option.icon ? option.label : undefined}
            // Roving tabindex: only the selected segment is a tab stop
            tabIndex={selected ? undefined : -1}
            className={[styles.segment, selected && styles.selected].filter(Boolean).join(' ')}
            onClick={() => onChange(option.value)}
          >
            {option.icon ? (
              <span className={styles.icon} style={{ WebkitMaskImage: `url("${option.icon}")`, maskImage: `url("${option.icon}")` }} aria-hidden="true" />
            ) : (
              <span className={styles.text}>{option.label}</span>
            )}
          </button>
        )
      })}
    </div>
  )
}
