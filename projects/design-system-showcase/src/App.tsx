import { useState, type CSSProperties } from 'react'
import { Overview } from './Overview'
import fotobuch from './assets/fotobuch.jpg'
import tassen from './assets/tassen.jpg'
import thumbBack from './assets/thumb-back.jpg'
import thumbFront from './assets/thumb-front.jpg'
import { ActionBar, ActionBarIcon, ActionSheet, Alert, BottomBarIcon, Bottombar, BottomSheet, Button, Checkbox, Chip, ChipGroup, Flag, FolderThumbnail, IconButton, ImageLabel, ImagePicker, InlineTip, List, ListItem, ListRow, Navbar, PhotoFolder, ProductTile, Radio, SearchBar, SegmentedControl, SelectionPreview, Slider, SingleChoiceItem, SourceBar, SourceBarIcon, Stepper, Switch, Tabbar, TextField, Toast, ToolbarEditor, ToolbarZoom, Topbar, type SourceVariant, type ToolbarEditorStyle } from '@pixum/design-system'
import margin1 from './assets/margin-1.svg'
import shuffle from './assets/shuffle.svg'
import tune from './assets/tune.svg'
import margin2 from './assets/margin-2.svg'
import margin3 from './assets/margin-3.svg'
import margin4 from './assets/margin-4.svg'

const sliderOptions = ['0', '8', '16', '24'].map((v) => ({ value: v, label: `${v} px` }))

const tabOptions = [
  { value: 'layout', label: 'Layout' },
  { value: 'background', label: 'Hintergrund' },
  { value: 'text', label: 'Text' },
]

const marginOptions = [
  { value: '1', label: 'No margin', icon: margin1 },
  { value: '2', label: 'Small margin', icon: margin2 },
  { value: '3', label: 'Medium margin', icon: margin3 },
  { value: '4', label: 'Large margin', icon: margin4 },
]

const add = <span className="material-symbols-rounded">add</span>
const arrow = <span className="material-symbols-rounded">arrow_forward</span>
const photo = <span className="material-symbols-rounded">add_photo_alternate</span>
// The Figma header icons of the interactive bottom sheet (tune, shuffle), drawn from the SVG in the icon button's text color.
const mask = (src: string): CSSProperties => ({ WebkitMaskImage: `url("${src}")`, maskImage: `url("${src}")` })
const settings = <span className="material-symbols-rounded">settings</span>
const close = <span className="material-symbols-rounded">close</span>
const person = <span className="material-symbols-rounded">person</span>
const undo = <span className="material-symbols-rounded">undo</span>
const redo = <span className="material-symbols-rounded">redo</span>

const noop = () => {}
const tabItems = ['shop', 'home', 'projects', 'cart', 'blog', 'inspo'] as const
const allSources: SourceVariant[] = ['project', 'ios-gallery', 'an-gallery', 'google', 'onedrive', 'dropbox', 'add']

