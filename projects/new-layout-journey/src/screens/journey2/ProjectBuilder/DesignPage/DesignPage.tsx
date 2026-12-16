import { useState } from 'react'
import { Navbar, SegmentedControl, Topbar } from '@pixum/design-system'
import type { TextStyleName } from '../../../../layouts/types'
import type { TextStyleDef } from '../../../../variables/schema'
import { useVariables } from '../../../../variables/store'
import { BackgroundTab } from '../DesignSheet/BackgroundTab'
import { FontSheet } from '../DesignSheet/FontSheet'
import { LayoutTab } from '../DesignSheet/LayoutTab'
import { SmartBackground } from '../DesignSheet/SmartBackground'
import sheetStyles from '../DesignSheet/DesignSheet.module.css'
import { TextTab } from '../DesignSheet/TextTab'
import type { Spreads } from '../spreads'
import { DesignPreview } from './DesignPreview'
import styles from './DesignPage.module.css'

const TABS = [
  { value: 'layout', label: 'Layout' },
  { value: 'background', label: 'Hintergrund' },
  { value: 'text', label: 'Text' },
]

// The "Design" full page: the global layout settings in three tabs, under a preview that stays fixed.
// The layer around it has to be positioned (it fills it).
// `initialStyle` opens it on the Text tab with that text style chosen.
export function DesignPage({ spreads, initialStyle, onClose }: { spreads: Spreads; initialStyle?: TextStyleName; onClose: () => void }) {
  const [tab, setTab] = useState(initialStyle ? 'text' : 'layout')
  const background = useVariables((s) => s.values.background as string)
  const setValue = useVariables((s) => s.setValue)
  const [textStyle, setTextStyle] = useState<TextStyleName>(initialStyle ?? 'headline') // the chosen text style: the Text tab and the preview follow it
  const [fontFor, setFontFor] = useState<TextStyleDef | null>(null) // the text style whose font is being chosen
  const [closing, setClosing] = useState(false)
  // Slides out first and calls `onClose` when that ends (at once with reduced motion).
  const close = () => (window.matchMedia('(prefers-reduced-motion: reduce)').matches ? onClose() : setClosing(true))
  return (
    <div className={`${styles.page} ${closing ? styles.closing : ''}`} onAnimationEnd={(e) => closing && e.target === e.currentTarget && onClose()}>
      <Topbar className={styles.topbar}>
        <Navbar type="photo-picker" title="Design" onBack={close} backLabel="Zurück" done={{ label: 'Fertig', onClick: close }} />
      </Topbar>
      <div className={styles.tabs}>
        <SegmentedControl aria-label="Design-Einstellungen" options={TABS} value={tab} onChange={setTab} />
      </div>
      <DesignPreview spreads={spreads} text={tab === 'text'} textStyle={textStyle} />
      <div className={styles.controls}>
        {tab === 'layout' && <LayoutTab />}
        {tab === 'text' && <TextTab spreads={spreads} id={textStyle} onChange={setTextStyle} onPickFont={setFontFor} />}
        {tab === 'background' && (
          <div className={sheetStyles.background}>
            <SmartBackground />
            <hr className={sheetStyles.divider} />
            <BackgroundTab background={background} onChange={(c) => setValue('background', c)} />
          </div>
        )}
      </div>
      {fontFor && <FontSheet def={fontFor} onClose={() => setFontFor(null)} />}
    </div>
  )
}
