import { useState } from 'react'
import { BottomSheet, Chip, ChipGroup } from '@pixum/design-system'
import type { TextStyleDef } from '../../variables/schema'
import { useVariables } from '../../variables/store'
import { BackgroundTab } from './BackgroundTab'
import { FontSheet } from './FontSheet'
import { LayoutTab } from './LayoutTab'
import { TextTab } from './TextTab'
import styles from './DesignSheet.module.css'

const TABS = [
  { value: 'layout', label: 'Layout' },
  { value: 'text', label: 'Text' },
  { value: 'background', label: 'Hintergrund' },
]

// The interactive "Design" bottom sheet: the global layout settings, in three tabs.
export function DesignSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [tab, setTab] = useState('layout')
  const background = useVariables((s) => s.values.background as string)
  const setValue = useVariables((s) => s.setValue)
  const [fontFor, setFontFor] = useState<TextStyleDef | null>(null) // the text style whose font is being chosen
  return (
    <>
    <BottomSheet
      variant="interactive"
      title="Design"
      description="Passe deine Layout-Einstellungen global an."
      open={open}
      onClose={onClose}
      headerContent={
        <ChipGroup aria-label="Design-Einstellungen" value={tab} onChange={setTab}>
          {TABS.map((t) => (
            <Chip key={t.value} value={t.value}>
              {t.label}
            </Chip>
          ))}
        </ChipGroup>
      }
    >
      {tab === 'layout' && <LayoutTab />}
      {tab === 'text' && <TextTab onPickFont={setFontFor} />}
      {tab === 'background' && <BackgroundTab background={background} onChange={(c) => setValue('background', c)} />}
    </BottomSheet>
    {fontFor && <FontSheet def={fontFor} onClose={() => setFontFor(null)} />}
    </>
  )
}
