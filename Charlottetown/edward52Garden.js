// Street View source: Pink flowers by the white lattice (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=9Ga8TDqias9vLdGWU1DJ_Q&heading=63&pitch=-6&fov=43.48
// Planted front edge and the path between the pink flowers and the
// clump spilling across the stair. Follow the grade to the sidewalk.
{
 const p=euston,save=seed
 seed=520196
 walkLot(p,466.889,482.5,196,205.614)
 for(let j=0;j<17;j++){
  const pair=(k,s)=>{
   const t=k/17
   return [467.24+3.219*t,.056+.049*softstep(3,0,k),202.274+.043*t+s*(.307+.046*t)]
  }
  face(p,[pair(j,-1),pair(j+1,-1),pair(j+1,1),pair(j,1)],j%6?0xbeb09e:0xb8ab98,'cement')
 }
 const green=[0x53622a,0x6e7830,0x415623,0x868134]
 gardenFringe(p,[471.739,197.129],[471.743,201.209],.394,.498,463,green)
 gardenFringe(p,[470.594,201.541],[471.856,201.25],.222,.267,142,green)
 gardenFringe(p,[470.49,202.831],[472.696,203.616],.345,.396,198,green)
 for(let j=0;j<6;j++){
  const a=2.4*j
  clippedShrub(p,470.926+.678*Math.sin(a),.072,197.242+.515*Math.cos(a),
   1.24,range(1.479,2.29),1.281,pick(green),.993)
 }
 for(let [x,z,h,w] of [[470.427,203.094,.579,.518],[470.992,203.394,.663,.646],
  [471.484,203.312,.478,.444],[473.001,203.632,.387,.377],[475.733,203.677,.559,.65],
  [476.024,204.116,.733,.589],[475.156,203.822,.429,.417],[471.786,198.474,.542,.677]]){
  hostaClump(p,x,0,z,w,h,0x37481a,0x8f9a45,39)
  hostaClump(p,x-.149,.016,z+.042,w*.912,h*.818,0x3e591e,0xabb05b,29)
 }
 const flowers=[0xc54e80,0xdb7099,0xb82f69,0xd698ae,0xb64184]
 hydrangea(p,471.236,200.905,.382,.26,0x496326,flowers)
 hydrangea(p,471.523,200.293,.541,.361,0x584b24,[0x974f27,0x994a3f,0x7a4f35])
 const orb=new T.SphereGeometry(1,11,7)
 for(let [x,z,h] of [[473.097,203.558,.502],[473.24,203.515,.561],[473.332,203.634,.477]]){
  beam(p,[x-.037,.019,z],[x,h,z],.011,0x36421e)
  part(p,orb,x,h,z,.081,.065,.093,0xd6611e)
 }
 edwardRestriction(p,467.923,197.065,0)
 // Long red-tipped sprays interrupt the compact leaf mass on both
 // sides of the sign. Fold each leaf along its centre vein.
 const verts=[],tints=[],tris=[]
 const leaves=[0x657734,0x6c8535,0x91a448,0xb2a948,0x719333,0x48541e,0xb26a33]
 for(let j=0;j<234;j++){
  const a=j*2.4,y=range(.287,2.431),c=Math.cos(a),s=Math.sin(a)
  const d=range(1.019,1.526)*Math.sqrt(1-((y-1.32)/1.41)**2)
  const base=[470.917+.533*d*c,y*.797,197.216+.482*d*s]
  const tip=[470.917+d*c,y+.139,197.216+.936*d*s]
  beam(p,base,tip,.007,0x705333)
  const col=new T.Color(pick(leaves))
  for(let k=0;k<18;k++){
   const t=.33+.669*k/17,b=k*2.4+a,x=base[0]+t*(tip[0]-base[0]),z=base[2]+t*(tip[2]-base[2])
   const h=base[1]+t*(tip[1]-base[1]),dx=range(.082,.174)*Math.cos(b),dz=range(.084,.168)*Math.sin(b)
   const i=verts.length/3
   verts.push(x,h,z,x+dx*.47-dz*.348,h+.03,z+dz*.47+dx*.348,
    x+dx*.5,h+.054,z+dz*.5,x+dx*.46+dz*.337,h+.042,z+dz*.46-dx*.337,x+dx,h+range(-.081,.088),z+dz)
   for(let light of [.5,.9,1.2,.83,1.25])tints.push(...col.clone().multiplyScalar(light*t).toArray())
   tris.push(i,i+1,i+2,i,i+2,i+3,i+2,i+1,i+4,i+3,i+2,i+4)
  }
 }
 const canopy=new T.BufferGeometry()
 canopy.setAttribute('position',new T.Float32BufferAttribute(verts,3))
 canopy.setAttribute('fields',new T.Float32BufferAttribute(tints,3))
 canopy.setIndex(tris);canopy.computeVertexNormals()
 part(p,canopy,0,0,0,1,1,1,0xffffff,'tuft')
 seed=save
}
function edwardRestriction(p,x,z,y){
 const notice=group(x,y,z,-pi/2,p)
 post(notice,0,1.088,0,.026,2.197,0x918f87)
 for(let i=0;i<31;i++)post(notice,0,.155+.059*i,.027,.006,.012,iron).rotation.x=pi/2
 box(notice,0,2.117,.026,.319,.501,.019,0x8c877f)
 sign(notice,0,2.117,.039,.312,.495,'#edece4',(g,t)=>{
  g.strokeStyle='#ae3a2e';g.lineWidth=.019
  g.beginPath();g.arc(.156,.112,.088,0,tau);g.stroke()
  t('P',.155,.11,.128,.109,'#252a26')
  g.beginPath();g.moveTo(.083,.041);g.lineTo(.229,.183);g.stroke()
  for(let [i,s] of ['MON-FRI','7:30AM-9:30AM','1PM - 3PM'].entries())t(s,.156,.247+.061*i,.051,.281,'#272927')
  t('←',.07,.444,.093,.087,'#262a29')
  t('→',.242,.444,.093,.087,'#262a29')
 })
 recordParcel(notice,0,0,.05,.05,false,2)
}
