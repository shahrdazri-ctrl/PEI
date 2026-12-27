import { Raycaster } from 'three'

// A district cell merges a number of buildings sharing one material. Each
// run identifies the first triangle contributed by that location file.
export function fileAtTriangle(runs, triangle) {
  if (!Number.isInteger(triangle) || triangle < 0) return null
  let lo = 0, hi = runs?.length || 0
  while (lo < hi) {
    const mid = (hi + lo) >>> 1
    if (runs[mid].first <= triangle) lo = mid + 1
    else hi = mid
  }
  return lo ? runs[lo - 1].file : null
}

const ignore = new Set(['shade', 'tuft', 'fallen', 'bark', 'carproxy'])

// Called on demand. Intersect only visible geometry. Distant
// placeholders have no mesh, and vegetation should not mask an entrance.
export function inspectSurface(camera, pointer, patches, signs, vehicles = []) {
  const ray = new Raycaster()
  ray.setFromCamera(pointer, camera)
  ray.near = camera.near
  ray.far = Math.min(camera.far, 155)
  const candidates = signs.filter(s => s.visible && s.userData.modelFile)
  for (const [mesh] of patches) {
    if (mesh.visible && mesh.isMesh && !ignore.has(mesh.userData.surface)) candidates.push(mesh)
  }
  for (const mesh of vehicles) {
    if (!mesh.visible || !mesh.count || !mesh.userData.instanceFiles) continue
    // Three.js caches this sphere even if a later frame completely reuses
    // the instance buffer. Rebuild it on clicks, never in the render loop.
    mesh.boundingSphere = null
    candidates.push(mesh)
  }
  for (const {object, faceIndex, instanceId, point} of ray.intersectObjects(candidates, false)) {
    const data = object.userData
    if (object.isInstancedMesh && data.instanceFiles) {
      const file = data.instanceFiles[instanceId]
      if (file) return {file, point, eye: camera.position.clone(), parked: true,
        subject: data.instanceSubjects?.[instanceId]}
      // Traffic is simulated. Don't attribute a passing car to a building.
      return {traffic: true}
    }
    const file = data.modelFile || fileAtTriangle(data.sourceRuns, faceIndex)
    if (file) return {file, point, eye: camera.position.clone()}
    if (data.surface !== 'grass') break
  }
  return null
}

// A file may describe more than one side of a building. Estimate whether
// the selected point lies in each saved frame, then favour a similar line
// of sight. Keep all the file's angles available in their original groups.
export function rankFrames(rows, {point, eye, subject}) {
  const rad = Math.PI / 180
  const u = eye.x - point.x, v = eye.z - point.z
  const distance = Math.max(0.01, Math.hypot(u, v))
  const score = row => {
    const dx = row.x - point.x, dz = row.z - point.z
    const d = Math.max(0.01, Math.hypot(dx, dz))
    const yaw = (row.heading - 245) * rad
    const direction = (dz * Math.cos(yaw) - dx * Math.sin(yaw)) / d
    const lateral = Math.acos(Math.max(-1, Math.min(1, direction)))
    const vertical = Math.abs(Math.atan2(point.y - (row.eye ?? 2.55), d) - row.pitch * rad)
    const vfov = Math.max(0.01, row.vfov * rad / 2)
    const hfov = Math.atan(Math.tan(vfov) * 800 / 465)
    const offset = Math.max(lateral / hfov, vertical / vfov)
    const alignment = (u * dx + v * dz) / (distance * d)
    return 2.7 * (1 - alignment) + 2 * Math.max(0, offset - 0.96) +
      0.5 * offset + 0.2 * Math.abs(Math.log(d / distance)) + 0.58 * lateral
  }
  return rows.map(row => ({row, score: score(row)}))
    .sort((a, b) => (subject ? Number(b.row.title === subject) - Number(a.row.title === subject) : 0) || a.score - b.score)
    .map(item => item.row)
}
