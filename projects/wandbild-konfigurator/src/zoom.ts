import room from './assets/room.png'

// One photo for every zoom level; the zoomed-in views show it enlarged around the room's center and can be panned over it.
export const PHOTO = { src: room, width: 2138, height: 2308 }

// `scale`: size of the room relative to the middle view. Wall art is drawn at its size times `scale`, and its position from the
// view's center scales the same way, so it stays on the wall. The photo fits the room's height in the widest view; the middle
// view is that photo enlarged by 2308 / 1414 and the close view by another 1.198 (Figma's 119.8 %), so `photoZoom` = scale / WIDE_SCALE.
// `pan`: the view can be moved around (not in the widest view).
const WIDE_SCALE = 1414 / 2308
const LEVELS = [
  { scale: WIDE_SCALE, pan: false },
  { scale: 1, pan: true },
  { scale: 1.198, pan: true },
]
export const ZOOM_LEVELS = LEVELS.map((l) => ({ ...l, photoZoom: l.scale / WIDE_SCALE }))

export const START_ZOOM = 1

// Where the view goes when zooming in from the widest view: centered sideways, a bit below the photo's center, so the baseboard
// and a strip of floor show at the bottom, like Figma's middle view (167 source px below the center = 167 * 0.5318 / 752 of the room's height).
export const ZOOM_IN_PAN = { x: 0, y: 0.118 }
