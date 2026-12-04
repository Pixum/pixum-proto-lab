# @pixum/design-system

Shared design system for new Pixum Proto Lab projects. Projects opt in explicitly. Existing projects do not use it.

## Status: technical foundation only

The package is wired up but **not configured**. It contains no design tokens, components or visual styles yet. These are added in a separate step, based on the Figma library.

| Folder | Purpose | State |
|---|---|---|
| `src/tokens/` | Design tokens (colors, typography, spacing, radii, shadows) | empty |
| `src/components/` | Reusable UI components | empty |
| `src/icons/` | Icon helpers | empty |
| `src/styles/` | Shared CSS, exported as `@pixum/design-system/styles` | only loads the Material Symbols font |

## Using it in a project

Add the dependency in the project's `package.json`:

```json
"dependencies": { "@pixum/design-system": "workspace:*" }
```

Then run `pnpm install` at the repo root and import:

```tsx
import '@pixum/design-system/styles'
import { Button } from '@pixum/design-system' // once components exist
```

## Icons

Google Material Symbols (the `material-symbols` package). The styles import loads the *outlined* font. Use it like this:

```html
<span class="material-symbols-outlined">check_circle</span>
```

The font file is about 4 MB. When the design system is configured, consider a subset or a different style.

## How it is built

There is no build step. `package.json` points `exports` at `src/`, and the consuming project's Vite compiles it. Consumers need `react` and `react-dom` 19 (peer dependencies).
