# @pixum/design-system

Shared design system for new Pixum Proto Lab projects. Projects opt in explicitly. Existing projects do not use it.

## Status: tokens, fonts, icons and Button done

Tokens, fonts and the icon default come from the Figma Foundation library, components from the "APP - Component Lib" file. Spacing and sizing tokens are intentionally not included. See the [showcase](../../projects/design-system-showcase) for every component state (`pnpm --filter design-system-showcase dev`). Its first section is an overview with one card per component.

When you add a component, add its section in the showcase's `src/App.tsx` (with an `id`) and one entry in `src/Overview.tsx` with the same `id`.

| Folder | Purpose | State |
|---|---|---|
| `src/tokens/` | Design tokens | `colors.css` (`--color-*`, Light in `:root`, Dark under `:root[data-theme='dark']`), `typography.css` (`--text-<style>-*`, in rem), `effects.css` (`--elevation-1..3`, `--blur-md`) and `borders.css` (`--border-width-*`, `--border-radius-*`) |
| `src/fonts/` | Font files and `fonts.css` (`@font-face`) for Bricolage Grotesque and Inter (both variable fonts) | done |
| `src/components/` | Reusable UI components, one folder each with a CSS Module | `Button`, `IconButton`, `Chip`, `ChipGroup`, `SegmentedControl`, `Slider`, `Checkbox`, `Radio`, `Switch`, `TextField`, `Stepper`, `SearchBar`, `ProductTile`, `List`, `ListRow`, `ListItem`, `SingleChoiceItem`, `Flag`, `ImageLabel`, `ImagePicker`, `PhotoFolder`, `FolderThumbnail`, `Toast`, `BottomSheet`, `Alert`, `ActionSheet`, `InlineTip`, `Navbar`, `Topbar`, `Tabbar`, `Bottombar`, `BottomBarIcon`, `SourceBar`, `SourceBarIcon`, `SelectionPreview`, `ActionBar`, `ActionBarIcon`, `ToolbarEditor`, `ToolbarZoom` |
| `src/icons/` | Icon CSS defaults (`icons.css`: Rounded, weight 400, filled). The font is generated per project, see Icons | done |
| `scripts/` | `pixum-icons`: generates the per-project icon font | done |
| `src/styles/` | Shared CSS, exported as `@pixum/design-system/styles` | `index.css` imports fonts, icon defaults and all tokens |

## Using it in a project

Add the dependency in the project's `package.json`:

```json
"dependencies": { "@pixum/design-system": "workspace:*" }
```

Then run `pnpm install` at the repo root and import:

```tsx
import '@pixum/design-system/styles'
import { Button } from '@pixum/design-system'
```

## Button

Built from the Figma `button`. Only the combinations that exist in Figma are allowed, and TypeScript rejects the rest.

```tsx
<Button>Label</Button>                                   {/* medium primary */}
<Button variant="secondary" iconLeft={<span className="material-symbols-rounded">add</span>}>Label</Button>
<Button variant="highlighted">Add to cart</Button>       {/* medium only, fixed cart icon */}
<Button size="large" variant="secondary">Label</Button>  {/* fills the container width */}
<Button size="link" href="/help">Help</Button>           {/* <a> with href, otherwise <button> */}
```

| Size | Variants | Icons |
|---|---|---|
| `medium` (default) | `primary` (default), `secondary`, `tertiary` | `iconLeft`, `iconRight` |
| `medium` | `highlighted` | fixed cart icon |
| `large` | `primary`, `secondary` | none |
| `link` | `primary` | none |

Pressed, focused and disabled use the native `:active`, `:focus-visible` and `disabled`, so there are no props for them. Figma has no hover state, so there is none. Consumers need the `vite/client` types for the CSS Module import.

## IconButton

Built from the Figma `button-icon`. The button is the touch area, and the visible circle inside is smaller for medium and small.

```tsx
<IconButton aria-label="Close">
  <span className="material-symbols-rounded">close</span>
</IconButton>
<IconButton aria-label="Close" size="small" bordered={false}>…</IconButton>
```

| Prop | Values |
|---|---|
| `aria-label` | required, because there is no visible text |
| `size` | `large` (default: 48px circle, 24px icon), `medium` (36px circle in a 48px area, 20px icon), `small` (24px circle in a 44px area, 16px icon) |
| `bordered` | `true` (default) or `false` |

