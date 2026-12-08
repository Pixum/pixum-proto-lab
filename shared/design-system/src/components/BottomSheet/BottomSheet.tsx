import { useEffect, useId, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react'
import { IconButton } from '../IconButton/IconButton'
import styles from './BottomSheet.module.css'

export type BottomSheetProps = {
  /** modal: white sheet over a scrim. interactive: the sheet's header stays above content the user keeps working with. */
  variant?: 'modal' | 'interactive'
  title: string
  description?: string
  /** Shows the info button (modal only). */
  onInfo?: () => void
  /** Shows the close button. An interactive sheet also calls it when dragged down off the screen. */
  onClose?: () => void
  /** Slides the sheet in and out when it changes. Interactive: opens at 50% of its positioned parent (the screen). Modal: stays where the screen places it and slides down out of view; the scrim is up to the screen. Default true. */
  open?: boolean
  /** Icon buttons (`IconButton size="small"`) left of the close button (interactive only). */
  actions?: ReactNode
  /** Under the title, e.g. chips or a checkbox (interactive only). */
  headerContent?: ReactNode
  children: ReactNode
  className?: string
}

type Snap = 'half' | 'full'
// Visible height as a share of the screen. The sheet is 90% tall and slides, so half is 40/90 of its height down.
const HIDDEN_AT_HALF = 4 / 9

/**
 * Modal: the look only, plus the slide when `open` changes. Placing it at the bottom of the screen and the scrim are up to the screen.
 * Interactive: fills the bottom of the nearest positioned parent (the screen). It opens at 50% of that height.
 * Dragging the handle up opens it to 90%, dragging it down closes it. Clicking the handle switches between the two.
 * At 90% a scrim dims the screen above the sheet and blocks it.
 * Needs the icons `info` and `close` in the project's icons.json.
 */
// A mouse has no touch scrolling: lets the chip row in the header scroll by dragging (the wheel already works).
const chipRow = (e: { target: EventTarget }) => (e.target as HTMLElement).closest<HTMLElement>('[role="radiogroup"]')
const rowDrag = { row: null as HTMLElement | null, startX: 0, startLeft: 0, moved: false }
const rowHandlers = {
  onPointerDown: (e: PointerEvent<HTMLDivElement>) => {
    const row = e.pointerType === 'mouse' ? chipRow(e) : null
    if (row) Object.assign(rowDrag, { row, startX: e.clientX, startLeft: row.scrollLeft, moved: false })
  },
  onPointerMove: (e: PointerEvent<HTMLDivElement>) => {
    const { row, startX, startLeft } = rowDrag
    if (!row || !(e.buttons & 1) || (!rowDrag.moved && Math.abs(e.clientX - startX) < 5)) return
    rowDrag.moved = true
    row.scrollLeft = startLeft - (e.clientX - startX)
  },
  onPointerUp: () => {
    rowDrag.row = null
  },
  // The drag must not select the chip it ends on
  onClickCapture: (e: { stopPropagation: () => void }) => {
    if (rowDrag.moved) e.stopPropagation()
    rowDrag.moved = false
  },
}

export function BottomSheet({ variant = 'modal', title, description, onInfo, onClose, open = true, actions, headerContent, children, className }: BottomSheetProps) {
  const titleId = useId()
  const interactive = variant === 'interactive'
  const sheetRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const [snap, setSnap] = useState<Snap>('half')
  const [dragY, setDragY] = useState<number | null>(null) // px moved from the snap position while dragging
  const drag = useRef({ startY: 0, startT: 0, moved: false })

  // Every opening starts at half
  useEffect(() => {
    if (open) setSnap('half')
  }, [open])

  // The page behind never scrolls while the sheet is open. Only the sheet's content scrolls,
  // and an interactive sheet at half lets the page above it scroll.
  useEffect(() => {
    // Only the screen (nearest positioned parent) is locked. A sheet outside any screen, e.g. a demo on a long page, never blocks the page.
    const screen = sheetRef.current?.offsetParent
    if (!open || !screen || screen === document.body) return
    const block = (e: Event) => {
      const target = e.target as Node
      if (contentRef.current?.contains(target)) return // shortcut: content may chain on old iOS (no overscroll-behavior), tolerated
      if (interactive && snap === 'half' && !sheetRef.current?.contains(target)) return
      if (e.cancelable) e.preventDefault()
    }
    screen.addEventListener('wheel', block, { passive: false })
    screen.addEventListener('touchmove', block, { passive: false })
    return () => {
      screen.removeEventListener('wheel', block)
      screen.removeEventListener('touchmove', block)
    }
  }, [open, interactive, snap])

  const base = (snap === 'half' ? HIDDEN_AT_HALF : 0) * (sheetRef.current?.offsetHeight ?? 0)
  // Never above full
  const offset = dragY === null ? 0 : Math.max(dragY, -base)

  const onPointerDown = (e: PointerEvent<HTMLButtonElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    drag.current = { startY: e.clientY, startT: e.timeStamp, moved: false }
    setDragY(0)
  }
  const onPointerMove = (e: PointerEvent<HTMLButtonElement>) => {
    if (dragY === null) return
    const dy = e.clientY - drag.current.startY
    if (Math.abs(dy) > 4) drag.current.moved = true
    setDragY(dy)
  }
  const onPointerUp = (e: PointerEvent<HTMLButtonElement>) => {
    if (dragY === null) return
    const height = sheetRef.current?.offsetHeight ?? 1
    const velocity = (e.clientY - drag.current.startY) / Math.max(e.timeStamp - drag.current.startT, 1)
    // Where the sheet would end up 150ms later, then the nearest of full (0), half and closed (100%)
    const end = base + offset + velocity * 150
    setDragY(null)
    if (!drag.current.moved) return
    if (end < (HIDDEN_AT_HALF * height) / 2) setSnap('full')
    else if (end < ((HIDDEN_AT_HALF + 1) * height) / 2) setSnap('half')
    else if (onClose) onClose()
    else setSnap('half')
  }
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Escape' && onClose) onClose()
  }

  return (
    <div
      ref={sheetRef}
      role={interactive ? 'region' : 'dialog'}
      aria-modal={interactive ? undefined : true}
      aria-labelledby={titleId}
      className={[
        styles.sheet,
        styles[variant],
        interactive && snap === 'half' && styles.half,
        !open && styles.closed,
        interactive && dragY !== null && styles.dragging,
        className,
      ].filter(Boolean).join(' ')}
      style={interactive && dragY !== null ? { transform: `translateY(calc(${snap === 'half' ? HIDDEN_AT_HALF * 100 : 0}% + ${offset}px))` } : undefined}
      inert={!open ? true : undefined}
      onKeyDown={interactive ? onKeyDown : undefined}
    >
      {interactive && <div className={[styles.scrim, open && snap === 'full' && styles.scrimOn].filter(Boolean).join(' ')} aria-hidden="true" />}
      <header className={styles.header}>
        {interactive ? (
          <button
            type="button"
            className={styles.grip}
            aria-label={snap === 'half' ? 'Expand' : 'Collapse'}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            onClick={() => !drag.current.moved && setSnap(snap === 'half' ? 'full' : 'half')}
          >
            <span className={styles.handle} aria-hidden="true" />
          </button>
        ) : (
          <span className={styles.handle} aria-hidden="true" />
        )}
        <div className={styles.titleRow}>
          <div className={styles.titles}>
            <h2 id={titleId} className={styles.title}>{title}</h2>
            {description && <p className={styles.description}>{description}</p>}
          </div>
          {!interactive && onInfo && (
            <IconButton aria-label="Info" size="small" bordered={false} onClick={onInfo}>
              <span className="material-symbols-rounded icon-outlined">info</span>
            </IconButton>
          )}
          {interactive && actions}
          {onClose && (
            <IconButton aria-label="Close" size="small" onClick={onClose}>
              <span className="material-symbols-rounded">close</span>
            </IconButton>
          )}
        </div>
        {interactive && headerContent && <div className={styles.headerContent} {...rowHandlers}>{headerContent}</div>}
      </header>
      <div ref={contentRef} className={styles.content}>{children}</div>
    </div>
  )
}
