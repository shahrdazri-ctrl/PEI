// Street View source: Shutters at 236 (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=9ji-KmVbFna8zmuhnRvtxQ&heading=164&pitch=3&fov=73.12
// Outside the window wells the pavers follow the narrow strip between
// the concrete parking apron and the gravel lane. Euston coordinates
// keep the joins with the curb and with the rising lane continuous.
{
 const p=euston,edge=241.56
 function sill(x,z){
  const crest=softstep(129.67,137.086,z)
  const lane=.087+.251*crest+.269*softstep(137.3,147.61,z)
  const ramp=.131+.297*softstep(129.48,135.871,z)
  const y=lane+(ramp-lane)*softstep(edge,243.581,x)
  return y+.005*Math.sin(x*4.28+z*2.143)*crest
 }
 gardenSurface(p,edge,251.666,129.666,148.799,(x,z)=>{
  const bank=softstep(250.684,251.616,x)
  const start=129.799+.044*softstep(245,251.2,x)
  const rise=sill(x,z)-Math.max(0,start-z)*.674
  return [rise-bank*.314*softstep(130.437,132.344,z),.734,.641,.625]
 },.229)
 // Old slab edges wander alongside the pavers. Thin courses define
 // the seams without covering the loose grit at either end.
 const line=z=>243.319+.018*(z-132)+Math.sin(z*1.458)*.026
 const apron=group(246,0,132,0,p)
 const slab=(x,z,y)=>[x-246,sill(x,z)+y,z-132]
 const joint=[129.884,131.568,133.276,135.311]
 for(let i=0;i<3;i++){
  for(let j=0;j<3;j++){
   const z=joint[j],end=joint[j+1]
   const a=i?243.323+2.412*i:line(z),b=i?243.323+2.412*i:line(end)
   const w=243.323+2.412*(i+1)
   const left=t=>a+(b-a)*t
   const tone=pick([0xb5ada9,0xb3aba8,0xb2aaa8,0xbeb7b0,0xafa8a5])
   for(let k=0;k<6;k++){
    const t=k/6,f=(k+1)/6,u=z+(end-z)*t,v=z+(end-z)*f-(k===5?.018:0)
    face(apron,[slab(left(t),u,.018),slab(left(f),v,.018),slab(w-.012,v,.018),slab(w-.012,u,.018)],tone,'cement')
   }
  }
 }
 for(let j=0;j<11;j++){
  const z=129.827+(j+.5)*.492,x=line(z)-.835
  const s=group(x,sill(x,z)-.034,z,range(-.015,.017),p)
  s.rotation.x=-Math.atan2(sill(x,z+.24)-sill(x,z-.24),.48)
  const lean=range(-.015,.013)
  for(let i=-1;i<=1;i++){
   const u=i*.511
   const stone=group(u,sill(x+u,z)-sill(x,z)+range(.006,.014),0,range(-.017,.019),s)
   stone.rotation.z=lean+Math.atan2(sill(x+u+.222,z)-sill(x+u-.222,z),.444)
   box(stone,0,0,0,range(.483,.501),.121,range(.461,.483),pick([0x928d86,0xa79f97,0x9d9995,0x9a9696,0xb4aba0]),'cement')
   if(i===-1||r()>.63)gardenFringe(stone,[-.234,.058],[-.221,.211],.041,.033,15,[0x3c501b,0x4e5a30,0x746040],()=>.051)
  }
 }
 // A few broken seams in the concrete face of the drive.
 for(let [x,z,dx,dz] of [[243.684,133.274,.809,.264],[245.717,131.544,-.332,-.519],[247.924,133.227,.821,-.815],[250.468,132.176,-.547,-.111]]){
  let u=x,t=z
  for(let i=0;i<10;i++){
   const nx=u+dx*.1+range(-.043,.044),nz=t+dz*.1+range(-.053,.051)
   beam(apron,slab(u,t,.017),slab(nx,nz,.017),range(.004,.009),pick([0x777570,0x88827d,0x686563]))
   t=nz;u=nx
  }
 }
 for(let j=0;j<78;j++){
  const x=range(edge+.023,243.348),z=range(129.874,135.107)
  if(x>241.693&&x<243.214)continue
  patch(p,x,z,range(.027,.076),range(.022,.046),pick([0x827872,0xaa9890,0x87786f,0xb4aaa0]),'lot',sill(x,z)+.012).rotateZ(r()*tau)
 }
}
