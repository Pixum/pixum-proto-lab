import { BottomSheet } from '@pixum/design-system'
import { ALL_CLIPARTS } from '../../../../cliparts'
import styles from './StickerSheet.module.css'

// The interactive "Sticker" sheet of the page editor: every clipart, 3 per row. Only the close button; a tap adds the clipart to the page.
export function StickerSheet({ open, onClose, onAdd }: { open: boolean; onClose: () => void; onAdd: (src: string) => void }) {
  return (
    <BottomSheet variant="interactive" title="Sticker" open={open} onClose={onClose}>
      <div className={styles.grid}>
        {ALL_CLIPARTS.map((src) => (
          <button key={src} type="button" className={styles.item} onClick={() => onAdd(src)}>
            <img src={src} alt="" draggable={false} />
          </button>
        ))}
      </div>
    </BottomSheet>
  )
}
