import { useState } from 'react'
import { IconButton, List, ListRow, Navbar, Topbar } from '@pixum/design-system'
import contrast from './contrast.svg'
import styles from './Index.module.css'

// First screen of the user test: one entry point per journey variant.
export function Index({ onStart }: { onStart: (variant: 1 | 2 | 3) => void }) {
  // The theme lives on <html> (see colors.css), so it stays while the journeys run. Light until switched; a reload resets it.
  const [dark, setDark] = useState(document.documentElement.dataset.theme === 'dark')
  const toggleTheme = () => {
    document.documentElement.dataset.theme = dark ? 'light' : 'dark'
    setDark(!dark)
  }
  return (
    <div className={styles.page}>
      <Topbar className={styles.topbar}>
        <Navbar
          type="home"
          actions={
            <IconButton bordered={false} aria-label={dark ? 'Heller Modus' : 'Dunkler Modus'} aria-pressed={dark} onClick={toggleTheme}>
              <span className={styles.icon} style={{ WebkitMaskImage: `url("${contrast}")`, maskImage: `url("${contrast}")` }} />
            </IconButton>
          }
        />
      </Topbar>
      <main className={styles.screen}>
        <header className={styles.header}>
          <h1 className={styles.title}>Willkommen zu diesem Usability Test</h1>
          <p className={styles.subline}>Wähle eine Variante, um den Test zu starten.</p>
        </header>
        <List>
          <ListRow chevron title="Journey 1" onClick={() => onStart(1)} />
          <ListRow chevron title="Journey 2" onClick={() => onStart(2)} />
          <ListRow chevron title="Journey 3" onClick={() => onStart(3)} />
        </List>
      </main>
    </div>
  )
}
