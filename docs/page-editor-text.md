# Text in the page editor (new-layout-journey)

Decisions for adding and editing text on a page:

- **Slots.** The top area is the headline, the bottom area is the caption, every placeholder or spacer block is body text. The headline and caption rows only exist while they hold a text (or while a slot is being picked).
- **Add.** Hinzufügen → "Text hinzufügen" shows every free slot with a dashed outline and an add icon. Tapping one zooms the page to it and opens the keyboard. A body text replaces the photo or spacer of its block. One text per slot.
- **Toolbar.** Tapping a placed text selects it (2px primary border) and shows the `ToolbarEditor` (Figma `toolbar-editor`): Aa morphs the pill into Headline / Body / Caption and restyles that text, the pencil edits it (same zoom and keyboard), the trash deletes it. Deleting a body text frees the block again (the photo shows) so the layout stays. Deleting a headline or caption removes its row. Tapping outside deselects.
- **State.** Texts live in `ProjectBuilder` by page (`PageTexts` in `layouts/types.ts`), so reloading resets. Changing a page's layout drops its body texts, because they are keyed by block index.
