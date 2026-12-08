import { BottomSheet, List, ListRow } from '@pixum/design-system'
import uploadPhoto from './icons/upload-photo.svg'
import text from './icons/text.svg'
import locationPin from './icons/location-pin.svg'
import styles from './AddSheet.module.css'

const icon = (src: string) => <img src={src} width={24} height={24} alt="" />

// The modal "Hinzufügen" sheet of the page editor, over a scrim. Tapping the scrim closes it.
// Stays mounted so the sheet can slide out and the scrim fade out.
export function AddSheet({ open, onClose, onAddText }: { open: boolean; onClose: () => void; onAddText: () => void }) {
  return (
    <div className={`${styles.scrim} ${open ? '' : styles.closed}`} onClick={onClose}>
      <div className={styles.sheet} onClick={(e) => e.stopPropagation()}>
        <BottomSheet title="Füge Elemente zur Seite hinzu" open={open}>
          <div className={styles.rows}>
            <List>
              <ListRow icon={icon(uploadPhoto)} title="Fotos auswählen" />
            </List>
            <List>
              <ListRow icon={icon(text)} title="Text hinzufügen" onClick={onAddText} />
            </List>
            <List>
              <ListRow icon={icon(locationPin)} title="Karte einfügen" description="Wähle einen Kartenauschnitt aus und platziere Pins" />
            </List>
          </div>
        </BottomSheet>
      </div>
    </div>
  )
}
