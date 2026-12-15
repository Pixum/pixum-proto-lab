import keyboard from '@pixum/design-system/icons/keyboard.svg'
import styles from './TextToolbar.module.css'

// Toolbar of a selected text in Journey 2: type (keyboard), font style (Design page) and delete.
export function TextToolbar({ onEdit, onFont, onDelete }: { onEdit: () => void; onFont: () => void; onDelete: () => void }) {
  return (
    <div role="toolbar" aria-label="Text" className={styles.toolbar}>
      <button type="button" className={styles.button} aria-label="Edit" onClick={onEdit}>
        <span className={styles.icon} style={{ WebkitMaskImage: `url("${keyboard}")`, maskImage: `url("${keyboard}")` }} aria-hidden="true" />
      </button>
      <button type="button" className={styles.button} aria-label="Text style" onClick={onFont}>
        <span className="material-symbols-rounded" aria-hidden="true">edit</span>
      </button>
      <button type="button" className={styles.button} aria-label="Delete" onClick={onDelete}>
        <span className="material-symbols-rounded" aria-hidden="true">delete</span>
      </button>
    </div>
  )
}
