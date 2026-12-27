import * as T from 'three'
const $=id=>document.getElementById(id), pi=Math.PI, tau=pi*2, v=(...p)=>new T.Vector3(...p)
let seed=2612
const r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296), range=(a,b)=>a+r()*(b-a),pick=a=>a[Math.floor(r()*a.length)]
// Graphics only
// INCLUDE engine
// INCLUDE surfaces
// INCLUDE textures
// INCLUDE yardShader
// INCLUDE sky
// INCLUDE environment
// INCLUDE shading
// Geometry begins
seed=2016791037
// INCLUDE geometry
// INCLUDE batches
// INCLUDE navGrid
// INCLUDE maloney
// INCLUDE theYard
// INCLUDE canopy
// INCLUDE streetscape
// INCLUDE roads
// INCLUDE industrial
// INCLUDE retail
// INCLUDE queen
// INCLUDE north
// INCLUDE eden
// INCLUDE edenEast
// INCLUDE edenCourt
// INCLUDE midtown
// INCLUDE ladners
// INCLUDE dqueen
// INCLUDE university
// INCLUDE south
// INCLUDE gables
const routes=navigationRoute()
captureDistrict()
// INCLUDE motion
leaves();finish()
// INCLUDE explore
