// A local lookup for the same entries as Places → Sources. Run with
// Node directly from the repository, including before installing Vite.
import { readFileSync } from 'node:fs'
import { indexSources, matchingSources } from './src/sourceDirectory.js'

const help = `Find the Street View photographs for the Charlottetown scene.

  node source.js [--all | --json] <filename, subject, panorama ID, CSV URL or #sv key>

  node source.js blueHouse.js
  node source.js "Gutter west" blueHouse.js
  node source.js --json fitzroy190Lot.js
  node source.js --all "Yellow marker"

By default this prints the first six matches. --json returns all matches.
Each result includes a Google Maps link and a matching local model view.
Paste the #sv key in Places to open the 3D camera.`

function search(args) {
  const words = args.filter(arg => arg !== '--all' && arg !== '--json')
  const query = words.join(' ').trim()
  if (!query || words.includes('--help') || words.includes('-h')) {
    console.log(help)
    return
  }
  const read = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'))
  const stations = new Map()
  for (const [street, cameras] of Object.entries(read('./cameras.json'))) {
    for (const [x, z, id] of cameras) stations.set(id, [x, z, id, street])
  }
  const rows = indexSources(read('./assets/observations.json'), stations)
  const matches = matchingSources(rows, query)
  if (args.includes('--json')) {
    const output = matches.map(row => ({
      subject: row.title, street: row.street, kind: row.kind, source: row.source,
      viewNumber: row.number, files: row.files ? row.files.split(', ') : [],
      streetView: row.url, modelView: row.key, panorama: row.id,
      heading: row.heading, pitch: row.pitch, verticalFov: row.vfov, x: row.x, z: row.z
    }))
    console.log(JSON.stringify(output, null, 2))
    return
  }
  if (!matches.length) {
    console.error('No matching view. Try the exact location filename, a shorter subject or a saved panorama ID.')
    process.exitCode = 1
    return
  }
  const visible = args.includes('--all') ? matches : matches.slice(0, 6)
  for (const row of visible) {
    console.log(row.title + ' · ' + row.street + ' · ' + row.kind)
    console.log([row.files, row.source + ' #' + row.number].filter(Boolean).join(' · '))
    console.log(row.url)
    console.log(row.key + '\n')
  }
  if (matches.length > visible.length) {
    console.log('Showing ' + visible.length + ' of ' + matches.length + ' views. Use --all to see every match.')
  }
}

search(process.argv.slice(2))
