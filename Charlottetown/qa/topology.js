// Offline pass over actual oriented footprints, including all currently parked
// vehicles and the drivable centre line. No imagery or network is required.
import {parkingIndex} from '../parkingIndex.js'
import turns from './turns.js'
import {steeringTest} from './steering.js'
import {createRoadGrade} from '../src/roadGrade.js'
import pavement from './pavement.js'
import drivewayTest from './driveways.js'
import fs from 'node:fs'
import * as T from 'three'
import {geometrySection, include} from '../sourceFiles.js'
const terrain=createRoadGrade(JSON.parse(fs.readFileSync('assets/fitzroy-grade.json')))
const content=name=>fs.readFileSync(name+'.js','utf8')
const src=content('scene').split('// Graphics only')[0].split('\n').slice(1).join('\n')+
 // Signs and wall artwork are pickable Three.js planes. Keep their
 // geometry and source tag in the offline check, without a DOM canvas.
 `function label(){}
 function sign(p,x,y,z,w,h,bg,draw,angle=0){
  if(![x,y,z,w,h,angle].every(Number.isFinite)||w<=0||h<=0)throw Error('Invalid sign plane in '+modelFile)
  const mesh=new T.Mesh(plane)
  mesh.position.set(x,y,z)
  mesh.scale.set(w,h,1)
  mesh.rotation.y=angle
  mesh.userData.modelFile=modelFile
  p.add(mesh)
  return mesh
 }
 function decal(p,x,y,z,w,h,words,bg,col,angle=0){
  return sign(p,x,y,z,w,h,bg,null,angle)
 }\n`+
 include(geometrySection(content('scene')))+
 content('wheelman').slice(content('wheelman').indexOf('function startOffset('),content('wheelman').indexOf('function driveAt('))+
 content('wheelman').slice(content('wheelman').indexOf('function vehicleClear'),content('wheelman').indexOf('function updateDriver'))+
 '; return {fitCrossingSurface,axis,euston,upperPrince,eden,university,root,parcels,cars,designs,builtVehicles,meets,obstacles,followLane,routes,nearestSegment,vehicleClear,pavingHeight,startOffset,yardHeading,walkStrips,onPaving,surfaceAt,paving,cellSize,localBank,canVisit,summer,upperHill,pitchCells,graftonWestCuts,luminaires,twigs}'
const {fitCrossingSurface,axis,euston,upperPrince,eden,university,root,parcels,cars,designs,builtVehicles,meets,obstacles,followLane,routes,nearestSegment,vehicleClear,pavingHeight,startOffset,yardHeading,walkStrips,onPaving,surfaceAt,paving,cellSize,localBank,canVisit,summer,upperHill,pitchCells,graftonWestCuts,luminaires,twigs}=new Function('T','terrain','"use strict";\n'+src)(T,terrain)
const all=[...new Set([...obstacles.values()].flat())],parking=all.filter(q=>q.kind===3)
const flat=f=>f.map(v=>Math.round(v*100)/100)
const desc=({x,z,a,b,ca,sa,kind})=>[kind===3?'parked':kind===2?'pole':'house',...flat([x,z,a*2,b*2,Math.atan2(sa,ca)*180/Math.PI])]
let bad=0
drivewayTest(root,surfaceAt,vehicleClear)
// The inspection shortcut and the Street View register must agree about
// every model file which supplies triangles to the static scene.
const named=new Set(JSON.parse(fs.readFileSync('assets/observations.json')).groups.flatMap(row=>row[2]?row[2].split(', '):[]))
const actual=new Set()
// A non-finite cylinder height can leave a collision post which
// disappears from the renderer. Check each shared mesh only once.
const inspected=new WeakSet()
root.traverse(o=>{
 const {modelFile,geo}=o.userData
 if(modelFile)actual.add(modelFile)
 const shape=geo||o.geometry
 if(!shape)return
 if(!o.matrixWorld.elements.every(Number.isFinite))throw Error('Invalid transform in '+modelFile)
 if(inspected.has(shape))return
 inspected.add(shape)
 if(!shape.attributes.position.array.every(Number.isFinite))throw Error('Invalid '+shape.type+' in '+modelFile)
})
for(const vehicle of cars){
 if(vehicle.moving)continue
 if(!named.has(vehicle.modelFile)){
  console.error('Parked vehicle without a location file',vehicle.kind,vehicle.q.position)
  bad++
 }
}
for(const file of actual)if(!named.has(file)){
 console.error('No source views for '+file)
 bad++
}
for(const file of named)if(!actual.has(file)){
 console.error('No tagged geometry for '+file)
 bad++
}
console.log(actual.size,'indexed locations supply static geometry')
const staticVehicles=[...cars.filter(c=>!c.moving),...builtVehicles]
if(parking.length!==staticVehicles.length)throw Error('Unindexed parked vehicle')
parkingIndex(staticVehicles,designs,process.argv.includes('--write-parking'),parcels)
function penetration(a,b){
 const dx=b.x-a.x,dz=b.z-a.z,c=Math.abs(a.ca*b.ca+a.sa*b.sa),s=Math.abs(a.ca*b.sa-a.sa*b.ca)
 function gap(q,p){
  let u=Math.abs(dx*q.ca-dz*q.sa),v=Math.abs(dx*q.sa+dz*q.ca)
  return Math.min(q.a+p.a*c+p.b*s-u,q.b+p.a*s+p.b*c-v)
 }
 return Math.min(gap(a,b),gap(b,a))
}
let inside=0
function inBay(unit,car){
 if(!unit.openings?.length||car.kind!==3)return false
 let dx=car.x-unit.x,dz=car.z-unit.z,x=dx*unit.ca-dz*unit.sa,z=dx*unit.sa+dz*unit.ca
 let c=Math.abs(car.ca*unit.ca+car.sa*unit.sa),s=Math.abs(car.ca*unit.sa-car.sa*unit.ca)
 let w=car.a*c+car.b*s,d=car.a*s+car.b*c
 return z-d> -unit.b&&z+d<unit.b&&unit.openings.some(([l,r,h])=>h>2.2&&x-w>l&&x+w<r)
}
for(let [id,a] of all.entries()){
 for(let i=id+1;i<all.length;i++){
  let b=all[i]
  if(a.kind!==3&&b.kind!==3)continue
  if(Math.abs(b.x-a.x)+Math.abs(b.z-a.z)>2*(a.a+a.b+b.a+b.b))continue
  let over=penetration(a,b)
  if(over>.025&&(inBay(a,b)||inBay(b,a))){inside++;continue}
  if(over>.025){console.log('parked overlap',over.toFixed(2),desc(a),desc(b));bad++}
 }
}
let count=0
for(let [name,q] of Object.entries(routes)){
 let blocked=[],last=-10
 for(let d=2.215;d<q.distance-2.2;d+=.237){
  let [x,z,yaw]=followLane(q,d)
  if(vehicleClear(x,z,yaw,false)){count++;continue}
  if(d-last>1.2){
   let a={x,z,a:.866,b:2.261,ca:Math.cos(yaw),sa:-Math.sin(yaw)}
   blocked.push([flat([d,x,z]),all.filter(b=>penetration(a,b)>-.22).map(desc)])
  }
  last=d
 }
 console.log(q.name,Math.round(q.distance),'m',blocked.length?'blocked sections '+JSON.stringify(blocked):'clear along centre')
 bad+=blocked.length
}
const distances=new Map()
for(const path of Object.values(routes))distances.set(path.name,(distances.get(path.name)||0)+path.distance)
console.log('Route metres',Math.round([...distances.values()].reduce((a,b)=>a+b,0)),Object.fromEntries([...distances.entries()].map(([k,v])=>[k,Math.round(v)])))
// Independently exercise paved ground away from route centres. An approach
// starts on Fitzroy, turns at the dropped curb and continues into the lot.
let access=0
function checkDrive(label,x,z,bearing,open=true,parent=euston){
 const pos=axis(parent,x,z)
 if(vehicleClear(...pos,bearing-parent.rotation.y,false)!==open){
  console.error('Unexpected clearance',label,x,z)
  bad++
 }
 access++
}
// Independent polygon check using actual vertices and edge normals.
// Keep this separate from the three short probes in navGrid.js.
function driverOverlap(car,obstacle){
 const points=(q,list)=>list.map(([x,z])=>[q.x+q.ca*x+q.sa*z,q.z-q.sa*x+q.ca*z])
 const a=points(car,[[.64,2.156],[.787,2.058],[.787,-2.058],[.64,-2.156],
  [-.64,-2.156],[-.787,-2.058],[-.787,2.058],[-.64,2.156]])
 const {a:w,b:h}=obstacle,b=points(obstacle,[[w,h],[w,-h],[-w,-h],[-w,h]])
 for(let poly of [a,b])for(let i=0;i<poly.length/2;i++){
  const [x,z]=poly[i],[u,v]=poly[i+1]
  const project=([X,Z])=>(X-x)*(v-z)-(Z-z)*(u-x)
  const m=a.map(project),n=b.map(project)
  if(Math.max(...m)<=Math.min(...n)||Math.max(...n)<=Math.min(...m))return false
 }
 return true
}
// Keep both arms of Summer usable, including the site of the old
// pole (-131.422, -5.112). The two streets cross at a slight angle.
{
 const angle=Math.PI/2,start=access
 function probe(u,v,bearing,clear=true,paved=false){
  checkDrive('Upper Prince at Summer',u,v,bearing,clear,upperPrince)
  if(paved&&!surfaceAt(...axis(upperPrince,u,v))){
   console.error('Break in asphalt at Summer',u,v)
   bad++
  }
 }
 for(let v=-16;v<=15;v+=.1){
  for(let u of [-131.422,-130.16,-128.803]){
   for(let a of [0,Math.PI])probe(u,v,a,true,true)
  }
 }
 for(let u=-145;u<=-116;u+=.1){
  for(let v of [-2.357,-.92,.653])for(let a of [-angle,angle])probe(u,v,a,true,true)
 }
 // Enter across the lowered walk along the parking stalls. No curb
 // collision across the ramp or through the old sidewalk breaks.
 for(let v of [-11.41,-15.46,-20.21]){
  for(let u=-130;u<=-119;u+=.1)for(let a of [-angle,angle])probe(u,v,a)
 }
 for(let [x,z] of [[-123.84,-5.79],[-123.23,-6.76],[-119.12,-7.31],[-119.07,-8.18],
  [-119.86,-7.33],[-118.44,-7.3],[-136.36,3.975],[-132.82,-9.019],
  [-126.47,7.817],[-133.41,4.13],[-134.64,4.9]]){
  for(let a of [0,angle])probe(x,z,a,false)
 }
 // The white pickets and the cedar fence leave different margins.
 // Approach from the street on both sides of the parked car.
 for(const lane of [27.685,31.565])for(const a of [-angle,angle]){
  for(let x=-130;x>=-136.824;x-=.04)for(const dx of [-.069,0,.069])probe(x,lane+dx,a,true,true)
  probe(-137.11,lane,a,false)
 }
 for(let z of [29.236,29.764,30.288])probe(-135.713,z,angle,false)
 // From Upper Prince, start on the concrete. The wider line follows
 // the long side of the asphalt, the other ends at the porch steps.
 for(let a of [0,Math.PI]){
  for(const x of [-151.354,-150.721,-150.233,-149.062]){
   const until=x<-150?19.926:15.977
   for(let z=-1;z<until;z+=.048)probe(x,z,a,true,true)
   probe(x,until+.53,a,false)
  }
  for(let [x,z] of [[-152.993,7.731],[-153.509,11.927],[-147.928,18.838]])probe(x,z,a,false)
 }
 for(let u=-177;u<=-145;u+=.1)for(let v of [-3.079,-1.307,.312]){
  for(let a of [-angle,angle])probe(u,v,a,true,true)
 }
 // Sweep the lowered stretch in front of the hall. On the four
 // clear lines to the ramp or walls the car should stop at its
 // bumper length, with the walkable steps still solid to vehicles.
 const beforeHall=access
 for(let v of [-12.403,-13.96,-15.449,-20.885,-22.42])
  for(let j=0;j<=337;j++)for(let a of [-angle,angle])probe(-129.95+.1*j,v,a)
 for(let a of [0,Math.PI]){
  for(let [u,limit] of [[-120.7,-38.16],[-117.22,-24.83],[-114.41,-23.062],[-111,-23.562],[-105.4,-24.68],
   [-102.116,-24.62],[-98.21,-24.55],[-97.44,-24.513],[-96.55,-25.918]]){
   for(let v=-1;v>=limit;v-=.057)probe(u,v,a,true,u>=-117.22)
   probe(u,limit-.33,a,false)
  }
  for(let [x,z] of [[-94.16,-6.52],[-108,-8.5],[-108,-12.41],[-114.32,-25.68],
   [-110.72,-26.174],[-115.4,-30],[-117,-34.845]])probe(x,z,a,false)
 }
 const hallPoint=(x,z)=>axis(upperPrince,-106.937+x*Math.cos(.017)-z*Math.sin(.017),-26.904+z*Math.cos(.017)+x*Math.sin(.017))
 let samples=0
 function visit(x,z,h){
  const pt=hallPoint(x,z)
  if(!canVisit(...pt)||meets(...pt)||Math.abs(h-localBank(...pt))>.002)throw Error('Gospel Hall step or ramp '+[x,z,h,localBank(...pt)])
  samples++
 }
 for(let z of [.402,.568,.694]){
  for(let x=-7.617;x<-1.671;x+=.018)visit(x,z,.508-Math.max(0,x+5.566)*.471/3.901)
 }
 for(let x of [-8.49,-7.585,-6.51]){
  for(let z=.335;z<1.762;z+=.017)visit(x,z,z<1.156?.508:z<1.455?.347:.185)
 }
 for(let [x,z] of [[-9.08,.905],[-5.594,1.597],[-4.109,1.15],[-7.71,.122]])
  if(!meets(...hallPoint(x,z)))throw Error('Gospel Hall missing door or guard')
 console.log(access-beforeHall,'Gospel Hall driveway, lot and obstacle checks,',samples,'pedestrian samples')

 const sedan=cars.find(car=>car.modelFile==='summerLinkEast.js')
 const [,,radius,base]=designs[sedan.kind]
 for(let side of [-1,1])for(let end of [-1,1]){
  const hub=sedan.q.localToWorld(new T.Vector3(.89*side*designs[sedan.kind][1],radius,end*base*.5))
  const gap=hub.y-radius-pavingHeight(hub.x,hub.z)
  if(!Number.isFinite(gap)||Math.abs(gap)>.018)throw Error('Summer sedan tyre height '+gap)
 }
 console.log(access-start,'Summer asphalt, parking access and obstacle checks')
}

// Sample the actual triangles after the same subdivision as the bake.
// Bound the deviation of the graded surface from the analytic height
// used for the tyres. Include all four grass tiles under the crossing.
{
 const counters={grass:0,road:0,lot:0,paint:0},error={...counters}
 const weights=[[1/3,1/3],[.5,0],[0,.5],[.5,.5]]
 root.traverse(o=>{
  const {geo,m,modelFile}=o.userData
  if(!geo?.index)return
  let surface
  if(modelFile==='maloney.js'&&m==='grass'&&terrain.summerArea(o.position.x,o.position.z,69.1))
   surface='grass'
  if(['summer.js','summerLinkEast.js','upperPrince.js','summerCrossing.js','upperGerald.js'].includes(modelFile)&&m==='road')
   surface='road'
  if(modelFile==='gospelHall.js'&&m==='washed')surface='lot'
  if(modelFile==='gospelHall.js'&&m==='plain')surface='paint'
  if(!surface||!['BufferGeometry','PlaneGeometry'].includes(geo.type))return
  const g=fitCrossingSurface(o),ix=g.index.array
  const points=Array.from({length:g.attributes.position.count},(_,i)=>{
   const p=o.localToWorld(new T.Vector3().fromBufferAttribute(g.attributes.position,i))
   p.y=terrain.at(p.x,p.z)
   return p
  })
  for(let i=0;i<ix.length;i+=3){
   const a=points[ix[i]],b=points[ix[i+1]],c=points[ix[i+2]]
   if(!terrain.summerArea(a.x,a.z,4))continue
   for(const [u,v] of weights){
    const w=1-u-v
    const grade=terrain.at(u*a.x+v*b.x+w*c.x,u*a.z+v*b.z+w*c.z)
    const delta=Math.abs(u*a.y+v*b.y+w*c.y-grade)
    error[surface]=Math.max(error[surface],delta)
    counters[surface]++
   }
  }
 })
 for(let key in counters){
  const limit=key==='grass'?.018:.002
  if(counters[key]<100||!(error[key]<limit))throw Error(key+' missing or off grade at Summer '+[counters[key],error[key]])
 }
 let wheels=0,largest=0
 for(const car of cars){
  if(car.moving)continue
  const [,width,radius,base]=designs[car.kind]
  const flat=car.q.matrixWorld,graded=flat.clone()
  if(!terrain.summerArea(flat.elements[12],flat.elements[14]))continue
  terrain.onPlane(graded,designs[car.kind])
  for(const i of [-1,1])for(const j of [-1,1]){
   const hub=new T.Vector3(.89*i*width,radius,j*base*.5)
   const before=hub.clone().applyMatrix4(flat)
   const now=hub.applyMatrix4(graded)
   const gap=Math.abs(now.y-before.y-terrain.at(now.x,now.z))
   if(!(gap<(car.modelFile==='honeyPrince.js'?.006:.015)))throw Error(car.modelFile+' parking grade '+gap)
   largest=Math.max(largest,gap)
   wheels++
  }
 }
 if(wheels<32)throw Error('Missing parked cars at Summer')
 console.log('Summer parking',wheels,'tyres, largest grade error',largest)
 console.log('Summer grade samples',counters,'maximum absolute error (mm)',Object.values(error).map(v=>+(v*1000).toFixed(2)))
}

// At 137 the sedan is parked nose in. The strip on the right
// is just wide enough for a slow pass with some body overhang.
// All four tyres of the parked car belong on the flat middle run.
{
 const begin=access
 for(let a of [0,Math.PI]){
  for(let x of [-153.697,-153.256,-152.659,-151.78,-151.245,-150.731,-150.623]){
   const right=x>-150.8
   for(let z=-1;z>=(right?-18.32:-8.19);z-=.04){
    checkDrive('137 approach',x,z,a,true,upperPrince)
    const pt=axis(upperPrince,x,z)
    if(!surfaceAt(...pt)||!canVisit(...pt))throw Error('137 missing ground '+[x,z])
   }
   checkDrive('137 parked car or leaning slats',x,right?-18.36:-8.65,a,false,upperPrince)
  }
  // After clearing the 40 sign, ease right towards the grass.
  // Leave room for the photographed stack behind the bins. Both
  // wheelsets must still be within reach of the driveway.
  for(let i=0;i<=363;i++){
   const z=-6.61-i*.04,t=Math.max(0,Math.min(1,(-z-9.32)/7.48))
   const x=-150.706+.738*t*t*(3-2*t)
   const heading=a+Math.atan2(.738*6*t*(1-t),7.48)
   checkDrive('137 round the pale slats',x,z,heading,true,upperPrince)
   if(!canVisit(...axis(upperPrince,x,z)))throw Error('137 verge '+[x,z])
  }
  for(let [x,z] of [[-151.225,-20.89],[-149.461,-5.496],[-152.26,-20.64],[-153.03,-20.75],[-153.87,-19.57],[-154.2,-18.53]]){
   if(!meets(...axis(upperPrince,x,z)))throw Error('137 missing obstacle '+[x,z])
   checkDrive('137 physical contact',x,z,a,false,upperPrince)
  }
 }
 const sedan=cars.find(car=>car.modelFile==='honeyPrince.js')
 const [,width,radius,base]=designs[sedan.kind]
 for(let side of [-1,1])for(let end of [-1,1]){
  const hub=sedan.q.localToWorld(new T.Vector3(.89*side*width,radius,end*base*.5))
  const gap=hub.y-radius-pavingHeight(hub.x,hub.z)
  if(!Number.isFinite(gap)||Math.abs(gap)>.01)throw Error('137 tyre clearance '+gap)
  if(side===end)continue
  const measured=axis(upperPrince,...(end>0?[-151.92,-14.21]:[-153.29,-11.35]))
  if(Math.hypot(hub.x-measured[0],hub.z-measured[1])>.055)throw Error('137 hub position')
 }
 console.log(access-begin,'checks at the white sedan opposite the pickets')
}

