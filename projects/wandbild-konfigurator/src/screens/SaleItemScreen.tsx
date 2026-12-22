import { Navbar, ProductTile, Topbar } from '@pixum/design-system'
import products from '../products.json'
import styles from './SaleItemScreen.module.css'

// Maps "Bild1.png" to its bundled URL.
const images = import.meta.glob<string>('../wallart/*', { eager: true, query: '?url', import: 'default' })

export function SaleItemScreen({ onBack, onPick }: { onBack: () => void; onPick: (src: string, width: number) => void }) {
  return (
    <main className={styles.screen}>
      <ul className={styles.grid}>
        {products.map((p) => (
          <li key={p.id}>
            <ProductTile variant="small" title={p.title} image={images[`../wallart/${p.image}`]} onClick={() => onPick(images[`../wallart/${p.image}`], p.width)} />
          </li>
        ))}
      </ul>
      <Topbar className={styles.topbar}>
        <Navbar type="page-navigation" title="Wandbilder" onBack={onBack} />
      </Topbar>
    </main>
  )
}
