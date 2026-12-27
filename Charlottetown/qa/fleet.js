// Check the same batched body and wheel meshes the renderer uses. Both
// detail levels must remain in the same road footprint when the camera moves.
import * as T from 'three'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { include, sceneFile } from '../sourceFiles.js'

const shared = readFileSync(sceneFile, 'utf8').split('// Graphics only')[0].split('\n').slice(1).join('\n')
const source = include(shared + '\n// INCLUDE geometry\n// INCLUDE vehicles\n')
const { designs, modelCar, parkedShell } = new Function('T', '"use strict";\n' + source + '\nreturn {designs, modelCar, parkedShell}')(T)

let triangles = 0
for (const [kind, [length, halfWidth, radius, wheelbase, , height]] of designs.entries()) {
  const shell = parkedShell(kind)
  shell.computeBoundingBox()
  const shadow = shell.boundingBox
  assert(shadow.min.y >= 0 && shadow.min.y < .01 && shadow.max.y < height)
  assert(shadow.max.z <= length / 2 + .001 && shadow.min.z >= -length / 2 - .001)
  assert(shell.index.count / 3 < 300)
  assert(shell.index.array.every(i => i < shell.attributes.position.count))
  let close
  for (const detail of [true, false]) {
    const mesh = modelCar(kind, detail)
    mesh.computeBoundingBox()
    const { min, max } = mesh.boundingBox
    const { position, normal, color, finish } = mesh.attributes
    const label = 'Vehicle ' + kind + (detail ? ' close' : ' distant')
    for (const attr of [position, normal, color, finish]) {
      assert.equal(attr.count, position.count, label)
      assert(attr.array.every(Number.isFinite), label + ' non-finite data')
    }
    assert(mesh.index.array.every(i => i < position.count), label + ' index')
    assert.equal(mesh.index.count % 3, 0, label)
    triangles += mesh.index.count / 3
    assert(min.y >= -.01 && min.y <= .039 && max.y < height + .38, label + ' height')
    assert(Math.max(max.x, -min.x) < halfWidth + .362, label + ' width')
    assert(Math.max(max.z, -min.z) < length / 2 + .54, label + ' length')
    const axles = new Set()
    for (let i = 0; i < finish.count; i++) {
      const center = finish.getY(i)
      if (!center) continue
      axles.add(Math.sign(center))
      assert(Math.abs(Math.abs(center) - wheelbase * .5) < .001, label + ' pivot')
      const rollingRadius = Math.hypot(position.getY(i) - radius, position.getZ(i) - center)
      assert(rollingRadius <= radius + .01, label + ' rolling radius')
    }
    assert.equal(axles.size, 2, label + ' wheels')
    if (detail) close = mesh.boundingBox
    else {
      assert(max.distanceTo(close.max) < .365 && min.distanceTo(close.min) < .365, label + ' changing silhouette')
    }
  }
}
console.log(designs.length, 'vehicle designs at both distances,', triangles, 'triangles tested')
