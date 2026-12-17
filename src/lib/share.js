// The share link carries a snapshot of the sheet, so no server is needed
export function encodeSheet(s) {
  const data = [1, s.shoot_date, s.location, s.call_time,
    s.scenes.map((x) => [x.scene_number, x.description, x.scheduled_time]),
    s.cast_members.map((x) => [x.name, x.character_name, x.call_time])]
  const bytes = new TextEncoder().encode(JSON.stringify(data))
  return btoa(Array.from(bytes, (b) => String.fromCharCode(b)).join(''))
    .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}
export function decodeSheet(token) {
  try {
    const bin = atob(token.replace(/-/g, '+').replace(/_/g, '/'))
    const [version, shoot_date, location, call_time, scenes, cast] =
      JSON.parse(new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0))))
    const text = (...v) => v.every((x) => typeof x === 'string')
    if (version !== 1 || !text(shoot_date, location, call_time) || !/^\d{4}-\d{2}-\d{2}$/.test(shoot_date)) return null
    if (![...scenes, ...cast].every((r) => r.length === 3 && text(...r))) return null
    return {
      shoot_date, location, call_time,
      scenes: scenes.map(([scene_number, description, scheduled_time], id) => ({ id, scene_number, description, scheduled_time })),
      cast_members: cast.map(([name, character_name, call_time], id) => ({ id, name, character_name, call_time })),
    }
  } catch {
    return null
  }
}
