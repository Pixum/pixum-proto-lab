import LayoutPage from '../../../layouts/LayoutPage'
import type { Spreads } from '../ProjectBuilder/spreads'
import styles from './SpreadPreview.module.css'

// One spread of the Project Builder, view only. Same look as SpreadList; the width comes from the parent.
export function SpreadPreview({ spread }: { spread: Spreads[number] }) {
  return (
    <div className={styles.pages}>
      {spread.map((page, i) => (
        <div className={styles.page} key={i}>
          {page ? <LayoutPage layout={page.layout} photos={page.photos} background={page.background} texts={page.texts} clipart={page.clipart} /> : <div className={styles.empty} />}
        </div>
      ))}
    </div>
  )
}
