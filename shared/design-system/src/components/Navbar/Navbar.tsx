import type { ReactNode } from 'react'
import logo from '../../icons/pixum-logo.svg'
import { SearchBar, type SearchBarProps } from '../SearchBar/SearchBar'
import { SourceBar, type SourceBarProps } from '../SourceBar/SourceBar'
import styles from './Navbar.module.css'

type TextAction = { label: string; onClick?: () => void }
type Back = { onBack: () => void; backLabel?: string }

// Each type has its own props, as in Figma, and TypeScript rejects the rest.
// `actions` is a slot for `<IconButton bordered={false} aria-label="…">` (or a link `Button`).
export type NavbarProps = { className?: string } & (
  | { type: 'home'; actions?: ReactNode }
  | ({ type: 'page-navigation'; title: string; actions?: ReactNode } & Back)
  /** Figma also shows an action bar below. It is not part of this component. */
  | ({ type: 'project-builder'; actions?: ReactNode } & Back)
  | {
      type: 'page-editor'
      title: string
      onClose: () => void
      /** Default "Close". */
      closeLabel?: string
      /** The title is a button with a menu icon. */
      onTitleClick?: () => void
      done?: TextAction
    }
  | ({ type: 'search'; title: string; search: SearchBarProps } & Back)
  | {
      type: 'photo-picker'
      title: string
      /** Shows the back arrow. */
      onBack?: () => void
      /** Default "Back". */
      backLabel?: string
      cancel?: TextAction
      done?: TextAction
      /** Shows the search button. */
      onSearch?: () => void
      /** Default "Search". */
      searchLabel?: string
      /** Shows a source bar below. */
      sources?: SourceBarProps
    }
)

function Row({ left, center, right }: { left?: ReactNode; center?: ReactNode; right?: ReactNode }) {
  return (
    <div className={styles.row}>
      <div className={styles.left}>{left}</div>
      {center ?? <div />}
      <div className={styles.right}>{right}</div>
    </div>
  )
}

function IconPill({ icon, label, onClick }: { icon: string; label: string; onClick?: () => void }) {
  return (
    <button type="button" className={`${styles.pill} ${styles.pillButton} ${styles.iconPill}`} aria-label={label} onClick={onClick}>
      <span className="material-symbols-rounded" aria-hidden="true">
        {icon}
      </span>
    </button>
  )
}

function BackButton({ onBack, backLabel = 'Back' }: Back) {
  return <IconPill icon="arrow_back" label={backLabel} onClick={onBack} />
}

// All `actions` share one pill
function Actions({ children }: { children: ReactNode }) {
  return children ? <div className={`${styles.pill} ${styles.actions}`}>{children}</div> : null
}

function TextButton({ label, onClick }: TextAction) {
  return (
    <button type="button" className={`${styles.pill} ${styles.pillButton} ${styles.textButton}`} onClick={onClick}>
      {label}
    </button>
  )
}

/** Needs the icons `arrow_back`, `close`, `more_vert` and `search`, plus the ones of SearchBar and SourceBar. */
export function Navbar(props: NavbarProps) {
  const className = [styles.navbar, props.className].filter(Boolean).join(' ')

  switch (props.type) {
    case 'home':
      return (
        <div className={className}>
          <Row left={<img className={styles.logo} src={logo} width={81} height={20} alt="Pixum" />} right={<Actions>{props.actions}</Actions>} />
        </div>
      )

    case 'page-navigation':
      return (
        <div className={className}>
          <Row left={<BackButton {...props} />} center={<p className={styles.title}>{props.title}</p>} right={<Actions>{props.actions}</Actions>} />
        </div>
      )

    case 'project-builder':
      return (
        <div className={className}>
          <Row left={<BackButton {...props} />} right={<Actions>{props.actions}</Actions>} />
        </div>
      )

    case 'page-editor':
      return (
        <div className={className}>
          <Row
            left={<IconPill icon="close" label={props.closeLabel ?? 'Close'} onClick={props.onClose} />}
            center={
              <button type="button" className={`${styles.title} ${styles.titleButton}`} onClick={props.onTitleClick}>
                {props.title}
                <span className="material-symbols-rounded" aria-hidden="true">
                  more_vert
                </span>
              </button>
            }
            right={props.done && <TextButton {...props.done} />}
          />
        </div>
      )

    case 'search':
      return (
        <div className={`${className} ${styles.withSearch}`}>
          <Row left={<BackButton {...props} />} center={<p className={styles.title}>{props.title}</p>} />
          <div className={styles.searchBar}>
            <SearchBar {...props.search} />
          </div>
        </div>
      )

    case 'photo-picker':
      return (
        <div className={className}>
          <Row
            left={
              <>
                {props.onBack && <BackButton onBack={props.onBack} backLabel={props.backLabel} />}
                {props.cancel && <TextButton {...props.cancel} />}
              </>
            }
            center={<p className={styles.title}>{props.title}</p>}
            right={
              <>
                {props.onSearch && <IconPill icon="search" label={props.searchLabel ?? 'Search'} onClick={props.onSearch} />}
                {props.done && <TextButton {...props.done} />}
              </>
            }
          />
          {props.sources && <SourceBar {...props.sources} />}
        </div>
      )
  }
}
