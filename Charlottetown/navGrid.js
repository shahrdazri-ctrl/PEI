// Coarse spatial index for the navigator and collisions. It uses the mesh transforms.
// Street View points and the reconstructed road centre remain separate.
const parcels=[],obstacles=new Map(),footways=[],cellSize=8
function gridKey(x,z){return Math.floor(x/cellSize)*20000+Math.floor(z/cellSize)}
function recordParcel(owner,x,z,w,d,building=true,kind=0){
 let q=owner.localToWorld(v(x,0,z)),m=owner.matrixWorld.elements
 let ca=m[0],sa=-m[2],g=Math.hypot(ca,sa),h=Math.hypot(m[8],m[10])
 let a=w*g*.5,b=d*h*.5
 ca/=g;sa/=g
 let item={x:q.x,z:q.z,a,b,ca,sa,kind}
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
function captureDistrict(){
 root.updateMatrixWorld()
 root.traverse(o=>{
  let {geo,m}=o.userData
  if(!geo)return
  let e=o.matrixWorld.elements
  if(geo.type==='BoxGeometry'&&e[5]>1.76&&e[13]<e[5]*.5+1.2&&e[13]>1.01&&Math.hypot(e[0],e[2])>2.01&&Math.hypot(e[8],e[10])>1.86&&m!=='carproxy')recordParcel(o,0,0,1,1)
  else if(geo===cyl&&e[5]>2.1&&e[13]<e[5]*.5+.27&&e[0]>.067)recordParcel(o,0,0,1.8,1.8,false,2)
 })
 for(let o of cars){
  if(o.moving)continue
  let [len,r]=designs[o.kind]
  recordParcel(o.q,0,0,r*1.878,len*.963,false,3)
 }
}
function meets(X,Z,r=.322){
 let bin=obstacles.get(gridKey(X,Z))
 if(!bin)return false
 for(let {x,z,a,b,ca,sa} of bin){
  let dx=X-x,dz=Z-z
  if(Math.abs(dx*ca-dz*sa)<a+r&&Math.abs(dz*ca+dx*sa)<b+r)return true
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
 const u=corridor('University Avenue',university,[[-67,1.31],[68,1.311]],7.25,45)
 walkLot(root,-9.58,1.94,-131.266,-115.119)
 walkLot(root,-14.05,1.4,-73.88,-68.513)
 walkLot(root,-11.148,1.237,-105.447,-99.981)
 walkLot(root,-9.86,-1,-20.476,-3.447)
 walkLot(root,6.77,13.153,-129.639,-121.835)
 walkLot(root,-6.756,3.753,-177.774,-140.58)
 walkLot(root,2.476,14.114,-143.239,-138.442)
 walkLot(eden,98.61,144.85,-35.25,-1.8)
 walkLot(eden,143.71,242.42,-5.443,1)
 walkLot(eden,164.14,211.66,-39.688,.66)
 walkLot(eden,208.71,255.97,-12.17,26.47)
 walkLot(eden,144.17,212.47,.26,10.441)
 walkLot(eden,245.75,257.11,-17.022,36.519)
 walkLot(street,-43.22,62.21,4,31.73)
 walkLot(university,-51.85,.54,4.6,35.91)
 walkLot(university,-70.03,67.287,-11.119,12.229)
 return {q,m,e,u}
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
