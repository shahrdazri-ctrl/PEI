// Check every exported link with the actual browser parser without network access.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {readReference} from '../src/references.js'

const data = path => JSON.parse(readFileSync(new URL('../' + path, import.meta.url), 'utf8'))
const places = data('places.json')
const lookup = new Map()
for (const [street, cameras] of Object.entries(data('cameras.json'))) {
  for (const [x,z,id] of cameras) lookup.set(id,[x,z,id,street])
}
const parse = input => readReference(input,lookup,places)
let count = 0
for (const [url,local,id,h,p,fov] of JSON.parse(readFileSync(0, 'utf8'))) {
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
for (const bad of ['#sv=no-such-camera,2,4,68', '#sv='+id+',0,NaN,65', '#sv='+id+',,0,65',
                  '#sv='+id+',0,91,82', '#sv='+id+',0,0,1234', '#sv='+id+',-30,4,44',
                  'https://example.com/maps/@?api=1&map_action=pano&pano='+id]) {
  assert.equal(parse(bad),null,bad)
}
for (const key of lookup.keys()) assert.equal(parse(key).id,key)
console.log(count, 'Google Maps and local view inputs accepted by the viewer parser')
