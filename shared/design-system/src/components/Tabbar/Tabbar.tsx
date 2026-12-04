import type { ReactNode } from 'react'
import { Button } from '../Button/Button'
import { SelectionPreview, type SelectionPreviewProps } from '../SelectionPreview/SelectionPreview'
import styles from './Tabbar.module.css'

type Action = { label: string; onClick?: () => void }
type EditorTab = { id: 'embossing' | 'add' | 'layouts' | 'background'; label: string; onClick?: () => void }

// Each type has its own props, as in Figma, and TypeScript rejects the rest.
export type TabbarProps = { className?: string } & (
  /** Bottom navigation: put `BottomBarIcon`s inside. */
  | { type: 'home'; children: ReactNode; 'aria-label'?: string }
  | { type: 'page-editor'; tabs: EditorTab[] }
  /** Price and a primary button with the cart icon. */
  | { type: 'project-builder'; price: string; note: string; action: Action }
  | { type: 'configuration'; price: string; action: Action }
  | { type: 'button'; action: Action; secondaryAction?: Action }
  /** `count` photos are selected. The preview shows a second thumbnail when `preview.back` is set. */
  | { type: 'photo-selection'; preview: SelectionPreviewProps; count: number; label: string; subline?: string; action: Action }
)

const TAB_ICONS = { add: 'add', layouts: 'dashboard', background: 'water_drop' } as const

/** Needs the icons `add`, `dashboard` and `water_drop` for the page editor, and `edit` for the photo selection. */
export function Tabbar(props: TabbarProps) {
  const className = (own: string) => [styles.tabbar, own, props.className].filter(Boolean).join(' ')

  switch (props.type) {
    case 'home':
      return (
        <nav className={className(styles.home)} aria-label={props['aria-label'] ?? 'Main'}>
          {props.children}
        </nav>
      )

    case 'page-editor':
      return (
        <div className={className(styles.pageEditor)}>
          {props.tabs.map((tab) => (
            <button key={tab.id} type="button" className={styles.tab} onClick={tab.onClick}>
              {tab.id === 'embossing' ? (
                <span className={styles.embossing} aria-hidden="true" />
              ) : (
                <span className="material-symbols-rounded" aria-hidden="true">
                  {TAB_ICONS[tab.id]}
                </span>
              )}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      )

    case 'project-builder':
      return (
        <div className={className(styles.projectBuilder)}>
          <div className={styles.info}>
            <p className={styles.price}>{props.price}</p>
            <p className={styles.note}>{props.note}</p>
          </div>
          <Button iconLeft={<span className={styles.cart} />} onClick={props.action.onClick}>
            {props.action.label}
          </Button>
        </div>
      )

    case 'configuration':
      return (
        <div className={className(styles.configuration)}>
          <p className={styles.price}>{props.price}</p>
          <Button onClick={props.action.onClick}>{props.action.label}</Button>
        </div>
      )

    case 'button':
      return (
        <div className={className(styles.buttons)}>
          <Button size="large" onClick={props.action.onClick}>
            {props.action.label}
          </Button>
          {props.secondaryAction && (
            <Button size="large" variant="secondary" onClick={props.secondaryAction.onClick}>
              {props.secondaryAction.label}
            </Button>
          )}
        </div>
      )

    case 'photo-selection':
      return (
        <div className={className(styles.photoSelection)}>
          <div className={styles.selection}>
            <SelectionPreview {...props.preview} />
            <div className={styles.text}>
              <p className={styles.count}>
                <strong>{props.count}</strong> {props.label}
              </p>
              {props.subline && <p className={styles.subline}>{props.subline}</p>}
            </div>
          </div>
          <Button onClick={props.action.onClick}>{props.action.label}</Button>
        </div>
      )
  }
}
