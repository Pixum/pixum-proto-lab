import { useState } from 'react'
import { Bottombar, Button, ImagePicker, Navbar, Tabbar, Topbar } from '@pixum/design-system'
import shared from '../Journey.module.css'
import styles from './Photopicker.module.css'

// The photobook photos (src/assets/photos), the same ones the Project Builder uses.
const urls = import.meta.glob<string>('../../../assets/photos/*.webp', { eager: true, query: '?url', import: 'default' })
const photos = Object.entries(urls)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, url]) => url)

// "Kamera-Ablage": pick photos or skip. Both continue to the Project Builder.
// shortcut: the pick is not handed to the Project Builder, which keeps its own sample photos; wire it when the test needs it.
export function Photopicker({ onBack, onNext }: { onBack: () => void; onNext: () => void }) {
  const [selected, setSelected] = useState<Set<string>>(new Set())
  const toggle = (url: string) =>
    setSelected((s) => {
      const next = new Set(s)
      if (!next.delete(url)) next.add(url)
      return next
    })

  return (
    <div className={shared.screen}>
      <Topbar className={shared.topbar}>
        <Navbar type="photo-picker" title="Kamera-Ablage" onBack={onBack} backLabel="Zurück" />
      </Topbar>
      <main className={shared.content}>
        <h1 className={styles.title}>Kamera-Ablage</h1>
        <p className={styles.count}>{photos.length} Fotos</p>
        <div className={styles.grid}>
          {photos.map((url, i) => (
            <ImagePicker key={url} src={url} alt={`Foto ${i + 1}`} selected={selected.has(url)} onSelect={() => toggle(url)} />
          ))}
        </div>
      </main>
      <Bottombar className={shared.bottombar}>
        {selected.size > 0 ? (
          <Tabbar
            type="button"
            action={{ label: `${selected.size} Fotos verwenden`, onClick: onNext }}
            secondaryAction={{ label: 'Fotos später auswählen', onClick: onNext }}
          />
        ) : (
          // The shared Tabbar "button" variant always has a primary button, so the secondary-only bar is laid out here.
          <div className={`${shared.tabbar} ${styles.single}`}>
            <Button size="large" variant="secondary" onClick={onNext}>
              Fotos später auswählen
            </Button>
          </div>
        )}
      </Bottombar>
    </div>
  )
}