Figma defines no hover and no disabled state, so there is no `disabled` prop. The focus ring surrounds the whole touch area, as in Figma.

## Chip and ChipGroup

Built from the Figma `chip`. Alone, a chip is a toggle button controlled by `selected`. In a `ChipGroup`, exactly one chip is selected at a time.

```tsx
<Chip selected={on} onClick={() => setOn(!on)}>Label</Chip>

<ChipGroup aria-label="Format" value={format} onChange={setFormat}>
  <Chip value="square">Square</Chip>
  <Chip value="landscape">Landscape</Chip>
</ChipGroup>
```

- A group uses the radio pattern (`role="radiogroup"`). Arrow keys, Home and End move the selection, and only the selected chip is a tab stop.
- `aria-label` and `onChange` are required on a group. Inside a group a chip takes `value` and no `selected`.
- Figma defines no pressed, hover or disabled state for the chip, so there are none. The group wraps onto several lines on narrow screens, which Figma does not show.

## Checkbox, Radio and Switch

Built from the Figma "Data entry" page. All three are real native inputs, wrapped in a `<label>`, so forms, clicks and keyboard work natively. The colors come from tokens (selected states use `--color-primary-fixed`), so they follow Light and Dark mode. Figma only designed the Light look.

```tsx
<Checkbox label="I accept the terms" checked={ok} onChange={(e) => setOk(e.target.checked)}
          error={!ok} errorMessage="Please accept this" />
<Checkbox aria-label="Select all" indeterminate />

<Radio name="paper" value="matte" label="Matte" checked={paper === 'matte'} onChange={() => setPaper('matte')} />

<Switch aria-label="Notifications" checked={on} onChange={(e) => setOn(e.target.checked)} />
```

- **Accessible name:** without a visible `label`, `aria-label` is required (always for `Switch`, which has no text in Figma).
- **Checkbox:** `indeterminate` shows a dash. `error` shows a red border on an empty box, and `errorMessage` appears under the label. Error styling disappears once the box is checked.
- **Radio:** radios with the same `name` form a group, and the browser handles the arrow keys. There is no group component, because Figma has none.
- **Not in Figma, so not built:** focus, pressed, hover, disabled and animation. There is no `disabled` prop. By decision, no focus indicator is drawn either, so keyboard users get no visible focus on these three.
- **Dark mode:** `--color-error` is a light pink in the Dark tokens, so the error border and message are near-white there.

## TextField

Built from the Figma "Text field". The Figma variants (default, pressed, rested, error, disabled) are states of one native `<input>`: empty shows the label inside the field, focused or filled moves it above, and `error` and `disabled` switch the look.

```tsx
<TextField label="E-mail" description="We never share it" value={email} onChange={(e) => setEmail(e.target.value)} />
<TextField label="Phone" optional />
<TextField label="Password" type="password" error="Too short" />
<TextField label="Label" defaultValue="Content" disabled />
```

- **Props:** `label` (required, doubles as placeholder, so there is no `placeholder`), `description`, `error` (message string, replaces `description`), `optional`, plus every native input attribute.
- **Password:** `type="password"` adds a show/hide button (the Figma eye icon). Figma defines no behavior for it, so this is our choice.
- **Icons:** needs `error`, `block`, `visibility` and `visibility_off` in the project's `icons.json`.
- **Not in Figma, so not built:** hover, and a focus-visible ring (the border change is the focus indicator). Width is 100%, so the container sets it (Figma: 360px).

## Stepper

Built from the Figma "Stepper" (`1-trash`, `1-minus`, `2`).

```tsx
<Stepper aria-label="Quantity" value={qty} onChange={setQty} onRemove={removeItem} />
```

- At `min` (default 1), the left button is a trash button when `onRemove` is set, otherwise an inert minus. Above `min` it is a minus.
- Button names are English ("Decrease", "Increase", "Remove"). `aria-label` on the group is required.
- **Icons:** needs `add`, `remove` and `delete` in `icons.json`.
- **Not in Figma, so not built:** hover, pressed, disabled, a maximum. The inert minus looks like the others.

## SearchBar

