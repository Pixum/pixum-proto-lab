import type { ReactNode } from 'react'
import tassen from './assets/tassen.jpg'
import { ActionBar, ActionBarIcon, ActionSheet, Alert, BottomBarIcon, BottomSheet, Button, Checkbox, Chip, Flag, FolderThumbnail, IconButton, ImageLabel, ImagePicker, InlineTip, List, ListItem, ListRow, Navbar, PhotoFolder, ProductTile, Radio, SearchBar, SegmentedControl, SelectionPreview, Slider, SingleChoiceItem, SourceBar, Stepper, Switch, Tabbar, TextField, Toast, ToolbarEditor, ToolbarZoom } from '@pixum/design-system'

import margin1 from './assets/margin-1.svg'
import margin3 from './assets/margin-3.svg'

const settings = <span className="material-symbols-rounded">settings</span>
const close = <span className="material-symbols-rounded">close</span>

// One entry per built component. `id` must match the id of its section in App.tsx.
// When a component is added to the design system, add its section there and one entry here.
const entries: { id: string; name: string; description: string; preview: ReactNode }[] = [
  {
    id: 'button',
    name: 'Button',
    description: 'Primäre, sekundäre, tertiäre und hervorgehobene Buttons in den Größen Medium, Large und Link.',
    preview: (
      <>
        <Button>Button</Button>
        <Button variant="secondary">Button</Button>
      </>
    ),
  },
  {
    id: 'icon-button',
    name: 'Icon-Button',
    description: 'Runder Button nur mit Icon in drei Größen, mit oder ohne Rahmen.',
    preview: (
      <>
        <IconButton aria-label="Schließen" size="large">{close}</IconButton>
        <IconButton aria-label="Schließen" size="medium">{close}</IconButton>
        <IconButton aria-label="Schließen" size="small">{close}</IconButton>
      </>
    ),
  },
  {
    id: 'chip',
    name: 'Chip und Chip-Gruppe',
    description: 'Ein auswählbares Label. In einer Gruppe ist jeweils ein Chip ausgewählt.',
    preview: (
      <>
        <Chip selected>Label</Chip>
        <Chip>Label</Chip>
      </>
    ),
  },
  {
    id: 'segmented-control',
    name: 'Segmented Control',
    description: 'Eine Auswahl aus Icon- oder Text-Segmenten.',
    preview: (
      <div style={{ width: 240 }}>
        <SegmentedControl
          aria-label="Rand"
          options={[
            { value: '1', label: 'Kein Rand', icon: margin1 },
            { value: '3', label: 'Mittlerer Rand', icon: margin3 },
          ]}
          value="3"
          onChange={() => {}}
        />
      </div>
    ),
  },
  {
    id: 'slider',
    name: 'Slider',
    description: 'Eine Auswahl aus wenigen Stufen auf einer Leiste.',
    preview: (
      <div style={{ width: 240 }}>
        <Slider aria-label="Abstand" options={[{ value: '0', label: '0 px' }, { value: '8', label: '8 px' }, { value: '16', label: '16 px' }, { value: '24', label: '24 px' }]} value="16" onChange={() => {}} />
      </div>
    ),
  },
  {
    id: 'toolbar-editor',
    name: 'Editor-Toolbar',
    description: 'Schwebende Toolbar für das ausgewählte Element: Textstil, Bearbeiten, Löschen.',
    preview: <ToolbarEditor value="body" onChange={() => {}} onEdit={() => {}} onDelete={() => {}} />,
  },
  {
    id: 'toolbar-zoom',
    name: 'Zoom-Toolbar',
    description: 'Schwebende Toolbar mit Zoom-Buttons (Plus und Minus), je Button deaktivierbar.',
    preview: <ToolbarZoom onZoomIn={() => {}} onZoomOut={() => {}} zoomInDisabled />,
  },
  {
    id: 'checkbox',
    name: 'Checkbox',
    description: 'Eine oder mehrere Optionen auswählen. Nicht ausgewählt, ausgewählt, unbestimmt und Fehler.',
    preview: (
      <>
        <Checkbox aria-label="Nicht ausgewählt" />
        <Checkbox aria-label="Ausgewählt" defaultChecked />
        <Checkbox aria-label="Unbestimmt" indeterminate />
      </>
    ),
  },
  {
    id: 'radio',
    name: 'Radio',
    description: 'Eine Option aus einer Gruppe auswählen.',
    preview: (
      <>
        <Radio name="overview-radio" value="a" aria-label="Nicht ausgewählt" />
        <Radio name="overview-radio" value="b" aria-label="Ausgewählt" defaultChecked />
      </>
    ),
  },
  {
    id: 'switch',
    name: 'Schalter',
    description: 'Eine Einstellung ein- oder ausschalten.',
    preview: (
      <>
        <Switch aria-label="Aus" />
        <Switch aria-label="Ein" defaultChecked />
      </>
    ),
  },
  {
    id: 'text-field',
    name: 'Textfeld',
    description: 'Einzeiliges Eingabefeld mit Label, Hilfetext sowie den Zuständen optional, Fehler und deaktiviert.',
    preview: <TextField label="E-Mail" defaultValue="pavlin@pixum.de" />,
  },
  {
    id: 'stepper',
    name: 'Stepper',
    description: 'Eine Menge erhöhen oder verringern. Beim Minimum kann er zum Papierkorb-Button werden.',
    preview: <Stepper aria-label="Menge" value={2} onChange={() => {}} />,
  },
  {
    id: 'search-bar',
    name: 'Suchleiste',
    description: 'Pillenförmiges Suchfeld mit Löschen-Button und optionalem Abbrechen-Button.',
    preview: <SearchBar value="Suchbegriff" onChange={() => {}} />,
  },
  {
    id: 'product-tile',
    name: 'Produktkachel',
    description: 'Bildkachel, die zu einem Produkt führt, groß mit Label-Pille oder klein mit Titel.',
    preview: (
      <div style={{ width: 120 }}>
        <ProductTile variant="small" image={tassen} title="Tassen" />
      </div>
    ),
  },
  {
    id: 'list',
    name: 'Liste',
    description: 'Zeilen für Funktionen, Einstellungen oder Informationen, gruppiert auf einem Hintergrund. Mit Icon, Chevron oder Schalter.',
    preview: (
      <div style={{ width: 200 }}>
        <List>
          <ListRow icon={settings} title="Einstellungen" chevron onClick={() => {}} />
          <ListRow title="Konto" onClick={() => {}} />
        </List>
      </div>
    ),
  },
  {
    id: 'list-item',
    name: 'Listeneintrag',
    description: 'Eine Option von mehreren. Ein Klick wählt sie aus und schließt meist die Seite.',
    preview: (
      <div style={{ width: 200 }}>
        <ListItem title="Ausgewählt" selected />
        <ListItem title="Option" />
      </div>
    ),
  },
  {
    id: 'single-choice-item',
    name: 'Einzelauswahl-Eintrag',
    description: 'Eine Auswahl in einer Gruppe, zum Beispiel in einer Konfiguration. Die Auswahl bestätigt nichts.',
    preview: (
      <div style={{ width: 200 }}>
        <SingleChoiceItem name="overview-choice" value="a" title="A5" checked readOnly />
        <SingleChoiceItem name="overview-choice" value="b" title="A4" description="empfohlen" checked={false} readOnly />
      </div>
    ),
  },
  {
    id: 'toast',
    name: 'Toast',
    description: 'Eine kurze Meldung, die über der Seite schwebt. Neutral, Erfolg oder Fehler, mit optionaler Aktion.',
    preview: (
      <div style={{ width: 220 }}>
        <Toast variant="success" title="Gespeichert" description="Deine Änderungen sind übernommen" />
      </div>
    ),
  },
  {
    id: 'bottom-sheet',
    name: 'Bottom Sheet',
    description: 'Ein Panel vom unteren Bildschirmrand. Modal über einem Scrim oder interaktiv mit einem Header, der stehen bleibt.',
    preview: (
      <div style={{ width: 220 }}>
        <BottomSheet title="Überschrift" description="Beschreibung">
          <p style={{ margin: 0 }}>Inhalt</p>
        </BottomSheet>
      </div>
    ),
  },
  {
    id: 'alert',
    name: 'Alert',
    description: 'Eine kurze Frage, die der Nutzer beantworten muss, mit einer primären und einer optionalen sekundären Aktion.',
    preview: (
      <div style={{ width: 220 }}>
        <Alert title="Titel" description="Beschreibungszeile des Alerts" primaryAction={{ label: 'Primär', onClick: () => {} }} secondaryAction={{ label: 'Sekundär', onClick: () => {} }} />
      </div>
    ),
  },
  {
    id: 'action-sheet',
    name: 'Action Sheet',
    description: 'Eine Liste von Optionen vom unteren Bildschirmrand, mit separatem Abbrechen-Button.',
    preview: (
      <div style={{ width: 220 }}>
        <ActionSheet aria-label="Aktionen" options={[{ label: 'Option', onClick: () => {} }, { label: 'Option', onClick: () => {} }]} onCancel={() => {}} />
      </div>
    ),
  },
  {
    id: 'image-picker',
    name: 'Bildauswahl',
    description: 'Ein Foto in einem Auswahlraster. Ausgewählt mit Haken oder Stepper oder als Favorit markiert.',
    preview: (
      <div style={{ width: 96 }}>
        <ImagePicker src={tassen} alt="Tasse" selected onSelect={() => {}} onExpand={() => {}} />
      </div>
    ),
  },
  {
    id: 'photo-folder',
    name: 'Fotoordner',
    description: 'Ein Album mit Titelfoto und Name. Quadratisch oder rund, wenn hervorgehoben.',
    preview: (
      <div style={{ width: 96 }}>
        <PhotoFolder src={tassen} title="Ordner" subtitle="12 Fotos" />
      </div>
    ),
  },
  {
    id: 'folder-thumbnail',
    name: 'Ordner-Vorschaubild',
    description: 'Das Titelfoto eines Ordners, quadratisch oder rund, mit optionalem Icon oder „+21“.',
    preview: (
      <div style={{ width: 72 }}>
        <FolderThumbnail shape="round" src={tassen} more="+21" />
      </div>
    ),
  },
  {
    id: 'flag',
    name: 'Flag',
    description: 'Ein kleines Badge, zum Beispiel „empfohlen“ oder „neu“.',
    preview: (
      <>
        <Flag>empfohlen</Flag>
        <Flag state="secondary">neu</Flag>
      </>
    ),
  },
  {
    id: 'image-label',
    name: 'Bild-Label',
    description: 'Ein kleines Label mit Haken, über einem Bild.',
    preview: <ImageLabel>Seite 1</ImageLabel>,
  },
  {
    id: 'inline-tip',
    name: 'Inline-Tipp',
    description: 'Ein Tipp im Seitenfluss, im Standard-, Highlight- oder Erfolgs-Theme.',
    preview: (
      <div style={{ width: 220 }}>
        <InlineTip theme="highlight" title="Tipp" description="Öffne den Layout-Tab." />
      </div>
    ),
  },
  {
    id: 'navbar',
    name: 'Navbar und Topbar',
    description: 'Die Leiste am oberen Bildschirmrand, in sechs Typen.',
    preview: (
      <div style={{ width: 300 }}>
        <Navbar type="page-navigation" title="Seite" onBack={() => {}} />
      </div>
    ),
  },
  {
    id: 'tabbar',
    name: 'Tabbar, Bottombar und Tab-Einträge',
    description: 'Die Leiste am unteren Bildschirmrand, in sechs Typen.',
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
    name: 'Quellenleiste',
    description: 'Eine Reihe von Fotoquellen, die ausgewählte ist markiert.',
    preview: (
      <div style={{ width: 300 }}>
        <SourceBar sources={['ios-gallery', 'google', 'add']} value="ios-gallery" onChange={() => {}} />
      </div>
    ),
  },
  {
    id: 'selection-preview',
    name: 'Auswahlvorschau',
    description: 'Vorschaubild der ausgewählten Fotos mit Bearbeiten-Icon.',
    preview: <SelectionPreview aria-label="Auswahl bearbeiten" front={tassen} />,
  },
  {
    id: 'action-bar',
    name: 'Action Bar',
    description: 'Die Pille mit den Bearbeitungsaktionen des Projekt-Builders.',
    preview: (
      <div style={{ width: 288 }}>
        <ActionBar>
          <ActionBarIcon variant="add-photos" />
          <ActionBarIcon variant="templates" />
          <ActionBarIcon variant="preview" />
          <ActionBarIcon variant="more" />
        </ActionBar>
      </div>
    ),
  },
]

export function Overview() {
  return (
    <section id="overview">
      <h2>Komponenten</h2>
      <p className="note">
        {entries.length} Komponenten. Öffne eine Karte für alle Varianten und Zustände.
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
