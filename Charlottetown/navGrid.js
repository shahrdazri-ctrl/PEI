// Coarse spatial index for the navigator and collisions. It uses the mesh transforms.
// Street View points and the reconstructed road centre remain separate.
// A deck, unlike a wall, carries pedestrians but excludes vehicles.
const walkDeck=5
const parcels=[],obstacles=new Map(),footways=[],cellSize=8
function gridKey(x,z){return Math.floor(x/cellSize)*20000+Math.floor(z/cellSize)}
function recordParcel(owner,x,z,w,d,building=true,kind=0,openings=null){
 let q=owner.localToWorld(v(x,0,z)),m=owner.matrixWorld.elements
 let ca=m[0],sa=-m[2],g=Math.hypot(ca,sa),h=Math.hypot(m[8],m[10])
 let a=w*g*.5,b=d*h*.5
 ca/=g;sa/=g
 let item={x:q.x,z:q.z,a,b,ca,sa,kind,openings}
 if(building)parcels.push(item)
 if(kind===4)return
 let dx=a*Math.abs(ca)+b*Math.abs(sa)+1.2,dz=a*Math.abs(sa)+b*Math.abs(ca)+1.2
 for(let i=Math.floor((q.x-dx)/cellSize);i<=Math.floor((q.x+dx)/cellSize);i++){
  for(let j=Math.floor((q.z-dz)/cellSize);j<=Math.floor((q.z+dz)/cellSize);j++){
   let k=i*20000+j
   if(!obstacles.has(k))obstacles.set(k,[])
   obstacles.get(k).push(item)
  }
 }
}
// Project the actual lane, parking, apron and driveway triangles into
// sparse 8 m tiles before batching. Each 20 cm sample stores millimetres
// above a local -1 m datum. Zero means there is no pavement here.
const paving=new Map(),pitchCells=5,tileWidth=cellSize*pitchCells
function surfaceTile(i,j){
 return Math.floor(i/tileWidth)*20000+Math.floor(j/tileWidth)
}
function surfaceIndex(i,j){
 return (j-Math.floor(j/tileWidth)*tileWidth)*tileWidth+i-Math.floor(i/tileWidth)*tileWidth
}
function surfaceAt(x,z){
 const i=Math.floor(x*pitchCells),j=Math.floor(z*pitchCells)
 return paving.get(surfaceTile(i,j))?.[surfaceIndex(i,j)]||0
}
function capturePaving(o,geo,m){
 if(o.userData.paved===false)return
 if(o.userData.driveways)return captureDriveway(o,geo)
 // 'washed' is the lighter asphalt used in shopping centre lots.
 // Wide, low concrete aprons also carry cars. Exclude raised promenade
 // slabs, narrow paths and the brick walk at the Royal Bank.
 if(m==='cement'&&geo.type==='PlaneGeometry'){
  const size=geo.parameters
  const width=Math.abs(size.width*o.scale.x),depth=Math.abs(size.height*o.scale.y)
  if(Math.min(width,depth)<2.38||width*depth<11||o.matrixWorld.elements[13]>.082)return
 }else if(m!=='road'&&m!=='lot'&&m!=='washed'&&m!=='lane'&&m!=='yard')return
 // A strip built only for a driveway can have grass between the tyre
 // tracks. Retain the whole footprint for parking and starting the car.
 const pos=geo.attributes.position,idx=geo.index?.array,fields=m==='yard'&&o.userData.paved!==true&&geo.attributes.fields
 const a=v(),b=v(),c=v()
 for(let n=0;n<(idx?idx.length:pos.count);n+=3){
  const i=idx?idx[n]:n,j=idx?idx[n+1]:n+1,k=idx?idx[n+2]:n+2
  // yardShader mixes gravel (red) and tarmac (green) independently.
  // Keep the existing gravel coverage. Sample the smooth asphalt layer
  // at each cell centre, including strips with no gravel underneath.
  const checkAsphalt=fields&&fields.getX(i)+fields.getX(j)+fields.getX(k)<1.5
  const ta=checkAsphalt?fields.getY(i):0,tb=checkAsphalt?fields.getY(j):0,tc=checkAsphalt?fields.getY(k):0
  if(checkAsphalt&&Math.max(ta,tb,tc)<.571)continue
  a.fromBufferAttribute(pos,i).applyMatrix4(o.matrixWorld)
  b.fromBufferAttribute(pos,j).applyMatrix4(o.matrixWorld)
  c.fromBufferAttribute(pos,k).applyMatrix4(o.matrixWorld)
  paveTriangle(a,b,c,checkAsphalt,ta,tb,tc)
 }
}
// At an entrance include the lowered part of the walk in the same
// height grid as the asphalt. Clip along local X before transforming.
// Points 0 and 3 of the top face are at the curb. 1 and 2 are uphill.
function captureDriveway(o,geo){
 const pos=geo.attributes.position,left=pos.getX(0),width=pos.getX(3)-left
 function at(x,i,j){
  const q=v().fromBufferAttribute(pos,i)
  q.lerp(v().fromBufferAttribute(pos,j),(x-left)/width)
  return q.applyMatrix4(o.matrixWorld)
 }
 for(const [l,r] of o.userData.driveways){
  const a=at(l,0,3),b=at(l,1,2),c=at(r,1,2),d=at(r,0,3)
  paveTriangle(a,b,c)
  paveTriangle(a,c,d)
 }
}
function paveTriangle(a,b,c,checkAsphalt=false,ta=0,tb=0,tc=0){
 if(Math.max(a.y,b.y,c.y)>2.5||Math.min(a.y,b.y,c.y)<-.65)return
 const u=b.x-a.x,w=b.z-a.z,r=c.x-a.x,s=c.z-a.z,d=u*s-w*r
 // Discard near-vertical faces, gravel flecks and small repair decals.
 if(Math.abs(d)<.003||Math.hypot(w*(c.y-a.y)-s*(b.y-a.y),u*(c.y-a.y)-r*(b.y-a.y))>.62*Math.abs(d))return
 const x0=Math.ceil(Math.min(a.x,b.x,c.x)*pitchCells-.5),x1=Math.floor(Math.max(a.x,b.x,c.x)*pitchCells-.5)
 const z0=Math.ceil(Math.min(a.z,b.z,c.z)*pitchCells-.5),z1=Math.floor(Math.max(a.z,b.z,c.z)*pitchCells-.5)
 for(let j=z0;j<=z1;j++)for(let i=x0;i<=x1;i++){
  const dx=(i+.5)/pitchCells-a.x,dz=(j+.5)/pitchCells-a.z
  const f=(dx*s-dz*r)/d,g=(dz*u-dx*w)/d
  if(f< -1e-6||g< -1e-6||f+g>1.000001)continue
  if(checkAsphalt&&ta*(1-f-g)+tb*f+tc*g<.571)continue
  const key=surfaceTile(i,j),index=surfaceIndex(i,j)
  let tile=paving.get(key)
  if(!tile)paving.set(key,tile=new Uint16Array(tileWidth*tileWidth))
  tile[index]=Math.max(tile[index],Math.round(1000*(1+a.y+f*(b.y-a.y)+g*(c.y-a.y))))
 }
}
// Allow the body to overhang a curb and cross a sidewalk at a driveway.
// The geometry tests for parked cars, gates, buildings and poles still apply.
function onPaving(x,z){
 if(surfaceAt(x,z))return true
 for(let i=0;i<12;i++){
  const angle=i*pi/6
  if(surfaceAt(x+Math.sin(angle)*1.04,z+Math.cos(angle)*1.04))return true
 }
 return false
}
function pavingHeight(x,z){
 const hit=surfaceAt(x,z)
 if(hit)return hit*.001-1
 let sum=0,count=0
 for(let i=0;i<8;i++){
  const a=i*pi/4,n=surfaceAt(x+Math.sin(a)*1.04,z+Math.cos(a)*1.04)
  if(n){sum+=n;count++}
 }
 return count?sum*.001/count-1:localBank(x,z)
}
function captureDistrict(){
 root.updateMatrixWorld()
 root.traverse(o=>{
  let {geo,m}=o.userData
  if(!geo)return
  capturePaving(o,geo,m)
  let e=o.matrixWorld.elements
  if(geo.type==='BoxGeometry'&&e[5]>1.76&&(e[13]<e[5]*.5+1.2||localBank(e[12],e[14])>e[13]-e[5]*.5-1.2)&&e[13]>1.01&&Math.hypot(e[0],e[2])>2.01&&Math.hypot(e[8],e[10])>1.86&&m!=='carproxy')recordParcel(o,0,0,1,1)
  else if(geo===cyl&&e[5]>2.1&&e[13]<e[5]*.5+.27&&Math.hypot(e[0],e[2])>.067)recordParcel(o,0,0,1.8,1.8,false,2)
 })
 for(let o of cars){
  if(o.moving)continue
  let [len,r]=designs[o.kind]
  recordParcel(o.q,0,0,r*1.878,len*.963,false,3)
 }
}
// Match the crossover's tapered bumper ends in coachwork.js. Three
// 1.574 m probes overlap by .205 m, more than twice the .098 m end
// cut, so their union has full-width sides and no gaps. The diagonal
// axes separate a glancing bumper from a pole or a building corner.
function driverHits(X,Z,fx,fz){
 const bin=obstacles.get(gridKey(X,Z)),r=.787,end=.098,side=.147
 if(!bin)return false
 for(const {x,z,a,b,ca,sa} of bin){
  const dx=X-x,dz=Z-z
  const forward=fx*ca-fz*sa,cross=fx*sa+fz*ca
  const u=Math.abs(forward),v=Math.abs(cross),extent=r*(u+v)
  // On each obstacle axis take the farther of the two bevel vertices.
  if(Math.abs(dx*ca-dz*sa)>=a+extent-Math.min(end*u,side*v)||
     Math.abs(dx*sa+dz*ca)>=b+extent-Math.min(end*v,side*u))continue
  const along=dx*fx+dz*fz,across=dz*fx-dx*fz
  if(Math.abs(along)>=r+u*a+v*b||Math.abs(across)>=r+v*a+u*b)continue
  // Project on both bumper normals in the car frame. No normalization
  // is needed when the lengths on both sides use the same scale.
  const m=end/side,limit=r-end+m*r
  if(Math.abs(along+m*across)>=limit+a*Math.abs(forward-m*cross)+b*Math.abs(cross+m*forward))continue
  if(Math.abs(along-m*across)>=limit+a*Math.abs(forward+m*cross)+b*Math.abs(cross-m*forward))continue
  return true
 }
 return false
}
function meets(X,Z,r=.322){
 let bin=obstacles.get(gridKey(X,Z))
 if(!bin)return false
 for(let {x,z,a,b,ca,sa,kind} of bin){
  if(kind===walkDeck)continue
  let dx=X-x,dz=Z-z
  // A round walk or chase-camera probe can just clear the corner
  // of a wall while both of its axis projections still overlap.
  const u=Math.abs(dx*ca-dz*sa)-a,v=Math.abs(dz*ca+dx*sa)-b
  if(u>=r||v>=r)continue
  if(u<=0||v<=0||u*u+v*v<r*r)return true
 }
 return false
}
function walkLot(p,left,right,low,high,value=0){
 const [X,Z]=axis(p,(left+right)*.5,(low+high)*.5)
 const e=p.matrixWorld.elements
 footways.push({X,Z,ca:e[0],sa:-e[2],a:Math.abs(right-left)*.5,b:Math.abs(high-low)*.5,value})
}
function canVisit(x,z){
 for(let {X,Z,ca,sa,a,b} of footways){
  let dx=x-X,dz=z-Z
  if(Math.abs(dx*ca-dz*sa)<=a&&Math.abs(dz*ca+dx*sa)<=b)return true
 }
 return false
}
function navigationRoute(){
 const q=corridor('Queen Street',street,[[-250,0],[246,0]],5.317,40)
 const m=corridor('Maloney Drive',root,[[0,9.08,2.86],...track.map(([s,x,w])=>[x,-s,w*.5])],2.4,15)
 const e=corridor('Eden Street',eden,[[0,.112],[120,.179],[210,.231],[264.78,.16]],3.925,30)
 const ee=corridor('Eden Street',edenLane,[[.106,-3.318,3.892],[7.424,-.193,2.579],[13.21,.071,2.283],[33.684,.103,2.14],[56.35,-.053,2.28],[80.381,-.223,2.295],[101.792,-.112,2.276],[138.384,.053,2.249],[147.672,.105,3.894]],2.24,20)
 walkLot(edenLane,8.518,144.67,-3.183,3.178)
 walkLot(edenLane,31.367,68.825,-22.628,.252)
 walkLot(edenLane,50.548,61.746,.169,34.123)
 walkLot(edenLane,86.191,116.062,.319,29.817)
 walkLot(edenLane,104.196,116.027,-27.421,.331)
 const u=corridor('University Avenue',university,[[-249.527,3.239,6.686],[-137,1.31],[137,1.311]],7.25,45)
 const y=corridor('Young Street',young,[[.03,.107],[72,.086],[110,.203],[147.31,.132]],4.321,25)
 const up=corridor("Upper Prince Street",upperPrince,[[-290.201,.324],[-251.141,.326],[-205.677,.324],[-199.664,.326],[-190.339,-.046],[-181.015,-.438],[-167.022,-.875],[-149.41,-1.304],[-134.395,-1.153],[-124.04,-.95],[-113.328,.289],[-83,.217],[-46,.344],[0,.311],[56.848,.326]],3.831,30)
 walkLot(upperPrince,-122.987,-74.451,-27.752,.321)
 walkLot(upperPrince,-97.418,-75.451,.107,30.418)
 walkLot(upperPrince,-290.144,-126.713,-7.079,6.544)
 walkLot(upperPrince,-154.476,-133.262,3.72,24.323)
 walkLot(upperPrince,-221.792,-208.552,-31.053,-2.72)
 walkLot(upperPrince,-126.783,54.737,-6.212,6.45)
 walkLot(upperPrince,3.971,19.665,-13.343,.312)
 walkLot(upperPrince,-34.477,-26.217,-33.066,-2.973)
 walkLot(young,7.79,72.636,-15.687,7.818)
 walkLot(young,95.661,115.177,-19.89,-2.64)
 walkLot(young,120.772,139.662,-5.013,6.958)
 // Apartment walkways from Queen and the shared service drive.
 walkLot(root,-49.38,-37.826,-78.893,6.663)
 walkLot(root,-53.85,-27.699,-26.402,-5.724)
 walkLot(root,-42.321,-26.235,-15.911,6.663)
 walkLot(root,-60.324,-55.434,-18.91,7.793)
 walkLot(root,-42.291,-28.878,-76.634,-38.137)
 walkLot(pondFlats,-16.821,17.145,4.287,15.689)
 walkLot(pondFlats,3.143,6.626,.132,6.711)
 walkLot(pondFlats,-10.664,-1.912,.129,5.926)
 walkLot(pondFlats,19.374,23.867,-18.184,15.634)
 walkLot(pondFlats,-39.612,-33.372,12.114,17.331)
 walkLot(springPark,-4.811,6.397,1.222,6.182)
 walkLot(pondHomes,-20.146,-13.611,-106.845,-90.227)
 walkLot(pondHomes,-28.17,-25.311,-102.71,-90.115)
 walkLot(root,-9.58,1.94,-131.266,-115.119)
 walkLot(root,-14.05,1.4,-73.88,-68.513)
 walkLot(root,-11.148,1.237,-105.447,-99.981)
 walkLot(root,-9.86,-1,-20.476,-3.447)
 walkLot(root,6.77,13.153,-129.639,-121.835)
 walkLot(root,-6.756,3.753,-177.774,-140.58)
 walkLot(root,2.476,15.173,-145.543,-138.772)
 walkLot(eden,98.61,144.85,-35.25,-1.8)
 walkLot(eden,143.71,242.42,-5.443,1)
 walkLot(eden,164.14,211.66,-39.688,.66)
 walkLot(eden,208.71,255.97,-12.17,26.47)
 walkLot(eden,144.17,212.47,.26,10.441)
 walkLot(eden,245.75,257.11,-17.022,36.519)
 walkLot(street,-43.22,62.21,4,31.73)
 walkLot(street,201.64,207.65,5.28,24.363)
 walkLot(university,-51.85,.54,4.6,35.91)
 walkLot(university,-253.136,141.327,-11.119,12.279)
 walkLot(university,-254.762,-199.351,10.338,32.114)
 walkLot(university,-129.98,-88.734,10.622,46.162)
 walkLot(university,-150.643,-129.019,10.18,42.859)
 walkLot(university,-191.913,-156.562,10.64,38.944)
 walkLot(university,-128.62,-75.28,-61.84,-4.1)
 walkLot(university,-75.65,-41.01,-73.547,-4.111)
 walkLot(university,-204.933,-139.1,-15.79,-5.285)
 walkLot(university,-242.061,-168.492,-72.114,-5.989)
 const sm=corridor('Summer Street',summer,[[-257.128,-7.441,4.722],[-247.56,-7.705,3.49],[-233.958,-7.66,3.364],[-221.398,-6.799,3.576],[-207.557,-6.061,3.782],[-188.639,-5.166,3.993],[-176.747,-4.776,4.052],[-158.289,-4.133,4.192],[-125.201,-3.03,4.192],[-74.188,-1.476,4.257],[-40.014,-.449,4.257],[-9.179,.615,4.269],[.034,-.128,3.628],[12.395,-.243],[71.864,-.259],[135.538,-.162],[144.396,-.092,3.391],[152.852,.92,2.674],[157.609,.967,2.484],[171.793,1.945,2.484],[201.187,1.984,2.52],[213.665,1.895,2.655],[220.412,1.937,3.441],[229.712,2.111,3.259],[256.323,2.138,2.937]],3.12,25)
 walkLot(summerW,-202.93,-125.04,4.152,37.682)
 walkLot(summerW,-251.12,-73.012,-6.523,5.164)
 walkLot(summerW,-245.248,-221.145,-11.041,.123)
 walkLot(summerW,-238.916,-201.341,.972,34.813)
 walkLot(summerW,-199.787,-187.912,-24.106,.011)
 walkLot(summerW,-210.294,-199.677,-22.247,-1.226)
 walkLot(summerW,-181.338,-164.114,-26.397,.727)
 walkLot(summerW,-144.719,-139.423,-24.117,-3.641)
 walkLot(summerW,-99.817,-57.873,-38.702,.218)
 walkLot(summerW,-117.472,-111.994,-19.815,-3.257)
 walkLot(summerW,-130.048,-124.979,-20.883,-3.718)
 walkLot(summerW,-127.444,-58.381,-.366,60.684)
 walkLot(summer,150.676,217.335,-1.958,5.139)
 walkLot(summer,182.337,192.109,-25.153,-.029)
 walkLot(summer,175.181,180.066,4.237,11.032)
 walkLot(summer,8.593,145.036,-5.23,3.195)
 walkLot(summer,11.968,68.816,-32.994,.238)
 walkLot(summer,109.653,141.421,-18.281,-.054)
 walkLot(summer,24.636,38.198,1.91,36.511)
 const po=corridor('Pond Street',root,[...pondRise.slice(1).reverse(),...pondLine.map(([x,z,w])=>[...axis(summerW,x,z),w])],3.922,30)
 walkLot(summerW,-125.192,-4.83,39.884,72.112)
 walkLot(summerW,-239.853,-125.161,62.731,73.813)
 walkLot(summerW,-239.852,-113.854,71.284,94.771)
 walkLot(summerW,-240.712,-202.166,78.381,140.475)
 walkLot(summerW,-181.413,-125.116,36.392,64.987)
 walkLot(summerW,-238.215,-180.87,34.104,65.553)
 walkLot(summerW,-57.226,-8.767,67.754,126.441)
 walkLot(university,-200.979,-141.877,-117.279,-53.917)
 walkLot(university,-259.008,-199.817,-123.025,-70.978)
 const ge=corridor('Gerald Street',gerald,geraldTrack,3.127,25)
 walkLot(gerald,3.437,141.22,-4.086,5.213)
 walkLot(gerald,19.738,44.412,-17.963,-2.524)
 walkLot(gerald,11.211,38.479,2.69,10.312)
 walkLot(gerald,38.611,47.721,4.381,42.127)
 const geE=corridor('Gerald Street',geraldEast,[[-1.094,-.109,3.417],[4.314,.043,2.708],[24.345,.032,2.571],[55.632,-.061,2.603],[64.837,.022,2.752],[71.835,.079,3.692]],2.675,25)
 walkLot(geraldEast,3.857,66.488,-3.87,4.448)
 walkLot(geraldEast,25.313,34.937,-18.447,19.751)
 walkLot(geraldEast,37.676,40.891,-17.887,-2.446)
 walkLot(geraldEast,44.912,48.874,3.392,21.112)
 const geL=corridor('Gerald Street',geraldLane,[[.007,.112,3.652],[7.125,.04,3.188],[33.135,.124],[68.772,.162],[97.129,.136],[106.458,.131],[115.352,.19,3.467],[119.564,.115,3.381],[129.104,.024,3.221]],3.064,25)
 walkLot(geraldLane,6.55,116.725,-4.295,4.736)
 for(let [x,z,u,t] of [[31.43,-17.551,38.264,-2.792],[54.466,-19.854,61.924,-2.219],[70.322,-17.782,78.349,-2.911],[84.424,-15.309,90.331,-2.182],[44.855,2.715,49.061,19.837],[90.807,2.617,95.433,18.345]])walkLot(geraldLane,x,u,z,t)
 const wa=corridor('Walthen Drive',walthen,[[-157.482,1.167],[-121.776,1.197],[-90.02,1.188],[-48.967,1.192],[.014,1.225],[35.211,1.21],[64.493,1.147],[82.477,1.077],[120.511,1.061],[124.672,1.029],[152.864,.983]],4.864,30)
 walkLot(walthen,-158.518,153.791,-5.216,7.677)
 for(let [x,b] of [[-29, -21], [32,-22],[45,-18]])walkLot(walthen,x-1.65,x+1.611,b,-3.495)
 walkLot(walthen,-12.049,-8.489,5.695,32.368)
 walkLot(walthen,-70.446,-63.509,7.355,13.892)
 walkLot(walthen,-63.51,-55.772,6.051,19.918)
 walkLot(walthen,-77.791,-74.163,7.135,26.452)
 walkLot(walthen,-60.621,-56.513,-19.903,-4.049)
 walkLot(walthen,-103.815,-82.09,-13.579,-3.499)
 walkLot(walthen,-106.514,-100.551,7.379,16.185)
 walkLot(walthen,-129.386,-107.069,-24.966,-5.001)
 walkLot(walthen,-130.867,-123.131,6.11,31.994)
 walkLot(walthen,-132.181,-117.882,13.837,31.722)
 walkLot(walthen,-142.108,-140.161,7.433,18.769)
 walkLot(walthen,-114.678,-111.492,7.416,14.651)
 walkLot(walthen,-135.491,-131.779,-24.131,-4.58)
 walkLot(walthen,2.104,5.452,5.696,18.588)
 walkLot(walthen,72.895,89.746,5.652,21.715)
 walkLot(walthen,50.443,57.846,6.017,23.564)
 const hc=corridor('Hillcrest Avenue',hillcrest,[[.017,.04,3.614],[8.209,-.318,3.515],[44.967,-.391],[58.118,-.364],[102.618,-.391],[114.736,-.352,3.337]],3.211,25)
 walkLot(hillcrest,86.929,94.054,2.66,12.714)
 walkLot(hillcrest,60.267,61.324,-7.223,-4.52)
 walkLot(hillcrest,103.513,104.988,-7.137,-3.522)
 walkLot(hillcrest,5.266,114.364,-4.923,3.361)
 for(let [a,b,z] of [[25.419,29.296,-17.911],[42.044,45.371,-14.05],[49.966,54.171,-18.075],[84.139,87.925,-16.595],[93.791,98.286,-17.216]])walkLot(hillcrest,a,b,z,-2.579)
 const uh=corridor('Upper Hillsborough Street',upperHill,[eustonTurn, ...hillCuts.map(([x,w,e])=>[x,(w+e)/2,(e-w)/2]),[.099,-.104,3.232]],3.55,40)
 for(let [a,b,w,e] of [[-218.053,-201.145,-.677,11.328],[-201.67,-181.078,-1.656,10.009],[-182.44,-160.936,-1.72,9.74],[-161.147,-143.04,-1.97,9.307],[-143.64,-119.097,-2.19,8.706],[-120.09,-105.411,-3.92,8.002],[-107.161,-60.118,-2.494,7.24],[-61.725,-36.164,-3.403,6.127],[-38.719,-5.66,-3.649,5.639],[-53.97,-21.361,-9.795,-1.489],[-62.881,-59.33,-5.186,-1.724],[-22.656,-19.485,3.717,17.558],[-38.074,-31.684,3.791,15.412],[-52.214,-45.146,3.784,18.428],[-72.392,-64.334,4.164,17.459],[-76.24,-73.166,-18.394,-1.671],[-94.212,-89.781,-20.368,-1.412],[-109.162,-105.851,-18.21,-.597],[-108.061,-99.824,5.325,19.667],[-96.545,-93.774,6.112,12.753],[-147.278,-138.21,-21.659,.753],[-165.351,-154.627,-15.918,1.352],[-163.495,-161.65,6.937,18.954],[-180.144,-163.328,6.963,16.807],[-142.069,-129.286,6.771,15.203],[-131.574,-128.181,-18.381,.311],[-194.335,-184.339,-17.569,.839],[-201.178,-194.261,7.718,17.907],[-216.371,-209.093,9.029,23.844],[-188.164,-179.51,7.673,12.261]])walkLot(upperHill,a,b,w,e)
 for(let [a,b,w,e] of [
  [-239.426,-217.834,.241,12.983],[-262.239,-238.571,1.13,13.124],[-282.647,-261.942,1.558,13.517],
  [-308.027,-281.544,2.092,14.053],[-324.051,-307.997,2.435,14.654],[-351.944,-323.152,2.81,14.231],
  [-377.633,-350.211,3.041,15.405],[-225.299,-217.387,-10.923,2.34],[-254.032,-251.017,-12.984,4.321],
  [-265.403,-260.792,-9.784,3.771],[-248.527,-241.513,9.94,27.953],[-256.602,-249.681,9.935,22.621],
  [-262.987,-258.487,10.908,21.818],[-239.713,-225.161,10.522,14.409],[-225.556,-222.468,11.104,20.601],
  [-298.009,-287.606,11.601,23.148],[-316.063,-306.031,11.916,26.135],[-331.337,-312.998,-13.76,4.36],
  [-354.265,-339.447,12.048,24.571],[-363.549,-352.562,-7.483,4.996],[-289.386,-281.082,-10.193,4.333]
 ])walkLot(upperHill,a,b,w,e)
 const centre=cuts=>cuts.map(([x,l,r])=>[x,(l+r)*.5,(r-l)*.5])
 const eu=corridor('Euston Street',euston,centre([...eustonCuts,...euOrlebar.slice(1)]),5.654,40)
 const or=corridor('Orlebar Street',root,centre(orlebarCuts),3.74,40)
 const orG=corridor('Orlebar Street',root,centre(orlebarGeraldCuts),3.286,40)
 walkLot(root,-78.002,52.574,583.181,593.189)
 walkLot(root,22.917,30.025,570.644,586.691)
 walkLot(root,32.656,40.778,588.976,603.174)
 walkLot(root,-10.19,1.369,589.121,602.64)
 walkLot(root,-29.612,-21.653,591.211,598.322)
 walkLot(root,-19.782,-15.612,577.201,585.431)
 walkLot(root,-63.15,-55.641,591.628,600.19)
 walkLot(geraldLane,109.1,129.104,-4.52,4.541)
 const hs=corridor('Hillsborough Street',hillsborough,[...centre(atSquare.slice(0,-1)),...centre(belowFitzroy),...centre(hillsboroughCuts),[-2.133,.83,6.37]],6.356,40)
 // The side road is already in the Euston frame and runs along +Z.
 // Change axes here so widths, verges and the four physical turns
 // continue to use the exact sections that define the surfaces.
 const east=fitzroyAfter.slice(1).map(([x,l,r])=>[x,l-120.5,r-120.5])
 const fz=corridor('Fitzroy Street',fitzroy,centre([...fitzroyCuts,...fitzroyEnd.slice(1),...fitzroyEastCuts.slice(1),...east]),4.406,40)
 const arm=centre([...cumberlandNorth,...cumberlandSouth,...campusCuts.slice(1)]).map(([z,x,w])=>[x,z,w])
 const cu=corridor('Cumberland Street',euston,arm,4.596,40)
 const kent=corridor('Kent Street',euston,centre([...kentLoopCuts.slice(0,-1),...kentWestCuts.slice(0,-1),...kentCuts,...kentEastCuts.slice(1)]),6.4,40)
 kent.oneWay=1
 const parkKent=corridor('Kent Street',euston,centre(kentParkCuts),5.88,40)
 const grafton=corridor('Grafton Street',euston,centre([...graftonWestCuts.slice(0,-1),...graftonCuts]),7.688,40)
 // From the pickup aisle into the offset south leg of Cumberland.
 // The kerb cuts are wider than the line taken through the crossing.
 const cuSouth=corridor('Cumberland Street',southCumberland,[
  [318.86,-305.768,2.516],[335.921,-305.333,2.62],[346.54,-304.991,4.385],
  [355.641,-305.141,3.927],[366.52,-306.261,5.348],[374.78,-307.551,5.762],
  ...centre(southCumberlandCuts.slice(1))],5.74,30)
 // The first two segments share the pickup apron and the service lane.
 // Keep their yard behaviour even though the route now crosses Grafton.
 cuSouth.serviceEnd=cuSouth.points[2][3]
 walkLot(euston,127.538,274.8,356.716,375.641)
 walkLot(euston,145.96,162.72,272.34,391.51)
 // The college lawn wraps round the two angled bays and opens out
 // to the recessed performance hall. Buildings still stop walkers.
 walkLot(euston,159.123,207.5,255.37,268.75)
 walkLot(euston,159.123,184.958,266.98,357.21)
 walkLot(euston,182.33,194.381,278.585,335.685)
 walkLot(euston,194.139,195.106,306.16,308.256)
 walkLot(euston,183.573,225,345.668,357.21)
 walkLot(euston,274.8,341.224,355.68,376.734)
 walkLot(euston,298.226,315.209,346.11,395.506)
 const ed=corridor('Edward Street',edward,centre(edwardCuts),4.936,40)
 walkLot(euston,379.9,514,237.4,257.05)
 walkLot(euston,396.23,411.23,254,272.36)
 walkLot(euston,391.53,421.87,229.62,240.18)
 walkLot(euston,408.82,442.18,233.76,242.4)
 walkLot(euston,422.04,437.03,227.36,234.06)
 walkLot(euston,431.19,436.48,218.25,228.18)
 walkLot(euston,453.82,467.96,edwardCuts[0][0],258.51)
 walkLot(euston,301,315,157.3,242)
 walkLot(euston,290,380,239,257)
 walkLot(euston,313,374,180,242)
 walkLot(euston,302.7,336,255,298)
 walkLot(euston,336,396,253,266)
 walkLot(euston,302.925,331.178,116.019,130.391)
 walkLot(euston,303.193,316.224,93.348,157.328)
 fz.oneWay=-1
 const ok=corridor('Ole King Square',euston,[[-2.07,192.727,4.333],...centre(oleKingCuts),[155.542,192.009,3.757]],4.39,30)
 ok.oneWay=1
 const we=corridor('Weymouth Street',weymouth,centre([...weSouthCuts.slice(0,-1),...weKentCuts.slice(0,-1),...weymouthCuts,...weToFitzroy.slice(1),...wePastDairy.slice(1)]),5.977,40)
 walkLot(weymouth,-215.123,-49.337,-5.914,10.923)
 walkLot(euston,163.71,168.3,77.99,90.833)
 walkLot(weymouth,-171.072,-156.071,9.213,18.336)
 walkLot(weymouth,-145.93,-143.343,14.581,24.582)
 walkLot(weymouth,-156.23,-143.268,9.419,14.894)
 walkLot(weymouth,-159.069,-156.077,13.627,21.621)
 walkLot(weymouth,-215.108,-196.101,-10.679,-5.358)
 walkLot(weymouth,-143.525,-129.173,9.311,13.931)
 walkLot(euston,167.743,184.02,128.469,133.571)
 walkLot(euston,178.831,184.734,132.51,146.113)
 walkLot(euston,184.51,194.36,128.531,133.57)
 walkLot(euston,194.363,197.112,129.571,152.838)
 walkLot(euston,197.111,229.737,129.236,135.695)
 walkLot(euston,215.201,218.931,134.776,152.834)
 walkLot(euston,212.481,218.982,151.151,167.474)
 walkLot(euston,143.994,149.526,185.967,214.879)
 walkLot(euston,4.013,144.064,186.579,229.667)
 walkLot(euston,25.287,45.692,157.66,186.992)
 walkLot(euston,65.666,68.944,168.111,187.393)
 walkLot(euston,75.518,77.149,183.891,187.221)
 walkLot(euston,79.61,85.139,184.762,187.219)
 walkLot(euston,85.613,86.987,184.432,186.831)
 walkLot(euston,88.669,91.426,184.46,186.836)
 walkLot(euston,91.35,94.414,169.263,186.817)
 walkLot(euston,98.279,99.411,184.711,187.011)
 walkLot(euston,99.812,103.452,184.973,187.037)
 walkLot(euston,103.315,105.583,167.364,186.893)
 walkLot(euston,106.602,116.603,184.846,186.957)
 walkLot(euston,117.16,120.081,183.124,186.881)
 walkLot(euston,122.445,124.362,184.439,187.053)
 walkLot(euston,124.987,131.967,183.991,187.193)
 walkLot(euston,127.422,131.535,182.18,186.827)
 walkLot(euston,129.761,131.499,167.508,182.321)
 walkLot(euston,136.64,138.197,184.638,187.212)
 walkLot(euston,138.33,141.644,184.596,187.197)
 walkLot(euston,143.065,148.129,154.882,186.899)
 walkLot(euston,131.107,143.121,157.388,163.831)
 walkLot(euston,140.217,143.12,154.972,157.488)
 walkLot(fitzroy,-36.138,302.974,-8.573,9.927)
 walkLot(fitzroy,80.621,106.913,7.175,22.997)
 walkLot(fitzroy,102.316,127.944,-10.403,-4.196)
 walkLot(fitzroy,106.761,128.416,7.151,11.686)
 walkLot(fitzroy,35.548,38.964,-19.987,-4.023)
 walkLot(fitzroy,81.462,89.382,-33.43,-4.118)
 walkLot(fitzroy,56.566,60.06,5.553,22.782)
 walkLot(fitzroy,-33.619,-9.37,-16.593,-7.735)
 walkLot(fitzroy,24.345,31.76,-23.02,-4.023)
 walkLot(fitzroy,7.964,28.886,4.406,9.551)
 walkLot(root,-418.11,-391.14,606.82,627.43)
 walkLot(root,-408.15,-375.04,594.72,597.6)
 walkLot(euston,-50.322,91.06,-5.078,9.29)
 walkLot(euston,-12.011,10.836,-8.731,10.411)
 walkLot(euston,-6.835,8.937,-12.821,-4.793)
 walkLot(euston,10.252,22.942,-6.381,-3.17)
 walkLot(upperHill,-386.446,-375.192,3.793,15.638)
 walkLot(upperHill,-359.208,-353.079,12.83,30.918)
 walkLot(upperHill,-369.734,-365.672,-7.321,6.787)
 walkLot(hillsborough,-210.234,-7.156,-8.772,8.555)
 walkLot(hillsborough,-210.234,-197.087,-34.833,-9.347)
 walkLot(hillsborough,-196.977,-193.323,-28.51,-9.488)
 walkLot(hillsborough,-165.774,-155.087,4.518,25.928)
 walkLot(hillsborough,-83.963,-77.226,-27.387,-7.118)
 walkLot(hillsborough,-66.795,-59.545,6.239,26.073)
 walkLot(hillsborough,-44.053,-27.818,-14.991,-5.244)
 return {q,m,e,ee,u,y,up,sm,po,ge,geE,geL,wa,hc,uh,eu,hs,fz,ok,we,cu,kent,parkKent,ed,or,orG,grafton,cuSouth}
}
function nearestSegment(X,Z,route=null,bySurface=false){
 let best=Infinity,chosen=null
 for(let road of route?[route]:paths){
  for(let j=1;j<road.points.length;j++){
   let a=road.points[j-1],b=road.points[j],len=b[3]-a[3],dx=b[0]-a[0],dz=b[1]-a[1]
   let tx=dx/len,tz=dz/len
   const run=(X-a[0])*tx+(Z-a[1])*tz
   let t=Math.max(0,Math.min(len,run))
   let x=a[0]+t*tx,z=a[1]+t*tz
   let width=a[2]+(b[2]-a[2])*t/len
   let delta=Math.hypot(X-x,Z-z),error=delta-(bySurface?width:0)
   if(error<best){
    best=error
    chosen={road,x,z,tx,tz,distance:delta,width,error,offset:(Z-z)*tx-(X-x)*tz,s:a[3]+t,run,len,angle:Math.atan2(tx,-tz)*180/pi}
   }
  }
 }
 return chosen
}
function followLane(road,s,side=0){
 let pts=road.points,i=1
 while(i<pts.length-1&&pts[i][3]<s)i++
 let a=pts[i-1],b=pts[i],len=b[3]-a[3]
 let dx=(b[0]-a[0])/len,dz=(b[1]-a[1])/len
 return [a[0]+dx*(s-a[3])-dz*side,a[1]+dz*(s-a[3])+dx*side,Math.atan2(dx,-dz)]
}
