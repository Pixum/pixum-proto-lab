import { SegmentedControl, type SegmentedControlOption } from '@pixum/design-system'
import { choiceOptions } from '../../../../variables/schema'
import { useVariables } from '../../../../variables/store'
import corners1 from './icons/corners-1.svg'
import corners2 from './icons/corners-2.svg'
import corners3 from './icons/corners-3.svg'
import corners4 from './icons/corners-4.svg'
import gap1 from './icons/gap-1.svg'
import gap2 from './icons/gap-2.svg'
import gap3 from './icons/gap-3.svg'
import gap4 from './icons/gap-4.svg'
import link from './icons/link.svg'
import margin1 from './icons/margin-1.svg'
import margin2 from './icons/margin-2.svg'
import margin3 from './icons/margin-3.svg'
import margin4 from './icons/margin-4.svg'
import marginSides1 from './icons/margin-sides-1.svg'
import marginSides2 from './icons/margin-sides-2.svg'
import marginSides3 from './icons/margin-sides-3.svg'
import marginSides4 from './icons/margin-sides-4.svg'
import marginTop1 from './icons/margin-top-1.svg'
import marginTop2 from './icons/margin-top-2.svg'
import marginTop3 from './icons/margin-top-3.svg'
import marginTop4 from './icons/margin-top-4.svg'
import unlink from './icons/unlink.svg'
import styles from './DesignSheet.module.css'

// One option per allowed value (see choiceOptions), with the icon from Figma.
const withIcons = (key: string, icons: string[], what: string): SegmentedControlOption[] =>
  choiceOptions[key].map((v, i) => ({ value: String(v), label: `${what} ${v} px`, icon: icons[i] }))

const MARGIN = withIcons('paddingX', [margin1, margin2, margin3, margin4], 'Seitenrand')
const MARGIN_TOP = withIcons('paddingY', [marginTop1, marginTop2, marginTop3, marginTop4], 'Rand oben und unten')
const MARGIN_SIDES = withIcons('paddingX', [marginSides1, marginSides2, marginSides3, marginSides4], 'Rand links und rechts')
const GAP = withIcons('gap', [gap1, gap2, gap3, gap4], 'Abstand')
const CORNERS = withIcons('radius', [corners1, corners2, corners3, corners4], 'Eckenradius')

type VariableProps = { label: string; small: boolean; action?: React.ReactNode; children: React.ReactNode }

// A label (with an optional action at its end) above a control.
function Variable({ label, small, action, children }: VariableProps) {
  return (
    <div className={styles.variable}>
      <div className={styles.labelRow}>
        <span className={small ? styles.labelSmall : styles.label}>{label}</span>
        {action}
      </div>
      {children}
    </div>
  )
}

// Layout tab: page margin (one value for all sides, or top/bottom and left/right), gap and corner radius.
// Every variable has four options, all drawn from the central variable store.
export function LayoutTab() {
  const values = useVariables((s) => s.values)
  const setValue = useVariables((s) => s.setValue)
  const setValues = useVariables((s) => s.setValues)
  const linked = values.padding as boolean
  const paddingX = values.paddingX as number
  const paddingY = values.paddingY as number

  // Linking sets both margins to the horizontal one; unlinking keeps them.
  const toggleLink = () => setValues(linked ? { padding: false } : { padding: true, paddingY: paddingX })

  const linkButton = (
    <button type="button" className={styles.linkButton} aria-pressed={linked} aria-label={linked ? 'Ränder trennen' : 'Ränder verknüpfen'} onClick={toggleLink}>
      <span className={styles.maskIcon} style={{ WebkitMaskImage: `url("${linked ? link : unlink}")`, maskImage: `url("${linked ? link : unlink}")` }} aria-hidden="true" />
    </button>
  )

  // The labels are smaller (footnote) while the margins are unlinked, as in Figma.
  const small = !linked
  return (
    <div className={styles.tab}>
      {linked ? (
        <Variable label="Seitenrand" small={small} action={linkButton}>
          <SegmentedControl
            aria-label="Seitenrand"
            options={MARGIN}
            value={String(paddingX)}
            onChange={(v) => setValues({ paddingX: Number(v), paddingY: Number(v) })}
          />
        </Variable>
      ) : (
        <>
          <Variable label="Rand oben und unten" small={small} action={linkButton}>
            <SegmentedControl aria-label="Rand oben und unten" options={MARGIN_TOP} value={String(paddingY)} onChange={(v) => setValue('paddingY', Number(v))} />
          </Variable>
          <Variable label="Rand links und rechts" small={small}>
            <SegmentedControl aria-label="Rand links und rechts" options={MARGIN_SIDES} value={String(paddingX)} onChange={(v) => setValue('paddingX', Number(v))} />
          </Variable>
        </>
      )}
      <Variable label="Abstand zwischen Bildern" small={small}>
        <SegmentedControl aria-label="Abstand zwischen Bildern" options={GAP} value={String(values.gap)} onChange={(v) => setValue('gap', Number(v))} />
      </Variable>
      <Variable label="Abgerundete Ecken" small={small}>
        <SegmentedControl aria-label="Abgerundete Ecken" options={CORNERS} value={String(values.radius)} onChange={(v) => setValue('radius', Number(v))} />
      </Variable>
    </div>
  )
}
