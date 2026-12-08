import { variableSchema, type TextStyleDef } from '../../../../variables/schema'
import { TextStyleFields } from './TextStyleFields'
import styles from './DesignSheet.module.css'

const textStyles = variableSchema.filter((d): d is TextStyleDef => d.type === 'textStyle')

// Text tab: the global text styles (headline, body, caption), font, size, alignment and color as in Figma.
export function TextTab({ onPickFont }: { onPickFont: (def: TextStyleDef) => void }) {
  return (
    <div className={styles.tab}>
      {textStyles.map((def) => (
        <section key={def.id} className={styles.group}>
          <h3 className={styles.groupTitle}>{def.label}</h3>
          <TextStyleFields def={def} onPickFont={() => onPickFont(def)} />
        </section>
      ))}
    </div>
  )
}