// Follow the curved path up to 139 without walking through the porch.
// The Summer-side return of the rear fence must run back towards
// the downspout. Running it outwards would cut both garage strips.
{
 let count=0
 const route=[[141.131,15.655],[139.982,15.428],[138.13,14.213],[135.372,11.658],[134.273,10.88],
  [133.121,10.347],[132.204,10.235],[130.817,10.523],[130.199,10.55]]
 for(let side of [-.19,0,.19]){
  let previous=.114
  for(let i=1;i<route.length;i++){
   const [x,z]=route[i-1],[u,v]=route[i]
   for(let j=0;j<41;j++){
    const point=axis(summer,x+(u-x)*j/40,z+(v-z)*j/40+side)
    const h=Math.max(.094,localBank(...point))
    if(meets(...point)||!canVisit(...point)||Math.abs(h-previous)>.181)throw Error('139 footpath '+[i,j,side,h,previous])
    previous=h
    count++
   }
  }
  if(Math.abs(previous-.77)>.005)throw Error('139 missed landing '+previous)
 }
 for(let [x,z] of [[-140,-18.31],[-147.08,-19.981],[-134.59,-32.5],[-140.2,-33.091],[-152.8,-27.548]]){
  if(!meets(...axis(upperPrince,x,z)))throw Error('139 missed physical obstacle '+[x,z])
 }
 for(let x=114.921;x<=120.481;x+=.038){
  const pt=axis(summer,x,4.908)
  if(!meets(...pt))throw Error('139 side fence '+x)
 }
 for(let [x,z] of [[114.137,11.62],[113.916,12.357]]){
  if(!meets(...axis(summer,x,z),.08))throw Error('48 Summer bin without collision')
 }
 for(let x of [107.281,108.754,110.419,111.887]){
  for(let z=1.5;z<11.78;z+=.06){
   for(let a of [0,Math.PI])checkDrive('Both garage approaches at 48 Summer',x,z,a,true,summer)
  }
 }
 console.log(count,'samples on the curved walk to the fanlight')
}

{
 // Centre points behind real parked vehicles in the 20 cm pavement
 // survey. Keep the physical obstacles in place and use the full
 // crossover, including the bevels at both ends. Compass degrees.
 // Each row gives X, Z, compass heading, reverse and forward
 // distances in metres. Check the measured clear line first.
 const pockets=JSON.parse(fs.readFileSync('qa/parking-starts.json'))
 let ready=0,realigned=0
 for(let [x,z,degree,b,f] of pockets){
  const loc=nearestSegment(x,z)
  if(!surfaceAt(x,z)||loc.distance<=Math.min(3.5,loc.width+.3))throw Error('No longer a parking area '+[x,z])
  const yaw=(degree-245)*Math.PI/180
  for(let i=-Math.round(b*10);i<=Math.round(f*10);i++){
   const d=i*.1
   if(!vehicleClear(x+d*Math.sin(yaw),z-d*Math.cos(yaw),yaw,false))throw Error('Lost travel '+[x,z,i])
  }
  let count=0
  for(let d=0;d<360;d+=5){
   const a=(d-245)*Math.PI/180
   if(vehicleClear(x,z,a,false)){ready++;continue}
   const rot=yardHeading(x,z,a,false)
   if(rot===null||!vehicleClear(x,z,rot,false)||Math.abs(rot-a)>Math.PI/2+1e-9)throw Error('No same-position start '+[x,z,d])
   let back=0,forward=0
   for(let j=1;j<9;j++){
    const dx=j*.08*Math.sin(rot),dz=-j*.08*Math.cos(rot)
    if(back===j-1&&vehicleClear(x-dx,z-dz,rot,false))back++
    if(forward===j-1&&vehicleClear(x+dx,z+dz,rot,false))forward++
   }
   if(back+forward<8)throw Error('Boxed in '+[x,z,d,rot])
   count++;realigned++
  }
  if(!count)throw Error('Expected some blocked headings at '+[x,z])
 }
 console.log(ready,'clear parking starts and',realigned,'realigned without translation')
}

// At Orlebar, a square bumper clipped the house by 7 mm on one step
// of the late turn. The bevel clears it. A slightly later turn hits it.
for(const [x,z,deg,clear] of [[-401.428811,597.88011,7.000189,true],[-401.208603,597.717665,5.595524,false]]){
 const yaw=deg*Math.PI/180,car={x,z,ca:Math.cos(yaw),sa:-Math.sin(yaw)}
 const nearby=all.filter(q=>Math.hypot(q.x-x,q.z-z)<q.a+q.b+3)
 if(nearby.some(q=>driverOverlap(car,q))===clear||vehicleClear(x,z,yaw,false)!==clear)
  throw Error('Orlebar bumper at '+[x,z])
}
// Sweep the angled skip and compare every pose with the full polygon.
{
 const [X,Z]=axis(euston,407.33,257.44)
 const nearby=all.filter(q=>Math.hypot(q.x-X,q.z-Z)<q.a+q.b+7)
 let clear=0,blocked=0
 for(let i=0;i<72;i++)for(let j=0;j<39;j++){
  const yaw=i*Math.PI/36-euston.rotation.y
  const [x,z]=axis(euston,405.854+j*.055,257.32+.39*Math.sin(i*.531))
  const car={x,z,ca:Math.cos(yaw),sa:-Math.sin(yaw),a:.787,b:2.156}
  const open=!nearby.some(q=>driverOverlap(car,q))
  if(vehicleClear(x,z,yaw,false)!==open)throw Error('Angled bin clearance '+[i,j])
  if(open)clear++
  else blocked++
 }
 if(!clear||!blocked)throw Error('Incomplete angled bin sweep')
 console.log('Angled bin',clear,'clear poses and',blocked,'actual contacts')
}
// Shoulders and both turn approaches, including the school pavement
// seam and the west stop line. Exercise the full path in each direction.
{
 const before=access
 for(let z=269;z<389;z+=.17){
  for(let x of [151.36,152.822,154.22,155.913,157.46,158.647])
   for(let yaw of [0,Math.PI])checkDrive('Weymouth south',x,z,yaw)
  for(let x of [149.023,158.631])
   if(!surfaceAt(...axis(euston,x,z)))throw Error('Unpaved Weymouth strip '+[x,z])
 }
 for(let x=130;x<277.6;x+=.17){
  for(let z of [362.851,363.984,365.28,366.69,367.894])
   for(let s of [-1,1])checkDrive('Grafton west',x,z,s*Math.PI/2)
  for(let z of [362.057,371.15])
   if(!surfaceAt(...axis(euston,x,z)))throw Error('Unpaved Grafton strip '+[x,z])
 }
 console.log(access-before,'Weymouth and Grafton approaches')
}
// Cross the offset entrance on either wheel track. These samples
// include the road and parking strips, beyond the centre-line turns.
{
 const before=access
 for(let x=277.1;x<338.96;x+=.13){
  // Keep the car body inside the edge where the sidewalk bends
  // around the timber pole. Test contact with that pole separately.
  const south=373.18+.52*Math.min(1,Math.max(0,(x-296.14)/4))
  for(let z of [360.966,362.007,364.456,366.241,368.183,370.133,372.72,south])
   for(let s of [-1,1])checkDrive('Grafton across the lane',x,z,s*Math.PI/2)
 }
 for(let z=343;z<393.21;z+=.117){
  const shift=Math.min(1,Math.max(0,(z-355)/21))
  for(let gap of [-3.16,-2.16,-.63,0,.37,2.314,3.03]){
   const x=304.033+3.632*shift+gap
   for(let yaw of [0,Math.PI])checkDrive('Cumberland offset crossing',x,z,yaw-.169)
  }
 }
 // The standing post by the service wires remains solid.
 for(let s of [-1,1]){
  checkDrive('Crossing pole',295.963,373.7,s*Math.PI/2,false)
  checkDrive('Beside crossing pole',295.963,373.46,s*Math.PI/2)
 }
 for(let z=338.8;z<353;z+=.11)for(let a of [0,Math.PI]){
  const x=307.84+.364*Math.min(1,(z-338.8)/6)
  if(!surfaceAt(...axis(euston,x+.786,z)))throw Error('Missing Grafton lane surface at '+z)
  checkDrive('Widening at wall',x,z,a)
 }
 checkDrive('Pole at lawn',298.837,357.236,0,false)
 console.log(access-before,'Grafton and Cumberland approach checks')
}
// Use both halves of Kent, including the change from one-way to
// two-way. Follow the actual pavement into each working yard.
for(let [a,b] of [[routes.kent,routes.parkKent],[routes.ed,routes.parkKent]]){
 if(Math.hypot(...a.points.at(-1).slice(0,2).map((x,i)=>x-b.points[0][i]))>.002)
  throw Error('Gap in Kent and Edward routes')
}
if(routes.kent.oneWay!==1||routes.parkKent.oneWay||routes.ed.oneWay)throw Error('Kent direction at Edward')
for(let x=379.6;x<512.26;x+=.164){
 const z=x<449?246.78+.024*(x-380):248.436-.056*(x-449)
 for(let dz of [-1.4,0,1.4])checkDrive('Through Kent',x,z+dz,Math.PI/2)
}
for(let [x,curb,end,side] of [[397.79,254.27,267.918,1],[406.351,254.27,267.91,1],[415.55,241.44,236.252,-1],
 [431.991,241.79,220.43,-1],[440.206,242.06,235.938,-1]]){
 const wide=x!==440.206
 for(let dx of wide?[-.324,0,.324]:[-.091,0,.091]){
  for(let z=curb-side*.6;side*(end-z)>0;z+=.092*side){
   if(!surfaceAt(...axis(euston,x+dx,z)))throw Error('No drive surface at '+[x+dx,z])
   for(let yaw of [0,Math.PI])checkDrive('Kent bay',x+dx,z,yaw)
  }
  for(let i=0;i<=64;i++){
   const t=Math.PI*i/128,r=5.614
   const u=x+dx-r+r*Math.sin(t),v=curb-side*r*Math.cos(t),bearing=Math.PI/2+side*t
   if(x===397.79){
    // The last parked saloon occupies the inside of the old arc.
    // Compare that entire sweep with its actual footprint. Use a
    // wider entry off the lane to clear the nose with all offsets.
    const [X,Z]=axis(euston,u,v),yaw=bearing-euston.rotation.y
    const car={x:X,z:Z,ca:Math.cos(yaw),sa:-Math.sin(yaw),a:.787,b:2.156}
    const clear=!parking.some(q=>driverOverlap(car,q))
    checkDrive('Kent turn beside parked saloon',u,v,bearing,clear)
    checkDrive('Kent entry past saloon',u,v-1.5,bearing)
   }else checkDrive('Kent lot turn',u,v,bearing)
  }
 }
}
for(let dx of [-.324,0,.324])for(let z=252.77;z<254.27;z+=.05)
 checkDrive('Kent turn to apron',397.79+dx,z,Math.PI)
