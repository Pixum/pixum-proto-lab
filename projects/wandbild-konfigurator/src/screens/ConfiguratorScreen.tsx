import { useLayoutEffect, useRef, useState } from 'react'
import { Bottombar, Button, Navbar, Tabbar, ToolbarZoom, Topbar } from '@pixum/design-system'
import { PHOTO, ZOOM_LEVELS } from '../zoom'
import styles from './ConfiguratorScreen.module.css'
import { WallArt } from './WallArt/WallArt'
import type { Pan, PlacedWallArt } from '../App'

type Props = {
  zoom: number
  onZoom: (zoom: number) => void
  pan: Pan
  onPan: (pan: Pan) => void
  onAddProduct: () => void
  placed: PlacedWallArt[]
  selectedId?: number
  onSelect: (id?: number) => void
  onMove: (id: number, x: number, y: number) => void
  onEdit: (id: number) => void
  onDelete: (id: number) => void
}

export function ConfiguratorScreen({ zoom, onZoom, pan: storedPan, onPan, onAddProduct, placed, selectedId, onSelect, onMove, onEdit, onDelete }: Props) {
  const level = ZOOM_LEVELS[zoom]
  const room = useRef<HTMLDivElement>(null)
  const image = useRef<HTMLImageElement>(null)
  const [size, setSize] = useState({ w: 0, h: 0 })
  useLayoutEffect(() => {
    const el = room.current!
    const update = () => setSize({ w: el.clientWidth, h: el.clientHeight })
    update()
    const observer = new ResizeObserver(update)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // How far the view can move from the photo's center, in wall units: the shown photo (fitted to the room like object-fit: cover,
  // then enlarged) must keep covering the room, so the view goes exactly from edge to edge.
  const fit = size.w ? Math.max(size.w / PHOTO.width, size.h / PHOTO.height) : 0
  const limit = level.pan && size.w
    ? {
        x: Math.max(0, (PHOTO.width * fit * level.photoZoom - size.w) / 2) / (level.scale * size.w),
        y: Math.max(0, (PHOTO.height * fit * level.photoZoom - size.h) / 2) / (level.scale * size.h),
      }
    : { x: 0, y: 0 }
  const clampPan = (p: Pan) => ({ x: Math.min(Math.max(p.x, -limit.x), limit.x), y: Math.min(Math.max(p.y, -limit.y), limit.y) })
  const [panDrag, setPanDrag] = useState<Pan>() // the view while the wall is being dragged
  const pan = panDrag ?? clampPan(storedPan)
  const panStart = useRef<{ px: number; py: number; cx: number; cy: number; moved: boolean }>(undefined)
  const justPanned = useRef(false) // the click that ends a pan must not deselect

  return (
    <main
      className={styles.screen}
      onClick={() => {
        if (justPanned.current) justPanned.current = false
        else onSelect(undefined)
      }}
    >
      <div
        ref={room}
        className={`${styles.room} ${level.pan ? styles.pannable : ''}`}
        onPointerDown={(e) => {
          justPanned.current = false
          // Only the bare wall pans: not the bars, the zoom toolbar or a wall art.
          if (!level.pan || (e.target !== e.currentTarget && e.target !== image.current)) return
          e.currentTarget.setPointerCapture(e.pointerId)
          panStart.current = { px: e.clientX, py: e.clientY, cx: pan.x, cy: pan.y, moved: false }
        }}
        onPointerMove={(e) => {
          const s = panStart.current
          if (!s) return
          if (!s.moved && Math.hypot(e.clientX - s.px, e.clientY - s.py) < 4) return // a tap, not a drag
          s.moved = true
          setPanDrag(clampPan({ x: s.cx - (e.clientX - s.px) / (level.scale * size.w), y: s.cy - (e.clientY - s.py) / (level.scale * size.h) }))
        }}
        onPointerUp={() => {
          const s = panStart.current
          panStart.current = undefined
          if (s?.moved && panDrag) {
            onPan(panDrag)
            justPanned.current = true
          }
          setPanDrag(undefined)
        }}
        onPointerCancel={() => {
          panStart.current = undefined
          setPanDrag(undefined)
        }}
      >
        <img
          ref={image}
          className={styles.image}
          style={{
            width: PHOTO.width * fit,
            height: PHOTO.height * fit,
            // Centered in the room, moved by the pan (screen px), enlarged around its own center: the whole photo is drawn, so the pan can reach its edges.
            transform: `translate(-50%, -50%) translate(${-pan.x * level.scale * size.w}px, ${-pan.y * level.scale * size.h}px) scale(${level.photoZoom})`,
          }}
          src={PHOTO.src}
          alt=""
          draggable={false}
        />
        {placed.map((w) => (
          <WallArt
            key={w.id}
            src={w.src}
            width={w.width}
            x={w.x}
            y={w.y}
            scale={level.scale}
            pan={pan}
            selected={selectedId === w.id}
            onSelect={() => onSelect(w.id)}
            onMove={(x, y) => onMove(w.id, x, y)}
            onEdit={() => onEdit(w.id)}
            onDelete={() => onDelete(w.id)}
          />
        ))}
        <div className={styles.zoom} onClick={(e) => e.stopPropagation()}>
          <ToolbarZoom
            onZoomIn={() => onZoom(zoom + 1)}
            onZoomOut={() => onZoom(zoom - 1)}
            zoomInDisabled={zoom === ZOOM_LEVELS.length - 1}
            zoomOutDisabled={zoom === 0}
          />
        </div>
        <Topbar className={styles.topbar}>
          <Navbar type="project-builder" onBack={() => {}} actions={<Button size="link" onClick={onAddProduct}>Add product</Button>} />
        </Topbar>
      </div>
      <Bottombar>
        <Tabbar type="project-builder" price="22,95€" note="inkl. MwSt, exkl. Versand" action={{ label: 'Add to cart' }} />
      </Bottombar>
    </main>
  )
}
