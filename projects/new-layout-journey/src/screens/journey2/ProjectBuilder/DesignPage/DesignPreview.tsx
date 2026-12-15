import LayoutPage from '../../../../layouts/LayoutPage'
import { library } from '../../../../layouts/library'
import { SpreadPreview } from '../../DesignTemplates/SpreadPreview'
import { assignPhotos, type Spreads } from '../spreads'
import styles from './DesignPreview.module.css'

const TEXT_LAYOUT = library.layoutsById['2-ll']
const TEXT_PHOTOS = assignPhotos(TEXT_LAYOUT, 0)

// The fixed preview: spreads 1 to 4 of the book next to each other in a row that scrolls sideways, or on the
// Text tab one page that shows the three text styles. Both follow the global variables live.
export function DesignPreview({ spreads, text }: { spreads: Spreads; text: boolean }) {
  return (
    <div className={styles.preview} aria-hidden="true">
      {text ? (
        <div className={styles.textPage}>
          <LayoutPage layout={TEXT_LAYOUT} photos={TEXT_PHOTOS} headline caption bodyBlocks={[1]} />
        </div>
      ) : (
        <div className={styles.row}>
          {spreads.slice(1, 5).map((spread, i) => (
            <div className={styles.spread} key={i}>
              <SpreadPreview spread={spread} />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
