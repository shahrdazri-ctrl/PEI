// Offline checks for file identification in a merged mesh and choice of
// camera. Exercise the production Three.js raycaster with two adjoining
// wall sections that share a single indexed draw.
import assert from 'node:assert/strict'
import * as T from 'three'
import {parkingView, parkedTable} from '../parkingIndex.js'
import {fileAtTriangle, inspectSurface, rankFrames} from '../src/inspect.js'

const runs = [
  {first:0, file:'left.js'}, {first:2, file:'right.js'},
  {first:8, file:null}, {first:12, file:'left.js'}
]
for (const [i, file] of [
  [-1,null], [0,'left.js'], [1,'left.js'], [2,'right.js'], [7,'right.js'],
  [8,null], [11,null], [12,'left.js']
]) assert.equal(fileAtTriangle(runs, i), file)

const camera = new T.PerspectiveCamera(60, 2, .1, 760)
camera.updateMatrixWorld()
const wall = new T.Mesh(new T.PlaneGeometry(4,2,2), new T.MeshBasicMaterial())
wall.position.z = -2
wall.userData.sourceRuns = runs.slice(0, 2)
wall.updateMatrixWorld()
const glass = new T.Mesh(new T.PlaneGeometry(2,1), new T.MeshBasicMaterial())
glass.position.z = -1
glass.userData.modelFile = 'sign.js'
glass.updateMatrixWorld()
const layers = [[wall],[{visible:false}]]
const pick = x => inspectSurface(camera, {x,y:0}, layers, [glass])
assert.equal(pick(.4).file, 'sign.js')
glass.visible = false
assert.equal(pick(-.4).file, 'left.js')
assert.equal(pick(.4).file, 'right.js')
wall.visible = false
assert.equal(pick(.4), null)
wall.visible = true
wall.userData.surface = 'shade'
assert.equal(pick(.4), null)
wall.userData.surface = 'side'
wall.position.z = -160
wall.updateMatrixWorld()
assert.equal(pick(0), null)

// One draw contains two different lots. The next draw reuses its slots,
// first for a distant car, then for a close one on the other side.
const pool = new T.InstancedMesh(new T.BoxGeometry(.74,.8,.7), new T.MeshBasicMaterial(), 2)
pool.userData.instanceFiles = ['leftLot.js','rightLot.js']
const put = (i,x,z) => pool.setMatrixAt(i,new T.Matrix4().makeTranslation(x,0,z))
const carAt = x => inspectSurface(camera, {x,y:0}, layers, [], [pool])
put(0,-1,-2)
put(1,1,-2)
assert.equal(carAt(-.4).file, 'leftLot.js')
assert.equal(carAt(.4).file, 'rightLot.js')
assert.equal(carAt(.4).parked, true)
pool.count = 1
assert.equal(carAt(.4), null)
put(0,22,-2)
assert.equal(carAt(-.4), null)
put(0,1,-2)
pool.userData.instanceFiles[0] = 'otherLot.js'
assert.equal(carAt(.4).file, 'otherLot.js')
pool.userData.instanceFiles[0] = null
assert.deepEqual(carAt(.4), {traffic: true})
pool.visible = false
assert.equal(carAt(.4), null)
pool.visible = true
pool.count = 0
assert.equal(carAt(.4), null)

// At the same coordinates a camera looking away should never outrank
// another one looking straight at the subject.
const frame = {x:0,z:10,heading:245,pitch:0,vfov:51}
const rows = [ {...frame,z:-10,heading:65}, {...frame,heading:65}, frame ]
const focus = {point:{x:0,y:2.55,z:0}, eye:{x:0,z:12}}
assert.equal(rankFrames(rows,focus)[0],frame)
focus.eye.z=-12
assert.equal(rankFrames(rows,focus)[0],rows[0])
// The vehicle CSV only contains real saved frames. Its alternate photo
// must have a different panorama ID and contain the point in projection.
const target = focus.point
assert.equal(parkingView(frame,target).fits,true)
assert.equal(parkingView(rows[1],target).fits,false)
assert.equal(parkingView({...frame,pitch:33},target).fits,false)
const catalog = rows.map((row,id)=>({...row,id,url:'map'+id,key:'key'+id,
  files:id === 2 ? 'lot.js' : '', title:'Photo, '+id}))
const cars = [{moving:true},{modelFile:'lot.js',kind:1,color:new T.Color(0xfafafc),
  q:{matrixWorld:new T.Matrix4()}}]
const flat = parkedTable(cars,[null,[0,0,0,0,0,2]],catalog,new Map([['lot.js','Park']]))
assert.equal(flat.trim().split('\n').length,2)
assert(flat.includes('"Photo, 2",map2,key2,,Yes,"Photo, 0",map0,key0'))
console.log('Triangle boundaries, visibility, labels, parked car instances, traffic and opposite views passed')
