import { Button } from '@pixum/design-system'
import styles from './DesignSheet.module.css'

// The "smart background" block above the swatches, from Figma. Static: the button does nothing yet.
export function SmartBackground() {
  return (
    <div className={styles.smart}>
      <div className={styles.smartText}>
        <h3 className={styles.smartTitle}>Intelligente Hintergrundfarbe</h3>
        <p className={styles.smartDescription}>Für jede Seite wird automatisch eine passende Hintergrundfarbe gewählt.</p>
      </div>
      <Button>Intelligenten Hintergrund nutzen</Button>
    </div>
  )
}
