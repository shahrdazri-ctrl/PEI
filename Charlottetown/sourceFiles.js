// Several building files deliberately share their enclosing street's
// coordinate system. Resolve these small scene fragments before import.
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'

export const rootDir = fileURLToPath(new URL('.', import.meta.url))
export const sceneFile = join(rootDir, 'scene.js')

// The light baker and route tests run synchronously in Node. They use
// exactly the same geometry without the pauses for the browser to paint.
export function geometrySection(source) {
  const body = source.split('// Geometry begins')[1]?.split('// INCLUDE motion')[0]
  if (!body) throw new Error('Missing static scene')
  return body.replace(/^await progress\([^\n]+\)$/gm, '')
}

export function include(source, seen = new Set(), onFile = () => {}) {
  return source.replace(/\/\/ INCLUDE ([\w\/-]+)/g, (_, name) => {
    if (seen.has(name)) throw new Error('Duplicate scene module ' + name)
    seen.add(name)
    const file = join(rootDir, name + '.js')
    onFile(file)
    const text = readFileSync(file, 'utf8')
    const body = include(text, seen, onFile)
    // Only the location files indexed by coverage.py carry this header.
    // Keep their lexical scope intact. A nested location temporarily owns
    // its surfaces, then gives control back to the outer street.
    if (!text.startsWith('// Street View source:')) return body
    return '\n;beginLocation(' + JSON.stringify(name + '.js') + ')\n' + body + '\n;endLocation()\n'
  })
}
