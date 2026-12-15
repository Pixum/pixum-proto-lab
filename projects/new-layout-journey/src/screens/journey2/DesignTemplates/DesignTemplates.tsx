import { useState } from 'react'
import { BottomSheet, Button, IconButton, Navbar, Topbar } from '@pixum/design-system'
import { defaultValues, type VariableValue } from '../../../variables/schema'
import { useVariables } from '../../../variables/store'
import { spreads } from '../ProjectBuilder/spreads'
import { clipartOf, useDesign } from '../../../cliparts'
import designs from '../designs.json'
import { journeyImage } from '../images'
import shared from '../Journey.module.css'
import styles from './DesignTemplates.module.css'
import { SpreadPreview } from './SpreadPreview'

// Slide 0 is the cover, then three spreads of the Project Builder (spread 0 has an empty left page, so it is skipped).
const PREVIEW_SPREADS = spreads.slice(1, 4)
const SLIDES = PREVIEW_SPREADS.length + 1

// "Design wählen": a grid of designs. A tap applies the design's look and opens a modal sheet with its cover and three spreads.
export function DesignTemplates({ onBack, onNext }: { onBack: () => void; onNext: () => void }) {
  const [open, setOpen] = useState(false)
  const [index, setIndex] = useState(0)
  const [slide, setSlide] = useState(0)
  const design = designs[index]
  // The preview spreads with the cliparts of the chosen design.
  const designId = useDesign((s) => s.id)
  const previews = PREVIEW_SPREADS.map((spread, s) => spread.map((page, j) => page && { ...page, clipart: clipartOf(designId, (s + 1) * 2 + j) }))
  const page = (step: number) => setSlide((i) => (i + step + SLIDES) % SLIDES)
  const choose = (i: number) => {
    // The previews and the Project Builder read the look from this store. Start from the defaults so no earlier look leaks in.
    useVariables.getState().setValues({ ...defaultValues(), ...(designs[i].settings as Record<string, VariableValue>) })
    useDesign.getState().setId(designs[i].id)
    setIndex(i)
    setSlide(0)
    setOpen(true)
  }

  return (
    <div className={shared.screen}>
      <Topbar className={shared.topbar}>
        <Navbar type="page-navigation" title="Design wählen" onBack={onBack} backLabel="Zurück" />
      </Topbar>
      <main className={`${shared.content} ${styles.content}`}>
        <div className={styles.grid}>
          {designs.map((d, i) => (
            <button key={d.id} type="button" className={styles.card} onClick={() => choose(i)}>
              <img className={styles.image} src={journeyImage(d.image)} alt="" />
              <span className={styles.name}>{d.name}</span>
            </button>
          ))}
        </div>
      </main>
      <div className={styles.sheetLayer} data-open={open}>
        <div className={styles.scrim} onClick={() => setOpen(false)} />
        <BottomSheet title={design.name} description="Du kannst das Layout jederzeit anpassen." open={open}>
          <div className={styles.preview}>
            {slide === 0 ? (
              <img className={styles.previewImage} src={journeyImage(design.image)} alt="" />
            ) : (
              <SpreadPreview spread={previews[slide - 1]} />
            )}
            <div className={styles.arrows}>
              <IconButton aria-label="Zurück blättern" onClick={() => page(-1)}>
                <span className="material-symbols-rounded">chevron_left</span>
              </IconButton>
              <IconButton aria-label="Weiter blättern" onClick={() => page(1)}>
                <span className="material-symbols-rounded">chevron_right</span>
              </IconButton>
            </div>
          </div>
          <div className={styles.dots} aria-hidden="true">
            {Array.from({ length: SLIDES }, (_, i) => (
              <span key={i} className={i === slide ? styles.dotActive : styles.dot} />
            ))}
          </div>
          <Button size="large" onClick={onNext}>
            Weiter
          </Button>
        </BottomSheet>
      </div>
    </div>
  )
}