// Compare the graded triangles under the parking lines. A single plane
// spanning both curbs can cover the paint where the loading drive rises.
{
 const grade=createRoadGrade(JSON.parse(fs.readFileSync('assets/fitzroy-grade.json')))
 const road=[],paint=[],crossing=[],grass=[]
 root.traverse(o=>{
  const {geo,m,modelFile}=o.userData
  if(!geo)return
  const ground=modelFile==='maloney.js'&&m==='grass'&&geo.type==='PlaneGeometry'
  if(ground){
   const tiles=[[450.53,255.34],[509.794,274.098],[487.646,304.262]]
   if(!tiles.some(([u,v])=>{
    const [x,z]=axis(euston,u,v)
    return Math.abs(o.position.x-x)<69&&Math.abs(o.position.z-z)<69
   }))return
  }else if(!['kentEast.js','edward.js','kentWestRoad.js','kentParking.js'].includes(modelFile)||!['road','mark'].includes(m))return
  const vertices=Array.from({length:geo.attributes.position.count},(_,i)=>{
   const q=o.localToWorld(new T.Vector3().fromBufferAttribute(geo.attributes.position,i))
   q.y+=grade.at(q.x,q.z)
   return q
  })
  const ix=geo.index.array
  const target=ground?grass:m==='road'?road:paint
  if(m==='mark'&&modelFile==='edward.js'&&o.position.y<.1)
   crossing.push(vertices.reduce((sum,v)=>sum.add(v),new T.Vector3()).multiplyScalar(1/vertices.length))
  for(let i=0;i<ix.length;i+=3)
   target.push([vertices[ix[i]],vertices[ix[i+1]],vertices[ix[i+2]]])
 })
 function top(triangles,x,z){
  const ray=new T.Ray(new T.Vector3(x,20,z),new T.Vector3(0,-1,0)),hit=new T.Vector3()
  let y=-Infinity
  for(const [a,b,c] of triangles)if(ray.intersectTriangle(a,b,c,false,hit))y=Math.max(y,hit.y)
  if(!Number.isFinite(y))throw Error('No graded surface at '+[x,z])
  return y
 }
 let minimum=Infinity
 for(let [u,v] of [[396.187,251.611],[411.274,252.546]]){
  for(let dx of [-.051,.051])for(let j=0;j<=15;j++){
   const [x,z]=axis(euston,u+dx,v+j*.113)
   minimum=Math.min(minimum,top(paint,x,z)-top(road,x,z))
  }
 }
 if(minimum<=0)throw Error('Kent parking lines below asphalt '+minimum)
 console.log('Kent parking paint minimum clearance',minimum)
 // Test the actual graded faces on the rising parking row. The far
 // ends of the stripes have to remain above the same asphalt the
 // driver sees. A single triangle between curbs cuts through them.
 let lo=Infinity,hi=-Infinity,tests=0
 for(const [a,b,c,d] of [[192.739,256.147,188.977,251.219],[188.602,256.056,187.503,251.209],
  [184.956,256,183.785,251.231],[183.156,255.948,182.115,251.21],[196.369,256.216,192.722,251.347],
  [200.17,256.37,196.258,251.418],[204.668,256.61,200.796,251.499],[196.258,251.418,205.653,251.565],
  [227.06,256.464,222.835,251.591],[223.538,256.378,219.505,251.661],
  [218.71,243.446,218.767,241.43],[223.148,243.422,223.161,241.457]]){
  for(let j=0;j<28;j++){
   const t=(j+.5)/28
   const [x,z]=axis(euston,a+(c-a)*t,b+(d-b)*t)
   const gap=top(paint,x,z)-top(road,x,z)
   lo=Math.min(lo,gap)
   hi=Math.max(hi,gap)
   tests++
  }
 }
 if(lo<.003||hi>.026)throw Error('West Kent paint clearance '+[lo,hi])
 console.log('West Kent paint clearance',tests,lo,hi)
 if(crossing.length<200)throw Error('Missing Edward bars or crosswalks')
 let low=Infinity,high=-Infinity
 for(let {x,z} of crossing){
  const gap=top(paint,x,z)-top(road,x,z)
  low=Math.min(low,gap)
  high=Math.max(high,gap)
 }
 if(low<.002||high>.027)throw Error('Edward paint clearance '+[low,high])
 console.log('Edward paint clearance',crossing.length,low,high)
 // The original ground grid ended under the last spruce. Sample
 // the visible ground mesh itself on both sides of the old seam.
 for(let [u,v] of [[509.794,274.098],[487.646,304.262],[500.012,264.981],
  [499.027,265.447],[493.338,262.284],[513.91,238.11],[513.91,248.15]]){
  const pos=axis(euston,u,v)
  const offset=top(grass,...pos)-grade.at(...pos)
  if(Math.abs(offset+.022)>.008)throw Error('Ground gap east of Edward '+[u,v,offset])
  if(u>513&&top(road,...pos)<=top(grass,...pos))throw Error('Lawn over east Kent')
 }
 // At lower terrain density a triangle hid the asphalt at the turn.
 for(let u of [450.36,450.53,450.67]){
  const pos=axis(euston,u,255.29)
  if(top(road,...pos)<=top(grass,...pos))throw Error('Lawn through Kent at '+u)
 }
}
// Follow both sides of the pickup and stop at the actual door and bins.
for(let [x,z] of [[397.79,268.313],[400.02,261.616],[403.868,263.662],[408.919,257.615],[406.351,269.047]]){
 for(let yaw of [0,Math.PI])checkDrive("Science wing obstacle",x,z,yaw,false)
}
for(let [x,z] of [[450.147,242.777],[453.116,255.701],[454.539,235.364],[472.86,237.422],
 [408.802,239.95],[398.105,237.164],[469.853,234.707],[453.019,257.477]]){
 if(!meets(...axis(euston,x,z)))throw Error('Missing street obstacle at '+[x,z])
}
for(let x=454.34;x<466;x+=.227){
 checkDrive('Before construction',x,253.468,Math.PI)
 checkDrive('Edward closure',x,257.332,Math.PI,false)
}
// The closure is physical. Approach from either side on foot and use
// all of the unobstructed ground inside it, including both outer strips.
for(let x of [453.644,466.704]){
 for(let z=256.57;z<262;z+=.055){
  const pos=axis(euston,x,z)
  if(!canVisit(...pos)||meets(...pos))throw Error('Blocked path past Edward barrier '+[x,z])
 }
}
for(let [x,start,end] of [[454.19,261.15,340.31],[458.21,261.15,345.31],
 [461.71,277.41,345.19],[462.93,277.41,345.19]]){
 for(let z=start;z<end;z+=.081){
  if(!surfaceAt(...axis(euston,x,z)))throw Error('Edward roadbed seam '+[x,z])
  for(let a of [0,Math.PI])checkDrive('Edward works',x,z,a)
 }
}
checkDrive("Near face of far pile",454.19,340.49,Math.PI,false)
for(let [x,z] of [[453.078,260.766],[467.455,271.368],[466.665,304.328],[465.571,337.425],
 [462.199,272.934],[454.389,344.571],[450.995,344.776]]){
 if(!meets(...axis(euston,x,z)))throw Error('Missing obstacle at the site '+[x,z])
 checkDrive('Edward spoil or equipment',x,z,Math.PI,false)
}
// Follow both edges of the crossing past the gate, the arch and
// the planted border. Keep the gravel off the vehicle surface.
{
 const walk=[[468.88,252.62],[469.13,255.27],[473.064,259.58],[478.879,265.37],
  [481.171,268.32],[482.76,272.64],[484.14,282.79],[484.822,284.95],[486.539,288.247]]
 for(let j=1;j<walk.length;j++){
  const [x,z]=walk[j-1],[u,t]=walk[j],d=Math.hypot(x-u,z-t)
  for(let i=0;i<d;i+=.047)for(let offset of [-.62,0,.62]){
   const pos=axis(euston,x+((u-x)*i+(z-t)*offset)/d,z+((t-z)*i+(u-x)*offset)/d)
   if(!canVisit(...pos)||meets(...pos))throw Error('Blocked park walk '+[x,z,i,offset])
   if(j>2&&surfaceAt(...pos))throw Error('Drive surface on park path')
  }
 }
 for(let [x,z] of [[467.36,258.557],[471.907,260.52],[474.225,258.63],[477.772,266.437],
  [479.986,264.308],[470.99,261.37],[477.29,255.85],[478.591,258.794],[482.33,261.297]]){
  if(!meets(...axis(euston,x,z)))throw Error('Missing park obstacle '+[x,z])
 }
 for(let x=465;x<480;x+=.093){
  const z=251.141-.086*(x-465)
  for(let heading of [1.21,1.51,1.84])checkDrive('Kent by park',x,z,heading)
 }
}
// Walk the whole way from Kent past the corner and through the
// portico. The pier and both faces of the corner still block entry.
for(let [x,z,u,v] of [[416.65,256.58,416.65,271.64],[416.65,271.64,415.81,290.33],
 [415.81,290.33,415.41,297.245],[415.41,297.245,417.367,297.525],
 [416.356,291.287,416.356,296.546],[417.367,297.525,417.367,305.45],
 [417.367,305.45,408.278,305.45],[408.278,305.45,408.278,317.62],
 [452.136,257.28,451.148,340.45]]){
 const n=Math.ceil(Math.hypot(u-x,v-z)/.1)
 for(let i=0;i<=n;i++){
  const pos=axis(euston,x+(u-x)*i/n,z+(v-z)*i/n)
  if(!canVisit(...pos)||meets(...pos))throw Error('Blocked residence walk '+[x,z,i])
 }
}
for(let [x,z] of [[449.151,263.862],[449.13,279.12],[448.38,328.62],[416.451,298.19],[421.452,279.919],
 [416.493,301.39],[417.551,293.791],[410.59,278.849],[410.62,280.48],[410.633,281.46],
 [411.977,269.701],[412.024,271.347],[413.056,268.407],[413.095,270.35],[413.022,272.744]]){
 if(!meets(...axis(euston,x,z)))throw Error('Missing residence obstacle at '+[x,z])
}
// The narrow paved spur is distinct from the apron. A full-size car
// can approach the lattice then reverse. The crossover at the tree
// must leave a continuous route to the loading yard.
for(let [x,end] of [[433.88,220.6],[440.253,235.581]]){
 for(let z=242.41;z>end;z-=.075)for(let yaw of [-.049,0,.049]){
  checkDrive('Kent rear access',x,z,yaw)
  checkDrive('Kent backing out',x,z,yaw+Math.PI)
 }
}
// At the last few centimetres the west bumper reaches the oblique
// fence first. Compare both directions against the actual polygons.
{
 const [u,v]=axis(euston,440.253,235.36)
 const nearby=all.filter(q=>Math.hypot(q.x-u,q.z-v)<q.a+q.b+4)
 let clear=0,blocked=0
 for(let i=-16;i<=16;i++)for(let j=-26;j<=26;j++){
  const t=i*.009,z=235.36+j*.01,[X,Z]=axis(euston,440.253,z),yaw=t-euston.rotation.y
  const car={x:X,z:Z,ca:Math.cos(yaw),sa:-Math.sin(yaw)}
  const open=!nearby.some(q=>driverOverlap(car,q))
  if(open)clear++
  else blocked++
  for(let a of [t,t+Math.PI])checkDrive('Kent lattice',440.253,z,a,open)
 }
 if(!clear||!blocked)throw Error('Missing Kent gate contact transition')
 console.log('Lattice corner',clear,'clear poses and',blocked,'actual contacts')
}
for(let [x,z] of [[436.392,233.269],[440.431,234.224],[433.785,220.027]]){
 checkDrive('Crossover, lattice or fence',x,z,0,false)
}
// Beside the refrigerated trucks the lane opens in front of a second
// loading door. Drive across the pad and back up the far side.
for(let x=426.211;x<433.8;x+=.112){
 for(let yaw of [-Math.PI/2,Math.PI/2])checkDrive('Loading pad',x,226.361,yaw)
}
for(let [x,z] of [[423.922,236.996],[427.961,235.824],[428.232,222.269],[425.562,226.361]]){
 checkDrive('Truck or closed bay',x,z,x===425.562?Math.PI/2:0,false)
}
// The lane at 14 Upper Hillsborough has very little lateral clearance.
// Check both travel directions and the two actual side walls.
for(const bearing of [Math.PI,0]){
 for(let z=8;z<31.65;z+=.1)checkDrive('Marine gravel lane',-328.32,z,bearing,true,upperHill)
 for(let x of [-328.76,-327.86])checkDrive('Marine side wall',x,21,bearing,false,upperHill)
}
// The lot texture also appears on flower beds. These are actual world
// samples formerly captured as pavement, including the fenced stair path.
for(const [x,z] of [[296.1,417.1],[234.5,238.9],[-604.3,654.9],[146.3,96.5],
 [-578.9,560.1],[146.5,114.3],[-637.1,682.3],[-550.3,566.1],[-621.3,674.7],
 [-395.9,536.9],[-554.7,555.3]]){
 if(surfaceAt(x,z))throw Error('Unexpected vehicle surface '+[x,z])
}
for(let z=8;z>=-11.1;z-=.2)checkDrive('Drive by the arch',-343.86,z,0,true,upperHill)
checkDrive('Arch driveway shed',-343.86,-11.6,0,false,upperHill)
// Follow the changing centre of the worn gravel, then test the side
// lane, open driveways, and the fixed objects bordering both corners.
for(let z=587;z>=573.8;z-=.2){
 const x=27.403+Math.max(0,581-z)*.036
 for(const dx of [-.37,0,.37])checkDrive('Split-level gravel',x+dx,z,z>578?0:.15,true,root)
}
for(const [x,a,b] of [[37.48,587,601.61],[38.63,587,601.61],[-17.673,579,588],[-44.52,589,597],[-39.18,589,597],[-59.21,589,598.01]]){
 for(let z=a;z<=b;z+=.2)checkDrive('Orlebar driveway',x,z,0,true,root)
}
for(let x=-75.4;x<50.44;x+=.247){
 const [X,Z]=followLane(routes.orG,x+78.002)
 for(let d of [-1.58,-.82,.82,1.58])checkDrive('Hillcrest to Gerald',X,Z+d,Math.PI/2,true,root)
}
for(let [x,z] of [[27.45,573.56],[34.713,598.597],[6.24,592.56],[6.406,584.077],[-23.994,594.803],[-60.994,596.696],[-6.526,594.099]]){
 checkDrive('Orlebar obstruction',x,z,0,false,root)
}
for(const [x,end] of [[-402.24,587],[-386.21,587],[-381.648,592]]){
 for(let z=601;z>=end;z-=.25)checkDrive('Orlebar dropped curb',x,z,0,true,root)
}
// The green house's raised porch ends this apron. The full length
// of the parking space is usable up to the projecting lattice.
checkDrive('Green porch',-381.648,591.75,0,false,root)
for(let z=601;z>=592;z-=.25)checkDrive('Green west tyre track',-382.021,z,0,true,root)
checkDrive('Wagon beside 9',-396.53,599.169,Math.PI/2,false,root)
checkDrive('Orlebar double gate',-405.3,596.43,0,false,root)
checkDrive('Along angled mesh',-403.11,593.127,-.018,true,root)
checkDrive('Into angled mesh',-403.32,593.127,-.018,false,root)
for(const x of [-389,-388,-387])for(let z=601;z<622;z+=.25)checkDrive('Orlebar apartment lot',x,z,Math.PI,true,root)
// The end bin occupies the back of the swing into the last stall.
for(let z=612;z<=623;z+=2.7)for(let x=-388;x<-380;x+=.25){
 const clear=z<622||x>=-387.5
 checkDrive('Orlebar bays',x,z,Math.PI/2,clear,root)
}
for(let x of [79.91,82.528,87.752])for(let z=4;z<15;z+=.25)checkDrive('Euston stalls',x,z,Math.PI)
checkDrive('Occupied Euston stall',85.381,13.857,Math.PI,false)
for(let [x,z] of [[-414.654,598.439],[-389.831,597.785],[-386.37,582.54],[-383.945,589],[-390.94,619.843]]){
 checkDrive('Orlebar obstacle',x,z,0,false,root)
}
for(const [name,x,end] of [['Holland west',259,53],['Holland east',275.7,53],['ADL',244,85]]){
 for(let z=122;z>=end;z-=.25)checkDrive(name,x,z,0)
 for(let i=0;i<=50;i++){
  const t=i*Math.PI/100
  checkDrive(name,x+5-5*Math.sin(t),117+5*Math.cos(t),t-Math.PI/2)
 }
}
for(let x=308;x<=332;x+=.25){
 checkDrive('College side drive',x,190.12+.07*(x-314),Math.PI/2)
 checkDrive('Between the maples',x,180.34+.03*(x-314),Math.PI/2)
}
// Enter both Cumberland cuts from either direction. Sweep the fire
// lane and the S bend independently of the terrain samplers.
for(let z of [179.95,180.34,180.74,189.86,190.46,191.027]){
 for(let sign of [-1,1])for(let j=0;j<=64;j++){
  const t=Math.PI*j/128
  checkDrive('Montgomery curb return',314.17-5.52*Math.cos(t),z+sign*5.52*(1-Math.sin(t)),Math.PI/2-sign*(Math.PI/2-t))
 }
}
for(let [name,points] of [
 ['154 Cumberland',[[313.3,180.31],[317,180.47],[321,181.12],[328,182.75],[333,183.18],[338,183.15],[343,182.43],[351,180.68],[356,180.37]]],
 ['Montgomery service',[[313.29,190.37],[320.21,190.92],[331,191.12],[351.01,190.845],[357.03,190.236]]]
]){
 for(let i=1;i<points.length;i++){
  const [x,z]=points[i-1],[a,b]=points[i]
  const yaw=Math.atan2(a-x,z-b)
  for(let n=0;n<=Math.ceil((a-x)*8);n++){
   const t=n/Math.ceil((a-x)*8)
   for(let offset of [-.65,0,.65])for(let dir of [0,Math.PI])
    checkDrive(name,x+(a-x)*t,z+(b-z)*t+offset,yaw+dir)
  }
 }
}
for(let [x,z] of [[320.92,186.85],[321.06,193.58],[323.89,194.21],[324.6,193.62],[356.47,175.895],[316.31,184.48]])
 checkDrive('Montgomery obstacle',x,z,Math.PI/2,false)
for(let z=190.3;z<=195.65;z+=.08){
 const pos=axis(euston,322.24,z)
 if(!canVisit(...pos)||meets(...pos))throw Error('Blocked hall approach at '+z)
}
// The walkway bends to the porch. Neither brick pier should seal it.
for(let x=314.52;x<326.064;x+=.109){
 const pos=axis(euston,x,169.84+.429*Math.min(1,(x-314.52)/9.5))
 if(!canVisit(...pos)||meets(...pos))throw Error('Blocked walk at 154 Cumberland '+x)
}
for(let [x,z] of [[324.69,171.971],[327.08,161.24],[327.18,179.234],[325.93,157.916]]){
 if(!meets(...axis(euston,x,z)))throw Error('Missing physical obstruction at 154 Cumberland '+x)
}
// Test both travel directions past all five roadside vehicles. At
// each opening, sweep through the curb cut up to the parked bumper.
for(let d of [0,Math.PI])for(let a of [-.043,.043]){
 for(let dx of [-1.6,0,1.32])for(let z=176.91;z<234.9;z+=.149)
  checkDrive('North Edward',461.25+dx,z,d+a)
 for(let [z,end] of [[184.91,468.414],[194.953,465.572]])for(let x=461.2;x<=end;x+=.088)
  checkDrive('Edward drive entrance',x,z,Math.PI/2+d+a)
}
checkDrive('Hybrid below rack',466.34,194.75,Math.PI/2,false)
for(let z of [179.5,189.956,199.132,212.054,220.647])checkDrive('Parked on Edward',464.141,z,0,false)
// The outer block on the flight at 50 is close to the asphalt. Walk
// between the iron rails and test a glancing approach beside the stair.
let last50=-Infinity
for(let x=467;x<=472.32;x+=.021){
 const pos=axis(euston,x,214.822),bank=localBank(...pos),y=terrain.at(...pos)+bank
 if(!canVisit(...pos)||meets(...pos)||y-last50>.246&&Number.isFinite(last50))throw Error('Step on lane at 50 '+[x,bank,y-last50])
 last50=y
}
if(localBank(...axis(euston,472.31,214.822))<.79)throw Error('Landing at 50')
checkDrive('Rail at 50',469.104,216.033,Math.PI/2,false)
checkDrive('Past rail at 50',469.104,216.358,Math.PI/2)
// Curb transitions at the blue corner. Exercise the width available
// to the player as well as the inner obstacles and reverse direction.
// A starting position needs a direct sample, even on the unworn strip.
for(const x of [475.948,486.715])for(let z=233.97;z<238;z+=.081){
 for(let a of [-.61,-.21,0,.21,.61])if(!surfaceAt(...axis(euston,x+a,z)))throw Error('Kent track start '+[x+a,z])
}
for(let dx of [-.134,0,.134])for(let a of [-.034,0,.034])for(let d of [0,Math.PI]){
 for(let x=461.26;x<=479.08;x+=.073)checkDrive('52 lane',x,207.464+dx,Math.PI/2+a+d)
 for(let x=461.26;x<=469.312;x+=.073)checkDrive('50 lane',x,216.719+dx,Math.PI/2+a+d)
 for(let z=243.5;z>=234.285;z-=.073)checkDrive('Kent gravel pad',475.949+dx,z,a+d)
 for(let z=242;z>=233.88;z-=.073)checkDrive('Kent camper',486.731+dx,z,a+d)
}
checkDrive('52 deck skirt',476.902,206.336,Math.PI/2,false)
checkDrive('Fence by 50',479.393,208.436,Math.PI/2,false)
checkDrive('Bins at 50',470.86,216.689,Math.PI/2,false)
checkDrive('Blue house',475.949,233.113,0,false)
checkDrive('Camper drawbar',486.785,232.867,0,false)
for(const [x,z,dx,dz,n,minimum=.418] of [[467.42,202.31,.025,0,192,.509],
 [475,204.95,.025,0,196,.561],[467,230.113,.025,0,196],[467.108,225.026,.025,0,195],
 [479.754,231.741,0,-.025,180],[485.309,226.411,0,-.025,34,.156],[485.309,225.561,.025,0,33,.112],[486.122,225.568,0,-.025,157,3.11]]){
 let prev
 for(let i=0;i<=n;i++){
  const pt=axis(euston,x+i*dx,z+i*dz),y=terrain.at(...pt)+localBank(...pt)
  if(!canVisit(...pt)||meets(...pt)||Math.abs(y-prev)>.249)throw Error('Blue corner step '+[x,z,i,y,prev])
  prev=y
 }
 if(localBank(...axis(euston,x+n*dx,z+n*dz))<minimum)throw Error('Blue corner landing '+x)
}
// All three entrances on the cedar duplex should have an unbroken
// climb from the sidewalk or the rear walk, including the lawn break.
for(let [x,z,dx,dz,n] of [[455.139,233.02,-.031,0,131],[455.139,222.78,-.031,0,131],[442.819,234.137,0,-.031,64]]){
 let last
 for(let i=0;i<=n;i++){
  const pt=axis(euston,x+i*dx,z+i*dz),y=terrain.at(...pt)+localBank(...pt)
  if(!canVisit(...pt)||meets(...pt)||Math.abs(y-last)>.244)throw Error('Edward stair '+[x,z,i,y,last])
  last=y
 }
 if(localBank(...axis(euston,x+n*dx,z+n*dz))<.56)throw Error('Missing cedar landing '+z)
}
// Reach the glazed doors from Kent and climb the eastern platform.
// Approach both doors without crossing the rail. Reach the dock from
// the short concrete flight on its west end.
for(let [x,end] of [[401.536,234.071],[403.941,234.071],[412.841,232.253]]){
 let h=0
 for(let z=239.603;z>end;z-=.046){
  const pt=axis(euston,x,z),y=localBank(...pt)
  if(meets(...pt)||!canVisit(...pt)||Math.abs(y-h)>.249)throw Error('Kent service approach '+[x,z,y,h])
  h=y
 }
 if(h<.343)throw Error('Missing landing at '+x)
}
for(let [x,z] of [[402.704,234.16],[405.04,233.51],[407.41,234.84],[421.12,231.79],[418.12,233.31]]){
 if(!meets(...axis(euston,x,z)))throw Error('Missing obstruction at 317 '+[x,z])
}
for(let [x,end] of [[374.45,213.956],[392.611,227.839]]){
 let height=0
 for(let z=240.116;z>end;z-=.047){
  const pos=axis(euston,x,z),rise=localBank(...pos)
  if(!canVisit(...pos)||meets(...pos))throw Error('Blocked Kent stair '+[x,z])
  if(Math.abs(height-rise)>.237)throw Error('Kent step height '+[x,z,height,rise])
  height=rise
 }
 if(height<(x>380?.417:.234))throw Error('Kent landing missed '+x)
}
for(let [x,z] of [[376.69,219.21],[394.42,229.118],[393.106,235.07],[387.59,238.69],[388.486,238.907],[389.37,239.13],[371.11,234.59],[373.95,213.51]]){
 if(!meets(...axis(euston,x,z)))throw Error('Missing Kent obstruction '+[x,z])
}
// Leave the through walk clear beside all three angled mail boxes.
for(let x=386.8;x<390.2;x+=.092){
 const pt=axis(euston,x,239.988)
 if(meets(...pt)||!canVisit(...pt))throw Error('Blocked walk at mail boxes '+x)
}
// At the middle of each tread the camera support must match the top
// of the rigid concrete above this part of the terrace.
for(const [z,h] of [[.411,.6935],[1.028,.5595],[1.364,.4235]]){
 const rise=localBank(...axis(euston,373.988+z*Math.sin(.04),213.576+z*Math.cos(.04)))
 if(Math.abs(.214+rise-h)>.003)throw Error('Adult Education tread '+[z,rise])
}
// Sweep both approaches to the two sloping drives across from the hall.
// Check actual wheel locations, not only the centre of the body.
const courtCars=cars.filter(car=>car.modelFile==='cumberlandCourt.js')
if(courtCars.length!==4)throw Error('Missing parked vehicle in the Cumberland court')
for(const car of courtCars){
 const [,width,,length]=designs[car.kind]
 for(let u of [-1,1])for(let v of [-1,1]){
  const tyre=new T.Vector3(u*width*.845,0,v*length/2).applyMatrix4(car.q.matrixWorld)
  const gap=tyre.y-localBank(tyre.x,tyre.z)
  if(!Number.isFinite(gap)||Math.abs(gap)>.047)throw Error('Cumberland tyre gap '+gap+' at '+tyre.toArray())
 }
}
// The gravel drive stops at the white hatch. The court continues past
// the bins, between the grey wall and both parked cars to the rear.
for(const z of [168.53,168.946,169.289,178.52,179.21,180.52,181.63,182.09]){
 for(let sign of [-1,1])for(let j=0;j<=60;j++){
  const a=Math.PI*j/120
  checkDrive('Cumberland curb return',303.03+5.43*Math.cos(a),z+sign*5.43*(1-Math.sin(a)),-Math.PI/2+sign*(Math.PI/2-a))
 }
 for(let x=306.9;x>=(z<170?299.49:274.1);x-=.11){
  for(let dir of [-1,1])checkDrive('Cumberland sloped drive',x,z,dir*Math.PI/2)
 }
}
for(let x=275;x>268.45;x-=.13){
 checkDrive('Back court',x,179.17,-Math.PI/2)
 checkDrive('Yellow van corner',x,180.52,-Math.PI/2)
}
checkDrive('Yellow van contact',273.24,180.97,-Math.PI/2,false)
for(let [x,z] of [[302.398,170.611],[299.2,176.11],[293.05,169.21],[282.74,173.54],[292.03,184.638],[290,157.901]]){
 checkDrive('Cumberland obstacle',x,z,-Math.PI/2,false)
}
for(let [end,z] of [[297.95,162.595],[296.561,190.229],[297.01,196.381]]){
 for(let x=302.83;x>end;x-=.1){
  const pos=axis(euston,x,z)
  if(!canVisit(...pos)||meets(...pos))throw Error('Blocked Cumberland walk '+x+' '+z)
 }
}
// Sweep both arms past the curb returns and the diagonal bay flare.
for(let x=132;x<=186;x+=.25){
 for(let z of [242.74,244.07,245.96,247.32,249.79])checkDrive('Kent loop',x,z,Math.PI/2)
}
for(let z=212;z<=270;z+=.25){
 for(let x of [151.93,153.35,155.17,157.2,159.13])checkDrive('Weymouth loop',x,z,0)
}
for(let [x,z] of [[172.146,253.034],[180.48,241.173],[161.206,258.755],[161.187,231.674]])
 checkDrive('Loop roadside obstacle',x,z,0,false)
