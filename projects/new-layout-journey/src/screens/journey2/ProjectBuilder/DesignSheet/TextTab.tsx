import { useState } from 'react'
import type { TextStyleName } from '../../../../layouts/types'
import { Chip, ChipGroup } from '@pixum/design-system'
import { NoTextToast } from '../../../../layouts/NoTextToast'
import { variableSchema, type TextStyleDef } from '../../../../variables/schema'
import type { Spreads } from '../spreads'
import { TextStyleFields } from './TextStyleFields'
import styles from './DesignSheet.module.css'

const textStyles = variableSchema.filter((d): d is TextStyleDef => d.type === 'textStyle')

// Text tab: chips for the global text styles (headline, body, caption), below them font, size, alignment and color of the chosen one, as in Figma.
export function TextTab({ spreads, initialId, onPickFont }: { spreads: Spreads; initialId?: string; onPickFont: (def: TextStyleDef) => void }) {
  const [id, setId] = useState(initialId ?? textStyles[0].id)
  const def = textStyles.find((d) => d.id === id) ?? textStyles[0]
  return (
    <div className={styles.tab}>
      <ChipGroup aria-label="Textstil" className={styles.chips} value={id} onChange={setId}>
        {textStyles.map((d) => (
          <Chip key={d.id} value={d.id}>
            {d.group}
          </Chip>
        ))}
      </ChipGroup>
      <NoTextToast key={def.id} className={styles.toast} style={def.id as TextStyleName} spreads={spreads} />
      <section className={styles.group}>
        <TextStyleFields key={def.id} def={def} onPickFont={() => onPickFont(def)} />
      </section>
    </div>
  )
}
