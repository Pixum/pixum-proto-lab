import { IMAGE_ROWS, blockRect, pageFormat } from '../../../../layouts/geometry'
import type { LayoutDef } from '../../../../layouts/types'
import styles from './LayoutsSheet.module.css'

// Fixed margin and gap for every thumbnail (px on the 1440 x 1080 reference page), independent of the global settings.
const THUMB = { gap: 70, paddingX: 120, paddingY: 120, page: pageFormat.px }

// A layout as a white card with one grey block per placeholder (spacers stay empty).
export function LayoutThumbnail({ layout, selected, onSelect }: { layout: LayoutDef; selected: boolean; onSelect: () => void }) {
  return (
    <button type="button" role="radio" aria-checked={selected} aria-label={`Layout ${layout.id}`} className={styles.thumb} onClick={onSelect}>
      <svg viewBox={`0 0 ${pageFormat.px.width} ${pageFormat.px.height}`} aria-hidden="true">
        {layout.elements.map((el, i) => {
          if (el.type !== 'placeholder') return null
          const r = blockRect(el, THUMB, IMAGE_ROWS)
          return <rect key={i} x={r.left} y={r.top} width={r.width} height={r.height} />
        })}
      </svg>
    </button>
  )
}
