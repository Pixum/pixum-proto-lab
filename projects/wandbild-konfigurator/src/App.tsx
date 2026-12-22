import { useRef, useState } from 'react'
import { PhoneFrame } from './PhoneFrame'
import { ConfiguratorScreen } from './screens/ConfiguratorScreen'
import { SaleItemScreen } from './screens/SaleItemScreen'
import { WallArtEditorScreen } from './screens/WallArtEditorScreen'
import { START_ZOOM, ZOOM_IN_PAN } from './zoom'

// A wall art in the room: width is a fraction of the room width at the middle zoom; x and y are its center on the wall,
// as the offset from the room's center in fractions of the room at the middle zoom (0, 0 = centered).
export type PlacedWallArt = { id: number; src: string; width: number; x: number; y: number }

// Where the view is looking at: the wall point in the room's center, same units as the wall art's x and y.
export type Pan = { x: number; y: number }

export function App() {
  const [screen, setScreen] = useState<'configurator' | 'saleItem' | 'editor'>('configurator')
  const [placed, setPlaced] = useState<PlacedWallArt[]>([])
  const [selectedId, setSelectedId] = useState<number>()
  const [zoom, setZoom] = useState(START_ZOOM)
  const [pan, setPan] = useState<Pan>(ZOOM_IN_PAN)
  const nextId = useRef(0)
  const editing = placed.find((w) => w.id === selectedId)

  return (
    <PhoneFrame>
      {screen === 'configurator' ? (
        <ConfiguratorScreen
          zoom={zoom}
          onZoom={(z) => {
            if (zoom === 0) setPan(ZOOM_IN_PAN) // zooming in from the widest view always starts on the same part of the room
            setZoom(z)
          }}
          pan={pan}
          onPan={setPan}
          onAddProduct={() => setScreen('saleItem')}
          placed={placed}
          selectedId={selectedId}
          onSelect={setSelectedId}
          onMove={(id, x, y) => setPlaced((p) => p.map((w) => (w.id === id ? { ...w, x, y } : w)))}
          onEdit={() => setScreen('editor')}
          onDelete={(id) => {
            setPlaced((p) => p.filter((w) => w.id !== id))
            setSelectedId(undefined)
          }}
        />
      ) : screen === 'editor' && editing ? (
        <WallArtEditorScreen src={editing.src} onClose={() => {
          setSelectedId(undefined)
          setScreen('configurator')
        }} />
      ) : (
        <SaleItemScreen
          onBack={() => setScreen('configurator')}
          onPick={(src, width) => {
            const id = nextId.current++
            setPlaced((p) => [...p, { id, src, width, x: 0, y: 0 }])
            setSelectedId(id)
            setScreen('configurator')
          }}
        />
      )}
    </PhoneFrame>
  )
}
