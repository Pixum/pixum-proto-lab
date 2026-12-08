// Small inline icons for the text style control (no icon library in the project).
import type { ReactNode } from 'react'

function Icon({ d }: { d: string }): ReactNode {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
      <path d={d} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export const AlignTopIcon = () => <Icon d="M2.5 2.5h11M6 6h4v7.5H6z" />
export const AlignMiddleIcon = () => <Icon d="M2.5 8h11M6 3.5h4v9H6z" />
export const AlignBottomIcon = () => <Icon d="M2.5 13.5h11M6 2.5h4V10H6z" />
