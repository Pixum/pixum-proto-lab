import type { TextStyleName } from '../../../../layouts/types'
import LayoutPage from '../../../../layouts/LayoutPage'
import { library } from '../../../../layouts/library'
import { SpreadPreview } from '../../DesignTemplates/SpreadPreview'
import type { Spreads } from '../spreads'
import styles from './DesignPreview.module.css'

const TEXT_LAYOUT = library.layoutsById['2-pp']

// The fixed preview: spreads 1 to 4 of the book next to each other in a row that scrolls sideways, or on the
// Text tab one page that shows only the chosen text style, with light blue blocks instead of photos. Both follow the global variables live.
export function DesignPreview({ spreads, text, textStyle }: { spreads: Spreads; text: boolean; textStyle: TextStyleName }) {
  return (
    <div className={styles.preview} aria-hidden="true">
      {text ? (
        <div className={styles.textPage}>
          <LayoutPage layout={TEXT_LAYOUT} headline={textStyle === 'headline'} caption={textStyle === 'caption'} bodyBlocks={textStyle === 'body' ? [1] : undefined} />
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
