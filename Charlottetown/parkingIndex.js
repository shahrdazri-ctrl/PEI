// Reuse the original Street-View.csv angles. This index describes where a
// car was placed. Some lots use repeated models or vehicles added for scale.
// Projection alone cannot confirm that any particular car is in a photo.
import {readFileSync, writeFileSync} from 'node:fs'
import {indexSources} from './src/sourceDirectory.js'

const rad = Math.PI/180
const reference = file => new URL(file, import.meta.url)
const json = file => JSON.parse(readFileSync(reference(file),'utf8'))
const types = ['Sedan','Crossover','Crew cab','Hatchback','Minivan','Panel van',
  'Off-road','Fastback','Utility','Canvas roof','Glass-roof sedan']

// Reproject the centre of the modeled vehicle in the original 800 x 465
// image. A camera on a hill still uses the project's uniform eye height.
// This is deliberately a framing estimate, not an occlusion test.
export function parkingView(frame, target) {
  const a = (frame.heading-245)*rad, p = frame.pitch*rad
  const dx = target.x-frame.x, dz = target.z-frame.z, dy = target.y-2.55
  const forward = dx*Math.sin(a)-dz*Math.cos(a)
  const depth = forward*Math.cos(p)+dy*Math.sin(p)
  const right = dx*Math.cos(a)+dz*Math.sin(a)
  const above = dy*Math.cos(p)-forward*Math.sin(p)
  const span = Math.max(.001,depth)*Math.tan(frame.vfov*rad*.5)
  const offset = Math.max(Math.abs(right)*465/800,Math.abs(above))/span
  const fits = depth > 0 && offset <= 1
  const width = 2*span*800/465
  const score = (depth <= 0 ? 100 : 0) + (fits ? 0 : 10) +
    (frame.kind === 'Measurement frame' ? 4 : 0) +
    1.15*Math.min(offset,9) + Math.hypot(dx,dz)*.023 +
    .4*Math.abs(Math.log(width/9))
  return {frame,score,fits}
}
function best(views, target, alternate) {
  let result
  for (const frame of views) {
    if (alternate && (frame.id === alternate.id || frame.kind === 'Measurement frame' ||
      Math.abs(frame.x-target.x) > 65 || Math.abs(frame.z-target.z) > 65)) continue
    const hit = parkingView(frame,target)
    if (alternate && !hit.fits) continue
    if (!result || hit.score < result.score) result = hit
  }
  return result
}

const csv = value => {
  const text = String(value ?? '')
  return /["\n\r,]/.test(text) ? '"' + text.replaceAll('"','""') + '"' : text
}
export function parkedTable(cars, designs, catalog, streets) {
  const rows = [['Model file','Vehicle in file','Location','Body','Design','Paint sRGB','X (m)','Z (m)',
    'Placement file subject','Street View link','Model view','View type','Centre projects inside',
    'Other camera subject','Other Street View link','Other model view']]
  const counts = new Map(), byFile = new Map()
  for (const row of catalog) for (const file of row.files.split(', ')) {
    if (!byFile.has(file)) byFile.set(file,[])
    byFile.get(file).push(row)
  }
  for (const car of cars) {
    if (car.moving) continue
    const file = car.modelFile
    if (!file || !byFile.has(file) || !streets.has(file)) throw Error('Missing parked location '+file)
    const ordinal = (counts.get(file) || 0)+1
    counts.set(file,ordinal)
    const e = car.q.matrixWorld.elements
    const height = car.height ?? designs[car.kind][5]
    const target = {x:e[12], y:e[13]+height*e[5]*.51, z:e[14]}
    const {frame, fits} = best(byFile.get(file),target)
    const other = best(catalog,target,frame)?.frame
    rows.push([file,ordinal,streets.get(file),car.body ?? types[car.kind],car.kind,'#'+car.color.getHexString(),
      target.x.toFixed(3),target.z.toFixed(3),frame.title,frame.url,frame.key,frame.kind,
      frame.kind === 'Measurement frame' ? 'Unknown' : fits ? 'Yes' : 'No',
      other?.title,other?.url,other?.key])
  }
  return rows.map(row=>row.map(csv).join(',')).join('\r\n')+'\r\n'
}

export function parkingIndex(cars, designs, write=false) {
  const lookup = new Map(), streets = new Map()
  for (const [street, entries] of Object.entries(json('cameras.json'))) {
    for (const [x,z,id] of entries) lookup.set(id,[x,z,id,street])
  }
  for (const [street, entries] of Object.entries(json('model-sources.json').streets)) {
    for (const name in entries) streets.set(name+'.js',street)
  }
  const catalog = indexSources(json('assets/observations.json'),lookup)
  const actual = parkedTable(cars,designs,catalog,streets)
  const path = reference('Parked-vehicles.csv')
  if (write) writeFileSync(path,actual)
  if (readFileSync(path,'utf8').replaceAll('\r\n','\n') !== actual.replaceAll('\r\n','\n')) {
    throw Error('Parked-vehicles.csv has changed. Run npm run references:parking')
  }
  console.log(cars.filter(c=>!c.moving).length,'parked placements linked to location photos')
}
