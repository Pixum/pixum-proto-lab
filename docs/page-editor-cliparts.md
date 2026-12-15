# Cliparts in the page editor (new-layout-journey)

- **Source.** `src/cliparts.ts` (shared by Journey 1 and 2): PNGs in `src/assets/cliparts/<design>/`, a draft list of pages and blocks per design. Fixed per design, no None / A few / A lot setting.
- **Default position.** Without edits a clipart follows the grid: centered in a spacer, or on the outer corner of a placeholder (`LayoutPage`).
- **Select and drag.** In the page editor a tap selects the clipart of the current page (2px primary border, like a text) and shows the delete-only `ToolbarEditor` (no `onEdit`). Dragging moves it, the toolbar is hidden meanwhile. Only the center is kept on the page; the rest may be clipped at the page edge.
- **Decision: a dragged clipart stays where it is put.** The position is stored as fractions of the page (`x`, `y`, center), not relative to a grid block. Gap, padding, corner radius and layout changes therefore never move it. Untouched cliparts keep following the grid. Chosen over "follow the photo block" (jumps when a layout change removes the block) and "snap back" (silently throws the user's placement away).
- **Delete** removes the clipart of that page for good, also after a layout change.
- **State.** `ProjectBuilder` keeps `clipartEdits` by page number (React state, reload resets). Changing the design clears them.
