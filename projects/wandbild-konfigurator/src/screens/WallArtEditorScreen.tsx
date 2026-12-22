import { Bottombar, Navbar, Tabbar, Topbar } from '@pixum/design-system'
import styles from './WallArtEditorScreen.module.css'

// Edit mode of a wall art. Only closing works for now (close icon and "Fertig").
export function WallArtEditorScreen({ src, onClose }: { src: string; onClose: () => void }) {
  return (
    <main className={styles.screen}>
      <img className={styles.image} src={src} alt="" />
      <Topbar className={styles.topbar}>
        <Navbar type="page-editor" title="Wandbild" onClose={onClose} done={{ label: 'Fertig', onClick: onClose }} />
      </Topbar>
      <Bottombar className={styles.bottombar}>
        <Tabbar
          type="page-editor"
          tabs={[
            { id: 'add', label: 'Hinzufügen' },
            { id: 'layouts', label: 'Layouts' },
            { id: 'background', label: 'Hintergrund' },
          ]}
        />
      </Bottombar>
    </main>
  )
}
