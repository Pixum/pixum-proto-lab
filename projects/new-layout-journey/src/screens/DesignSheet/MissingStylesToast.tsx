import { useState } from 'react'
import { Toast } from '@pixum/design-system'
import type { PageTexts, TextStyleName } from '../../layouts/types'

const ALL: TextStyleName[] = ['headline', 'body', 'caption']
const SINGLE: Record<TextStyleName, string> = {
  headline: 'Es ist keine Headline aktuell platziert.',
  body: 'Es ist kein Body aktuell platziert.',
  caption: 'Es ist keine Caption aktuell platziert.',
}
const PLURAL: Record<TextStyleName, string> = { headline: 'Headlines', body: 'Bodys', caption: 'Caption' }

// The text styles that no placed text uses, in any page of the book. A text shows in its own slot's style unless the toolbar picked another.
function missingStyles(spreads: (({ texts?: PageTexts } | null | undefined)[])[]): TextStyleName[] {
  const used = new Set<TextStyleName>()
  for (const page of spreads.flat()) {
    const t = page?.texts
    if (!t) continue
    if (t.headline) used.add(t.styles?.headline ?? 'headline')
    if (t.caption) used.add(t.styles?.caption ?? 'caption')
    for (const [i, value] of Object.entries(t.body ?? {})) if (value) used.add(t.styles?.[i] ?? 'body')
  }
  return ALL.filter((s) => !used.has(s))
}

// Neutral toast for the Text tab: names the text styles that are not placed yet; none when all are. The screen floats it (className).
export function MissingStylesToast({ spreads, className }: { spreads: Parameters<typeof missingStyles>[0]; className?: string }) {
  const [closed, setClosed] = useState(false)
  const missing = missingStyles(spreads)
  if (closed || !missing.length) return null
  const names = missing.map((m) => PLURAL[m])
  const title = missing.length === 1 ? SINGLE[missing[0]] : `Es sind keine ${names.slice(0, -1).join(', ')} und ${names[names.length - 1]} aktuell platziert.`
  return <Toast className={className} variant="neutral" title={title} onClose={() => setClosed(true)} />
}
