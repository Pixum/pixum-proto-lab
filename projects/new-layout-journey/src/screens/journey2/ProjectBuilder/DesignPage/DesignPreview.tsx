import LayoutPage from '../../../../layouts/LayoutPage'
import { library } from '../../../../layouts/library'
import { SpreadPreview } from '../../DesignTemplates/SpreadPreview'
import { assignPhotos, type Spreads } from '../spreads'
import styles from './DesignPreview.module.css'

const TEXT_LAYOUT = library.layoutsById['2-ll']
const TEXT_PHOTOS = assignPhotos(TEXT_LAYOUT, 0)

// The fixed preview: spreads 1 to 4 of the book in two staggered rows (cut off at the screen edges), or on the
// Text tab one page that shows the three text styles. Both follow the global variables live.
export function DesignPreview({ spreads, text }: { spreads: Spreads; text: boolean }) {
  const rows = [spreads.slice(1, 3), spreads.slice(3, 5)]
  return (
    <div className={styles.preview} aria-hidden="true">
      {text ? (
        <div className={styles.textPage}>
          <LayoutPage layout={TEXT_LAYOUT} photos={TEXT_PHOTOS} headline caption bodyBlocks={[1]} />
        </div>
      ) : (
        rows.map((row, i) => (
          <div className={`${styles.row} ${i === 0 ? styles.first : styles.second}`} key={i}>
            {row.map((spread, j) => (
              <div className={styles.spread} key={j}>
                <SpreadPreview spread={spread} />
              </div>
            ))}
          </div>
        ))
      )}
    </div>
  )
}