for(let z=248;z<=255.5;z+=.16){
 checkDrive('Kent end bay',177.5+(z-256)*.211,z,Math.PI-.209)
 checkDrive('Kent end bay',181.5+(z-256)*.279,z,Math.PI-.273)
}
// The individual anchors occupy only the low ends of the stays.
// Sweep through the painted gap in both directions and keep the
// adjacent diagonal and accessible bays open to the curb.
{
 const before=access
 for(const [x,slope] of [[185.66,.233],[190.837,.75],[194.492,.756],[198.548,.77],[203.225,.78]]){
  for(let dx of [-.357,0,.357])for(let i=0;i<=84;i++){
   const z=248.81+.074*i,u=x+(z-251.22)*slope+dx
   for(let a of [0,Math.PI])checkDrive('By the Kent stays',u,z,a-Math.atan(slope))
  }
 }
 for(let x=175;x<212;x+=.1)for(let d of [-1,1])checkDrive('Across Kent bay mouths',x,251.672,d*Math.PI/2)
 for(const [x,z] of [[183.765,253.729],[183.558,253.201],[189.689,254.037],[189.37,253.934],[183.485,255.941]]){
  checkDrive('Kent pole or anchor',x,z,0,false)
  if(!meets(...axis(euston,x,z)))throw Error('Walked through Kent pole or anchor '+[x,z])
 }
 for(let x of [185.19,186.37,187.12])for(let z=251;z<=257;z+=.09)
  if(meets(...axis(euston,x,z)))throw Error('Could not walk between Kent stays '+[x,z])
 console.log(access-before,'Kent parking and anchor checks')
}
for(let [x,z] of [[135.343,251.719],[135.292,251.458],[224.091,241.493],[224.847,254.219]])
 checkDrive('West Kent service poles',x,z,0,false)
for(let x=132;x<=142;x+=.08){
 if(meets(...axis(euston,x,252.548)))throw Error('Blocked sidewalk behind west pole '+x)
 for(let a of [-1,1])checkDrive('West curb beside T',x,250.372,a*Math.PI/2)
}
for(let d of [-1,1])for(let j=0;j<=60;j++){
 const t=j*Math.PI/120
 checkDrive('Turn across painted restriction',221.26+d*5.36*(1-Math.sin(t)),242.007+5.36*Math.cos(t),-d*(Math.PI/2-t))
}
// The left track beside 158 leads up to the dark car. Both turning
// directions should clear the dropped sidewalk and the blue sedan.
for(const z of [217.33,217.831,218.37]){
 for(let x=156;x<=168.69;x+=.13)checkDrive('158 Weymouth entrance',x,z,Math.PI/2)
 for(let sign of [-1,1])for(let j=0;j<=40;j++){
  const a=Math.PI*j/80
  checkDrive('Turn at 158',161.8-5.4*Math.cos(a),z+sign*5.4*(1-Math.sin(a)),Math.PI/2-sign*(Math.PI/2-a))
 }
}
for(let [x,z] of [[170,217.78],[164.7,220.891],[173.4,220.83],[178.4,219],[179.46,227.37]]){
 checkDrive('158 garage and vehicles',x,z,Math.PI/2,false)
}
// Test both directions between the actual walls beyond the chair.
// The apron at 164 ends at a parked hatchback, unlike the open lane.
for(const z of [195.836,196.061,196.301]){
 for(let x=156;x<=180.04;x+=.12){
  for(let side of [-1,1])checkDrive('166 gravel lane',x,z,side*Math.PI/2)
 }
}
for(const z of [195.836,196.061,196.301,213.37,213.635,213.908]){
 for(let sign of [-1,1])for(let j=0;j<=48;j++){
  const a=Math.PI*j/96
  checkDrive('Weymouth curb cut',161.7-5.7*Math.cos(a),z+sign*5.7*(1-Math.sin(a)),Math.PI/2-sign*(Math.PI/2-a))
 }
}
for(const z of [213.37,213.635,213.908]){
 for(let x=156;x<=161.96;x+=.08)checkDrive('164 apron',x,z,Math.PI/2)
 checkDrive('164 hatchback',162.51,z,Math.PI/2,false)
}
for(let z of [194.01,197.62])checkDrive('Weymouth lane walls',171,z,Math.PI/2,false)
for(let z of [199.101,205.659]){
 for(let x=162.74;x<166.52;x+=.08){
  const pos=axis(euston,x,z)
  if(!canVisit(...pos)||meets(...pos))throw Error('Blocked red door at '+x+' '+z)
 }
}
// Two bins sit at the head of the drive by 271. Keep the centre and
// both approaches open up to the measured front edge of the first bin.
for(let x of [183.58,184.03,184.48]){
 for(let z=234.5;z>=233.58;z-=.05)checkDrive('271 bin clearance',x,z,0,x>184.44)
}
checkDrive('Green bin at 271',184.48,233.41,0,false)
for(let x=163;x<166.28;x+=.05){
 const pos=axis(euston,x,226.354)
 if(!canVisit(...pos)||meets(...pos))throw Error('Blocked walk to 158 at '+x)
}
// Follow both sides of the short flight into the recess, and the
// diagonal walk and return which meet the right side of the landing.
{
 const cos=Math.cos(.0144),sin=Math.sin(.0144)
 const point=(u,v)=>axis(euston,194.037-sin*u-cos*v,307.212+cos*u-sin*v)
 const datum=terrain.floor('simmonsEntry.js')+1.2
 function walk(u,v){
  const pt=point(u,v)
  if(meets(...pt)||!canVisit(...pt)||surfaceAt(...pt))throw Error('Performance Hall walk '+[u,v])
  return terrain.at(...pt)+Math.max(.094,localBank(...pt))-datum
 }
 for(let d of [-1,1])for(let start of [.536,.947,1.134]){
  let last,steps=0
  for(let i=0;i<=200;i++){
   const z=3.458-i*.02,x=d*(.402+(start-.402)*Math.min(1,Math.max(0,(z-.677)/.676)))
   const h=walk(x,z),delta=h-last
   if(delta>.189||delta<-.013)throw Error('Entrance grade '+[x,z,delta])
   if(delta>.12)steps++
   last=h
  }
  if(steps!==2||Math.abs(last-4.487)>.006)throw Error('Entrance landing '+[d,start,steps,last])
 }
 for(let side of [-.239,0,.239]){
  let last
  for(let [x1,z1,x2,z2] of [[1.631,3.31,6.101,1.614],[6.101,1.614,6.101,.941],[6.101,.941,.474,.941],[.474,.941,.474,-.431]]){
   for(let j=0;j<=99;j++){
    const x=x1+(x2-x1)*j/99,z=z1+(z2-z1)*j/99
    const h=walk(x,z+side*Math.max(0,Math.min(1,(x-2.054)*2)))
    if(Math.abs(h-last)>.048)throw Error('Sloped hall walk '+[x,z,h,last])
    last=h
   }
  }
 }
 for(let [u,z] of [[0,-1.012],[-1.37,.368],[1.37,.368],[0,1.973],[-1.663,1.758],[1.663,1.758],[-1.996,1.89],[1.996,1.89]])
  if(!meets(...point(u,z)))throw Error('Missing hall obstruction '+[u,z])
 for(let i=-10;i<10.08;i+=.031){
  if(Math.abs(i)>1.02&&!meets(...point(i,-.163)))throw Error('Open wall at hall '+i)
  if(!meets(...point(i,-1.316)))throw Error('Open back at hall '+i)
 }
}
// From the public walk to the nosing at Performance Hall.
// Exercise the two bench pads and all four brick piers as well.
{
 const at=(x,z)=>axis(euston,x,z)
 const mid=x=>306.812+.01445*(x-166)
 const datum=terrain.floor('simmonsWalk.js')+1.2
 for(let offset of [-1.224,-.887,-.38,.38,.887,1.224]){
  let last
  for(let i=0;i<=765;i++){
   const x=161.28+i*.04,z=mid(x)+offset,pt=at(x,z)
   if(!canVisit(...pt)||meets(...pt)||surfaceAt(...pt))throw Error('Blocked gate '+[x,z])
   const h=terrain.at(...pt)+Math.max(.094,localBank(...pt))-datum
   if(Math.abs(h-last)>.044||x>166&&Math.abs(h-terrain.hallWalk(x))>.022)
    throw Error('Gate paving grade '+[x,z,h,last])
   last=h
  }
 }
 for(let s of [-1,1]){
  for(let x of [175.29,178.03,180.19]){
   const pt=at(x,mid(x)+s*2.63)
   if(Math.abs(terrain.at(...pt)+localBank(...pt)-datum-terrain.hallWalk(x))>.009)
    throw Error('Gate bench pad '+[s,x])
  }
  for(let [x,d] of [[166,2.28],[166,2.887],[165.91,3.325],[165.76,3.736],
   [165.505,4.219],[165.12,4.597],[164.66,4.901],[164.235,5.184],[163.635,5.33]])
   if(!meets(...at(x,306.812+s*d)))throw Error('Missing gate wall '+[s,x,d])
 }
 // Compare the actual graded turf triangles to the walking surface.
 // In particular the diagonal ramp crosses the lip of the bank.
 const cells=new Map(),slabs=new Map(),inv=euston.matrixWorld.clone().invert()
 const cell=(x,z)=>Math.floor(x)*1000+Math.floor(z)
 root.traverse(o=>{
  const {m,geo,modelFile}=o.userData
  const paving=m==='cement'&&['simmonsWalk.js','simmonsEntry.js'].includes(modelFile)
  if(!geo||!paving&&!(m==='yard'&&modelFile==='simmonsWalk.js'||m==='grass'&&modelFile==='maloney.js'&&geo.type==='PlaneGeometry'))return
  if(m==='grass'){
   const [x,z]=at(178,307)
   if(Math.abs(x-o.position.x)>89||Math.abs(z-o.position.z)>89)return
  }
  const pts=Array.from({length:geo.attributes.position.count},(_,i)=>{
   const q=o.localToWorld(new T.Vector3().fromBufferAttribute(geo.attributes.position,i))
   q.y+=terrain.offset(q.x,q.y,q.z,terrain.floor(modelFile))
   return q.applyMatrix4(inv)
  })
  const ix=geo.index.array,target=paving?slabs:cells
  for(let i=0;i<ix.length;i+=3){
   const a=pts[ix[i]],b=pts[ix[i+1]],c=pts[ix[i+2]]
   const minX=Math.floor(Math.min(a.x,b.x,c.x)),minZ=Math.floor(Math.min(a.z,b.z,c.z))
   if(minX<159||minZ<298||minX>194||minZ>315)continue
   for(let j=minX;j<=Math.max(a.x,b.x,c.x);j++)for(let k=minZ;k<=Math.max(a.z,b.z,c.z);k++){
    const id=cell(j,k)
    if(!target.has(id))target.set(id,[])
    target.get(id).push([a,b,c])
   }
  }
 })
 const ray=new T.Ray(new T.Vector3(),new T.Vector3(0,-1,0)),hit=new T.Vector3()
 let worst=Infinity,n=0,location
 function check(x,z){
  const pt=at(x,z)
  const height=terrain.at(...pt)+localBank(...pt)
  ray.origin.set(x,12,z)
  let top=-Infinity,h=-Infinity
  for(const [a,b,c] of slabs.get(cell(x,z))||[])
   if(ray.intersectTriangle(a,b,c,false,hit))h=Math.max(h,hit.y)
  if(!Number.isFinite(h))throw Error('Unpaved gap below walker '+[x,z,height-datum])
  if(Math.abs(height-h)>.041)throw Error('Paving height '+[x,z,height-datum,h-datum])
  for(const [a,b,c] of cells.get(cell(x,z))||[])
   if(ray.intersectTriangle(a,b,c,false,hit))top=Math.max(top,hit.y)
  if(!Number.isFinite(top))throw Error('Missing turf below walk '+[x,z])
  if(h-top<worst){worst=h-top;location=[x,z,h-datum,top-datum]}
  n++
 }
 for(let offset of [-1.713,-1.41,0,1.41,1.713])
  for(let x=161.85;x<191.93;x+=.047)check(x,mid(x)+offset)
 for(let s of [-1,1])for(let x=175.24;x<180.18;x+=.043)
  for(let z=1.8;z<2.87;z+=.117)check(x,mid(x)+s*z)
 const len=Math.hypot(4.474,1.697)
 for(let j=0;j<201;j++)for(let offset of [-.51,-.216,0,.216,.51]){
  const a=1.628+(j+.5)*4.474/201+1.697*offset/len,b=3.31-(j+.5)*1.697/201+4.474*offset/len
  check(194.037-Math.sin(.0144)*a-Math.cos(.0144)*b,307.212+Math.cos(.0144)*a-Math.sin(.0144)*b)
 }
 if(worst<=0)throw Error('Turf above hall walk '+[worst,...location])
 console.log(n,'gate, bench pad and ramp grade checks. Minimum clearance',worst)
}
// Cross the two gaps between benches and reach both ends of each
// pad without widening the collision rectangle into the path.
{
 const at=(x,z)=>axis(euston,x,z)
 const mid=x=>306.812+.01445*(x-166)
 const check=(x,z,expected,r=.322)=>{
  const point=at(x,z)
  if(meets(...point,r)!==expected)throw Error('Bench or light contact '+[x,z,r,expected])
 }
 for(let s of [-1,1]){
  for(let x=170;x<185;x+=.042)check(x,mid(x)+s*1.473,false)
  for(let x of s===-1?[176.549,178.942]:[176.527,178.808]){
   for(let u of [-.849,0,.849]){
    const a=x+u
    check(a,mid(a)+s*2.164,true,.019)
    check(a,mid(a)+s*2.846,false)
   }
  }
  // Too narrow to walk through. Test that the geometry leaves the
  // small interval visible and the two ends each register separately.
  const x=s===-1?177.74:177.66
  check(x,mid(x)+s*2.165,false,.2)
 }
 for(let [x,z] of [[171.649,304.215],[171.555,309.463],[183.879,304.394],[183.807,309.818],
  [171.905,286.964],[171.337,326.74],[175.977,269.066],[180.545,313.59],[180.44,314.66]]){
  check(x,z,true,.024)
  check(x-.654,z,false,.227)
 }
}
// The garden's leaves and point lights are instances. They must
// stay with the graded geometry even on a bank below a fixed floor.
{
 const datum=terrain.floor('simmonsMarker.js')+1.2
 for(const [u,h,w] of [[171.649,8.474,304.203],[171.541,8.401,309.398],
  [183.95,8.636,304.336],[183.809,8.555,309.827],[177.209,4.079,313.552],
  [171.329,6.542,326.742],[171.905,6.557,286.964]]){
  const [x,z]=axis(euston,u,w)
  if(!luminaires.some(([p])=>Math.hypot(p.x-x,p.y-h-datum,p.z-z)<.163))
   throw Error('Lamp off its measured position '+[u,h,w])
 }
 const [x,z]=axis(euston,180.545,313.59)
 let tips=0
 for(const [pt,d,,,,kind] of twigs){
  if(kind!==2||Math.abs(pt.x-x)>2.64||Math.abs(pt.z-z)>2.64)continue
  const h=pt.y+d.y+terrain.at(pt.x,pt.z)-datum
  if(h<3.69||h>4.93)throw Error('Floating leaves around the campus marker '+h)
  tips++
 }
 if(tips<25)throw Error('Missing clipped shrubs at the campus marker')
 console.log('Checked seven lawn lights and',tips,'garden sprays')
}

// The low groundcover should stay permeable. The two pipe bends,
// plaque and woody core of the north shrub are physical obstacles.
{
 const at=(x,z)=>axis(euston,x,z)
 const datum=terrain.floor('simmonsBeds.js')+1.2
 for(const [x,z] of [[189.667,283.967],[189.716,282.466],[185.367,279.068],[184.538,335.238]]){
  if(!meets(...at(x,z),.013))throw Error('Missing obstacle on hall lawn '+[x,z])
 }
 let near=0
 for(const [u,w] of [[189.667,283.967],[189.716,282.466],[192.62,300.862],[192.784,314.892]]){
  const [x,z]=at(u,w)
  if(surfaceAt(x,z))throw Error('Planting bed registered as pavement')
  const y=terrain.at(x,z)-datum
  if(y<3.82||y>4.31)throw Error('Loose soil above campus grade '+[u,w,y])
 }
 for(let side of [-1,1]){
  for(let j=0;j<=80;j++){
   const pt=at(189.684+side*1.245,280.79+5.262*j/80)
   if(meets(...pt)||!canVisit(...pt))throw Error('Blocked path beside plaque')
   near++
  }
 }
 for(const [u,w] of [[189.667,284.712],[189.702,280.58],[190.97,303.426],[191.56,300.438],[192.522,316.19]]){
  if(meets(...at(u,w))||!canVisit(...at(u,w)))throw Error('Low foliage blocks hall lawn '+[u,w])
 }
 let sprays=0
 const [x,z]=at(189.716,282.466)
 for(const [q,d,,,,kind] of twigs){
  if(kind!==2||Math.hypot(q.x-x,q.z-z)>2.555)continue
  const h=q.y+d.y+terrain.at(q.x,q.z)-datum
  if(h<3.73||h>6.257)throw Error('Floating north shrub '+h)
  sprays++
 }
 if(sprays<100)throw Error('Missing north shrub shoots')
 console.log('Hall plaque and shrub',near,'clear approaches and',sprays,'leaf sprays')
}

