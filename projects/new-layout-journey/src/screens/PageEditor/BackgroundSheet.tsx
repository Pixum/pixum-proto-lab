import { BottomSheet } from '@pixum/design-system'
import { BackgroundTab } from '../DesignSheet/BackgroundTab'

// The interactive "Hintergrund" sheet of the page editor: the Design sheet's Background tab, for this page only.
export function BackgroundSheet({ open, onClose, background, onChange }: { open: boolean; onClose: () => void; background: string; onChange: (color: string) => void }) {
  return (
    <BottomSheet variant="interactive" title="Hintergrund" description="Nur für diese Seite." open={open} onClose={onClose}>
      <BackgroundTab background={background} onChange={onChange} />
    </BottomSheet>
  )
}
