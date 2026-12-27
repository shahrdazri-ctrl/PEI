import * as T from 'three'
const $=id=>document.getElementById(id), pi=Math.PI, tau=pi*2, v=(...p)=>new T.Vector3(...p)
let seed=2612
const r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296), range=(a,b)=>a+r()*(b-a),pick=a=>a[Math.floor(r()*a.length)]
// Graphics only
import maple from './assets/maple.jpg'
import asphalt from './assets/asphalt_04.jpg'
import grass from './assets/grass_ground.jpg'
import tiles from './assets/grey_roof_01.jpg'
import bricks from './assets/brick_wall_001.jpg'
import cement from './assets/brushed_concrete.jpg'
import lot from './assets/asphalt_02.jpg'
import angles from './assets/local-light.webp'
import probeSpecs from './assets/reflections.json'
import occlusion from './assets/contact.webp'
import occlusionBounds from './assets/bounds.json'
import stations from './cameras.json'
import presets from './places.json'
import distress from './assets/pavement.webp'
// The street modules share one set of coordinates, materials and controls.
// The Node baker uses the same geometry section without mounting a renderer.
export function buildDistrict({scene, camera, renderer, light, sun, hemi, sunVector, soft}) {

// INCLUDE engine
// INCLUDE surfaces
// INCLUDE textures
// INCLUDE yardShader
// INCLUDE cedar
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
// INCLUDE cycles
// INCLUDE retail
// INCLUDE shopDetails
// INCLUDE restaurantKit
// INCLUDE houseKit
// INCLUDE banks
// INCLUDE queen
// INCLUDE north
// INCLUDE eden
// INCLUDE edenEast
// INCLUDE edenCourt
// INCLUDE midtown
// INCLUDE ladners
// INCLUDE dqueen
// INCLUDE university
// INCLUDE jacks
// INCLUDE bankCorner
// INCLUDE gerald
// INCLUDE young
// INCLUDE upperPrince
// INCLUDE geraldEast
// INCLUDE walthen
// INCLUDE hillcrest
// INCLUDE curvingRoad
const euston=group(-445.95,0,544.9,-1.253)
// INCLUDE upperHill
// INCLUDE eustonJunction
// INCLUDE eustonFlats
// INCLUDE upperHillCourt
// INCLUDE hillsboroughYards
// INCLUDE eustonRed
// INCLUDE eustonGreen
// INCLUDE eustonIndigo
// INCLUDE eustonSlate
// INCLUDE eustonOxblood
// INCLUDE eustonWreath
// INCLUDE hillsboroughCream
// INCLUDE hillsboroughBlue
// INCLUDE hillsboroughPair
// INCLUDE geraldLane
// INCLUDE edenLane
// INCLUDE summer
// INCLUDE summerOuter
// INCLUDE summerLinkEast
// INCLUDE summerBlue
// INCLUDE pondShops
// INCLUDE pond
// INCLUDE papajoes
// INCLUDE valueVillage
// INCLUDE hamilton
// INCLUDE summerFlats
// INCLUDE south
// INCLUDE gables
const routes=navigationRoute()
captureDistrict()
// INCLUDE motion
leaves();finish()
// INCLUDE explore
return { routes, jump, getPosition: () => ({ x, z, heading, pitch, fov }) }
}