// Only the trunks obstruct a person on the grass. The long
// horizontal branches do not close the gate and the gap by the
// northern lamp stays clear, including on the downhill approach.
{
 const at=(x,z)=>axis(euston,x,z)
 for(const [x,z,r] of [[169.435,299.05,.435],[168.641,287.953,.368]]){
  if(!meets(...at(x,z),r))throw Error('Missing tree on the lawn')
  for(let a=0;a<2*Math.PI;a+=.063){
   if(meets(...at(x+1.15*Math.cos(a),z+1.15*Math.sin(a)),.322))
    throw Error('Branch blocks walk around tree')
  }
  let count=0
  const [u,w]=at(x,z)
  for(const [q] of twigs){
   if(Math.abs(q.x-u)>2||Math.abs(q.z-w)>2)continue
   if(q.y<2.08)throw Error('Low foliage by the tree trunk')
   count++
  }
  if(count<50)throw Error('Missing foliage at the hall')
 }
 for(let z=282;z<305;z+=.037){
  if(meets(...at(170.34,z),.322))throw Error('Lost walk between lamp and trees')
  if(meets(...at(162.37,z),.322)&&z<299)throw Error('Lost sidewalk along Weymouth')
 }
}

// The white globe shows through the low arm when viewed from the
// south. Keep even the small twigs and bark clear of the lamp cage.
{
 const datum=terrain.floor('simmonsWalk.js')+1.2
 const [x,z]=axis(euston,171.649,304.215)
 const centre=new T.Vector3(x,8.451+datum,z)
 const line=new T.Line3(),point=new T.Vector3()
 let leaf=Infinity,bark=Infinity
 for(const [a,d,w] of twigs){
  if(Math.abs(a.x-x)>3||Math.abs(a.z-z)>3)continue
  line.start.copy(a)
  line.end.addVectors(a,d)
  for(const v of [line.start,line.end])v.y+=terrain.at(v.x,v.z)
  line.closestPointToPoint(centre,true,point)
  leaf=Math.min(leaf,point.distanceTo(centre)-w*.5)
 }
 const face=new T.Triangle()
 root.updateMatrixWorld(true)
 root.traverse(o=>{
  if(o.userData?.modelFile!=='simmonsTrees.js'||o.userData.m!=='bark')return
  const g=o.userData.geo
  const at=(v,i)=>{
   v.fromBufferAttribute(g.attributes.position,g.index.getX(i)).applyMatrix4(o.matrixWorld)
   v.y+=terrain.at(v.x,v.z)
  }
  for(let i=0;i<g.index.count;i+=3){
   at(face.a,i)
   if(Math.abs(face.a.x-x)>4||Math.abs(face.a.z-z)>4)continue
   at(face.b,i+1)
   at(face.c,i+2)
   face.closestPointToPoint(centre,point)
   bark=Math.min(bark,point.distanceTo(centre))
  }
 })
 if(!(leaf>.282&&leaf<2&&bark>.282&&bark<2))throw Error('Branches around the first globe '+[leaf,bark])
 console.log('Minimum clearance at the north globe',Math.min(leaf,bark)-.282)
}

// Follow the road markings on Weymouth. Walk to the back of the
// shelter across its open front and sample the actual slab triangles.
{
 const at=(x,z)=>axis(euston,x,z)
 for(let z=264;z<277;z+=.092)for(let x of [159.637,160.487,161.036]){
  // At the far tip of the yellow stroke, a 20 cm cell may be
  // centred on the curb. Check the same footprint as the driver.
  const paved=x<161?surfaceAt(...at(x,z)):onPaving(...at(x,z))
  if(!paved)throw Error('Missing road paint surface '+[x,z])
  for(let yaw of [-.163,0,.163,Math.PI-.163,Math.PI,Math.PI+.163])
   checkDrive('Weymouth shelter paint',x,z,yaw)
 }
 const inv=euston.matrixWorld.clone().invert(),turf=[],slab=[]
 let paint=0
 root.traverse(o=>{
  const {m,geo,modelFile}=o.userData
  if(!geo)return
  if(m==='mark'&&!geo.attributes.uv)throw Error('Paint without UV in '+modelFile)
  if(modelFile==='weymouthGutter.js'&&m==='mark')paint++
  const pad=modelFile==='kentShelter.js'&&m==='cement'
  const verge=modelFile==='kentShelter.js'&&m==='yard'
  if(!pad&&!verge){
   if(m!=='grass'||modelFile!=='maloney.js'||geo.type!=='PlaneGeometry')return
   const [x,z]=at(163,267)
   if(Math.abs(x-o.position.x)>89||Math.abs(z-o.position.z)>89)return
  }
  const pts=Array.from({length:geo.attributes.position.count},(_,i)=>{
   const q=o.localToWorld(new T.Vector3().fromBufferAttribute(geo.attributes.position,i))
   q.y+=terrain.offset(q.x,q.y,q.z,terrain.floor(modelFile))
   return q.applyMatrix4(inv)
  })
  const ix=geo.index.array
  for(let i=0;i<ix.length;i+=3){
   const tri=[pts[ix[i]],pts[ix[i+1]],pts[ix[i+2]]]
   if(tri.every(q=>q.x<162)||tri.every(q=>q.x>165)||tri.every(q=>q.z<265)||tri.every(q=>q.z>269))continue
   const tris=pad?slab:turf
   tris.push(tri)
  }
 })
 if(paint<90)throw Error('Missing road markings at the shelter')
 const ray=new T.Ray(new T.Vector3(),new T.Vector3(0,-1,0)),hit=new T.Vector3()
 function height(tris){
  let y=-Infinity
  for(const [a,b,c] of tris)if(ray.intersectTriangle(a,b,c,false,hit))y=Math.max(y,hit.y)
  return y
 }
 let min=1,max=0,count=0
 for(let z=265.343;z<268.211;z+=.037)for(let x=162.739;x<164.97;x+=.047){
  const pt=at(x,z)
  ray.origin.set(x,12,z)
  const h=height(slab),gap=h-height(turf)
  const err=terrain.at(...pt)+Math.max(.094,localBank(...pt))-h
  if(!Number.isFinite(gap)||gap<=0||Math.abs(err)>.018)throw Error('Shelter slab height '+[x,z,gap,err])
  min=Math.min(min,gap)
  max=Math.max(max,Math.abs(err))
  count++
 }
 for(let z=266.083;z<267.6;z+=.042)for(let x=161.61;x<=164.406;x+=.031){
  const pt=at(x,z)
  if(!canVisit(...pt)||meets(...pt)||surfaceAt(...pt))throw Error('Weymouth shelter front '+[x,z])
 }
 for(let [x,z] of [[170.629,258.893],[169.458,260.392],[171.89,259.326],[169.097,260.214],
  [163.538,265.608],[163.538,267.967],[164.766,266.82],[164.237,265.608],
  [164.311,267.967],[163.777,269.748],[163.754,270.606],[163.021,273.806]]){
  if(!meets(...at(x,z)))throw Error('Missing shelter or mail equipment '+[x,z])
 }
 console.log(count,'Weymouth shelter points. Minimum clearance',min,'maximum height error',max)
}

// Follow the entire curb by the hall, carrying a shallow turn along
// both bumper edges. Compare the pole contacts to the full car polygon.
{
 let clear=0,blocked=0
 for(let z=255;z<355;z+=.19){
  for(const angle of [-.209,0,.209,Math.PI-.209,Math.PI,Math.PI+.209]){
   checkDrive('Hall kerb on a slight turn',158.892,z,angle)
  }
 }
 for(const [u,w,r] of [[161.066,258.828,.1545],[160.61,292.43,.16],[160.385,325.217,.184],[160.481,349.519,.202]]){
  const [X,Z]=axis(euston,u,w)
  const nearby=all.filter(q=>Math.hypot(q.x-X,q.z-Z)<5)
  if(!meets(X,Z))throw Error('Missing walk contact on Weymouth pole '+w)
  if(w>270){
   for(const a of [0,Math.PI]){
    checkDrive('Brush timber',u-r-.785,w,a,false)
    checkDrive('Pass timber',u-r-.789,w,a)
   }
  }
  for(let j=-12;j<=12;j++)for(let k=-6;k<=6;k++)for(const way of [0,Math.PI]){
   const bearing=way+j*Math.PI/90,yaw=bearing-euston.rotation.y
   const [x,z]=axis(euston,u-1.164+j*.008+k*.067,w+k*.146)
   const car={x,z,ca:Math.cos(yaw),sa:-Math.sin(yaw)}
   const open=!nearby.some(q=>driverOverlap(car,q))
   if(open)clear++
   else blocked++
   checkDrive('Weave beside pole',u-1.164+j*.008+k*.067,w+k*.146,bearing,open)
  }
 }
 if(!(blocked&&clear))throw Error('Incomplete sweep at hall poles')
 // Streets and lanes use a 20 cm pavement raster. Probe the outermost
 // clear strip along the measured sidewalk. The posts stand between
 // that curb and the lane. Naturally a car cannot use their footprints.
 const kerb=[[258.92,161.401],[266,161.274],[275,161.101],[285,160.925],
  [292.42,160.825],[306.445,160.543],[315.85,160.751],[325.225,160.817],
  [337.9,160.947],[349.57,161.022],[354.5,160.966]]
 let strip=0
 for(let i=1;i<kerb.length;i++){
  const [from,a]=kerb[i-1],[to,b]=kerb[i]
  for(let z=from;z<to;z+=.091){
   const x=a+(b-a)*(z-from)/(to-from)
   if(!surfaceAt(...axis(euston,x-.177,z)))throw Error('Weymouth gutter missing from asphalt '+z)
   const foot=axis(euston,x+.636,z)
   if(!canVisit(...foot)||meets(...foot))throw Error('Sidewalk blocked beside hall '+z)
   if([258.9,259.89,292.423,325.225,349.57].some(p=>Math.abs(z-p)<2.5))continue
   for(const angle of [0,Math.PI])checkDrive('Outer parking strip at hall',x-.844,z,angle)
   strip++
  }
 }
 console.log('Clear strip along hall',strip,'pairs of bumper passes')

 console.log('Hall poles',clear,'clear and',blocked,'contact')
}

// Project the actual wire segments onto the photographed profiles.
// The picks are heights at fixed columns, not fixed points along a wire.
// In particular the tangent points slide as the camera moves.
{
 const survey=JSON.parse(fs.readFileSync('measurements/simmonsLines.json'))
 const heights=JSON.parse(fs.readFileSync('assets/comparison-heights.json'))
 const spans=new Map(),rad=Math.PI/180
 let clearance=Infinity
 root.updateMatrixWorld(true)
 root.traverse(o=>{
  const {run,modelFile}=o.userData
  const key=run||(modelFile==='graftonPoles.js'&&o.parent?.name?.startsWith('cross ')?o.parent.name:null)
  if(!key)return
  const line=[-.5,.5].map(t=>{
   const v=new T.Vector3(0,t,0).applyMatrix4(o.matrixWorld)
   const ground=terrain.at(v.x,v.z)
   v.y+=terrain.offset(v.x,v.y,v.z,terrain.floor(modelFile))
   clearance=Math.min(clearance,v.y-ground)
   return v
  })
  if(!spans.has(key))spans.set(key,[])
  spans.get(key).push(line)
 })
 const checks=[]
 for(const [run,index,h,p,zoom,samples] of survey.sections){
  const [X,Z,id]=survey.stations[index]
  const eye=terrain.at(X,Z)+(heights[id]??2.55)
  const a=(h-245)*rad,c=Math.cos(a),s=Math.sin(a),cp=Math.cos(p*rad),sp=Math.sin(p*rad)
  const project=v=>{
   const dx=v.x-X,dz=v.z-Z,dy=v.y-eye,depth=dx*s-dz*c
   const f=264.63*2**(zoom-.4)/(depth*cp+dy*sp)
   return [410+(dx*c+dz*s)*f,242.5-(dy*cp-depth*sp)*f]
  }
  for(const row of samples)for(let j=1;j<row.length;j++){
   if(row[j]===null)continue
   const tag=run+' '+survey.sectionColumns[j],x=row[0]
   const segment=(spans.get(tag)||[]).map(ends=>ends.map(project)).find(([[u],[v]])=>(x-u)*(x-v)<=0)
   if(!segment)throw Error('Missing wire '+[tag,h,x])
   const [[u,y],[v,k]]=segment
   const delta=y+(x-u)*(k-y)/(v-u)-row[j]
   checks.push(Math.abs(delta))
  }
 }
 checks.sort((a,b)=>a-b)
 const median=checks[checks.length>>1],max=checks.at(-1)
 if(checks.length!==128||median>2.5||max>10||clearance<4.4)throw Error('Weymouth wire section '+[checks.length,median,max,clearance])
 console.log(checks.length,'wire profiles in pixels. Median',median.toFixed(2),'largest',max.toFixed(2),'clearance',clearance.toFixed(3),'m')
}

// The first two pairs of windows are clear of the old Kent block.
// Trace both wall lines and the exposed short returns from the lawn.
for(const [z0,z1,x] of [[279.56,296.91,194.23],[317.61,335.14,193.85]]){
 for(let z=z0;z<=z1;z+=.076){
  if(!meets(...axis(euston,x+.198,z)))throw Error('Missing Weymouth wall at '+[x,z])
  const pt=axis(euston,x-1.23,z)
  if(z-z0>.87&&z1-z>.91&&!canVisit(...pt))throw Error('Weymouth lawn at '+[x,z])
 }
}
for(const [x,z] of [[184.18,269.04],[183.61,273.53],[184.01,278.09],[188.46,278.84],[192.86,279.35],
 [183.23,264.23],[187.06,268.56],[190.89,268.56],[201.37,269.03],[225.855,271.562]])
 if(!meets(...axis(euston,x,z)))throw Error('Missing Kent corner contact '+[x,z])
for(let z=268.9;z<278.5;z+=.09){
 const pos=axis(euston,182.771,z)
 if(!canVisit(...pos)||meets(...pos))throw Error('Walk outside angled bay '+z)
}
for(let x=195.5;x<=201.07;x+=.086){
 if(!meets(...axis(euston,x,267.43))||meets(...axis(euston,x,266.67)))throw Error('Kent light well '+x)
}
// Walk past the truck sign, the steps and the Route 2 posts. The
// metal channels and trunks should stop a walk across the bank.
for(let x=184;x<=253.51;x+=.093){
 const j=graftonWestCuts.findIndex(a=>a[0]>x)
 const [a,l]=graftonWestCuts[j-1],[b,r]=graftonWestCuts[j]
 const z=l+(r-l)*(x-a)/(b-a)
 if(!surfaceAt(...axis(euston,x,z+.185)))throw Error('Missing gutter on Grafton '+[x,z])
 for(let sign of [-1,1])checkDrive('Along the college kerb',x,z+1.15,sign*Math.PI/2)
 for(const offset of [.24,.474]){
  const pt=axis(euston,x,z-offset)
  if(!canVisit(...pt)||meets(...pt))throw Error('Blocked college sidewalk '+[x,z,offset])
 }
}
for(const [x,z] of [[190.4,357.53],[222.09,357.53],[222.09,357.1],[177.19,350.35],[185.46,350.44],
 [193.08,350.49],[199.89,350.69],[206.63,350.68],[217.68,350.85],[168.08,346.15],[168.35,334.98]])
 if(!meets(...axis(euston,x,z)))throw Error('Missing post or tree on campus lawn '+[x,z])
