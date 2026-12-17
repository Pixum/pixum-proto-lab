import { Slider, type SliderOption } from '@pixum/design-system'
import { choiceOptions } from '../../../../variables/schema'
import { useVariables } from '../../../../variables/store'
import link from './icons/link.svg'
import unlink from './icons/unlink.svg'
import styles from './DesignSheet.module.css'

// One option per allowed value (see choiceOptions).
const options = (key: string, what: string): SliderOption[] => choiceOptions[key].map((v) => ({ value: String(v), label: `${what} ${v} px` }))

const MARGIN = options('paddingX', 'Seitenrand')
const MARGIN_TOP = options('paddingY', 'Seitenrand oben und unten')
const MARGIN_SIDES = options('paddingX', 'Seitenrand links und rechts')
const GAP = options('gap', 'Abstand')
const CORNERS = options('radius', 'Eckenradius')

type VariableProps = { label: string; action?: React.ReactNode; children: React.ReactNode }

// A label (with an optional action at its end) above a slider.
function Variable({ label, action, children }: VariableProps) {
  return (
    <div className={styles.variable}>
      <div className={styles.labelRow}>
        <span className={styles.label}>{label}</span>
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

  return (
    <div className={styles.list}>
      {linked ? (
        <Variable label="Seitenrand" action={linkButton}>
          <Slider
            aria-label="Seitenrand"
            options={MARGIN}
            value={String(paddingX)}
            onChange={(v) => setValues({ paddingX: Number(v), paddingY: Number(v) })}
          />
        </Variable>
      ) : (
        <>
          <Variable label="Seitenrand oben und unten" action={linkButton}>
            <Slider aria-label="Seitenrand oben und unten" options={MARGIN_TOP} value={String(paddingY)} onChange={(v) => setValue('paddingY', Number(v))} />
          </Variable>
          <Variable label="Seitenrand links und rechts">
            <Slider aria-label="Seitenrand links und rechts" options={MARGIN_SIDES} value={String(paddingX)} onChange={(v) => setValue('paddingX', Number(v))} />
          </Variable>
        </>
      )}
      <Variable label="Abstand zwischen Bildern">
        <Slider aria-label="Abstand zwischen Bildern" options={GAP} value={String(values.gap)} onChange={(v) => setValue('gap', Number(v))} />
      </Variable>
      <Variable label="Abgerundete Ecken">
        <Slider aria-label="Abgerundete Ecken" options={CORNERS} value={String(values.radius)} onChange={(v) => setValue('radius', Number(v))} />
      </Variable>
    </div>
  )
}
