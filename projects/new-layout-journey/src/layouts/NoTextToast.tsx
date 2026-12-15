import { useState } from 'react'
import { Toast } from '@pixum/design-system'
import type { PageTexts, TextStyleName } from './types'

// Whether any placed text uses the style, in any page of the book. A text shows in its own slot's style unless the toolbar picked another.
function isUsed(style: TextStyleName, spreads: (({ texts?: PageTexts } | null | undefined)[])[]): boolean {
  return spreads.flat().some((page) => {
    const t = page?.texts
    if (!t) return false
    return (
      (!!t.headline && (t.styles?.headline ?? 'headline') === style) ||
      (!!t.caption && (t.styles?.caption ?? 'caption') === style) ||
      Object.entries(t.body ?? {}).some(([i, value]) => !!value && (t.styles?.[i] ?? 'body') === style)
    )
  })
}

// Neutral toast for the chosen text style of the Text tab, shown while no text uses it. The screen floats it (className) and
// gives it a `key` per style, so closing it only hides it for that style.
export function NoTextToast({ style, spreads, className }: { style: TextStyleName; spreads: Parameters<typeof isUsed>[1]; className?: string }) {
  const [closed, setClosed] = useState(false)
  if (closed || isUsed(style, spreads)) return null
  return <Toast className={className} variant="neutral" title="Dieser Stil wird zurzeit nicht in deinem Fotobuch benutzt." onClose={() => setClosed(true)} />
}
