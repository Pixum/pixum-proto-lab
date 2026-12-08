import { useState } from 'react'
import { Chip, ChipGroup, Topbar } from '@pixum/design-system'
import type { TextStyleDef } from '../../../../variables/schema'
import { useVariables } from '../../../../variables/store'
import { BackgroundTab } from '../DesignSheet/BackgroundTab'
import { FontSheet } from '../DesignSheet/FontSheet'
import { LayoutTab } from '../DesignSheet/LayoutTab'
import { TextTab } from '../DesignSheet/TextTab'
import type { Spreads } from '../spreads'
import { DesignPreview } from './DesignPreview'
import styles from './DesignPage.module.css'

const TABS = [
  { value: 'layout', label: 'Layout' },
  { value: 'text', label: 'Text' },
  { value: 'background', label: 'Hintergrund' },
]

// The "Design" full page: the global layout settings in three tabs, under a preview that stays fixed.
// The layer around it has to be positioned (it fills it).
export function DesignPage({ spreads, onClose }: { spreads: Spreads; onClose: () => void }) {
  const [tab, setTab] = useState('layout')
  const background = useVariables((s) => s.values.background as string)
  const setValue = useVariables((s) => s.setValue)
  const [fontFor, setFontFor] = useState<TextStyleDef | null>(null) // the text style whose font is being chosen
  const [closing, setClosing] = useState(false)
  // Slides out first and calls `onClose` when that ends (at once with reduced motion).
  const close = () => (window.matchMedia('(prefers-reduced-motion: reduce)').matches ? onClose() : setClosing(true))
  return (
    <div className={`${styles.page} ${closing ? styles.closing : ''}`} onAnimationEnd={(e) => closing && e.target === e.currentTarget && onClose()}>
      <Topbar className={styles.topbar}>
        <div className={styles.bar}>
          <button type="button" className={styles.done} onClick={close}>Fertig</button>
        </div>
      </Topbar>
      <header className={styles.header}>
        <div className={styles.titles}>
          <h2 className={styles.title}>Design</h2>
          <p className={styles.description}>Passe deine Layout-Einstellungen global an.</p>
        </div>
        <ChipGroup aria-label="Design-Einstellungen" value={tab} onChange={setTab}>
          {TABS.map((t) => (
            <Chip key={t.value} value={t.value}>
              {t.label}
            </Chip>
          ))}
        </ChipGroup>
      </header>
      <DesignPreview spreads={spreads} text={tab === 'text'} />
      <div className={styles.controls}>
        {tab === 'layout' && <LayoutTab />}
        {tab === 'text' && <TextTab onPickFont={setFontFor} />}
        {tab === 'background' && <BackgroundTab background={background} onChange={(c) => setValue('background', c)} />}
      </div>
      {fontFor && <FontSheet def={fontFor} onClose={() => setFontFor(null)} />}
    </div>
  )
}
