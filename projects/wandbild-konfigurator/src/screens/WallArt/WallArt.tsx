import { useRef, useState } from 'react'
import type { Pan } from '../../App'
import { ToolbarEditor } from '@pixum/design-system'
import styles from './WallArt.module.css'

type Props = {
  src: string
  /** Fraction of the parent's width at scale 1. */
  width: number
  /** Center on the wall: offset from the wall's center, as fractions of the parent at scale 1. */
  x: number
  y: number
  /** Size of the room relative to the middle zoom (see zoom.ts). */
  scale: number
  /** The wall point in the room's center. */
  pan: Pan
  selected: boolean
  onSelect: () => void
  onMove: (x: number, y: number) => void
  onEdit: () => void
  onDelete: () => void
}

// A wall art in the room, like a clipart in new-layout-journey: tap to select (toolbar), drag to move.
// While dragging, the whole piece stays inside the parent (at least as far as it fits).
export function WallArt({ src, width, x, y, scale, pan, selected, onSelect, onMove, onEdit, onDelete }: Props) {
  const [drag, setDrag] = useState<{ x: number; y: number }>()
  const root = useRef<HTMLDivElement>(null)
  const start = useRef<{ px: number; py: number; cx: number; cy: number; moved: boolean }>(undefined)
  const at = drag ?? { x, y }

  return (
    <div
      ref={root}
      className={`${styles.wallArt} ${selected ? styles.selected : ''}`}
      style={{ left: `${(0.5 + (at.x - pan.x) * scale) * 100}%`, top: `${(0.5 + (at.y - pan.y) * scale) * 100}%`, width: `${width * scale * 100}%` }}
      onClick={(e) => e.stopPropagation()}
      onPointerDown={(e) => {
        e.stopPropagation()
        e.currentTarget.setPointerCapture(e.pointerId)
        start.current = { px: e.clientX, py: e.clientY, cx: at.x, cy: at.y, moved: false }
      }}
      onPointerMove={(e) => {
        const s = start.current
        if (!s) return
        if (!s.moved && Math.hypot(e.clientX - s.px, e.clientY - s.py) < 4) return // a tap, not a drag
        if (!s.moved) onSelect()
        s.moved = true
        const area = root.current!.parentElement!.getBoundingClientRect()
        const piece = root.current!.getBoundingClientRect()
        // Work on the screen: the new center as a fraction of the parent, kept so that the piece's edges stay inside it.
        const halfW = Math.min(0.5, piece.width / 2 / area.width)
        const halfH = Math.min(0.5, piece.height / 2 / area.height)
        const sx = Math.min(Math.max(0.5 + (s.cx - pan.x) * scale + (e.clientX - s.px) / area.width, halfW), 1 - halfW)
        const sy = Math.min(Math.max(0.5 + (s.cy - pan.y) * scale + (e.clientY - s.py) / area.height, halfH), 1 - halfH)
        setDrag({ x: pan.x + (sx - 0.5) / scale, y: pan.y + (sy - 0.5) / scale })
      }}
      onPointerUp={() => {
        const s = start.current
        start.current = undefined
        if (s && !s.moved) onSelect()
        if (s?.moved && drag) onMove(drag.x, drag.y)
        setDrag(undefined)
      }}
      onPointerCancel={() => {
        start.current = undefined
        setDrag(undefined)
      }}
    >
      <img className={styles.image} src={src} alt="" draggable={false} />
      {selected && !drag && (
        <div className={styles.toolbar} onPointerDown={(e) => e.stopPropagation()}>
          <ToolbarEditor onEdit={onEdit} onDelete={onDelete} />
        </div>
      )}
    </div>
  )
}
