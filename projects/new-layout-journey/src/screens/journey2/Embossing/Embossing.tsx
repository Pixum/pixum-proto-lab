import { useState } from 'react'
import { Bottombar, Navbar, Tabbar, Topbar } from '@pixum/design-system'
import embossings from '../embossings.json'
import { journeyImage } from '../images'
import shared from '../Journey.module.css'
import styles from './Embossing.module.css'

// "Veredelung": a preview and a single choice list. Choosing only marks; "Weiter" confirms.
export function Embossing({ onBack, onNext }: { onBack: () => void; onNext: () => void }) {
  const [choice, setChoice] = useState('none')
  const image = journeyImage('embossing.png')
  return (
    <div className={shared.screen}>
      <Topbar className={shared.topbar}>
        <Navbar type="page-navigation" title="Veredelung" onBack={onBack} backLabel="Zurück" />
      </Topbar>
      <main className={shared.content}>
        <img className={styles.preview} src={image} alt="" />
        <div className={styles.list} role="radiogroup" aria-label="Veredelung">
          {/* Prototype-local item: the shared SingleChoiceItem has no thumbnail. */}
          {embossings.map((e) => (
            <label key={e.id} className={styles.item}>
              <input type="radio" name="embossing" className={styles.input} checked={choice === e.id} onChange={() => setChoice(e.id)} />
              <img className={styles.thumb} src={image} alt="" />
              <span className={styles.text}>
                <span className={styles.title}>{e.name}</span>
                <span className={styles.meta}>{e.price}</span>
              </span>
            </label>
          ))}
        </div>
      </main>
      <Bottombar className={shared.bottombar}>
        <Tabbar type="configuration" className={shared.tabbar} price="Dein Pixum Fotobuch" action={{ label: 'Weiter', onClick: onNext }} />
      </Bottombar>
    </div>
  )
}