// Test the grade along the central leader, including the flare where
// the bark follows the lawn. The leaf tips are placed in world space
// independently of the static mesh. Both have to meet at the same height.
{
 const x=222.197,z=326.547,datum=terrain.floor('simmonsRear.js')+1.2
 const [u,w]=axis(euston,x,z),inv=euston.matrixWorld.clone().invert()
 const world=point=>{
  const q=point.clone().applyMatrix4(inv)
  q.y+=terrain.at(point.x,point.z)-datum
  return q
 }
 let trunks=0,high=0,low=0
 root.traverse(o=>{
  const {modelFile,geo,m}=o.userData
  if(modelFile!=='simmonsCourtyard.js'||m!=='bark')return
  trunks++
  for(const [i,pt] of [[1,[x,2.56,z]],[4,[222.262,5.214,326.539]],
   [7,[222.401,8.594,326.818]],[14,[224.103,15.943,328.894]]]){
   const mean=new T.Vector3()
   for(let j=0;j<14;j++){
    const q=new T.Vector3().fromBufferAttribute(geo.attributes.position,i*15+j)
    mean.add(world(q.applyMatrix4(o.matrixWorld)))
   }
   if(mean.multiplyScalar(1/14).distanceTo(new T.Vector3(...pt))>.022)
    throw Error('Displaced Grafton trunk '+[i,...mean.toArray()])
  }
 })
 for(const [base,d] of twigs){
  if((base.x-u)**2+(base.z-w)**2>7.5**2)continue
  const end=world(base.clone().add(d))
  if(end.y>16.42||end.y<4.42||end.z>334.82||end.z<320.08||end.x<212.81||end.x>229.82)
   throw Error('Branches outside the court '+end.toArray())
  if(end.z>329&&end.y<5.47)low++
  if(end.y>15.82&&end.x>223.86)high++
 }
 if(trunks!==1||low<6||high<4)throw Error('Missing tree or drooping tips '+[trunks,low,high])
 for(let i=0;i<48;i++){
  const a=2*Math.PI*i/48
  for(const r of [.48,.83,1.41,3.06]){
   const pt=axis(euston,x+Math.cos(a)*r,z+Math.sin(a)*r)
   if(!canVisit(...pt)||meets(...pt)!==(r<.5))throw Error('Tree clearance '+[r,a])
  }
 }
}
// The floor is selected by the source header of each fragment. Check
// the graded ends of the actual sill and cap to catch an untagged
// fragment following the lawn instead of keeping its level datum.
{
 const details=[['simmonsGlazing.js',3.747,.037,.194,-.14],['simmonsBridge.js',5.477,.121,.489,3.3305]]
 const found=new Set()
 let sills=0
 root.traverse(o=>{
  const file=o.userData.modelFile
  if(file==='simmonsEast.js'&&o.userData.geo&&Math.abs(o.scale.y-.094)<.0001&&Math.abs(o.scale.z-.241)<.0001){
   const q=new T.Vector3(.5,0,.5).applyMatrix4(o.matrixWorld)
   const y=q.y+terrain.offset(q.x,q.y,q.z,terrain.floor(file))-terrain.floor('simmonsLower.js')-1.2
   if(Math.abs(y-2.497)>.003)throw Error('Wrong lower sill level '+[sills,y])
   sills++
  }
  if(file!=='simmonsGlazing.js'&&file!=='simmonsBridge.js')return
  const [name,width,h,depth,top]=details[file==='simmonsGlazing.js'?0:1]
  if(!o.userData.geo||Math.abs(o.scale.x-width)>.0001||Math.abs(o.scale.y-h)>.0001||Math.abs(o.scale.z-depth)>.0001)return
  for(const s of [-.5,.5]){
   const q=new T.Vector3(s,.5,.5).applyMatrix4(o.matrixWorld)
   const y=q.y+terrain.offset(q.x,q.y,q.z,terrain.floor(file))-terrain.floor('simmonsLower.js')-1.2
   if(Math.abs(y-top)>.003)throw Error('West Wing sill or cap moved '+[file,s,y,top])
  }
  found.add(name)
 })
 if(sills!==5)throw Error('Missing sill on West Wing return '+sills)
 if(found.size!==2)throw Error('Missing graded entrance part '+[...found])
 for(const u of [235.51,239.61,240.44,241.241,241.988,242.97,244.37,250.941]){
  const door=u>239.8&&u<243.53
  if(!meets(...axis(euston,u,door?320.728:321.26)))throw Error('Walk through wall by lower door '+u)
  if(door&&meets(...axis(euston,u,321.016)))throw Error('Blocked lower door recess '+u)
 }
}
{
 const west=231.757,turn=233.925
 // Start on the grass, go up alongside the sloping cheek, across
 // the turn and back to each leaf of the white double doors.
 const height=(x,z)=>{
  const pt=axis(euston,x,z)
  if(!canVisit(...pt)||meets(...pt))throw Error('High exit on Grafton '+[x,z])
  return terrain.at(...pt)+Math.max(.094,localBank(...pt))-terrain.floor('simmonsStair.js')-1.2
 }
 for(const k of [-.25,0,.25]){
  const route=[[229.846,321.378+k],[west,321.378+k],[turn,320.332+k],
   [236.62+k,320.338+k],[236.62+k,318.498+k],[232.617+k,318.498+k],[232.617+k,318.144]]
  for(const path of [route,route.slice().reverse()]){
   let last,risers=0
   for(let j=1;j<path.length;j++){
    const [x,z]=path[j-1],[u,v]=path[j]
    const n=Math.ceil(Math.hypot(u-x,v-z)/.019)
    for(let i=0;i<=n;i++){
     const a=x+(u-x)*i/n,b=z+(v-z)*i/n,y=height(a,b)
     if(Math.abs(y-last)>.166)throw Error('Grafton step '+[a,b,last,y])
     if(Math.abs(y-last)>.024)risers++
     last=y
    }
   }
   if(risers!==15)throw Error('Grafton upper exit '+risers)
  }
  for(let x=236.135;x<253.29;x+=.031)
   if(Math.abs(height(x,319.58+k)-3.334)>.001)throw Error('Grafton terrace '+x)
 }
 for(const [x,z] of [[231.766,323.446],[233.765,321.45],[231.526,318.751],[233.569,319.21],[232.526,317.72]]){
  if(!meets(...axis(euston,x,z)))throw Error('Missing stair wall at '+[x,z])
 }
 console.log('Six terrace approaches, two flights of steps and three deck lines')
 // The old back edge of the landing opened into a second court.
 // Sweep the whole level, including the short cut across that edge.
 let count=0
 function level(x,z){
  const y=height(x,z)
  if(Math.abs(y-3.334)>.001)throw Error('Uneven court behind the exit '+[x,z,y])
  count++
 }
 for(let z=293.88;z<320.106;z+=.213){
  const bound=z<301.434?238.344:z>318.817&&z<319.584?236.12:235.869
  const east=z<297.917?254.24+.096*(z-293.753):Math.min(254.698,255.131-.02161*(z-297.758)-.477)
  for(let x=bound;x<east;x+=.172){
   if(z<295.185-.0874*(x-239))continue
   level(x,z)
  }
 }
 for(const offset of [-.194,0,.194]){
  for(let z=319.89;z>301.472;z-=.037)level(236.417+offset,z)
  for(let z=319.89;z>294.48;z-=.037)level(246.702+offset,z)
  for(let z=319.89;z>293.926;z-=.037)level(253.96+offset,z)
 }
 // A continuous barrier at the walls, the wire and the parapet.
 const solid=(x,z)=>{
  if(!meets(...axis(euston,x,z),.105))throw Error('Opening by terrace '+[x,z])
 }
 for(let x=235.508;x<254.939;x+=.042)solid(x,x<237.973?301.082:294.709-.0874*(x-239))
 for(let z=294.853;z<301.099;z+=.033)solid(237.973,z)
 for(let z=301.095;z<317.73;z+=.033)solid(235.49,z)
 for(let z=293.76;z<297.9;z+=.033)solid(254.738+.0966*(z-293.753),z)
 for(let z=297.853;z<321.145;z+=.033)solid(z>317.09?254.716:255.131-.02161*(z-297.758),z)
 // The concrete terrace carries pedestrians only. The corner below
 // and the brick on Grafton stay solid for the player and vehicles.
 for(let x=254.72;x<264.32;x+=.053)solid(x,317.097+.0216*(x-254.713))
 for(const [x,z] of [[238.5,301.55],[246.709,297.104],[253.96,318.33],[247,316.994]]){
  const [u,v]=axis(euston,x,z)
  if(vehicleClear(u,v,0))throw Error('Vehicle on upper terrace '+[x,z])
 }
 console.log(count,'level points from the landing to the brown door, mesh and corner')
}
{
 // Follow the grass behind the return, around the unit projecting
 // from the west face, and between the rear windows and the tree.
 const street=[[227.547,358.31],[227.84,343.413],[225.41,338.923],
  [224.547,333.414],[214.671,332.175],[213.742,329.456],[213.746,319.021],
  [213.586,317.185],[217.995,317.634],[223.438,318.037],[229.176,318.53],
  [229.846,321.378]]
 for(const path of [street,street.slice().reverse()]){
  let last
  for(let j=1;j<path.length;j++){
   const [x,z]=path[j-1],[u,v]=path[j]
   const n=Math.ceil(Math.hypot(u-x,v-z)/.023)
   for(let i=0;i<=n;i++){
    const a=x+(u-x)*i/n,b=z+(v-z)*i/n,pt=axis(euston,a,b)
    if(!canVisit(...pt)||meets(...pt))throw Error('Courtyard walk '+[a,b])
    const y=terrain.at(...pt)+Math.max(.094,localBank(...pt))
    if(Math.abs(y-last)>.086)throw Error('Courtyard grade '+[a,b,y,last])
    last=y
   }
  }
 }
 for(let x=212.726;x<229.821;x+=.067){
  const z=317.713+(x-229.821)*.098
  if(!meets(...axis(euston,x,z)))throw Error('Missing window wall '+[x,z])
 }
 for(const [x,z] of [[213.238,319.88],[212.701,323.63],[216.43,335.136],[223.283,343],[212.717,318.053]])
  if(!meets(...axis(euston,x,z)))throw Error('West Wing wall or cooler '+[x,z])
 console.log('Rear court, turn past cooler, return to upper exit and all window walls')
}
// Both sheds stand on the far side of the path. Check the installed
// roof lines, including the angle to the path of the short ridge.
{
 const ridges=[
  ['simmonsShed.js',.096,.028,246.238,326.334,-.0088,4.615,3.094,16],
  ['simmonsHut.js',.079,.027,244.386,333.689,-Math.PI/2+.2153,1.536,2.561,1]
 ]
 for(const [file,w,t,x,z,yaw,len,level,total] of ridges){
  const positions=[]
  root.traverse(o=>{
   if(o.userData.modelFile!==file||!o.userData.geo||
     Math.abs(o.scale.x-w)>.0001||Math.abs(o.scale.y-t)>.0001)return
   const q=new T.Vector3().setFromMatrixPosition(o.matrixWorld)
   const y=q.y+terrain.offset(q.x,q.y,q.z,terrain.floor(file))-terrain.floor('simmonsLower.js')-1.2
   if(Math.abs(y-level)>.003)throw Error('Gable level '+[file,y,level])
   positions.push(q)
  })
  if(positions.length!==total)throw Error('Ridge length '+[file,positions.length])
  for(let i=0;i<total;i++){
   const d=len*(i+.5)/total,u=x-Math.sin(yaw)*d,v=z-Math.cos(yaw)*d
   const [a,b]=axis(euston,u,v)
   if(!positions.some(p=>Math.hypot(p.x-a,p.z-b)<.002))throw Error('Ridge position '+[file,i])
   if(!meets(a,b,.194))throw Error('Opening below gable '+[file,i])
  }
 }
 for(let z=321.702;z<335.2;z+=.051){
  const pt=axis(euston,terrain.lowerAxis(z)+1.076,z)
  if(!canVisit(...pt)||meets(...pt))throw Error('Gable blocks walkway '+z)
 }
 console.log('Both gables, 17 ridge points and clear edge of lower walk')
}

