// Test low-speed bends against the exact collision query in wheelman.js.
// Crossing centres are recovered from the navigation polylines. A segment
// that terminates just inside the other road is prolonged to its centre.
export default function turns(routes,vehicleClear,verbose=false,drive){
 const arcCandidates=[5.7,5.4,5.1,4.8,4.5,4.21,6.2,6.8,7.5]
 const add=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k]
 const dot=(a,b)=>a[0]*b[0]+a[1]*b[1],det=(a,b)=>a[0]*b[1]-a[1]*b[0]
 const unit=a=>{let n=Math.hypot(...a);return a.map(x=>x/n)}
 const length=(a,b)=>Math.hypot(...add(a,b,-1))
 let count=0,connections=0,checks=0,lateralChecks=0,errors=0
 const result={}
 const names=Object.keys(routes)
 function sample(P,A,B,R){
  // A and B both point OUT from the common intersection.
  let c=Math.max(-1,Math.min(1,dot(A,B))),s=Math.sign(det(A,B))
  let theta=Math.acos(c),d=R/Math.tan(theta*.5)
  const q=add(P,A,d),center=add(q,[-A[1],A[0]],R*s)
  const start=Math.atan2(q[1]-center[1],q[0]-center[0])
  let n=Math.ceil(R*(Math.PI-theta)/.189)
  for(let j=0;j<=n;j++){
   const t=start-s*(Math.PI-theta)*j/n
   let x=center[0]+R*Math.cos(t),z=center[1]+R*Math.sin(t)
   checks++
   // Check a corridor around the same arc. The driver should be able to
   // steer a little early or late without hitting an invisible road edge.
   const yaw=Math.atan2(s*Math.sin(t),s*Math.cos(t))
   if(!vehicleClear(x,z,yaw,false))return false
   for(let i=-4;i<=4;i++){
    if(!i)continue
    lateralChecks++
    if(!vehicleClear(x+.25*i*Math.cos(t),z+.25*i*Math.sin(t),yaw,false))return false
   }
  }
  return true
 }
 for(let [k,name] of names.entries()){
  let m=routes[name]
  for(let other of names.slice(k+1)){
   let n=routes[other]
   let coords=[]
   for(let i=1;i<m.points.length;i++)for(let j=1;j<n.points.length;j++){
    const M=m.points,N=n.points,a=M[i-1],b=N[j-1],e=M[i],f=N[j]
    const T=unit(add(e,a,-1)),U=unit(add(f,b,-1)),v=add(b,a,-1)
    const dotxy=det(T,U)
    if(Math.abs(dotxy)<.472)continue
    let s=det(v,U)/dotxy,t=det(v,T)/dotxy
    if(s<(i===1?-n.half:0)||s>length(a,e)+(i===M.length-1?n.half:0))continue
    if(t<(j===1?-m.half:0)||t>length(b,f)+(j===N.length-1?m.half:0))continue
    const P=add(a,T,s)
    if(coords.some(z=>length(P,z)<3))continue
    coords.push(P)
    const key=name+'/'+other
    result[key]=true
    connections++
    let list=[]
    for(let p of [-1,1])for(let q of [-1,1]){
     if((p<0?a[3]+s:m.distance-a[3]-s)<3.7||(q<0?b[3]+t:n.distance-b[3]-t)<3.7)continue
     let radius=arcCandidates.find(r=>sample(P,T.map(f=>p*f),U.map(f=>q*f),r))
     count++
     if(radius&&drive)drive(P,T.map(v=>v*p),U.map(v=>v*q),m,n,p,q,radius)
     list.push(radius||'✗')
     if(!radius){
      console.log('No clear turn with 1 m lateral allowance',name,p,other,q,'at',P.map(i=>i.toFixed(2)))
      errors++
     }
    }
    if(key==='fz/cu'||key==='cu/fz'){
     // Four corner clearances, each with one legal direction. Traffic
     // on Fitzroy travels toward decreasing station numbers.
     if(routes.fz.oneWay!==-1||routes.cu.oneWay||list.length!==4){
      console.log('Unexpected carriageway or corner count at Cumberland',list)
      errors++
     }
    }
    if(verbose)console.log('Bends',key,P.map(i=>i.toFixed(2)),list.join(' '))
   }
  }
 }
 const expected=[['q','m'],['q','e'],['q','sm'],['e','u'],['ee','u'],['ee','up'],['u','y'],['y','up'],['u','sm'],['up','sm'],['up','ge'],['up','geE'],['geE','wa'],['wa','geL'],['geL','orG'],['hc','orG'],['sm','wa'],['u','ge'],['uh','eu'],['eu','hs'],['eu','or'],['hs','fz'],['hs','ok'],['ok','we'],['fz','we'],['fz','cu'],['cu','kent'],['we','kent'],['kent','ed'],['parkKent','ed'],['grafton','cuSouth'],['we','grafton']]
 for(let [a,b] of expected){
  if(!result[a+'/'+b]&&!result[b+'/'+a]){
   console.log('Missing intersection',a,b);errors++
  }
 }
 console.log(connections,'crossings,',count,'physical bends,',checks,'swept-path checks,',lateralChecks,'lateral checks,',errors,'turn issues')
 return errors
}
