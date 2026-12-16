import { useEffect, useRef, useState } from 'react'
import { Navbar, SingleChoiceItem, Topbar } from '@pixum/design-system'
import { FONT_FAMILIES, FONT_WEIGHTS, type TextStyleDef } from '../../../../variables/schema'
import { useVariables } from '../../../../variables/store'
import styles from './FontSheet.module.css'

// Full page (pushed in from the right, with a back button) to pick the font of one text style. A tap on a font selects it and goes back.
// Going back plays the slide-out first and calls `onClose` when it ends (at once with reduced motion).
// Each font name is set in that font. A font change keeps the weight if the new font has it, otherwise takes the nearest one.
export function FontSheet({ def, onClose }: { def: TextStyleDef; onClose: () => void }) {
  const p = def.prefix
  const font = useVariables((s) => s.values[`${p}Font`] as string)
  const weight = useVariables((s) => s.values[`${p}Weight`] as number)
  const setValues = useVariables((s) => s.setValues)
  const [closing, setClosing] = useState(false)
  const layer = useRef<HTMLDivElement>(null)
  // Focus the chosen font without scrolling: the page starts off screen, and a plain focus (autoFocus) scrolls the phone frame to reach it.
  useEffect(() => layer.current?.querySelector<HTMLInputElement>('input:checked')?.focus({ preventScroll: true }), [])
  const close = () => (window.matchMedia('(prefers-reduced-motion: reduce)').matches ? onClose() : setClosing(true))

  const choose = (next: string) => {
    const nearest = FONT_WEIGHTS[next].reduce((a, b) => (Math.abs(b - weight) < Math.abs(a - weight) ? b : a))
    setValues({ [`${p}Font`]: next, [`${p}Weight`]: nearest })
    close()
  }

  return (
    <div ref={layer} className={`${styles.page} ${closing ? styles.closing : ''}`} onKeyDown={(e) => e.key === 'Escape' && close()} onAnimationEnd={(e) => closing && e.target === e.currentTarget && onClose()}>
      <Topbar className={styles.topbar}>
        <Navbar type="page-navigation" title="Schriftart" onBack={close} backLabel="Zurück" />
      </Topbar>
      <div className={styles.list}>
        {FONT_FAMILIES.map((f) => (
          // The wrapper sets the font; the title takes it (see .font).
          <div key={f} className={styles.font} style={{ fontFamily: `'${f}', system-ui, sans-serif` }}>
            <SingleChoiceItem name={`${p}Font`} value={f} title={f} checked={f === font} onChange={() => choose(f)} />
          </div>
        ))}
      </div>
    </div>
  )
}