Built from the Figma "Searchbar" (empty, active, entered). A controlled input: the placeholder shows while empty, the typed text uses the Subheadline style.

```tsx
<SearchBar value={query} onChange={setQuery} onCancel={() => setQuery('')} />
```

- `onChange` receives the string, not the event. `placeholder` defaults to "Search" and is also the accessible name. Other native input attributes (e.g. `onKeyDown` to submit) pass through.
- A clear button (the Figma `close-circle`) shows while there is text. The round cancel button next to the bar shows when `onCancel` is set and the bar is focused or has text. Pressing it calls `onCancel` and blurs the input.
- **Icons:** needs `search`, `cancel` and `close` in `icons.json`.
- **Not in Figma, so not built:** hover and a focus ring (the caret is the focus indicator). The "Clear" and "Cancel" button names are English.

## ProductTile

Built from the Figma "product-tile" (Big product, Small product).

```tsx
<ProductTile image={fotobuch} label="Pixum Fotobuch" flag="recommended" href="/fotobuch" />
<ProductTile variant="small" image={mug} title="Tassen" description="Tassen" flag="new" onClick={open} />
```

- `big` (default) needs `label`, shown in a white pill at the bottom. `small` needs `title` and takes an optional `description`. `flag` is the small badge at the top left (blue on big, yellow on small, text up to you).
- The whole tile is the click target: an `<a>` with `href`, otherwise a `<button>`. So the pill of the big tile is not a `Button` (a button inside a link is invalid). The image is decorative, the label or title is the accessible name.
- Width is 100%, so the container sets it (Figma: 360px big, 172px small). The big tile keeps the Figma ratio 360 : 287.5.
- **Not in Figma, so not built:** hover and pressed. Images come from the project, the showcase uses two downscaled samples from the Figma file.

## List and ListRow

Built from the Figma "List" (the row) and its "Item list" examples (rows grouped on a background). `List` is the rounded background with dividers, `ListRow` is the row.

```tsx
<List>
  <ListRow icon={<span className="material-symbols-rounded">settings</span>} title="Settings" chevron href="/settings" />
  <ListRow title="Wi-Fi only" description="Saves mobile data" trailing={<Switch aria-label="Wi-Fi only" checked={on} onChange={…} />} />
</List>
<List tone="error"><ListRow title="Delete account" onClick={…} /></List>
```

