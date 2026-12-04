import { SourceBarIcon, type SourceVariant } from '../SourceBarIcon/SourceBarIcon'
import styles from './SourceBar.module.css'

export type SourceBarProps = {
  /** The sources to show, in this order. Figma: project, gallery, google, onedrive, dropbox, then add. */
  sources: SourceVariant[]
  /** The selected source. */
  value?: SourceVariant
  onChange: (source: SourceVariant) => void
  /** Default "Photo sources". */
  'aria-label'?: string
  className?: string
}

/** Row of photo sources. See SourceBarIcon for the icons it needs. */
export function SourceBar({ sources, value, onChange, 'aria-label': label = 'Photo sources', className }: SourceBarProps) {
  return (
    <div role="group" aria-label={label} className={[styles.bar, className].filter(Boolean).join(' ')}>
      {sources.map((source) => (
        <SourceBarIcon key={source} variant={source} active={source === value} onClick={() => onChange(source)} />
      ))}
    </div>
  )
}