// Stand clear of each swing leg at the grass. The projected spread
// above the fence and the tangents of the rim are in play_yard.py.
{
 const feet=[],tube=[],print=[]
 const local=euston.matrixWorld.clone().invert()
 const datum=terrain.floor('simmonsSwing.js')+1.2
 root.traverse(o=>{
  const {geo,modelFile}=o.userData
  if(!geo)return
  if(modelFile==='simmonsSwing.js'&&o.scale.y>2){
   const ends=[-.5,.5].map(y=>new T.Vector3(0,y,0).applyMatrix4(o.matrixWorld))
   ends.sort((a,b)=>a.y-b.y)
   if(ends[1].y-ends[0].y<.02)tube.push(...ends)
   else feet.push(ends)
  }
  // Average the inner edge of each central disc on the actual pleat.
  if(modelFile==='simmonsFabric.js'&&o.userData.c===0x596f96){
   const p=new T.Vector3(),a=geo.getAttribute('position')
   for(let i=0;i<24;i++)p.add(new T.Vector3().fromBufferAttribute(a,i))
   print.push(p.multiplyScalar(1/24).applyMatrix4(o.matrixWorld).applyMatrix4(local))
  }
 })
 if(tube.length!==2||feet.length!==4)throw Error('Swing count '+[tube.length,feet.length])
 tube.sort((a,b)=>a.y-b.y)
 for(const [i,[x,y,z]] of [[248.244,2.606,351.804],[248.168,2.616,349.182]].entries()){
  const point=new T.Vector3(x,y+1.2,z).applyMatrix4(euston.matrixWorld)
  if(point.distanceTo(tube[i])>.002)throw Error('Swing pivot '+point.toArray())
 }
 for(const [base,neck] of feet){
  const t=(terrain.at(base.x,base.z)-datum+1.2-base.y)/(neck.y-base.y)
  const p=base.clone().lerp(neck,t)
  if(t<=0||t>.11||!meets(p.x,p.z,.041))throw Error('Swing foot '+[p.x,p.z,t])
 }
 const centres=[[244.152,2.329,347.757],[244.381,2.338,347.995],
  [244.238,2.153,347.869],[244.452,2.134,348.031],
  [244.328,2.015,347.944],[244.525,1.932,348.011]]
 for(const [x,y,z] of centres){
  const point=new T.Vector3(x,y+1.2,z)
  if(!print.some(p=>p.distanceTo(point)<.006))throw Error('Cloth centre '+[x,y,z])
 }
 console.log('Swing pivots, four feet and six motifs on the curved cloth')
}
// Temporary triangulation errors in the photographs must not leave
// the end of the bridle in the air after draping the tree over the grade.
{
 const inverse=euston.matrixWorld.clone().invert()
 const datum=terrain.floor('simmonsSwing.js')+1.2
 const marks=[[246.017,2.28,347.018],[245.994,2.664,347.002],
  [245.634,2.795,347.073],[245.421,2.915,347.444],
  [244.417,2.936,347.508],[247.116,12.766,345.581]]
 let bark=0,band=0,rope=0
 const found=marks.map(()=>0)
 const tie=new T.Vector3(...marks[4])
 root.traverse(o=>{
  const {modelFile,geo,m,c}=o.userData
  if(!geo)return
  if(modelFile==='simmonsFabric.js'&&c===0x6e654f){
   for(const y of [-.5,.5]){
    const q=new T.Vector3(0,y,0).applyMatrix4(o.matrixWorld).applyMatrix4(inverse)
    q.y-=1.2
    if(q.distanceTo(tie)<.002)rope++
   }
  }
  if(modelFile!=='simmonsBower.js')return
  if(m!=='bark'&&c!==0x756a52)return
  const local=q=>{
   q.applyMatrix4(o.matrixWorld)
   q.y+=terrain.at(q.x,q.z)-datum
   return q.applyMatrix4(inverse)
  }
  if(c===0x756a52){
   const d=local(new T.Vector3()).distanceTo(tie)
   if(d<.042||d>.053)throw Error('Tie on branch '+d)
   band++
   return
  }
  bark++
  const data=geo.attributes.position
  for(let i=0;i<data.count;i++){
   const {x,y,z}=local(new T.Vector3().fromBufferAttribute(data,i))
   if(!Number.isFinite(x+y+z)||y<.12||y>13.31)throw Error('Yard branch height '+[x,y,z])
   for(let j=0;j<marks.length;j++){
    const [a,b,d]=marks[j]
    if((x-a)**2+(y-b)**2+(z-d)**2<[.21,.21,.08,.08,.056,.016][j]**2)found[j]++
   }
  }
 })
 if(rope!==1||band!==36||bark!==1||found.some(n=>n<7))
  throw Error('Maple, line and binding '+[rope,band,bark,...found])
 if(!meets(...axis(euston,246.039,347.052),.035))throw Error('Missing trunk at the swing')
 console.log('Grafton play yard tree, six branch sections and hanging line')
}
// The tie at the foot of the platform uses both draped and rigid
// coordinates. Test the final positions on both sides of the join.
// The orange marks share the curved bark. Check their centres on the
// actual mesh, with the grade applied as it is in the viewer. Upper
// branches must leave a clear circle for walkers at the foot of the path.
{
 const inv=euston.matrixWorld.clone().invert(),datum=terrain.floor('simmonsRear.js')+1.2
 const target=[
  [245.937,1.136,355.934],[245.991,1.929,355.938],[246.006,2.221,355.979],
  [246.095,1.609,355.75],[245.792,1.69,355.894],[245.735,1.992,355.763],
  [245.714,1.33,355.703],[246.08,.889,355.699]].map(p=>new T.Vector3(...p))
 const arms=[
  [246.268,3.152,354.729,.033],[247.428,3.196,357.488,.044],
  [248.476,4.076,359.274,.04],[245.056,5.256,359.14,.056],
  [244.598,11.773,357.416,.006],[245.035,6.736,361.733,.005],
  [250.616,11.359,357.089,.004],[246.287,11.75,357.994,.006]]
 const ends=arms.map(()=>0),points=target.map(()=>[])
 let bark=0,bricks=0
 root.traverse(o=>{
  const {modelFile,geo,m}=o.userData
  if(!geo)return
  if(modelFile==='simmonsVocationalBase.js'&&geo.userData.stain){
   const stain=geo.userData.stain
   if(!stain.every(c=>c>=.17&&c<=1)||!stain.some(c=>c<.2)||!stain.includes(1))
    throw Error('Exposed and sheltered masonry by the open lights')
   bricks++
  }
  if(modelFile!=='simmonsDotted.js'||m!=='bark')return
  bark++
  const a=geo.attributes.position,stain=geo.userData.stain
  if(!stain.every(c=>c>0&&Number.isFinite(c))||stain.length>3*a.count)throw Error('Invalid bark tint')
  for(let i=0;i<a.count;i++){
   const p=new T.Vector3().fromBufferAttribute(a,i).applyMatrix4(o.matrixWorld)
   p.y+=terrain.at(p.x,p.z)-datum
   const {x,y,z}=p.applyMatrix4(inv)
   if(!Number.isFinite(x+y+z)||y<.115||y>12.1)throw Error('Broken branch on painted maple')
   if(stain[3*i]>1.82){
    for(let k=0;k<target.length;k++)if(target[k].distanceTo(p)<.171)points[k].push(p)
   }
   for(let k=0;k<arms.length;k++){
    const [xx,yy,zz,r]=arms[k]
    if((x-xx)**2+(y-yy)**2+(z-zz)**2<r*r)ends[k]++
   }
  }
 })
 if(bricks!==2||bark!==1||ends.some(n=>n<4))throw Error('Light and bare tips '+[bricks,bark,...ends])
 for(let j=0;j<points.length;j++){
  const a=points[j],p=a.reduce((v,w)=>v.add(w),new T.Vector3()).multiplyScalar(1/a.length)
  if(a.length<92||p.distanceTo(target[j])>.018)throw Error('Mark '+j+' moved or missing '+[a.length,...p.toArray()])
 }
 for(let j=0;j<72;j++){
  const t=j*Math.PI/36,at=d=>axis(euston,245.831+d*Math.cos(t),355.746+d*Math.sin(t))
  if(!meets(...at(.177),.035)||meets(...at(.382),.012))throw Error('Trunk collision size '+t)
  for(const r of [.72,1.08,1.54,2]){
   const [x,z]=at(r)
   if(meets(x,z)||!canVisit(x,z))throw Error('Walk around painted maple '+[j,r,x,z])
  }
 }
 console.log('Eight bark marks, bare tips, 288 walking positions and shadow inside the timber shelter')
}
{
 const inverse=euston.matrixWorld.clone().invert()
 const datum=terrain.floor('simmonsRear.js')+1.2
 const tie=new T.Vector3(245.717,2.656,337.686)
 const marks=[[246.081,2.266,338.393,.265],[245.505,3.079,338.406,.151],
  [...tie.toArray(),.023],[248.959,12.393,338.007,.009],
  [247.996,11.971,338.06,.009],[240.131,5.776,340.325,.015]]
 const found=marks.map(()=>0)
 let band=0,cord=0,bark=0
 root.traverse(o=>{
  const {modelFile,geo,m,c}=o.userData
  if(!geo)return
  if(modelFile==='simmonsPendant.js'&&c===0x695d42){
   const top=new T.Vector3(0,-.5,0).applyMatrix4(o.matrixWorld).applyMatrix4(inverse)
   top.y-=1.2
   if(top.distanceTo(tie)>.002)throw Error('Cord detached from branch '+top.distanceTo(tie))
   cord++
  }
  if(modelFile!=='simmonsFork.js'||(m!=='bark'&&c!==0x695d42))return
  const local=q=>{
   q.applyMatrix4(o.matrixWorld)
   q.y+=terrain.at(q.x,q.z)-datum
   return q.applyMatrix4(inverse)
  }
  if(c===0x695d42){
   const d=local(new T.Vector3()).distanceTo(tie)
   if(d<.019||d>.022)throw Error('Loose binding on maple '+d)
   band++
   return
  }
  bark++
  const data=geo.attributes.position
  for(let i=0;i<data.count;i++){
   const {x,y,z}=local(new T.Vector3().fromBufferAttribute(data,i))
   if(!Number.isFinite(x+y+z)||y<.1||y>13.07)throw Error('Branch near play yard stair '+[x,y,z])
   for(let j=0;j<marks.length;j++){
    const [a,b,d,r]=marks[j]
    if((x-a)**2+(y-b)**2+(z-d)**2<r*r)found[j]++
   }
  }
 })
 if(cord!==1||band!==12||bark!==1||found.some(n=>n<7))
  throw Error('Maple by stair, cord and binding '+[cord,band,bark,...found])
 if(!meets(...axis(euston,246.106,338.387),.035))throw Error('Missing trunk behind stair')
 console.log('Grafton stair maple, near and far forks, pendant and tie')
}
// The pale loops and red rim line up from only one station. Check
// their real separation as well as the contact with the ground.
{
 const local=euston.matrixWorld.clone().invert()
 const datum=terrain.floor('simmonsTub.js')+1.2
 let posts=0,blue=0,red=0,strokes=0
 const rim=[Infinity,-Infinity,Infinity,-Infinity]
 root.traverse(o=>{
  const {modelFile,geo,c}=o.userData
  if(!geo||!['simmonsTub.js','simmonsChalk.js'].includes(modelFile))return
  if(c===0x60503e){
   const foot=new T.Vector3(0,-.5,0).applyMatrix4(o.matrixWorld)
   const ground=terrain.at(foot.x,foot.z)-datum
   foot.applyMatrix4(local)
   if(Math.abs(foot.y-1.2-ground+.047)>.001)throw Error('Timber support above grade '+foot.toArray())
   posts++
   return
  }
  const paint=modelFile==='simmonsChalk.js'
  if(!paint&&![0x924637,0x853427,0x1c3462].includes(c))return
  const data=geo.attributes.position
  let low=Infinity
  for(let i=0;i<data.count;i++){
   const v=new T.Vector3().fromBufferAttribute(data,i).applyMatrix4(o.matrixWorld).applyMatrix4(local)
   v.y-=1.2
   const {x,y,z}=v
   if(!Number.isFinite(x+y+z))throw Error('Invalid point beside yard stair')
   low=Math.min(low,y)
   if(paint){
    if(x<248.44||x>249.98||y<.6||y>2.14||z<321.3459||z>321.3521)
     throw Error('Wall marking off formwork '+v.toArray())
    strokes++
   }else if(c===0x924637){
    const r=Math.hypot(x-248.204,z-337.711)
    rim[0]=Math.min(rim[0],r);rim[1]=Math.max(rim[1],r)
    rim[2]=Math.min(rim[2],y);rim[3]=Math.max(rim[3],y)
   }
  }
  if(c===0x853427||c===0x1c3462){
   if(Math.abs(low-.866)>.001)throw Error('Object off the timber base '+low)
   if(c===0x853427)red++
   else blue++
  }
 })
 if(posts!==9||red!==1||blue!==1||strokes!==183*4||
  [.212,.259,1.762,1.806].some((v,i)=>Math.abs(v-rim[i])>.001))
  throw Error('Grafton boards, rim and wall marks '+[posts,red,blue,strokes,...rim])
 for(const [x,z]of [[247.782,337.865],[248.204,337.711],[250.471,337.94]])
  if(!meets(...axis(euston,x,z),.035))throw Error('Missing low obstruction by timber '+[x,z])
 console.log('Grafton timber supports, red rim, cream end and wall markings')
}
// The sashes must occupy holes through the wall. Compare the depth
// of the first triangle at eye level, the upper and lower lights,
// and the brick or projecting stone immediately alongside them.
{
 const bank='simmonsVocationalBank.js',pier='simmonsVocationalPier.js'
 const west='simmonsVocationalWest.js',lamps='simmonsVocationalLights.js'
 const local=euston.matrixWorld.clone().invert(),checks=[],found=new Set()
 const mat=new T.Matrix4(),point=new T.Vector3(),bounds=new T.Box3()
 const front=(x,y,z,material,file=bank)=>{
  const ray=new T.Ray(new T.Vector3(x,y,348),new T.Vector3(0,0,-1))
  checks.push({ray,depth:348-z,file,material,near:Infinity})
 }
 const side=(z,y,x,material)=>{
  const ray=new T.Ray(new T.Vector3(253,y,z),new T.Vector3(1,0,0))
  checks.push({ray,depth:x-253,file:west,material,near:Infinity})
 }
 for(const u of [257.152,257.809,258.534,259.479,260.284]){
  for(const y of [.936,1.416,1.828,2.2])front(u,y,346.872,'displayGlass')
 }
 for(const u of [256.732,257.394,258.217,259.584,260.256]){
  for(const y of [4.48,5.339,5.826,6.3])front(u,y,346.788,'displayGlass')
 }
 for(const u of [256.754,258.494,260.277]){
  for(const y of [8.371,9.416,10.022,10.488])front(u,y,346.738,'displayGlass')
 }
 for(const u of [256.242,260.98]){
  for(const y of [1.31,3.584,5.841,9.431])front(u,y,346.917,'faceBrick')
 }
 for(const u of [257.72,259.568])front(u,9.512,346.917,'faceBrick')
 front(255.458,11.956,347.0805,'cement',pier)
 front(255.458,5.545,347.028,'cement',pier)
 front(255.458,1.235,347.106,'cement',pier)
 for(const z of [337.31,338.306,339.708,340.642,341.346,342.658,343.109,344.33,345.306]){
  for(const y of [4.456,5.428,5.812,6.286,8.364,9.426,10.034,10.527])side(z,y,253.95,'displayGlass')
 }
 for(const z of [336.174,338.939,343.839,346.34]){
  for(const y of [4.728,8.736,10.145])side(z,y,253.782,'faceBrick')
 }
 // East of the stone pier, a sight line perpendicular to Grafton
 // is no longer quite square to the windows. Solve for the depth at
 // the actual ray, including the 26 mm recess behind the lining.
 const second='simmonsVocationalSecond.js',third='simmonsVocationalThird.js'
 const cooler='simmonsVocationalCooler.js',flood='simmonsVocationalLamp.js'
 const depth=(x,z=0)=>346.917+.0146*(x-261.19)+z*Math.hypot(1,.0146)
 for(const [file,low,middle,high] of [
  [second,[261.982,262.742,263.586,264.579,265.375],[261.809,262.541,263.566,264.766,265.549],[261.856,263.529,265.118]],
  [third,[267.1,267.715,268.609,269.735,270.231],[266.883,267.59,268.53,269.807,270.432],[266.848,268.594,270.272]]
 ]){
  for(const x of low){
   for(const y of [.893,1.307,1.786,2.219])front(x,y,depth(x,-.045),'displayGlass',file)
  }
  for(const x of middle){
   for(const y of [4.297,5.318,5.856,6.312])front(x,y,depth(x,-.134),'displayGlass',file)
  }
  for(const x of high){
   for(const y of [8.751,9.417,9.953,10.373])front(x,y,depth(x,-.179),'displayGlass',file)
  }
  for(const x of file===second?[261.362,266.064]:[266.458,271.23]){
   for(const y of [1.706,3.454,5.546,9.132])front(x,y,depth(x),'faceBrick',file)
  }
 }
 // This line crosses the vertical divider on the last light.
 for(const y of [5.318,5.856,6.312])
  front(270.562,y,depth(270.562,-.1145),'plain',third)
 // A ray through the steel channel and one through the tilted lens.
 front(270.464,8.568,depth(270.464,-.116),'plain',cooler)
 front(266.212,10.651,depth(266.212,.087+.0725/Math.cos(.397)),'lamp',flood)
 let lites=0,discs=0,shades=0,crossWires=0,slats=0
 root.traverse(o=>{
  const {modelFile:file,geo,m,c}=o.userData
  if(!geo||![bank,pier,west,lamps,second,third,cooler,flood].includes(file))return
  found.add(file)
  mat.multiplyMatrices(local,o.matrixWorld)
  const a=geo.attributes.position,ix=geo.index,points=[]
  bounds.makeEmpty()
  for(let i=0;i<a.count;i++){
   const v=new T.Vector3().fromBufferAttribute(a,i).applyMatrix4(mat)
   v.y-=1.2
   if(!Number.isFinite(v.x+v.y+v.z))throw Error('Bad coordinate on '+file)
   points.push(v)
   bounds.expandByPoint(v)
  }
  if(m==='displayGlass')lites++
  if(file===lamps&&c===0xfff9e6){
   const v=bounds.getCenter(new T.Vector3())
   const upper=v.y>4.2
   if(v.distanceTo(upper?new T.Vector3(253.668,4.345,346.782):new T.Vector3(253.661,3.99,346.802))>.004)
    throw Error('Vocational Wing light end '+v.toArray())
   discs++
  }
  if(file===bank&&c===0xb7b9af)shades++
  if(file===cooler&&c===0xc0c1b9)crossWires++
  if((file===second||file===third)&&c===0xb7b9af)slats++
  for(const s of checks){
   if(!s.ray.intersectsBox(bounds))continue
   for(let i=0;i<(ix?ix.count:a.count);i+=3){
    const v=j=>points[ix?ix.getX(i+j):i+j]
    if(s.ray.intersectTriangle(v(0),v(1),v(2),false,point)){
     const t=s.ray.origin.distanceTo(point)
     if(t<s.near){
      s.near=t
      s.hit=file
      s.m=m
     }
    }
   }
  }
 })
 if(found.size!==8||lites!==114||discs!==2||shades<196||slats<295||crossWires!==13)
  throw Error('Check Vocational Wing features '+[...found,lites,discs,shades,slats,crossWires])
 for(const s of checks){
  if(Math.abs(s.depth-s.near)>.002||s.m!==s.material||s.hit!==s.file)
   throw Error('Vocational Wing at '+s.ray.origin.toArray()+' expected '+[s.file,s.material,s.depth]+' hit '+[s.hit,s.m,s.near])
 }
 let steps=0
 for(let i=0;i<=443;i++){
  const x=254.177+.039*i
  if(!meets(...axis(euston,x,346.814),.038))throw Error('Through front wall at '+x)
  for(const z of [347.483,347.72,348.04,348.45]){
   const pt=axis(euston,x,z+Math.max(0,x-261.19)*.0146)
   if(meets(...pt)||!canVisit(...pt))throw Error('Blocked outside Vocational Wing '+[x,z])
   steps++
  }
 }
 for(const x of [254.22,255.434,256.763,258.581,260.921,261.75,262.73,263.581,265.876,266.219,267.377,268.395,269.635,270.632,271.211]){
  let prev
  for(let i=0;i<=234;i++){
   const z=347.473+.051*i+Math.max(0,x-261.19)*.0146,pt=axis(euston,x,z)
   const y=terrain.at(...pt)+localBank(...pt)
   if(meets(...pt)||!canVisit(...pt)||Math.abs(y-prev)>.188)throw Error('Approach to Vocational Wing '+[x,z,y,prev])
   prev=y
   steps++
  }
 }
 console.log('Vocational Wing',lites,'glass planes',shades+slats,'slats',crossWires,'grille wires',checks.length,'rays and',steps,'clear foot positions')
}
// Cross the threshold at three offsets and turn both ways under
// the single pitch. Ray tests use the actual boards in the scene.
{
 const local=euston.matrixWorld.clone().invert()
 const labels=['simmonsCabin.js','simmonsOpenings.js','simmonsLean.js','simmonsLoop.js','simmonsVocationalBase.js']
 const shots=[]
 const look=(x,y,z,dx,dz,distance,clear)=>{
  shots.push({ray:new T.Ray(new T.Vector3(x,y,z),new T.Vector3(dx,0,dz)),distance,clear,hit:false})
 }
 for(const x of [252.703,252.936,253.151]){
  for(const y of [1.355,1.617,1.904])look(x,y,345.91,0,-1,.758,true)
  for(const y of [1.282,1.99,2.36])look(x,y,345.91,0,-1,.758,false)
 }
 for(const x of [252.54,253.28])look(x,1.633,345.91,0,-1,.758,false)
 for(const z of [337.68,338.66,339.73,342.667,343.869,344.87]){
  // A short board projects just beneath the last head.
  for(const y of [1.426,1.815,1.98])look(251.46,y,z,1,0,.652,!(z===344.87&&y===1.98))
  for(const y of [1.247,2.091,2.473])look(251.46,y,z,1,0,.652,false)
 }
 for(const z of [338.18,339.19,343.448,344.332])look(251.46,1.66,z,1,0,.694,false)
 for(const z of [340.666,341.34,341.961])for(const y of [.37,1.032,1.932,2.31])
  look(251.35,y,z,1,0,1.52,true)
 const mat=new T.Matrix4(),point=new T.Vector3(),bounds=new T.Box3(),p=new T.Vector3()
 const seen=new Set()
 let tabs=0
 root.traverse(o=>{
  const {modelFile,geo,m}=o.userData
  if(!geo||!labels.includes(modelFile))return
  seen.add(modelFile)
  mat.multiplyMatrices(local,o.matrixWorld)
  const a=geo.attributes.position,ix=geo.index,points=[]
  bounds.makeEmpty()
  for(let j=0;j<a.count;j++){
   const v=new T.Vector3().fromBufferAttribute(a,j).applyMatrix4(mat)
   v.y-=1.2
   if(!Number.isFinite(v.x+v.y+v.z))throw Error('Invalid point at play yard '+modelFile)
   bounds.expandByPoint(v)
   points.push(v)
  }
  if(modelFile==='simmonsLean.js'&&m==='roof'&&a.count===4&&bounds.max.x-bounds.min.x>.091&&bounds.max.x-bounds.min.x<.16&&bounds.max.z-bounds.min.z>.05){
   for(const {x,y,z} of points){
    const w=345.374-z,t=2.943+w*.0007+(x-251.446-w*.029)*.325
    if(y-t>.002||t-y>.013)throw Error('Shingle lifted at '+[x,y,z])
   }
   tabs++
  }
  if(bounds.min.y>2.48) return
  for(const s of shots){
   if(s.hit||!s.ray.intersectsBox(bounds))continue
   for(let i=0;i<(ix?ix.count:a.count);i+=3){
    const v=j=>points[ix?ix.getX(i+j):i+j]
    if(s.ray.intersectTriangle(v(0),v(1),v(2),false,point)&&s.ray.origin.distanceTo(point)<s.distance){
     s.hit=true
     break
    }
   }
  }
 })
 if(seen.size!==labels.length||tabs!==18*27)throw Error('Cabin and shingle groups '+[...seen,tabs])
 for(const {ray,hit,clear}of shots)if(hit===clear)throw Error('Cabin ray '+ray.origin.toArray()+' hit '+hit)
 let checks=0
 function step(x,z){
  const pos=axis(euston,x,z)
  if(!canVisit(...pos)||meets(...pos))throw Error('Cabin walk blocked '+[x,z])
  checks++
 }
 for(const z of [340.666,341.34,341.961])for(let i=0;i<=62;i++)step(250.071+i*.05,z)
 for(const x of [252.568,252.911,253.076])for(let i=0;i<=148;i++)step(x,337.513+i*(344.875-337.513)/148)
 for(const [x,z]of [[252.094,338.174],[251.886,344.894],[252.933,345.329],[252.634,337.1],[253.46,337.537],[253.879,341.326]])
  if(!meets(...axis(euston,x,z),.04))throw Error('Missing cabin wall '+[x,z])
 console.log('Timber addition',tabs,'shingles',shots.length,'rays through boards and openings',checks,'walking positions')
}
// Take the ground contacts from the actual posts, count the deck
// seams, then cross the footpath outside the fence in both directions.
{
 const local=euston.matrixWorld.clone().invert()
 const datum=terrain.floor('simmonsDeck.js')+1.2
 let posts=0,boards=0,ramp=0,stair=0,arcs=0,fastening=0
 const contacts=[
  [245.645,339.961],[245.565,341.666],[245.492,343.236],[245.384,344.604],[245.408,346.172],
  [247.072,340.108],[246.943,341.63],[246.875,344.46],[246.983,346.296]
 ]
 root.traverse(o=>{
  const {modelFile,geo,m}=o.userData
  if(!geo||!['simmonsDeck.js','simmonsApproach.js','simmonsHoop.js'].includes(modelFile))return
  const transform=o.matrixWorld
  const pos=(x=0,y=0,z=0)=>new T.Vector3(x,y,z).applyMatrix4(transform)
  const inFrame=p=>p.applyMatrix4(local).sub(new T.Vector3(0,1.2,0))
  const {x:w,y:h,z:d}=o.scale
  if(modelFile==='simmonsDeck.js'){
   if(w===.132&&h>2){
    const base=pos(0,-.5),drop=terrain.at(base.x,base.z)-datum+1.2-base.y
    if(!meets(base.x,base.z,.031)||Math.abs(drop-.08)>.001)throw Error('Play deck bearing '+[posts,drop])
    const {x,z}=inFrame(base)
    if(!contacts.some(([u,v])=>Math.hypot(x-u,z-v)<.003))throw Error('Timber contact '+[x,z])
    posts++
   }
   if(m==='wood'&&h===1&&w===1){
    const a=geo.attributes.position
    for(let j=0;j<a.count;j++){
     const point=inFrame(new T.Vector3().fromBufferAttribute(a,j).applyMatrix4(transform))
     if(Math.abs(Math.abs(point.y-1.666)-.02)>.0001)throw Error('Unequal deck level')
    }
    boards++
   }
  }else if(modelFile==='simmonsApproach.js'){
   if(h===.04&&d===1.904){
    const high=pos(-.5,.5),low=pos(.5,.5)
    const slope=(high.y-low.y)/Math.hypot(low.x-high.x,low.z-high.z)
    if(Math.abs(slope-1.562)>.0001||!meets(low.x,low.z,.04))throw Error('Ramp pitch or footprint')
    ramp++
   }
   if(h===.048&&w>1.3)stair++
   if(w===.166&&h===.013){
    const p=inFrame(pos())
    if(p.distanceTo(new T.Vector3(247.158,1.535,344.77))>.016)throw Error('Ramp fitting '+p.toArray())
    fastening++
   }
  }else if(w===.0115||w===.019){
   const p=inFrame(pos(0,-.5))
   const r=w===.0115?p.distanceTo(new T.Vector3(246.763,2.82,338.44)):Math.hypot(p.x-246.79,p.z-338.466)
   if(Math.abs(r-(w===.0115?.325:.2415))>.0001)throw Error('Hoop radius '+r)
   arcs++
  }
 })
 if(posts!==9||boards!==45||ramp!==10||stair!==7||fastening!==1||arcs!==96)
  throw Error('Deck detail '+[posts,boards,ramp,stair,fastening,arcs])
 for(let i=0;i<=48;i++){
  const z=337.4+i*.222
  for(const u of [242.19,243.37]){
   if(meets(...axis(euston,u,z),.286))throw Error('Outside the deck '+[u,z])
  }
 }
 console.log('Play deck, nine uprights, 45 boards, stairs, ramp and both rings')
}
// Check every span of the timber fence in the navigator, including
// the two doglegs on the college side. Look through the cut geometry
// at plank height. An uncut backing panel would close all these bores.
{
 const runs=[
  [[244.369,321.379],[244.355,324.03],[244.306,326.825],[244.22,328.571],
   [244.277,330.93],[244.043,334.234],[244.025,336.695],[244.226,338.69],
   [244.243,341.38],[244.21,343.76],[244.153,346.356],[244.099,348.871],
   [244.058,350.476],[244.027,352.582]],
  [[244.027,352.582],[247.62,352.661],[249.443,352.702],[251.562,352.736],[253.509,352.694]],
  [[253.509,352.694],[253.685,350.726],[253.765,348.804],[253.716,346.951]]
 ]
 let count=0
 for(const samples of runs)for(let j=1;j<samples.length;j++){
  const [x,z]=samples[j-1],[u,v]=samples[j]
  const steps=Math.ceil(Math.hypot(x-u,z-v)/.049)
  for(let i=0;i<=steps;i++){
   const a=x+(u-x)*i/steps,b=z+(v-z)*i/steps
   if(!meets(...axis(euston,a,b),.015))throw Error('Gap in timber barrier '+[a,b])
   count++
  }
 }
 // The wall corner is at (243.524,321.329). Straddle the contact
 // circle on a diagonal line, then check the flat face as well.
 for(const [x,z,blocked] of [[243.354,321.61,false],[243.364,321.602,true],
  [243.73,321.654,false],[243.73,321.648,true]])
  if(meets(...axis(euston,x,z))!==blocked)throw Error('Entrance corner '+[x,z])
 for(let z=321.61;z<358.86;z+=.061){
  const spot=axis(euston,terrain.lowerAxis(z)+terrain.lowerWidth(z)-.132,z)
  if(!canVisit(...spot)||meets(...spot))throw Error('Boards block the path '+z)
 }
 for(let x=242.68;x<253.562;x+=.047){
  const spot=axis(euston,x,353.36)
  if(!canVisit(...spot)||meets(...spot))throw Error('Blocked verge outside yard '+x)
 }
 const pick=[],cuts=[],mat=new T.MeshBasicMaterial({side:T.DoubleSide})
 let cards=0
 root.traverse(o=>{
  if(o.userData.modelFile==='simmonsNotices.js'&&o.isMesh)cards++
  if(o.userData.modelFile!=='simmonsBoards.js'||!o.userData.geo)return
  const geo=o.userData.geo,mesh=new T.Mesh(geo,mat)
  mesh.matrixWorld.copy(o.matrixWorld)
  pick.push(mesh)
  if(geo.type==='ExtrudeGeometry')cuts.push(mesh)
 })
 if(cuts.length!==27||cards!==11)throw Error('Fence detail count '+[cuts.length,cards])
 for(const mesh of cuts){
  const a=mesh.geometry.parameters.shapes.holes[0].curves[0]
  const centre=new T.Vector3(a.aX,a.aY,.5).applyMatrix4(mesh.matrixWorld)
  const back=new T.Vector3(0,0,-1).transformDirection(mesh.matrixWorld)
  const ray=new T.Raycaster(centre.clone().addScaledVector(back,-.205),back,0,.41)
  if(ray.intersectObjects(pick,false).length)throw Error('Covered hole at '+centre.toArray())
  ray.ray.origin.y+=.037
  if(!ray.intersectObject(mesh,false).length)throw Error('Missing plank at '+centre.toArray())
 }
 mat.dispose()
 console.log('Play yard, 11 cards, 27 open bores, clear outer paths and',count,'contacts')
}

