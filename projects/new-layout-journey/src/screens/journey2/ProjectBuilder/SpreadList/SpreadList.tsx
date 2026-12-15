import LayoutPage from '../../../../layouts/LayoutPage'
import type { Spreads } from '../spreads'
import styles from './SpreadList.module.css'

// 12 spreads in one column; tapping a page opens it in the editor. Each layout page is labelled "Page <number>" underneath; the empty first and last page have no label.
export function SpreadList({ spreads, onSelect }: { spreads: Spreads; onSelect: (page: number) => void }) {
  return (
    <div className={styles.list}>
      {spreads.map((spread, i) => (
        <div className={styles.spread} key={i}>
          <div className={styles.pages}>
            {spread.map((page, j) => (
              page ? (
                <button type="button" className={styles.page} key={j} aria-label={`Seite ${i * 2 + j} bearbeiten`} data-list-page={i * 2 + j} onClick={() => onSelect(i * 2 + j)}>
                  <LayoutPage layout={page.layout} photos={page.photos} background={page.background} texts={page.texts} clipart={page.clipart} stickers={page.stickers} />
                </button>
              ) : (
                <div className={styles.page} key={j}>
                  <div className={styles.empty} />
                </div>
              )
            ))}
          </div>
          <div className={styles.labels}>
            {spread.map((page, j) => (
              <span className={styles.label} key={j}>
                {page && `Seite ${i * 2 + j}`}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
