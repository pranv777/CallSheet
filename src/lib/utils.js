const natural = (a, b) => a.localeCompare(b, undefined, { numeric: true })
export const sortScenes = (list) =>
  [...list].sort((a, b) => a.scheduled_time.localeCompare(b.scheduled_time) || natural(a.scene_number, b.scene_number))
export const sortCast = (list) =>
  [...list].sort((a, b) => a.call_time.localeCompare(b.call_time) || natural(a.name, b.name))

export const validate = (fields, values) =>
  Object.fromEntries(fields.filter((f) => !String(values[f.name] ?? '').trim()).map((f) => [f.name, `${f.label} is required`]))

export const formatTime = (t = '') => t.slice(0, 5)
export const formatDate = (d) =>
  new Date(`${d}T00:00`).toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })

export const SHEET_FIELDS = [
  { name: 'shoot_date', label: 'Shoot date', type: 'date' },
  { name: 'location', label: 'Location', maxLength: 200 },
  { name: 'call_time', label: 'General call time', type: 'time' },
]
export const SCENE_FIELDS = [
  { name: 'scene_number', label: 'Scene number', maxLength: 20 },
  { name: 'description', label: 'Description', maxLength: 300 },
  { name: 'scheduled_time', label: 'Scheduled time', type: 'time' },
]
export const CAST_FIELDS = [
  { name: 'name', label: 'Name', maxLength: 100 },
  { name: 'character_name', label: 'Character', maxLength: 100 },
  { name: 'call_time', label: 'Call time', type: 'time' },
]