- A row is an `<a>` with `href`, a `<button>` with `onClick`, or a plain `<div>`. `chevron` shows the arrow on clickable rows.
- `trailing` holds a control such as `Switch`. Such a row is not clickable itself, because a control inside a link or button is invalid HTML (Figma shows the whole row as a button).
- `tone="error"` is the red variant (Figma's destructive example).
- **Icons:** `chevron_right` for `chevron`. The row's own `icon` is whatever you pass.
- **Not in Figma, so not built:** hover and pressed.

## ListItem

Built from the Figma "List Item" (Is selected false / true). One option out of several. Clicking usually selects it and closes the page.

```tsx
<ListItem icon={…} title="Deutschland" description="…" detail="0,00€" selected={country === 'de'} onClick={() => pick('de')} />
```

- `selected` shows the blue border, the check and the blue title. It sets `aria-current` on the button. `detail` is the extra line (a price in Figma). `icon` and `description` are optional.
- **Icons:** needs `check`.

## SingleChoiceItem

Built from the Figma "Single choice Item". A choice in a group, for example in a configuration. Unlike a list item, choosing only marks the choice, and a button elsewhere confirms it.

```tsx
<SingleChoiceItem name="size" value="a4" title="A4" flag="recommended" description="…" detail="0,00€"
                  checked={size === 'a4'} onChange={() => setSize('a4')} />
```

- A native radio input inside a `<label>`, so items with the same `name` form a group and the arrow keys move between them. `flag` is the small "recommended" badge.
- Unlike Checkbox, Radio and Switch, ListItem and SingleChoiceItem draw a 2px focus ring, because the selected border alone is not a focus indicator.

## Toast

Built from the Figma "Toast" (Neutral, Success, Error). Only the look: placing it as a floating element and removing it after a while is up to the screen.

```tsx
<Toast variant="success" title="Saved" description="Your changes are in" onClose={() => setOpen(false)} />
<Toast title="Undo?" action={{ label: 'Undo', onClick: undo }} />
```

- `variant` (default `neutral`), `title`, optional `description`, `icon` (default true), `action` (a text button) and `onClose` (shows the close button). Width is 100%, so the container sets it (Figma: 360px).
- An error toast has `role="alert"`, the others `role="status"`.
- The Figma icon tile uses a 50% white layer for neutral and error but a full one for success. That is copied as is, it may be a slip in Figma.
- **Icons:** needs `info`, `check_circle`, `block` and `close`.
- **Not in Figma, so not built:** hover, pressed and any enter or exit animation. The "Close" button name is English.

## BottomSheet

Built from the Figma "modal-bottom-sheet" and "interactive-bottom-sheet" (with the ".bottom sheet header" and ".drawer-tipp").

```tsx
<BottomSheet title="Headline" description="Optional" onInfo={showInfo} onClose={close}>…</BottomSheet>
<BottomSheet variant="interactive" open={open} onClose={() => setOpen(false)} title="Headline" headerContent={<ChipGroup …/>}>…</BottomSheet>
```

- `variant` `modal` (default) or `interactive`. `onInfo` is modal only, `headerContent` (chips, a checkbox), `actions` (small `IconButton`s left of Close) and `open` are interactive only.
- **Modal:** the look only, white with a rounded top (`role="dialog"`). Placing it at the bottom and the scrim are up to the screen. Width is 100% up to 640px, Figma: 392px.
- **Interactive:** blue, with hairlines around the header, for content the user keeps working with. It positions itself inside its nearest positioned parent, so put it in the screen container (`position: relative`). It opens at 50% of that height. Dragging the handle up opens it to 90%, dragging it down closes it (it calls `onClose`, and goes back to 50% if there is none). A click on the handle, or Enter on it, switches between 50% and 90%. Escape calls `onClose`. The content scrolls under the fixed header. `open={false}` slides it out and makes it `inert`.
- **Icons:** needs `info` and `close`.
- **Not in Figma, so not built:** hover, pressed. The open, close and snap motion (300ms, no motion with reduced-motion) and the drag thresholds are my own, as is the 50% / 90% (from the brief, not in Figma). The Figma header's second icon button (a deprecated shuffle icon) is left out. The "Close", "Info", "Expand" and "Collapse" button names are English.

## Alert

Built from the Figma "Alert" (Primary, Primary & Secondary). `<Alert title="Delete?" description="…" primaryAction={{ label: 'Delete', onClick }} secondaryAction={{ label: 'Cancel', onClick }} />`. It has `role="alertdialog"`. Centering it over a scrim and trapping focus is up to the screen. Width is 100%, Figma: 270px.

## ActionSheet

Built from the Figma "Action sheet". `<ActionSheet aria-label="Actions" options={[{ label, onClick }]} onCancel={cancel} />`. `cancelLabel` defaults to "Cancel". Width is 100%, Figma: 360px.

## ImagePicker

Built from the Figma "Image-picker" (Selection type checkbox, stepper, favorite; Is selected; State Is excluded). A photo in a picker grid. The tile is square and 100% wide, so the grid sets the size (Figma: 169px, 128px in a grid).

```tsx
<ImagePicker src={url} alt="Mug" selected={on} onSelect={toggle} onExpand={enlarge} label="Page 1" />
<ImagePicker src={url} alt="Mug" selection="stepper" selected quantity={n} onQuantityChange={setN} onSelect={toggle} />
<ImagePicker src={url} alt="Mug" selection="favorite" selected={fav} onSelect={toggleFav} />
<ImagePicker src={url} alt="Mug" excluded excludedLabel="Already used" />
```

- The photo is the select button (`aria-pressed`). The enlarge button and the stepper are separate buttons next to it, so there are no buttons inside a button (Figma draws the whole tile as one button). With `favorite` the heart is the only control, the photo is not a button.
- The Figma "Selection type = true" (unselected) look is the unselected `checkbox` and `stepper` tile. Its small 20% pill in the top right corner is left out, it looks like a hidden hit area.
- `label` uses `ImageLabel`. It is not shown for `favorite` or a selected `stepper`, as in Figma.
- **Icons:** needs `open_in_full`, `check`, `favorite` and `cancel`. Figma's own icons for enlarge and the filled heart ("mothers day") could not be fetched, so these are the closest Material Symbols. The filled heart is `--color-error`, check it against Figma.
- **Not in Figma, so not built:** hover and pressed. An excluded tile can not be selected (my choice). The excluded label text in Figma is "is exluded" (typo), the default here is "Excluded". "Enlarge", "Favorite" and "Quantity" are English.

## PhotoFolder

Built from the Figma "photo-folder" (Type default, highlight; the prop is called `variant` because `type` is the native button type). `<PhotoFolder src={url} title="Folder name" subtitle="43.210 Photos" onClick={open} />`. Default is a square cover with the text on the left, `variant="highlight"` is round with the text centered. It is a `<button>` and takes the usual button props. Width is 100%, Figma: 172px default and 136px highlight.

## FolderThumbnail

Built from the Figma "folder-thumbnail" (Shape square, round; Content image, more images). `<FolderThumbnail src={url} shape="round" more="+21" />`. `more` dims the photo (40% black, 2px blur) and shows the text on top. `icon` sits at the bottom left, for example a camera. Both are only built for the combination Figma shows (`more` on round, `icon` on square), but nothing stops you from combining them. The radius of round (40px) is Figma's value, there is no token. Width is 100% and the thumbnail is square (Figma: 172px square, 136px round).

## Flag

Built from the Figma "Recomandation flag". `<Flag>recommended</Flag>` is the blue primary, `<Flag state="secondary">new</Flag>` the yellow one. `ProductTile` and `SingleChoiceItem` use it for their `flag`.

## ImageLabel

Built from the Figma "image-label": a 22px pill with a check, laid over an image. `<ImageLabel>Page 1</ImageLabel>`. It is at most 85px wide and cuts longer text off with an ellipsis. Needs the icon `check_circle`.

## InlineTip

Built from the Figma "Inline tip" (Theme Default, Highlight, Success). A tip inside the page flow.

```tsx
<InlineTip title="Choose a cover design" description="Click on the cover page and open the layout tab." onClose={hide} />
<InlineTip theme="highlight" icon={<span className="material-symbols-rounded">settings</span>} title="…" />
```

- `theme`, `title`, optional `description`, `action` (text button), `onClose` (close button) and `icon`. The default icon is the Figma card glyph (`src/icons/template.svg`, colored by the theme). Pass your own node to replace it, or `null` for none.
- **Icons:** needs `close` when `onClose` is set.
- **Not in Figma, so not built:** hover and pressed.

## Navigation: Navbar, Topbar, Tabbar, Bottombar

Built from the Figma "Navigation" page. The status bar and the home indicator are not built, because the device draws them. Width is 100%, so the container sets it (Figma: 392px). Placing the bars (fixed, sticky) is up to the screen. Figma defines no hover, pressed or disabled state, so there are none.

`Navbar` and `Tabbar` have a `type`, and each type has its own props, so TypeScript rejects the rest. `Topbar` (white fading to transparent) wraps a `Navbar`, `Bottombar` (translucent, hairline above) wraps a `Tabbar`.

```tsx
<Topbar>
  <Navbar type="page-navigation" title="Page" onBack={back}
          actions={<IconButton aria-label="Settings" bordered={false}>…</IconButton>} />
</Topbar>

<Bottombar>
  <Tabbar type="home">
    <BottomBarIcon variant="shop" active />
    <BottomBarIcon variant="projects" onClick={openProjects} />
  </Tabbar>
</Bottombar>
```

| Navbar `type` | Props |
|---|---|
| `home` | `actions` (Pixum logo on the left) |
| `page-navigation` | `title`, `onBack`, `actions` |
| `project-builder` | `onBack`, `actions`. Figma also shows an action bar below, which is not built. |
| `page-editor` | `title`, `onClose`, `onTitleClick`, `done: { label, onClick }` |
| `search` | `title`, `onBack`, `search` (the props of `SearchBar`) |
| `photo-picker` | `title`, `onBack`, `cancel`, `done`, `onSearch`, `sources` (the props of `SourceBar`) |

| Tabbar `type` | Props |
|---|---|
| `home` | children: `BottomBarIcon`s |
| `page-editor` | `tabs: { id: 'embossing' \| 'add' \| 'layouts' \| 'background', label }[]` |
| `project-builder` | `price`, `note`, `action` (a primary button with the cart icon) |
| `configuration` | `price`, `action` |
| `button` | `action`, `secondaryAction` (large buttons) |
| `photo-selection` | `preview` (the props of `SelectionPreview`), `count`, `label`, `subline`, `action` |

- **Slots:** `actions` takes `IconButton`s (use `bordered={false}`, as in Figma) or a link `Button`. Button names are English ("Back", "Close", "Search"), and `backLabel`, `closeLabel` and `searchLabel` replace them. All other texts come from the props.
- **Icons:** `arrow_back`, `close`, `more_vert`, `search` (Navbar), `edit` (Tabbar), and the ones of `SearchBar`, `SourceBar` and `BottomBarIcon`.

### BottomBarIcon

One bottom navigation item: `<BottomBarIcon variant="shop" active />`. Variants `shop`, `home` ("Products"), `projects`, `cart`, `blog` and `inspo`. Active is blue with a filled icon and sets `aria-current="page"`. `label` replaces the Figma label. Figma labels both `blog` and `inspo` "News", which may be a slip. Inactive items use `--color-on-surface`, as in the component. Figma's own bottombar overrides them with `--color-on-surface-variant`. Icons: `storefront`, `home`, `perm_media`, `shopping_cart`, `mail`, `emoji_objects`.

### SourceBar and SourceBarIcon

```tsx
<SourceBar sources={['project', 'ios-gallery', 'google', 'add']} value={source} onChange={setSource} />
```

`SourceBarIcon` variants: `project`, `ios-gallery`, `an-gallery`, `google`, `onedrive`, `dropbox`, `add`. The selected one is blue with a line below and sets `aria-current`. The brand icons (iOS gallery, Google Photos, OneDrive, Dropbox) are the Figma SVGs in `src/icons/`. The rest are Material Symbols (`perm_media`, `photo_library`, `add`). Figma shows at most four sources, more scroll sideways.

### SelectionPreview

`<SelectionPreview aria-label="Edit selection" front={a} back={b} />`: the thumbnail of selected photos with an edit icon (needs `edit`). Without `back` it is one thumbnail, with `back` a second one sticks out behind it (4px to the left, as in Figma). The images come from the project.

### Not exact

Figma uses its own icons for some Material names, so these differ slightly: `layouts` (`dashboard`), `background` (`water_drop`), `more_vert` next to the page editor title, `an-gallery` (`photo_library`) and `project` (`perm_media`). The Material icons are weight 400, Figma's tab icons weight 300.

## Icons

Google Material Symbols Rounded, weight 400, **filled by default**. The design system only provides the CSS defaults (`src/icons/icons.css`). It does not ship the font. Each project generates a font with **only the icons it uses**, which is a few KB instead of 5.4 MB.

In the project:

1. Create `icons.json` with the icon names (underscores, as on [fonts.google.com/icons](https://fonts.google.com/icons?icon.set=Material+Symbols&icon.style=Rounded)):

   ```json
   ["check_circle", "home", "search"]
   ```
2. Add the script `"icons": "pixum-icons"` to the project's `package.json`, and run `pnpm --filter <project> icons`. It downloads the subset once and writes `src/icons/material-symbols.woff2` and `.css`. **Commit both files.** Nothing is loaded from Google at runtime.
3. Import the generated CSS once, next to the design-system styles:

   ```tsx
   import '@pixum/design-system/styles'
   import './icons/material-symbols.css'
   ```
4. Use the icons:

   ```html
   <span class="material-symbols-rounded">home</span>
   <span class="material-symbols-rounded icon-outlined">home</span> <!-- unfilled -->
   ```

Run the script again whenever `icons.json` changes. Unknown names are rejected with an error, because Google would silently ignore them.

Not covered: the Figma icon page also has custom Pixum icons (flags, `dhl`, `pixum_sun`…) and icons whose Figma name differs from the Google name. Those are not Material Symbols and need a separate step.

## How it is built

There is no build step. `package.json` points `exports` at `src/`, and the consuming project's Vite compiles it. Consumers need `react` and `react-dom` 19 (peer dependencies).
