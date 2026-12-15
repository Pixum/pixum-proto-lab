import { useState } from 'react'
import { Chip, ChipGroup } from '@pixum/design-system'
import { variableSchema, type TextStyleDef } from '../../../../variables/schema'
import { TextStyleFields } from './TextStyleFields'
import styles from './DesignSheet.module.css'

const textStyles = variableSchema.filter((d): d is TextStyleDef => d.type === 'textStyle')

// Text tab: the global text styles (headline, body, caption), one at a time: font, size, alignment and color as in Figma.
export function TextTab({ onPickFont }: { onPickFont: (def: TextStyleDef) => void }) {
  const [styleId, setStyleId] = useState(textStyles[0].id)
  const def = textStyles.find((d) => d.id === styleId) ?? textStyles[0]
  return (
    <div className={styles.tab}>
      <ChipGroup className={styles.styleChips} aria-label="Textstil" value={def.id} onChange={setStyleId}>
        {textStyles.map((d) => (
          <Chip key={d.id} value={d.id}>
            {d.label}
          </Chip>
        ))}
      </ChipGroup>
      <TextStyleFields def={def} onPickFont={() => onPickFont(def)} />
    </div>
  )
}
