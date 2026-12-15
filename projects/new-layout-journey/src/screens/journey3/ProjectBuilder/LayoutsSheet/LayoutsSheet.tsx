import { useState, type CSSProperties } from 'react'
import { BottomSheet, Chip, ChipGroup, IconButton } from '@pixum/design-system'
import { library } from '../../../../layouts/library'
import type { LayoutDef } from '../../../../layouts/types'
import { LayoutThumbnail } from './LayoutThumbnail'
import shuffle from './shuffle.svg'
import tune from './tune.svg'
import styles from './LayoutsSheet.module.css'

const mask = (src: string): CSSProperties => ({ WebkitMaskImage: `url("${src}")`, maskImage: `url("${src}")` })
const groups = library.layoutsByCount()
const heading = (count: number) => `${count} ${count === 1 ? 'Foto' : 'Fotos'}`
const TABS = [{ value: 'all', label: 'Alle' }, ...groups.map(([count]) => ({ value: String(count), label: heading(count) }))]

// The interactive "Layouts" sheet: every layout of the library by photo count, one filter tab per count.
export function LayoutsSheet({ open, onClose, selectedId, onSelect, onSettings, onShuffle }: { open: boolean; onClose: () => void; selectedId?: string; onSelect: (layout: LayoutDef) => void; onSettings: () => void; onShuffle: () => void }) {
  const [tab, setTab] = useState('all')
  return (
    <BottomSheet
      variant="interactive"
      title="Layouts"
      open={open}
      onClose={onClose}
      actions={
        <>
          <IconButton aria-label="Design-Einstellungen" size="small" onClick={onSettings}>
            <span className={styles.icon} style={mask(tune)} aria-hidden="true" />
          </IconButton>
          <IconButton aria-label="Layouts mischen" size="small" onClick={onShuffle}>
            <span className={styles.icon} style={mask(shuffle)} aria-hidden="true" />
          </IconButton>
        </>
      }
      headerContent={
        <ChipGroup className={styles.tabs} aria-label="Photo count" value={tab} onChange={setTab}>
          {TABS.map((t) => (
            <Chip key={t.value} value={t.value}>
              {t.label}
            </Chip>
          ))}
        </ChipGroup>
      }
    >
      <div className={styles.sections}>
        {groups
          .filter(([count]) => tab === 'all' || tab === String(count))
          .map(([count, layouts]) => (
            <section key={count}>
              <h3 className={styles.heading}>{heading(count)}</h3>
              <div className={styles.grid} role="radiogroup" aria-label={heading(count)}>
                {layouts.map((l) => (
                  <LayoutThumbnail key={l.id} layout={l} selected={l.id === selectedId} onSelect={() => onSelect(l)} />
                ))}
              </div>
            </section>
          ))}
      </div>
    </BottomSheet>
  )
}
