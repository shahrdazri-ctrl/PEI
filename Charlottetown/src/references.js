// Accept a register URL without contacting any service. Only known stations
// can place the camera. The short local form also preserves the uncropped FOV.
export function readReference(value, lookup, presets) {
  const text = value.trim()
  if (!text || text.length > 2048) return null
  let id, heading, pitch, fov
  if (text.startsWith('#sv=')) {
    const parts = text.slice(4).split(',')
    if (parts.length !== 4 || parts.some(part => !part.trim())) return null
    id = parts[0]
    ;[heading, pitch, fov] = parts.slice(1).map(Number)
  } else if (lookup.has(text)) {
    id = text
  } else {
    let url
    try { url = new URL(text) } catch { return null }
    if (url.origin !== 'https://www.google.com' || url.pathname !== '/maps/@') return null
    const query = url.searchParams
    if (query.get('api') !== '1' || query.get('map_action') !== 'pano') return null
    id = query.get('pano')
    if (query.has('heading')) {
      heading = Number(query.get('heading'))
      pitch = Number(query.get('pitch') ?? 0)
      const horizontal = Number(query.get('fov') ?? 100)
      if (!(horizontal >= 10 && horizontal <= 100)) return null
      // Street View links are capped at 100° horizontally. Prefer the named
      // camera when possible. Use the original level frame for wide survey picks.
      const saved = presets.find(row => row[1] === id && row[2] === heading && row[3] === pitch)
      fov = horizontal === 100 ? saved?.[4] ?? 82.62 :
        360 / Math.PI * Math.atan(Math.tan(horizontal * Math.PI / 360) * 465 / 800)
    }
  }
  if (!lookup.has(id)) return null
  if (heading === undefined) {
    const stop = presets.find(row => row[1] === id)
    ;[heading, pitch, fov] = stop ? stop.slice(2) : [245, 0, 82.62]
  }
  if (!(heading >= 0 && heading < 360 && pitch >= -90 && pitch <= 90 && fov > 1 && fov < 120)) return null
  const [x, z, , street] = lookup.get(id)
  const index = presets.findIndex(row => row[1] === id && row[2] === heading &&
    row[3] === pitch && Math.abs(row[4] - fov) < .02)
  return { id, x, z, street, heading, pitch, fov, index }
}
