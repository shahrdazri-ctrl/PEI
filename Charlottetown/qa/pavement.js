// A survey aid, separate from the full car sweep in turns.js. Search
// from a known through road with the driver's centre clearance on a
// grid matching the surface samples. Areas are approximate.
// A point can fit through a gap that a turning car cannot.
// Road-only navigation fallbacks are excluded.
export default function pavement({paving,cellSize,pitchCells,meets,onPaving,surfaceAt,obstacles,nearestSegment,followLane,routes}){
 const step=1/pitchCells,n=cellSize*pitchCells,pad=Math.ceil(1.04/step)
 // Invert surfaceTile's signed keys. Leave an empty outer cell so the
 // neighbour loop below can never wrap across the edge of a row.
 const tiles=Array.from(paving.keys(),key=>{
  const i=Math.round(key/20000)
  return [i*n,(key-i*20000)*n]
 })
 const xs=tiles.map(t=>t[0]),zs=tiles.map(t=>t[1])
 const x0=Math.min(...xs)-pad-1,z0=Math.min(...zs)-pad-1
 const width=Math.max(...xs)+n+pad+1-x0,height=Math.max(...zs)+n+pad+1-z0
 const surface=new Uint8Array(width*height)
 const index=(x,z)=>(z-z0)*width+x-x0
 const worldX=i=>(x0+i%width)*step+step/2,worldZ=i=>(z0+Math.floor(i/width))*step+step/2
 const points=[]
 for(const [a,b] of tiles){
  for(let v=b-pad;v<b+n+pad;v++)for(let u=a-pad;u<a+n+pad;u++){
   const i=index(u,v)
   if(surface[i])continue
   const x=worldX(i),z=worldZ(i)
   surface[i]=surfaceAt(x,z)?3:onPaving(x,z)?2:1
   if(surface[i]>1)points.push(i)
  }
 }
 const queue=new Int32Array(points.length),open=new Uint8Array(surface.length)
 const neighbours=[1,-1,width,-width,width-1,width+1,-width-1,-width+1]
 function flood(start){
  if(open[start]!==1)throw Error('Blocked pavement survey start')
  let tail=1
  open[start]=2
  queue[0]=start
  for(let j=0;j<tail;j++)for(const offset of neighbours){
   const next=queue[j]+offset
   if(open[next]===1){open[next]=2;queue[tail++]=next}
  }
  return tail
 }
 function connected(){
  for(const i of points)open[i]=meets(worldX(i),worldZ(i),.787)?0:1
  const [x,z]=followLane(routes.q,routes.q.distance*.5)
  return flood(index(Math.floor(x/step),Math.floor(z/step)))
 }
 // Keep the second pass identical except for parked cars. This only
 // changes the headless QA copy of the collision grid, never the viewer.
 const full=new Map(obstacles)
 let empty
 try{
  for(const [key,items] of full)obstacles.set(key,items.filter(o=>o.kind!==3))
  connected()
  empty=open.slice()
 }finally{
  for(const [key,items] of full)obstacles.set(key,items)
 }
 connected()
 const rows=[]
 for(const i of points){
  if(open[i]!==1)continue
  const size=flood(i)
  let x=0,z=0,count=0
  for(let j=0;j<size;j++){
   const k=queue[j]
   if(surface[k]!==3)continue
   count++
   x+=worldX(k);z+=worldZ(k)
  }
  if(count*step*step<5)continue
  x/=count;z/=count
  const {road}=nearestSegment(x,z)
  rows.push({area:+(count*step*step).toFixed(1),x:+x.toFixed(2),z:+z.toFixed(2),
   nearest:road.name,reason:empty[i]===2?'parked vehicle':'inspect geometry'})
 }
 rows.sort((a,b)=>b.area-a.area)
 console.log('Isolated pavement >= 5 square metres. World coordinates are approximate centroids.')
 console.table(rows)
 return rows
}
