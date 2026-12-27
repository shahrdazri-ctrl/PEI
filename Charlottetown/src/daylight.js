import * as THREE from 'three'

export function createDaylight(scene, renderer) {
  const hemi = new THREE.HemisphereLight(0xf2f6ff, 0xdac9b1, 1.75)
  const sun = new THREE.DirectionalLight(0xfff2df, 2.87)
  const sunVector = new THREE.Vector3(-103, 170, -83)
  sun.position.copy(sunVector)
  sun.target.position.set(0, 0, 0)
  scene.add(hemi, sun, sun.target)

  const gl = renderer.getContext()
  const info = gl.getExtension('WEBGL_debug_renderer_info')
  const soft = !!info && /swiftshader|llvmpipe/i.test(gl.getParameter(info.UNMASKED_RENDERER_WEBGL))
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFSoftShadowMap
  renderer.shadowMap.autoUpdate = false
  renderer.shadowMap.needsUpdate = true
  sun.castShadow = true
  sun.shadow.mapSize.setScalar(soft ? 2048 : 4096)
  return { sun, hemi, sunVector, soft }
}
