import * as THREE from 'three'
import { buildDistrict } from '../scene.js'
import { createDaylight } from './daylight.js'
import { loadBakedLight } from './lighting.js'

/** The application owns a single Three.js scene and WebGL canvas. */
export async function startCharlottetown(host = document.body) {
  const scene = new THREE.Scene()
  scene.name = 'Charlottetown, Prince Edward Island'
  scene.fog = new THREE.FogExp2(0xdce6ec, 0.0037)

  const camera = new THREE.PerspectiveCamera(62, innerWidth / innerHeight, 0.139, 760)
  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    powerPreference: 'high-performance'
  })
  const canvas = renderer.domElement
  canvas.setAttribute('aria-label', 'Charlottetown in 3D')
  canvas.dataset.renderer = 'THREE.WebGLRenderer'
  canvas.dataset.threeRevision = THREE.REVISION
  host.prepend(canvas)

  const daylight = createDaylight(scene, renderer)
  const light = await loadBakedLight()
  const district = buildDistrict({ scene, camera, renderer, light, ...daylight })
  return { scene, camera, renderer, ...district }
}

function reportError(error) {
  const status = document.getElementById('status')
  if (status) status.textContent = 'Could not start 3D. Use a browser with WebGL 2 enabled.'
  console.error(error)
}

export const city = startCharlottetown()
city.catch(reportError)