// Stay inside the concrete, from the narrow slabs above the grate
// across the crest to both leaves of the recessed door. Test actual
// foot height at the shoulder where the landing suddenly widens.
for(const lateral of [-.81,-.446,0,.446,.81]){
 let last,peak=-Infinity,dip=Infinity
 for(let z=359.54;z>=320.973;z-=.023){
  const u=terrain.lowerAxis(z)+lateral
  const pt=axis(euston,u,z)
  const y=terrain.at(...pt)+Math.max(.094,localBank(...pt))-terrain.floor('simmonsLower.js')-1.2
  if(!canVisit(...pt)||meets(...pt)||Math.abs(y-last)>.069)
   throw Error('West Wing lower approach '+[u,z,y,last])
  if(z<=358.948&&Math.abs(y-terrain.lowerWalk(u,z))>.001)
   throw Error('West Wing lower walk height '+[u,z,y])
  peak=Math.max(peak,y)
  dip=Math.min(dip,y)
  last=y
 }
 if(peak<.735||dip>-.297||Math.abs(last+.172)>.018)
  throw Error('West Wing lower profile '+[lateral,peak,dip,last])
}
// Grafton steps into West Wing. Climb the two flights (10 + 4) and
// the three risers at the doorway on both sides of the middle rail.
for(let dx of [-.858,-.522,.522,.858]){
 let risers=0,last
 for(let z=358.37;z>=346.073;z-=.018){
  // Turn in toward the glazed leaf before entering the narrower reveal.
  const turn=Math.min(1,Math.max(0,(z-347.05)/2.07))
  const pt=axis(euston,203.098+dx*turn+Math.sign(dx)*.329*(1-turn),z)
  const height=terrain.at(...pt)+Math.max(.094,localBank(...pt))
  const delta=height-last
  if(!canVisit(...pt)||meets(...pt)||Math.abs(delta)>.203||delta<-.031)
   throw Error('West Wing steps '+[dx,z,height,last])
  if(delta>.121)risers++
  last=height
 }
 if(risers!==17||Math.abs(last-terrain.floor('simmonsGrafton.js')-5.858)>.012)
  throw Error('West Wing landing '+[dx,risers,last])
}
for(let x of [201.756,203.098,204.44])for(let z of [352.105,354.19,356.954]){
 if(!meets(...axis(euston,x,z)))throw Error('Missing West Wing handrail '+[x,z])
}
for(let [x,z] of [[203.098,345.573],[210.214,347.215],[205.914,346.6],[182.84,340.68],[223.318,340.31],[188.63,335.51]])
 if(!meets(...axis(euston,x,z)))throw Error('Missing West Wing wall '+[x,z])
// Climb all six treads to the Grafton landing. Allow no car
// surface between the railings or across the narrow shelter pad.
for(const offset of [-.81,0,.81]){
 let previous=.094,risers=0
 for(let i=0;i<94;i++){
  const z=4.14-.04*i,pt=axis(euston,314.492+offset-.0273*z,349.609+z+.0273*offset)
  const height=Math.max(.094,localBank(...pt))
  if(!canVisit(...pt)||meets(...pt)||surfaceAt(...pt)||Math.abs(height-previous)>.181)
   throw Error('Grafton steps '+[offset,z,height])
  if(height-previous>.13)risers++
  previous=height
 }
 if(risers!==6||previous<1.05)throw Error('Grafton stair profile '+[risers,previous])
}
for(let x of [336.462,337.521])for(let z=353.24;z<356.751;z+=.052){
 const pt=axis(euston,x,z)
 if(!canVisit(...pt)||meets(...pt)||surfaceAt(...pt))throw Error('Bus shelter opening '+[x,z])
}
for(let [x,z] of [[313.074,351.35],[315.794,351.416],[336.013,353.998],[338.177,353.99],[321.55,351.88]]){
 if(!meets(...axis(euston,x,z)))throw Error('Missing railing, shelter or lamp at '+[x,z])
}
// Both routes share the two loops at the crossing and the opening
// beside the WELCOME post. Continue around the last patch of lawn.
{
 const paths=[[[308.16,255.5],[308.16,260.3],[307.62,269.52],[307.62,282.52],
   [308.13,293.6],[308.13,296.92],[314.403,296.92],[314.403,297.838]],
  [[307.62,280.061],[291.447,280.061]]]
 for(const path of paths)for(let j=1;j<path.length;j++){
  const [x,z]=path[j-1],[u,t]=path[j],d=Math.hypot(x-u,z-t)
  for(let i=0;i<=d;i+=.06)for(let side of [-.208,0,.208]){
   const pos=axis(euston,x+((u-x)*i+(z-t)*side)/d,z+((t-z)*i+(u-x)*side)/d)
   if(!canVisit(...pos)||meets(...pos))throw Error('Blocked campus walk '+[x,z,i,side])
   if(z>260&&surfaceAt(...pos))throw Error('Car surface inside the pedestrian mall')
  }
 }
 for(const [x,z] of [[308.85,274.284],[313.612,276.407],[304.087,276.284],
  [312.443,287.717],[313.086,264.555],[315.377,284.356],[312.797,266.20],
  [314.442,298.673],[311.87,331.67],[311.712,349.36],[307.349,259.05],[309,259.05]]){
  if(!meets(...axis(euston,x,z)))throw Error('Missing campus obstacle '+[x,z])
 }
}
// Check the route between the hydrant and the retaining course up
// to the science entrance. The side door is level with the path.
{
 let prev
 const route=[[314.08,256.59],[317.61,256.445],[320.247,256.493],[322.568,257.775],
  [324.313,259.484],[325.481,261.379],[326.446,263.457],[327.535,265.902],
  [328.611,268.51],[329.798,270.803],[331.711,272.092],[333.615,273.026],
  [335.146,274.08],[333.615,273.026],[330.36,272.613],[329.372,273.16],
  [325.114,276.818],[324.08,278.113],[324.08,284.96]]
 for(let j=1;j<route.length;j++){
  const [x,z]=route[j-1],[u,v]=route[j],length=Math.hypot(u-x,v-z)
  for(let i=0;i<=length;i+=.05){
   const pos=axis(euston,x+(u-x)*i/length,z+(v-z)*i/length)
   const y=localBank(...pos)
   if(i&&Math.abs(y-prev)>.105)throw Error('Jump at science walk '+[j,i,y,prev])
   prev=y
   if(!canVisit(...pos)||meets(...pos))throw Error('Blocked upper science walk '+[j,i])
  }
 }
 for(let [x,z] of [[327.26,256.668],[323.47,256.11],[330.414,273.813],[326.884,276.653]]){
  if(!meets(...axis(euston,x,z)))throw Error('Missing fixture above Kent '+x)
 }
}
// The walk continues through the gap but this asphalt can only
// carry a full-size vehicle on the service side of the two hoops.
for(let z=296.82;z<=311.23;z+=.047){
 const pos=axis(euston,308.288+.557*Math.max(0,Math.min(1,(z-300.24)/2.52)),z)
 if(!canVisit(...pos)||meets(...pos))throw Error('Service walk blocked at '+z)
}
for(const [x,z] of [[307.51,299.28],[309.14,299.42],[299.384,281.954],
 [295.522,282.149],[300.657,287.025],[318.55,292.11],[325.77,292.7],[329.34,293.934]]){
 if(!meets(...axis(euston,x,z)))throw Error('Missing campus fixture '+[x,z])
}
for(let z=301.51;z<345.07;z+=.12){
 const shift=(z-299.498)*Math.tan(.029)
 for(let x of [304.88,305.154,305.419]){
  if(!surfaceAt(...axis(euston,x-shift,z)))throw Error('Missing service pavement at '+z)
  for(let bearing of [.029,Math.PI+.029])checkDrive('Campus service lane',x-shift,z,bearing)
 }
 if(z>311.42)for(let x of [305.86,307.08,308.57])checkDrive('Campus service apron',x-shift,z,.029)
}
// Cross the old edge of the service lane, turn in front of the
// loading door and return along the other side of the flatbed.
for(let z=313.182;z<=318.08;z+=.18){
 for(let x=296.89;x<306.77;x+=.125){
  if(!surfaceAt(...axis(euston,x,z)))throw Error('Gap in garage apron '+[x,z])
  checkDrive('Across the garage apron',x,z,Math.PI/2)
 }
}
for(let r of [4.316,4.575,4.836])for(let i=0;i<=144;i++){
 const a=i*Math.PI/144
 const x=302.063+r*Math.cos(a),z=312.481+r*Math.sin(a)
 for(let h of [a,Math.PI+a])checkDrive('Around the campus flatbed',x,z,h)
}
// A narrow steel tongue projects beyond the deck. Test the two
// slivers of usable pavement alongside the jack and the rolls.
for(let z=310.22;z<=312.88;z+=.066){
 for(let x of [303.641,303.769,303.955,304.205,304.386])checkDrive('Past the jack',x,z,0)
}
for(let z=312.147;z<=316.147;z+=.08){
 for(let x of [297.317,297.629,297.817,299.275,299.381])checkDrive('Inside the tow frame turn',x,z,0)
}
// Test the narrow end separately from the body of the trailer. A
// rectangular extension would close two strips of open pavement.
{
 const [X,Z]=axis(euston,301.55,311.245)
 const nearby=all.filter(q=>Math.hypot(q.x-X,q.z-Z)<q.a+q.b+8)
 let clear=0,blocked=0
 for(let i=0;i<60;i++)for(let j=0;j<=72;j++){
  const yaw=i*Math.PI/30-euston.rotation.y
  const [x,z]=axis(euston,299.495+j*.057,313.023+.692*Math.sin(i*.713))
  const car={x,z,ca:Math.cos(yaw),sa:-Math.sin(yaw)}
  const open=!nearby.some(q=>driverOverlap(car,q))
  if(vehicleClear(x,z,yaw,false)!==open)throw Error('Trailer tongue clearance '+[i,j])
  if(open)clear++
  else blocked++
 }
 console.log('Tow frame',clear,'clear',blocked,'contacts')
 if(!clear||!blocked)throw Error('Missing tow frame sweep')
}
checkDrive('Garage door jamb',294.36,316,Math.PI/2,false)
checkDrive('Flatbed axle',301.396,307.45,-.028,false)
checkDrive('Hitch',301.54,313.774,0,false)
for(let x of [300.56,302.56])checkDrive('Beside hitch',x,313.591,0)
checkDrive('Turf roll',298.964,307.811,0,false)
checkDrive('Condenser plinth',295.486,305.5,0,false)
checkDrive('Paving slabs',295.711,310.258,0,false)
for(let z of [295.038,296.362]){
 if(!meets(...axis(euston,300.138,z)))throw Error('Missing stack beside apron')
}
// Drive continuously off the through lane into the full recess, then
// approach both sets of markings. Include both steering directions
// near every dividing stripe and a complete circle under power.
for(let z=322.018;z<=333.522;z+=.19){
 for(let x=286.394;x<=305.91;x+=.141){
  const pos=axis(euston,x,z)
  if(!surfaceAt(...pos)||!canVisit(...pos))throw Error('Learning court gap '+[x,z])
  checkDrive('Across the pickup court',x,z,Math.PI/2)
 }
}
for(let x of [288.498,291.229,293.931,287.941,290.834,294.396]){
 for(let z=321.279;z<=333.826;z+=.143){
  for(let a of [-.137,0,.137])for(let h of [a,Math.PI+a])checkDrive('Parking bay',x,z,h)
 }
}
for(let r of [4.117,4.473,4.822])for(let j=0;j<288;j++){
 const a=j*Math.PI/144
 for(let h of [a,Math.PI+a])checkDrive('Turn in the pickup court',294.72+r*Math.cos(a),327.461+r*Math.sin(a),h)
}
for(let z=336.296;z<344.48;z+=.121){
 for(let x of [300.294,301.396,302.658,303.883])checkDrive('Along the pickup lawn',x,z,0)
}
for(let [x,z] of [[294.034,318.702],[289.177,336.462],[283.722,331.138],[294.221,340.61],[297.166,345.62]]){
 if(!meets(...axis(euston,x,z)))throw Error('Missing learning court wall at '+[x,z])
 checkDrive('Early Learning wall',x,z,0,false)
}
checkDrive('Campus service vehicle',307.05,306.25,.029,false)
checkDrive('Campus service hoops',308.29,300.61,.029,false)
for(let z=303;z<327;z+=.12)checkDrive('Service lane at concrete edge',308.941-(z-299.498)*Math.tan(.029),z,.029)
checkDrive('Kent bollards',306.601,259.05,0,false)
for(let x=275;x<=287.5;x+=.25)checkDrive('Garage apron',x,216.63,Math.PI/2)
for(let x of [276.2,285.14,291.53])checkDrive('Garage wall',x,212.61,0,false)
for(let [x,end] of [[184.03,234.6],[281.71,215],[243.84,224],[221.26,224.7]]){
 for(let offset of [-.45,0,.45]){
  for(let z=242;z>=end;z-=.25)checkDrive('North Kent driveway',x+offset,z,0)
  for(let j=0;j<=48;j++){
   const a=j*Math.PI/96
   checkDrive('North Kent turn',x+offset-5+5*Math.sin(a),242+5*Math.cos(a),Math.PI/2-a)
  }
 }
}
for(let x of [290.12,286.86,269,256.74,249.75,242.76,232.49,218.53,211.69,207.81,203.22,198.54]){
 for(let z=248;z<=255.53;z+=.16)checkDrive('Kent diagonal bay',x+(z-257)*.84,z,Math.PI-.698)
}
for(let [x,z] of [[262.7,254.76],[224.84,254.19],[278.84,254.53],[204.11,242.45]])checkDrive('Kent occupied',x,z,0,false)
checkDrive('Montgomery Hall',325,201,0,false)
checkDrive("Brick return at 281",225.18,223.53,0,false)
// From the Kent sidewalk above the SUV, up the return ramp and across
// its narrow turning landing to the door. Check both sides of centre.
function kentWalk(x,z,lo=0,hi=.8){
 const pt=axis(euston,x,z),h=localBank(...pt)
 if(!canVisit(...pt)||meets(...pt)||h<lo||h>hi){
  console.error('Kent walk obstruction or wrong height',x,z,h,canVisit(...pt),meets(...pt))
  bad++
 }
}
for(let dx of [-.14,0,.14]){
 for(let z=239.97;z>235.6;z-=.06)kentWalk(202.216+dx,z)
 for(let x=202.194;x<207.648;x+=.06){
  kentWalk(x,235.61+dx,.11,.64)
  kentWalk(x,233.017+dx,.22,.75)
 }
 for(let z=233;z<235.65;z+=.06)kentWalk(207.619+dx,z,.174,.674)
 for(let z=231.53;z<235.61;z+=.06)kentWalk(202.028+dx,z)
 for(let z=231.61;z<=239.89;z+=.06)kentWalk(213.737+dx,z)
 for(let z=232.91;z<=239.87;z+=.06)kentWalk(189.715+dx,z)
 for(let z=236.14;z<=239.87;z+=.06)kentWalk(197.904+dx,z)
 for(let x=197.9;x<202.19;x+=.06)kentWalk(x,236.126-(x-198)*.112+dx)
}
for(let [x,z] of [[199.125,234.93],[208.194,235],[213.013,237.48],[204.11,242.45]]){
 if(!meets(...axis(euston,x,z)))throw Error('Missing Kent barrier '+[x,z])
}
for(let i=0;i<=50;i++){
 const a=i*Math.PI/100
 checkDrive('Cumberland to Kent',313.5-5.5*Math.cos(a),242.4+5.5*Math.sin(a),Math.PI-a)
}
// Faded asphalt was originally missing from the pavement raster.
// The garage at 48 Summer has a cracked strip, a grass seam and a
// smoother strip. Both approaches must carry a car all the way up.
for(let x of [108.218,111.301]){
 for(let z=3.4;z<11.78;z+=.12){
  if(!surfaceAt(...axis(summer,x,z))){
   console.error('Missing Summer Street pavement',x,z)
   bad++
  }
  for(let offset of [-.31,0,.31])checkDrive('Summer garage strip',x+offset,z,Math.PI,true,summer)
 }
 checkDrive('Summer garage door',x,13.624,Math.PI,false,summer)
}
for(let [x,z] of [[109.441,6.5],[109.441,8],[104.19,7],[101.4,5.7]]){
 if(surfaceAt(...axis(summer,x,z)))throw Error('Drove on unpaved lawn '+[x,z])
}
for(let z=-11;z>=-54;z-=.25)checkDrive('Dairy Queen aisle',-55.33,z,0,true,university)
for(let z=-34;z>=-60;z-=.25)checkDrive('Royal Bank lot',-224,z,0,true,university)
for(let x=168;x<180;x+=.25)checkDrive('Auto Electric apron',x,20.97,Math.PI/2,true,eden)
checkDrive('Weymouth parking',169,74,0)
checkDrive('College fence',250.5,90,0,false)
checkDrive('Beyond the district',1000,800,0,false)
console.log(access,'apron, aisle, turn and boundary checks')
const steering=steeringTest(content('wheelman'),{vehicleClear,nearestSegment,followLane,pavingHeight,terrain,routes,designs,startOffset},
 process.argv.includes('--turn-rates')?[20,30,60]:[30])
bad+=turns(routes,vehicleClear,process.argv.includes('--turns'),steering.check)
console.log(steering.count(),'constant-speed and',steering.held(),'held-throttle turns with early, normal and late steering')
if(process.argv.includes('--bounds')){
 const envelopes=parcels.filter(a=>a.a>2.11&&a.b>2.11)
 for(let [i,a] of envelopes.entries())for(let b of envelopes.slice(i+1)){
  if(penetration(a,b)>.63)console.log('adjacent footprints',desc(a),desc(b))
 }
}
console.log(count,'drive checks',parking.length,'parked vehicles, including',inside,'inside service bays',parcels.length,'parcel rectangles',bad,'issues')
if(bad)process.exitCode=1
if(process.argv.includes('--pavement'))pavement({paving,cellSize,pitchCells,meets,onPaving,surfaceAt,obstacles,nearestSegment,followLane,routes})
