// Check every exported link with the actual browser parser without network access.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'
import {readReference} from '../src/references.js'
import {indexSources,matchingSources} from '../src/sourceDirectory.js'

const data = path => JSON.parse(readFileSync(new URL('../' + path, import.meta.url), 'utf8'))
const places = data('places.json')
const lookup = new Map()
for (const [street, cameras] of Object.entries(data('cameras.json'))) {
  for (const [x,z,id] of cameras) lookup.set(id,[x,z,id,street])
}
const parse = input => readReference(input,lookup,places)
let count = 0
const catalog = indexSources(data('assets/observations.json'), lookup)
const cases = JSON.parse(readFileSync(0, 'utf8'))
assert.equal(cases.length,catalog.length)
for (const [i,[url,local,id,h,p,fov,title,files,source,kind,number,street]] of cases.entries()) {
  const row = catalog[i]
  assert.deepEqual([row.url,row.key,row.title,row.files,row.source,row.kind,row.number,row.street],
    [url,local,title,files,source,kind,number,street])
  assert.deepEqual([row.heading,row.pitch],[h,p])
  assert.ok(Math.abs(row.vfov-fov)<.0001)
  assert.ok(row.order >= 1 && row.order <= row.count)
  for (const value of [url,local]) {
    const camera = parse(value)
    assert.ok(camera, value)
    assert.equal(camera.id, id)
    assert.equal(camera.heading, h)
    assert.equal(camera.pitch, p)
    assert.deepEqual([camera.x,camera.z],lookup.get(id).slice(0,2))
    if (value === local) assert.ok(Math.abs(camera.fov - fov) < .0001)
    count++
  }
}
const id = places[2][1]
const homes = catalog.filter(r => r.files.split(', ').includes('blueHouse.js'))
for (const name of ['blueHouse.js','Charlottetown/blueHouse.js','blueHouse.js#L12','blueHouse.js:35',
  '/tmp/city/Charlottetown/blueHouse.js:35:8',
  'https://github.com/shahrdazri-ctrl/PEI/blob/main/Charlottetown/blueHouse.js#L1-L2']) {
  assert.deepEqual(matchingSources(catalog,name).map(r=>r.key),homes.map(r=>r.key))
}
const search = (...args) => execFileSync(process.execPath, [
  fileURLToPath(new URL('../source.js', import.meta.url)), ...args
], {encoding: 'utf8'})
const linked = JSON.parse(search('--json','blueHouse.js:35:8'))
assert.deepEqual(linked.map(r => r.modelView), homes.map(r => r.key))
assert.deepEqual(linked.map(r => r.streetView), homes.map(r => r.url))
assert.ok(linked.every(r => r.files.includes('blueHouse.js')))
assert.ok(search('Gutter west', 'blueHouse.js').includes('https://www.google.com/maps/@?api=1'))
assert.ok(search('--all', 'blueHouse.js').includes(homes.at(-1).key))
assert.deepEqual(JSON.parse(search('--json','missing-place-987')), [])
assert.equal(matchingSources(catalog,'',id)[0].id,id)
assert.equal(matchingSources(catalog,id).length,catalog.filter(row=>row.id===id).length)
assert.ok(matchingSources(catalog,'gutter WEST blueHouse.js').length>=2)
assert.equal(matchingSources(catalog,'missing-place-987').length,0)
assert.ok(matchingSources(catalog,homes[0].url).includes(homes[0]))
assert.ok(matchingSources(catalog,homes[0].key).includes(homes[0]))
for (const bad of ['#sv=no-such-camera,2,4,68', '#sv='+id+',0,NaN,65', '#sv='+id+',,0,65',
                  '#sv='+id+',0,91,82', '#sv='+id+',0,0,1234', '#sv='+id+',-30,4,44',
                  'https://example.com/maps/@?api=1&map_action=pano&pano='+id]) {
  assert.equal(parse(bad),null,bad)
}
for (const key of lookup.keys()) assert.equal(parse(key).id,key)
console.log(count, 'Google Maps and local view inputs accepted by the viewer parser')
