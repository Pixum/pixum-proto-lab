import type { ReactNode } from 'react'
import tassen from './assets/tassen.jpg'
import { ActionSheet, Alert, BottomBarIcon, BottomSheet, Button, Checkbox, Chip, Flag, FolderThumbnail, IconButton, ImageLabel, ImagePicker, InlineTip, List, ListItem, ListRow, Navbar, PhotoFolder, ProductTile, Radio, SearchBar, SelectionPreview, SingleChoiceItem, SourceBar, Stepper, Switch, Tabbar, TextField, Toast } from '@pixum/design-system'

const settings = <span className="material-symbols-rounded">settings</span>
const close = <span className="material-symbols-rounded">close</span>

// One entry per built component. `id` must match the id of its section in App.tsx.
// When a component is added to the design system, add its section there and one entry here.
const entries: { id: string; name: string; description: string; preview: ReactNode }[] = [
  {
    id: 'button',
    name: 'Button',
    description: 'Primary, secondary, tertiary and highlighted buttons in medium, large and link sizes.',
    preview: (
      <>
        <Button>Button</Button>
        <Button variant="secondary">Button</Button>
      </>
    ),
  },
  {
    id: 'icon-button',
    name: 'Icon button',
    description: 'Round icon-only button in three sizes, with or without a border.',
    preview: (
      <>
        <IconButton aria-label="Close" size="large">{close}</IconButton>
        <IconButton aria-label="Close" size="medium">{close}</IconButton>
        <IconButton aria-label="Close" size="small">{close}</IconButton>
      </>
    ),
  },
  {
    id: 'chip',
    name: 'Chip and chip group',
    description: 'A selectable label. In a group, one chip is selected at a time.',
    preview: (
      <>
        <Chip selected>Label</Chip>
        <Chip>Label</Chip>
      </>
    ),
  },
  {
    id: 'checkbox',
    name: 'Checkbox',
    description: 'Select one or more options. Unselected, selected, intermediate and error.',
    preview: (
      <>
        <Checkbox aria-label="Unselected" />
        <Checkbox aria-label="Selected" defaultChecked />
        <Checkbox aria-label="Intermediate" indeterminate />
      </>
    ),
  },
  {
    id: 'radio',
    name: 'Radio',
    description: 'Select one option from a group.',
    preview: (
      <>
        <Radio name="overview-radio" value="a" aria-label="Unselected" />
        <Radio name="overview-radio" value="b" aria-label="Selected" defaultChecked />
      </>
    ),
  },
  {
    id: 'switch',
    name: 'Switch',
    description: 'Turn a setting on or off.',
    preview: (
      <>
        <Switch aria-label="Off" />
        <Switch aria-label="On" defaultChecked />
      </>
    ),
  },
  {
    id: 'text-field',
    name: 'Text field',
    description: 'Single-line input with label, helper text, optional, error and disabled states.',
    preview: <TextField label="E-mail" defaultValue="pavlin@pixum.de" />,
  },
  {
    id: 'stepper',
    name: 'Stepper',
    description: 'Increase or decrease a quantity. At the minimum it can turn into a trash button.',
    preview: <Stepper aria-label="Quantity" value={2} onChange={() => {}} />,
  },
  {
    id: 'search-bar',
    name: 'Search bar',
    description: 'Pill-shaped search input with a clear button and an optional cancel button.',
    preview: <SearchBar value="searchterm" onChange={() => {}} />,
  },
  {
    id: 'product-tile',
    name: 'Product tile',
    description: 'Image tile that links to a product, big with a label pill or small with a title.',
    preview: (
      <div style={{ width: 120 }}>
        <ProductTile variant="small" image={tassen} title="Tassen" />
      </div>
    ),
  },
  {
    id: 'list',
    name: 'List',
    description: 'Rows for features, settings or information, grouped on a background. With icon, chevron or switch.',
    preview: (
      <div style={{ width: 200 }}>
        <List>
          <ListRow icon={settings} title="Settings" chevron onClick={() => {}} />
          <ListRow title="Account" onClick={() => {}} />
        </List>
      </div>
    ),
  },
  {
    id: 'list-item',
    name: 'List item',
    description: 'One option out of several. Clicking it selects it and usually closes the page.',
    preview: (
      <div style={{ width: 200 }}>
        <ListItem title="Selected" selected />
        <ListItem title="Option" />
      </div>
    ),
  },
  {
    id: 'single-choice-item',
    name: 'Single choice item',
    description: 'A choice in a group, for example in a configuration. Choosing does not confirm.',
    preview: (
      <div style={{ width: 200 }}>
        <SingleChoiceItem name="overview-choice" value="a" title="A5" checked readOnly />
        <SingleChoiceItem name="overview-choice" value="b" title="A4" description="recommended" checked={false} readOnly />
      </div>
    ),
  },
  {
    id: 'toast',
    name: 'Toast',
    description: 'A short message that floats above the page. Neutral, success or error, with an optional action.',
    preview: (
      <div style={{ width: 220 }}>
        <Toast variant="success" title="Saved" description="Your changes are in" />
      </div>
    ),
  },
  {
    id: 'bottom-sheet',
    name: 'Bottom sheet',
    description: 'A panel from the bottom of the screen. Modal over a scrim, or interactive with a header that stays.',
    preview: (
      <div style={{ width: 220 }}>
        <BottomSheet title="Headline" description="Description">
          <p style={{ margin: 0 }}>Content</p>
        </BottomSheet>
      </div>
    ),
  },
  {
    id: 'alert',
    name: 'Alert',
    description: 'A short question the user has to answer, with a primary and an optional secondary action.',
    preview: (
      <div style={{ width: 220 }}>
        <Alert title="Titel" description="Alert description line" primaryAction={{ label: 'Primary', onClick: () => {} }} secondaryAction={{ label: 'Secondary', onClick: () => {} }} />
      </div>
    ),
  },
  {
    id: 'action-sheet',
    name: 'Action sheet',
    description: 'A list of options from the bottom of the screen, with a separate cancel button.',
    preview: (
      <div style={{ width: 220 }}>
        <ActionSheet aria-label="Actions" options={[{ label: 'Option', onClick: () => {} }, { label: 'Option', onClick: () => {} }]} onCancel={() => {}} />
      </div>
    ),
  },
  {
    id: 'image-picker',
    name: 'Image picker',
    description: 'A photo in a picker grid. Selected with a check or a stepper, or marked as favorite.',
    preview: (
      <div style={{ width: 96 }}>
        <ImagePicker src={tassen} alt="Mug" selected onSelect={() => {}} onExpand={() => {}} />
      </div>
    ),
  },
  {
    id: 'photo-folder',
    name: 'Photo folder',
    description: 'An album with its cover photo and name. Square, or round when highlighted.',
    preview: (
      <div style={{ width: 96 }}>
        <PhotoFolder src={tassen} title="Folder" subtitle="12 Photos" />
      </div>
    ),
  },
  {
    id: 'folder-thumbnail',
    name: 'Folder thumbnail',
    description: 'The cover photo of a folder, square or round, with an optional icon or "+21".',
    preview: (
      <div style={{ width: 72 }}>
        <FolderThumbnail shape="round" src={tassen} more="+21" />
      </div>
    ),
  },
  {
    id: 'flag',
    name: 'Flag',
    description: 'A small badge, such as "recommended" or "new".',
    preview: (
      <>
        <Flag>recommended</Flag>
        <Flag state="secondary">new</Flag>
      </>
    ),
  },
  {
    id: 'image-label',
    name: 'Image label',
    description: 'A small label with a check, laid over an image.',
    preview: <ImageLabel>Page 1</ImageLabel>,
  },
  {
    id: 'inline-tip',
    name: 'Inline tip',
    description: 'A tip inside the page flow, in a default, highlight or success theme.',
    preview: (
      <div style={{ width: 220 }}>
        <InlineTip theme="highlight" title="Tip" description="Open the layout tab." />
      </div>
    ),
  },
  {
    id: 'navbar',
    name: 'Navbar and topbar',
    description: 'The bar at the top of a screen, in six types.',
    preview: (
      <div style={{ width: 300 }}>
        <Navbar type="page-navigation" title="Page" onBack={() => {}} />
      </div>
    ),
  },
  {
    id: 'tabbar',
    name: 'Tabbar, bottombar and tab items',
    description: 'The bar at the bottom of a screen, in six types.',
    preview: (
      <div style={{ width: 300 }}>
        <Tabbar type="home">
          <BottomBarIcon variant="shop" active />
          <BottomBarIcon variant="projects" />
          <BottomBarIcon variant="cart" />
        </Tabbar>
      </div>
    ),
  },
  {
    id: 'source-bar',
    name: 'Source bar',
    description: 'A row of photo sources, with the selected one marked.',
    preview: (
      <div style={{ width: 300 }}>
        <SourceBar sources={['ios-gallery', 'google', 'add']} value="ios-gallery" onChange={() => {}} />
      </div>
    ),
  },
  {
    id: 'selection-preview',
    name: 'Selection preview',
    description: 'Thumbnail of the selected photos with an edit icon.',
    preview: <SelectionPreview aria-label="Edit selection" front={tassen} />,
  },
]

export function Overview() {
  return (
    <section id="overview">
      <h2>Components</h2>
      <p className="note">
        {entries.length} components. Open a card for every variant and state.
      </p>
      <div className="cards">
        {entries.map((e) => (
          <a className="card" href={`#${e.id}`} key={e.id}>
            {/* inert: the preview is a picture, so clicks and Tab go to the card, not to the controls inside */}
            <div className="card-preview" inert>
              {e.preview}
            </div>
            <div className="card-name">{e.name}</div>
            <div className="card-description">{e.description}</div>
          </a>
        ))}
      </div>
    </section>
  )
}
