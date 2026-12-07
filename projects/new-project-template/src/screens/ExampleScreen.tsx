import { useState } from 'react'
import { Button } from '@pixum/design-system'

// Replace this screen. Content only: add design-system bars (Topbar, Tabbar, ...) if the prototype needs them.
export function ExampleScreen() {
  const [count, setCount] = useState(0)
  return (
    <main style={{ padding: 16 }}>
      <h1 style={{ font: 'var(--text-titel-2-font-weight) var(--text-titel-2-font-size)/var(--text-titel-2-line-height) var(--text-titel-2-font-family)' }}>
        New Project Template
      </h1>
      <Button onClick={() => setCount(count + 1)}>Tapped {count}</Button>
    </main>
  )
}