export function App() {
  const [tab, setTab] = useState<(typeof tabItems)[number]>('shop')
  const [source, setSource] = useState<SourceVariant>('ios-gallery')
  const [navQuery, setNavQuery] = useState('')
  const [dark, setDark] = useState(false)
  const [chip, setChip] = useState(false)
  const [margin, setMargin] = useState('3')
  const [gap, setGap] = useState('8')
  const [segment, setSegment] = useState('layout')
  const [textStyle, setTextStyle] = useState<ToolbarEditorStyle>('body')
  const [format, setFormat] = useState<string | undefined>('square')
  const [agree, setAgree] = useState(false)
  const [paper, setPaper] = useState('matte')
  const [notify, setNotify] = useState(true)
  const [email, setEmail] = useState('')
  const [country, setCountry] = useState('de')
  const [size, setSize] = useState('a4')
  const [wifiOnly, setWifiOnly] = useState(true)
  const [toastOpen, setToastOpen] = useState(true)
  const [tipOpen, setTipOpen] = useState(true)
  const [alertOpen, setAlertOpen] = useState(false)
  const [actionsOpen, setActionsOpen] = useState(false)
  const [sheetFilter, setSheetFilter] = useState('all')
  const [sheetOpen, setSheetOpen] = useState(true)
  const [picked, setPicked] = useState<Record<string, boolean>>({ a: true })
  const [pickQty, setPickQty] = useState(2)
  const [fav, setFav] = useState(true)
  const [query, setQuery] = useState('')
  const [query2, setQuery2] = useState('searchterm')
  const [qty, setQty] = useState(1)
  const [qty2, setQty2] = useState(1)
  const toggle = () => {
    document.documentElement.dataset.theme = dark ? 'light' : 'dark'
    setDark(!dark)
  }

  return (
    <main>
      <header>
        <h1>Design System Showcase</h1>
        <Button variant="tertiary" onClick={toggle}>
          {dark ? 'Light mode' : 'Dark mode'}
        </Button>
      </header>

      <Overview />

      <section id="button">
        <div className="section-head">
          <h2>Button</h2>
          <Button size="link" href="#overview">Back to overview</Button>
        </div>
        <p className="note">
          Pressed and focused states are native: hold the mouse down on a button, or press Tab to focus it.
        </p>

        {(['primary', 'secondary', 'tertiary'] as const).map((variant) => (
          <div className="row" key={variant}>
            <small>Medium {variant}</small>
            <Button variant={variant}>Button</Button>
            <Button variant={variant} iconLeft={add}>Button</Button>
            <Button variant={variant} iconRight={arrow}>Button</Button>
            <Button variant={variant} disabled>Button</Button>
            <Button variant={variant} iconLeft={add} disabled>Button</Button>
          </div>
        ))}

        <div className="row">
          <small>Highlighted</small>
          <Button variant="highlighted">Add to cart</Button>
          <Button variant="highlighted" disabled>Add to cart</Button>
        </div>

        <div className="row">
          <small>Large</small>
          <div className="large-col">
            <Button size="large">Button</Button>
            <Button size="large" variant="secondary">Button</Button>
            <Button size="large" disabled>Button</Button>
            <Button size="large" variant="secondary" disabled>Button</Button>
          </div>
        </div>

        <div className="row">
          <small>Link</small>
          <Button size="link">Link</Button>
          <Button size="link" href="#">Link (anchor)</Button>
          <Button size="link" disabled>Link</Button>
        </div>
      </section>
      <section id="icon-button">
        <div className="section-head">
          <h2>Icon button</h2>
          <Button size="link" href="#overview">Back to overview</Button>
        </div>
        <p className="note">
          The button is the touch area (48 or 44px). Medium and small have a smaller visible circle.
        </p>

        {([true, false] as const).map((bordered) => (
          <div className="row" key={String(bordered)}>
            <small>{bordered ? 'With border' : 'No border'}</small>
            <IconButton aria-label="Close" size="large" bordered={bordered}>{close}</IconButton>
            <IconButton aria-label="Close" size="medium" bordered={bordered}>{close}</IconButton>
            <IconButton aria-label="Close" size="small" bordered={bordered}>{close}</IconButton>
          </div>
        ))}
      </section>
      <section id="chip">
        <div className="section-head">
          <h2>Chip</h2>
          <Button size="link" href="#overview">Back to overview</Button>
        </div>
        <p className="note">
          Alone, a chip is a toggle button. In a group, one chip is selected at a time, and the arrow keys move the selection.
        </p>

        <div className="row">
          <small>Single chips</small>
          <Chip selected={false}>Label</Chip>
          <Chip selected>Label</Chip>
          <Chip selected={chip} onClick={() => setChip(!chip)}>Toggle me</Chip>
        </div>

        <div className="row">
          <small>Chip group</small>
          <ChipGroup aria-label="Format" value={format} onChange={setFormat}>
            <Chip value="square">Square</Chip>
            <Chip value="landscape">Landscape</Chip>
            <Chip value="portrait">Portrait</Chip>
            <Chip value="panorama">Panorama</Chip>
          </ChipGroup>
        </div>
      </section>
      <section id="segmented-control">
        <div className="section-head">
          <h2>Segmented control</h2>
          <Button size="link" href="#overview">Back to overview</Button>
        </div>
        <p className="note">
          One choice from icon segments (Figma shows 4) or text segments (Figma shows 3). An icon option needs an accessible label, a text option shows its label. The arrow keys move the selection.
        </p>

        <div className="row">
          <small>Selected: first, second, third, fourth</small>
          {['1', '2', '3', '4'].map((v) => (
            <div key={v} style={{ width: 360 }}>
              <SegmentedControl aria-label={`Margin, option ${v} selected`} options={marginOptions} value={v} onChange={() => {}} />
            </div>
          ))}
        </div>

        <div className="row">
          <small>Interactive</small>
          <div style={{ width: 360 }}>
            <SegmentedControl aria-label="Margin" options={marginOptions} value={margin} onChange={setMargin} />
          </div>
        </div>

        <div className="row">
          <small>Text segments</small>
          <div style={{ width: 360 }}>
            <SegmentedControl aria-label="Ansicht" options={tabOptions} value={segment} onChange={setSegment} />
          </div>
        </div>
      </section>
      <section id="slider">
        <div className="section-head">
          <h2>Slider</h2>
          <Button size="link" href="#overview">Back to overview</Button>
        </div>
        <p className="note">
          One choice from a few steps on a track. The knob snaps to the steps, each has a tick. Drag, tap or use the arrow keys.
        </p>

        <div className="row">
          <small>Selected: first, second, third, fourth</small>
          {sliderOptions.map((o) => (
            <div key={o.value} style={{ width: 346 }}>
              <Slider aria-label={`Abstand, ${o.label} selected`} options={sliderOptions} value={o.value} onChange={() => {}} />
            </div>
          ))}
        </div>

        <div className="row">
          <small>Interactive</small>
          <div style={{ width: 346 }}>
            <Slider aria-label="Abstand" options={sliderOptions} value={gap} onChange={setGap} />
          </div>
        </div>
      </section>
      <section id="toolbar-editor">
        <div className="section-head">
          <h2>Toolbar editor</h2>
          <Button size="link" href="#overview">Back to overview</Button>
        </div>
        <p className="note">
          Floating contextual toolbar for the selected element: text style, edit, delete. The text style button morphs the pill into a
          segmented control with a back arrow. The container positions it.
        </p>

        <div className="row">
          <small>Interactive (tap the Aa button, then pick a style)</small>
          <ToolbarEditor value={textStyle} onChange={setTextStyle} onEdit={() => {}} onDelete={() => {}} />
        </div>

        <div className="row">
          <small>Without text style (images): edit and delete only</small>
          <ToolbarEditor onEdit={() => {}} onDelete={() => {}} />
        </div>

        <div className="row">
          <small>Without onEdit (cliparts): delete only</small>
          <ToolbarEditor onDelete={() => {}} />
        </div>
      </section>
      <section id="toolbar-zoom">
        <div className="section-head">
          <h2>Toolbar zoom</h2>
          <Button size="link" href="#overview">Back to overview</Button>
        </div>
        <p className="note">
          Floating contextual toolbar with the zoom buttons. Each button can be disabled (dimmed to 30%), e.g. at the maximum or minimum
          zoom. The container positions it.
        </p>

        <div className="row">
          <small>Default</small>
          <ToolbarZoom onZoomIn={() => {}} onZoomOut={() => {}} />
        </div>

        <div className="row">
          <small>Zoom in disabled (as in Figma)</small>
          <ToolbarZoom onZoomIn={() => {}} onZoomOut={() => {}} zoomInDisabled />
        </div>

        <div className="row">
          <small>Zoom out disabled</small>
          <ToolbarZoom onZoomIn={() => {}} onZoomOut={() => {}} zoomOutDisabled />
        </div>
      </section>
      <section id="checkbox">
        <div className="section-head">
          <h2>Checkbox</h2>
          <Button size="link" href="#overview">Back to overview</Button>
        </div>
        <p className="note">Without a visible label, an accessible name is required.</p>

        <div className="row">
          <small>No label</small>
          <Checkbox aria-label="Unselected" />
          <Checkbox aria-label="Selected" defaultChecked />
          <Checkbox aria-label="Intermediate" indeterminate />
          <Checkbox aria-label="Error" error />
        </div>
        <div className="row">
          <small>With label</small>
          <Checkbox label="label" />
          <Checkbox label="label" defaultChecked />
          <Checkbox label="label" indeterminate />
          <Checkbox label="label" error errorMessage="Please accept this" />
        </div>
        <div className="row">
          <small>Interactive</small>
          <Checkbox
            label="I accept the terms"
            checked={agree}
            onChange={(e) => setAgree(e.target.checked)}
            error={!agree}
            errorMessage="Please accept this"
          />
        </div>
      </section>

      <section id="radio">
        <div className="section-head">
          <h2>Radio</h2>
          <Button size="link" href="#overview">Back to overview</Button>
        </div>
        <p className="note">Radios with the same name form a group. The arrow keys move between them.</p>

        <div className="row">
          <small>No label</small>
          <Radio name="plain" value="off" aria-label="Unselected" />
          <Radio name="plain" value="on" aria-label="Selected" defaultChecked />
        </div>
        <div className="row">
          <small>With label</small>
          {['matte', 'glossy', 'silk'].map((v) => (
            <Radio key={v} name="paper" value={v} label={v} checked={paper === v} onChange={() => setPaper(v)} />
          ))}
        </div>
      </section>

      <section id="switch">
        <div className="section-head">
          <h2>Switch</h2>
          <Button size="link" href="#overview">Back to overview</Button>
        </div>
        <p className="note">The switch has no visible text in Figma, so an accessible name is required.</p>

        <div className="row">
          <small>Off / on</small>
          <Switch aria-label="Off" />
          <Switch aria-label="On" defaultChecked />
        </div>
        <div className="row">
          <small>Interactive</small>
          <Switch aria-label="Notifications" checked={notify} onChange={(e) => setNotify(e.target.checked)} />
          <span>{notify ? 'Notifications on' : 'Notifications off'}</span>
        </div>
      </section>

      <section id="text-field">
        <div className="section-head">
          <h2>Text field</h2>
          <Button size="link" href="#overview">Back to overview</Button>
        </div>
        <p className="note">
          The label sits inside the field while it is empty and moves above when you type or focus it. Focus the fields to see the border change.
        </p>

        <div className="row">
          <small>Empty</small>
          <div className="field-col"><TextField label="Label" description="more information" /></div>
        </div>
        <div className="row">
          <small>Filled</small>
          <div className="field-col"><TextField label="E-mail" defaultValue="pavlin@pixum.de" description="more information" /></div>
        </div>
        <div className="row">
          <small>Optional</small>
          <div className="field-col"><TextField label="Phone" optional description="more information" /></div>
        </div>
        <div className="row">
          <small>Password</small>
          <div className="field-col"><TextField label="Password" type="password" defaultValue="secret123" /></div>
        </div>
        <div className="row">
          <small>Error</small>
          <div className="field-col"><TextField label="Password" type="password" defaultValue="abc" error="Dein Passwort muss mindestens 8 Zeichen lang sein und sowohl Buchstaben, Zahlen sowie Sonderzeichen enthalten." /></div>
        </div>
        <div className="row">
          <small>Disabled</small>
          <div className="field-col"><TextField label="Label" defaultValue="Content" description="more information" disabled /></div>
        </div>
        <div className="row">
          <small>Interactive</small>
          <div className="field-col">
            <TextField
              label="E-mail"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={email && !email.includes('@') ? 'Incorrect entry.' : undefined}
              description="Type something without an @ to see the error"
            />
          </div>
        </div>
      </section>

      <section id="stepper">
        <div className="section-head">
          <h2>Stepper</h2>
          <Button size="link" href="#overview">Back to overview</Button>
        </div>
        <p className="note">
          At the minimum the left button is either a trash button (when <code>onRemove</code> is set) or an inert minus.
        </p>

        <div className="row">
          <small>Trash at 1</small>
          <Stepper aria-label="Quantity" value={qty} onChange={setQty} onRemove={() => setQty(1)} />
          <span>Trash resets to 1 here</span>
        </div>
        <div className="row">
          <small>Minus at 1</small>
          <Stepper aria-label="Quantity" value={qty2} onChange={setQty2} />
        </div>
        <div className="row">
          <small>Value 2</small>
          <Stepper aria-label="Quantity" value={2} onChange={() => {}} />
        </div>
      </section>

      <section id="search-bar">
        <div className="section-head">
          <h2>Search bar</h2>
          <Button size="link" href="#overview">Back to overview</Button>
        </div>
        <p className="note">
          Click into a bar to see the active state. The cancel button appears while the bar is focused or has text (if <code>onCancel</code> is set).
        </p>

        <div className="row">
          <small>Empty</small>
          <div className="field-col"><SearchBar value="" onChange={() => {}} onCancel={() => {}} /></div>
        </div>
        <div className="row">
          <small>Entered, with cancel</small>
          <div className="field-col">
            <SearchBar value={query2} onChange={setQuery2} onCancel={() => setQuery2('')} />
          </div>
        </div>
        <div className="row">
          <small>Interactive</small>
          <div className="field-col"><SearchBar value={query} onChange={setQuery} onCancel={() => setQuery('')} /></div>
        </div>
      </section>

      <section id="product-tile">
        <div className="section-head">
          <h2>Product tile</h2>
          <Button size="link" href="#overview">Back to overview</Button>
        </div>
        <p className="note">
          The whole tile is one link (with <code>href</code>) or button. Sample images are from the Figma file.
        </p>

        <div className="row">
          <small>Big</small>
          <div className="field-col"><ProductTile image={fotobuch} label="Pixum Fotobuch" /></div>
        </div>
        <div className="row">
          <small>Big, with flag</small>
          <div className="field-col"><ProductTile image={fotobuch} label="Pixum Fotobuch" flag="recommended" /></div>
        </div>
        <div className="row">
          <small>Small</small>
          <div className="tile-col"><ProductTile variant="small" image={tassen} title="Tassen" /></div>
          <div className="tile-col"><ProductTile variant="small" image={tassen} title="Tassen" description="Tassen" /></div>
          <div className="tile-col"><ProductTile variant="small" image={tassen} title="Tassen" flag="new" /></div>
        </div>
      </section>

      <section id="list">
        <div className="section-head">
          <h2>List</h2>
          <Button size="link" href="#overview">Back to overview</Button>
        </div>
        <p className="note">
          Rows are placed in a <code>List</code>, which gives the background and the dividers. A row with a control (a Switch) is not clickable itself.
        </p>

        <div className="row">
          <small>With switch</small>
          <div className="field-col">
            <List>
              <ListRow
                title="Headline"
                description="Text Hinzufügen"
                trailing={<Switch aria-label="Wi-Fi only" checked={wifiOnly} onChange={(e) => setWifiOnly(e.target.checked)} />}
              />
            </List>
          </div>
        </div>
        <div className="row">
          <small>With icon</small>
          <div className="field-col">
            <List>
              <ListRow icon={photo} title="Headline" onClick={() => {}} />
            </List>
          </div>
        </div>
        <div className="row">
          <small>Grouped</small>
          <div className="field-col">
            <List>
              <ListRow icon={photo} title="Headline" chevron onClick={() => {}} />
              <ListRow icon={photo} title="Headline" chevron onClick={() => {}} />
              <ListRow icon={photo} title="Headline" description="Text Hinzufügen" chevron onClick={() => {}} />
            </List>
          </div>
        </div>
        <div className="row">
          <small>Error</small>
          <div className="field-col">
            <List tone="error">
              <ListRow icon={photo} title="Headline" onClick={() => {}} />
            </List>
          </div>
        </div>
      </section>

      <section id="list-item">
        <div className="section-head">
          <h2>List item</h2>
          <Button size="link" href="#overview">Back to overview</Button>
        </div>
        <p className="note">Picks one option, usually closing the page afterwards. Click an item to select it.</p>

        <div className="row">
          <small>With icon</small>
          <div className="field-col">
            {[
              ['de', 'Deutschland'],
              ['at', 'Österreich'],
              ['ch', 'Schweiz'],
            ].map(([id, name]) => (
              <ListItem key={id} icon={settings} title={name} description="Text Hinzufügen" detail="0,00€" selected={country === id} onClick={() => setCountry(id)} />
            ))}
          </div>
        </div>
        <div className="row">
          <small>Text only</small>
          <div className="field-col">
            {[
              ['de', 'Deutschland'],
              ['at', 'Österreich'],
              ['ch', 'Schweiz'],
            ].map(([id, name]) => (
              <ListItem key={id} title={name} description="Text Hinzufügen" selected={country === id} onClick={() => setCountry(id)} />
            ))}
          </div>
        </div>
      </section>

      <section id="single-choice-item">
        <div className="section-head">
          <h2>Single choice item</h2>
          <Button size="link" href="#overview">Back to overview</Button>
        </div>
        <p className="note">
          Items with the same name form a radio group, and the arrow keys move between them. Unlike a list item, choosing only marks the choice. A button elsewhere confirms it.
        </p>

        <div className="row">
          <small>Group</small>
          <div className="field-col">
            <SingleChoiceItem name="size" value="a5" title="A5" description="Description" detail="0,00€" checked={size === 'a5'} onChange={() => setSize('a5')} />
            <SingleChoiceItem name="size" value="a4" title="A4" flag="recommended" description="Description" detail="0,00€" checked={size === 'a4'} onChange={() => setSize('a4')} />
            <SingleChoiceItem name="size" value="a3" title="A3" description="Description" detail="0,00€" checked={size === 'a3'} onChange={() => setSize('a3')} />
          </div>
        </div>
      </section>

      <section id="toast">
        <div className="section-head">
          <h2>Toast</h2>
          <Button size="link" href="#overview">Back to overview</Button>
        </div>
        <p className="note">
          The look of a toast. Placing it as a floating element and removing it after a while is up to the screen.
        </p>

        {(['neutral', 'success', 'error'] as const).map((variant) => (
          <div className="row" key={variant}>
            <small>{variant}</small>
            <div className="field-col">
              <Toast variant={variant} title="Headline" description="Text Hinzufügen" onClose={() => {}} />
            </div>
          </div>
        ))}
        <div className="row">
          <small>With action</small>
          <div className="field-col">
            <Toast title="Headline" description="Text Hinzufügen" action={{ label: 'Button', onClick: () => {} }} onClose={() => {}} />
          </div>
        </div>
        <div className="row">
          <small>Title only</small>
          <div className="field-col"><Toast variant="success" title="Headline" /></div>
        </div>
        <div className="row">
          <small>Interactive</small>
          <div className="field-col">
            {toastOpen ? (
              <Toast variant="success" title="Saved" description="Close it with the x" onClose={() => setToastOpen(false)} />
            ) : (
              <Button variant="secondary" onClick={() => setToastOpen(true)}>Show toast again</Button>
            )}
          </div>
        </div>
      </section>

      <section id="bottom-sheet">
        <div className="section-head">
          <h2>Bottom sheet</h2>
          <Button size="link" href="#overview">Back to overview</Button>
        </div>
        <p className="note">
          The look of a bottom sheet. Placing it at the bottom of the screen, the scrim and the motion are up to the screen.
        </p>

        <div className="row">
          <small>Modal</small>
          <div className="field-col">
            <BottomSheet title="Headline" description="Beschreibungstext (optional)" onInfo={noop} onClose={noop}>
              <p>Content</p>
            </BottomSheet>
          </div>
        </div>
        <div className="row">
          <small>Modal, title only</small>
          <div className="field-col">
            <BottomSheet title="Headline">
              <p>Content</p>
            </BottomSheet>
          </div>
        </div>
        <p className="note">
          Interactive: opens at 50% of the screen. Drag the handle up for 90%, drag it down to close. A click on the handle switches between the two.
        </p>
        <div className="row">
          <small>Interactive</small>
          <div className="phone phone-screen">
            <div className="phone-screen-body">
              <Button variant="secondary" onClick={() => setSheetOpen(true)}>Open sheet</Button>
            </div>
            <BottomSheet
              variant="interactive"
              open={sheetOpen}
              onClose={() => setSheetOpen(false)}
              title="Headline"
              actions={
                <>
                  <IconButton aria-label="Settings" size="small"><span className="header-icon" style={mask(tune)} aria-hidden="true" /></IconButton>
                  <IconButton aria-label="Shuffle" size="small"><span className="header-icon" style={mask(shuffle)} aria-hidden="true" /></IconButton>
                </>
              }
              headerContent={
                <>
                  <ChipGroup aria-label="Filter" value={sheetFilter} onChange={setSheetFilter}>
                    <Chip value="all">All</Chip>
                    <Chip value="new">New</Chip>
                    <Chip value="old">Old</Chip>
                  </ChipGroup>
                  <Checkbox label="label" />
                </>
              }
            >
              {Array.from({ length: 14 }, (_, i) => (
                <ListItem key={i} title={`Item ${i + 1}`} />
              ))}
            </BottomSheet>
          </div>
        </div>
      </section>

      <section id="alert">
        <div className="section-head">
          <h2>Alert</h2>
          <Button size="link" href="#overview">Back to overview</Button>
        </div>
        <p className="note">
          The look of an alert. Centering it over a scrim and trapping focus is up to the screen.
        </p>

        <div className="row">
          <small>Primary &amp; secondary</small>
          <div className="field-col" style={{ maxWidth: 270 }}>
            <Alert title="Titel" description="Alert description line" primaryAction={{ label: 'Primary', onClick: noop }} secondaryAction={{ label: 'Secondary', onClick: noop }} />
          </div>
        </div>
        <div className="row">
          <small>Primary</small>
          <div className="field-col" style={{ maxWidth: 270 }}>
            <Alert title="Titel" description="Alert description line" primaryAction={{ label: 'Primary', onClick: noop }} />
          </div>
        </div>
        <div className="row">
          <small>Interactive</small>
          <div className="field-col" style={{ maxWidth: 270 }}>
            {alertOpen ? (
              <Alert title="Delete project?" description="This cannot be undone." primaryAction={{ label: 'Delete', onClick: () => setAlertOpen(false) }} secondaryAction={{ label: 'Cancel', onClick: () => setAlertOpen(false) }} />
            ) : (
              <Button variant="secondary" onClick={() => setAlertOpen(true)}>Show alert</Button>
            )}
          </div>
        </div>
      </section>

      <section id="action-sheet">
        <div className="section-head">
          <h2>Action sheet</h2>
          <Button size="link" href="#overview">Back to overview</Button>
        </div>
        <p className="note">
          The look of an action sheet. Placing it at the bottom over a scrim is up to the screen.
        </p>

        <div className="row">
          <small>Default</small>
          <div className="field-col" style={{ maxWidth: 360 }}>
            <ActionSheet aria-label="Actions" options={[{ label: 'Option', onClick: noop }, { label: 'Option', onClick: noop }, { label: 'Option', onClick: noop }]} onCancel={noop} />
          </div>
        </div>
        <div className="row">
          <small>Interactive</small>
          <div className="field-col" style={{ maxWidth: 360 }}>
            {actionsOpen ? (
              <ActionSheet aria-label="Photo actions" options={[{ label: 'Take photo', onClick: () => setActionsOpen(false) }, { label: 'Choose from gallery', onClick: () => setActionsOpen(false) }]} onCancel={() => setActionsOpen(false)} />
            ) : (
              <Button variant="secondary" onClick={() => setActionsOpen(true)}>Show action sheet</Button>
            )}
          </div>
        </div>
      </section>

      <section id="image-picker">
        <div className="section-head">
          <h2>Image picker</h2>
          <Button size="link" href="#overview">Back to overview</Button>
        </div>
        <p className="note">
          A photo in a picker grid. The tile is square and as wide as its container. Clicking the photo selects it, the corner buttons do their own thing.
        </p>

        <div className="row">
          <small>Checkbox</small>
          <div className="picker-row">
            <ImagePicker src={tassen} alt="Mug" selected={picked.a} onSelect={() => setPicked({ ...picked, a: !picked.a })} onExpand={noop} label="Page 1" />
            <ImagePicker src={fotobuch} alt="Photo book" selected={picked.b} onSelect={() => setPicked({ ...picked, b: !picked.b })} onExpand={noop} label="Page 2" />
            <ImagePicker src={thumbFront} alt="Cover" selected onSelect={noop} onExpand={noop} />
          </div>
        </div>
        <div className="row">
          <small>Stepper</small>
          <div className="picker-row">
            <ImagePicker src={tassen} alt="Mug" selection="stepper" onSelect={noop} onExpand={noop} />
            <ImagePicker src={fotobuch} alt="Photo book" selection="stepper" selected quantity={pickQty} onQuantityChange={setPickQty} onSelect={noop} onExpand={noop} />
          </div>
        </div>
        <div className="row">
          <small>Favorite</small>
          <div className="picker-row">
            <ImagePicker src={tassen} alt="Mug" selection="favorite" selected={picked.f} onSelect={() => setPicked({ ...picked, f: !picked.f })} />
            <ImagePicker src={fotobuch} alt="Photo book" selection="favorite" selected={fav} onSelect={() => setFav(!fav)} />
          </div>
        </div>
        <div className="row">
          <small>Excluded</small>
          <div className="picker-row">
            <ImagePicker src={tassen} alt="Mug" excluded onExpand={noop} />
          </div>
        </div>
      </section>

      <section id="photo-folder">
        <div className="section-head">
          <h2>Photo folder</h2>
          <Button size="link" href="#overview">Back to overview</Button>
        </div>
        <p className="note">An album with its cover photo. Default is square with the text on the left, highlight is round with the text centered.</p>

        <div className="row">
          <small>Default</small>
          <div className="picker-grid" style={{ width: 172 }}>
            <PhotoFolder src={tassen} title="Folder name" subtitle="43.210 Photos" onClick={noop} />
          </div>
        </div>
        <div className="row">
          <small>Highlight</small>
          <div className="picker-grid" style={{ width: 136 }}>
            <PhotoFolder variant="highlight" src={tassen} title="Folder name" subtitle="43.210 Photos" onClick={noop} />
          </div>
        </div>
      </section>

      <section id="folder-thumbnail">
        <div className="section-head">
          <h2>Folder thumbnail</h2>
          <Button size="link" href="#overview">Back to overview</Button>
        </div>
        <p className="note">The cover photo of a folder. Photo folder uses it, and it also works alone, for example with a "+21" for the photos that are not shown.</p>

        <div className="row">
          <small>Square</small>
          <div className="picker-grid" style={{ width: 172 }}><FolderThumbnail src={fotobuch} /></div>
        </div>
        <div className="row">
          <small>Square with icon</small>
          <div className="picker-grid" style={{ width: 172 }}>
            <FolderThumbnail src={fotobuch} icon={<span className="material-symbols-rounded">photo_camera</span>} />
          </div>
        </div>
        <div className="row">
          <small>Round</small>
          <div className="picker-grid" style={{ width: 136 }}><FolderThumbnail shape="round" src={fotobuch} /></div>
        </div>
        <div className="row">
          <small>Round, more</small>
          <div className="picker-grid" style={{ width: 136 }}><FolderThumbnail shape="round" src={fotobuch} more="+21" /></div>
        </div>
      </section>

      <section id="flag">
        <div className="section-head">
          <h2>Flag</h2>
          <Button size="link" href="#overview">Back to overview</Button>
        </div>
        <p className="note">A small badge. Product tiles and single choice items use it for their flag.</p>

        <div className="row">
          <small>Primary / secondary</small>
          <Flag>recommended</Flag>
          <Flag state="secondary">new</Flag>
        </div>
      </section>

      <section id="image-label">
        <div className="section-head">
          <h2>Image label</h2>
          <Button size="link" href="#overview">Back to overview</Button>
        </div>
        <p className="note">A small label with a check, laid over an image. It is at most 85px wide, longer text is cut off.</p>

        <div className="row">
          <small>Short</small>
          <ImageLabel>Page 1</ImageLabel>
        </div>
        <div className="row">
          <small>Long text</small>
          <ImageLabel>Page 1 to 24</ImageLabel>
        </div>
      </section>

      <section id="inline-tip">
        <div className="section-head">
          <h2>Inline tip</h2>
          <Button size="link" href="#overview">Back to overview</Button>
        </div>
        <p className="note">A tip inside the page flow. The default icon can be replaced with the <code>icon</code> prop.</p>

        {(['default', 'highlight', 'success'] as const).map((theme) => (
          <div className="row" key={theme}>
            <small>{theme}</small>
            <div className="field-col">
              <InlineTip theme={theme} title="Choose a cover design" description="Click on the cover page and open the layout tab." onClose={() => {}} />
            </div>
          </div>
        ))}
        <div className="row">
          <small>With action</small>
          <div className="field-col">
            <InlineTip title="Choose a cover design" description="Click on the cover page and open the layout tab." action={{ label: 'Button', onClick: () => {} }} onClose={() => {}} />
          </div>
        </div>
        <div className="row">
          <small>No close, own icon</small>
          <div className="field-col">
            <InlineTip theme="highlight" icon={settings} title="Choose a cover design" />
          </div>
        </div>
        <div className="row">
          <small>Interactive</small>
          <div className="field-col">
            {tipOpen ? (
              <InlineTip title="Tip" description="Close it with the x" onClose={() => setTipOpen(false)} />
            ) : (
              <Button variant="secondary" onClick={() => setTipOpen(true)}>Show tip again</Button>
            )}
          </div>
        </div>
      </section>

      <section id="navbar">
        <div className="section-head">
          <h2>Navbar and topbar</h2>
          <Button size="link" href="#overview">Back to overview</Button>
        </div>
        <p className="note">
          The navbar has six types, each with its own props. The topbar fades from white to transparent and holds a navbar. Status bar and home indicator are drawn by the device, so they are not built.
        </p>

        <div className="row">
          <small>Home</small>
          <div className="phone">
            <Navbar type="home" actions={<IconButton aria-label="Account" bordered={false}>{person}</IconButton>} />
          </div>
        </div>
        <div className="row">
          <small>Page navigation</small>
          <div className="phones">
            <div className="phone">
              <Navbar type="page-navigation" title="Page" onBack={noop} />
            </div>
            <div className="phone">
              <Navbar
                type="page-navigation"
                title="Page"
                onBack={noop}
                actions={
                  <>
                    <IconButton aria-label="Undo" bordered={false}>{undo}</IconButton>
                    <IconButton aria-label="Settings" bordered={false}>{settings}</IconButton>
                  </>
                }
              />
            </div>
            <div className="phone">
              <Navbar type="page-navigation" title="Page" onBack={noop} actions={<Button size="link">Label</Button>} />
            </div>
          </div>
        </div>
        <div className="row">
          <small>Project builder</small>
          <div className="phone">
            <Navbar
              type="project-builder"
              onBack={noop}
              actions={
                <>
                  <IconButton aria-label="Redo" bordered={false}>{redo}</IconButton>
                  <IconButton aria-label="Undo" bordered={false}>{undo}</IconButton>
                  <IconButton aria-label="Settings" bordered={false}>{settings}</IconButton>
                </>
              }
            />
          </div>
        </div>
        <div className="row">
          <small>Page editor</small>
          <div className="phone">
            <Navbar type="page-editor" title="Seite 6" onClose={noop} onTitleClick={noop} done={{ label: 'Fertig', onClick: noop }} />
          </div>
        </div>
        <div className="row">
          <small>Search</small>
          <div className="phone">
            <Navbar type="search" title="Page" onBack={noop} search={{ value: navQuery, onChange: setNavQuery }} />
          </div>
        </div>
        <div className="row">
          <small>Photo picker</small>
          <div className="phones">
            <div className="phone">
              <Navbar
                type="photo-picker"
                title="Select Photos"
                cancel={{ label: 'Cancel', onClick: noop }}
                onSearch={noop}
                sources={{ sources: ['ios-gallery', 'add'], value: source, onChange: setSource }}
              />
            </div>
            <div className="phone">
              <Navbar type="photo-picker" title="Select Photos" onBack={noop} done={{ label: 'Fertig', onClick: noop }} />
            </div>
          </div>
        </div>
        <div className="row">
          <small>Topbar</small>
          <div className="phone phone-photo">
            <Topbar>
              <Navbar type="home" actions={<IconButton aria-label="Account" bordered={false}>{person}</IconButton>} />
            </Topbar>
          </div>
        </div>
      </section>

      <section id="tabbar">
        <div className="section-head">
          <h2>Tabbar, bottombar and tab items</h2>
          <Button size="link" href="#overview">Back to overview</Button>
        </div>
        <p className="note">
          The tabbar has six types. The bottombar is the translucent bar around it. A tab item is blue and filled while it is the current page. Figma labels both the blog and the inspo item "News".
        </p>

        <div className="row">
          <small>Tab item</small>
          <div className="tab-grid">
            {tabItems.map((variant) => (
              <BottomBarIcon key={variant} variant={variant} />
            ))}
            {tabItems.map((variant) => (
              <BottomBarIcon key={variant} variant={variant} active />
            ))}
          </div>
        </div>
        <div className="row">
          <small>Home, in a bottombar</small>
          <div className="phone">
            <Bottombar>
              <Tabbar type="home">
                {(['shop', 'projects', 'blog', 'cart'] as const).map((variant) => (
                  <BottomBarIcon key={variant} variant={variant} active={tab === variant} onClick={() => setTab(variant)} />
                ))}
              </Tabbar>
            </Bottombar>
          </div>
        </div>
        <div className="row">
          <small>Page editor</small>
          <div className="phone">
            <Tabbar
              type="page-editor"
              tabs={[
                { id: 'add', label: 'Hinzufügen' },
                { id: 'layouts', label: 'Layouts' },
                { id: 'background', label: 'Hintergrund' },
              ]}
            />
          </div>
          <div className="phone">
            <Tabbar
              type="page-editor"
              tabs={[
                { id: 'embossing', label: 'Veredlung' },
                { id: 'add', label: 'Hinzufügen' },
                { id: 'layouts', label: 'Layouts' },
                { id: 'sticker', label: 'Sticker' },
                { id: 'background', label: 'Hintergrund' },
              ]}
            />
          </div>
        </div>
        <div className="row">
          <small>Project builder</small>
          <div className="phone">
            <Tabbar type="project-builder" price="22,95€" note="inkl. MwSt, exkl. Versand" action={{ label: 'Add to cart' }} />
          </div>
        </div>
        <div className="row">
          <small>Configuration</small>
          <div className="phone">
            <Tabbar type="configuration" price="from 22,95€" action={{ label: 'Select option' }} />
          </div>
        </div>
        <div className="row">
          <small>Button</small>
          <div className="phones">
            <div className="phone">
              <Tabbar type="button" action={{ label: 'Select option' }} />
            </div>
            <div className="phone">
              <Tabbar type="button" action={{ label: 'Select option' }} secondaryAction={{ label: 'Select option' }} />
            </div>
          </div>
        </div>
        <div className="row">
          <small>Photo selection</small>
          <div className="phones">
            <div className="phone">
              <Tabbar
                type="photo-selection"
                preview={{ 'aria-label': 'Edit selection', front: thumbFront, back: thumbBack }}
                count={6}
                label="Photos selected"
                action={{ label: 'Next step' }}
              />
            </div>
            <div className="phone">
              <Tabbar
                type="photo-selection"
                preview={{ 'aria-label': 'Edit selection', front: thumbFront }}
                count={1}
                label="Photo selected"
                subline="10 minimum"
                action={{ label: 'Next step' }}
              />
            </div>
          </div>
        </div>
      </section>

      <section id="source-bar">
        <div className="section-head">
          <h2>Source bar</h2>
          <Button size="link" href="#overview">Back to overview</Button>
        </div>
        <p className="note">A row of photo sources. The selected one is blue with a line below. Each icon is also a component of its own.</p>

        <div className="row">
          <small>Source bar</small>
          <div className="phone">
            <SourceBar sources={['project', 'ios-gallery', 'google', 'onedrive', 'dropbox']} value={source} onChange={setSource} />
          </div>
        </div>
        <div className="row">
          <small>Source item</small>
          <div className="phones">
            {allSources.map((variant) => (
              <SourceBarIcon key={variant} variant={variant} />
            ))}
          </div>
        </div>
        <div className="row">
          <small>Active</small>
          <div className="phones">
            {allSources.map((variant) => (
              <SourceBarIcon key={variant} variant={variant} active />
            ))}
          </div>
        </div>
      </section>

      <section id="selection-preview">
        <div className="section-head">
          <h2>Selection preview</h2>
          <Button size="link" href="#overview">Back to overview</Button>
        </div>
        <p className="note">Thumbnail of the selected photos with an edit icon. Images come from the project.</p>

        <div className="row">
          <small>Single</small>
          <SelectionPreview aria-label="Edit selection" front={thumbFront} />
        </div>
        <div className="row">
          <small>Multiple</small>
          <div style={{ paddingLeft: 4 }}>
            <SelectionPreview aria-label="Edit selection" front={thumbFront} back={thumbBack} />
          </div>
        </div>
      </section>

      <section id="action-bar">
        <div className="section-head">
          <h2>Action bar</h2>
          <Button size="link" href="#overview">Back to overview</Button>
        </div>
        <p className="note">The pill below the navbar of the project builder. Each action is also a component of its own. Figma labels the second action "Templates", the project builder screen calls it "Design", so the label can be replaced.</p>

        <div className="row">
          <small>Action bar</small>
          <div className="phone">
            <ActionBar>
              <ActionBarIcon variant="add-photos" />
              <ActionBarIcon variant="templates" />
              <ActionBarIcon variant="preview" />
              <ActionBarIcon variant="more" />
            </ActionBar>
          </div>
        </div>
        <div className="row">
          <small>Action</small>
          <div className="phones">
            <ActionBarIcon variant="add-photos" />
            <ActionBarIcon variant="templates" />
            <ActionBarIcon variant="preview" />
            <ActionBarIcon variant="more" />
          </div>
        </div>
      </section>
    </main>
  )
}
