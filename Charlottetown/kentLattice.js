// Street View source: White fence behind the crossover (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=zXGVABQhmIwYsnHM2-CAOQ&heading=334&pitch=-5&fov=40.3
// White return fence, cedar gate and the crossover at the apron.
// The fence beyond the parked car is visible obliquely from one
// station. Its far depth is an estimate along the existing lot edge.
{
 const save=seed,p=euston,cream=0xe2ded0,grey=0xb5aaa0
 seed=470317
 const gate=(x,z,u,v)=>{
  const w=Math.hypot(u-x,v-z),q=group(x,0,z,Math.atan2(z-v,u-x),p)
  recordParcel(q,w/2,0,w,.104,false,2)
  return [q,w]
 }
 function pales(x,z,u,v,h,top=false){
  const [q,w]=gate(x,z,u,v)
  const n=Math.round(w/.117),l=w/n
  for(let i=0;i<n;i++){
   const high=h+range(-.013,.013)
   box(q,(i+.5)*l,high/2+.019,0,l-.005,high,.046,
    top?pick([0xbdb099,0xc1b4a5,0xb7ad98,0xb4ac9c]):pick([0xdeddd9,0xe6e5df,0xd5d4d0]),'wood')
  }
  for(let y of top?[.089,.637,h]:[.169,h-.169])box(q,w/2,y,.056,w,.075,.059,cream)
  const positions=Math.ceil(w/2.781)
  for(let i=0;i<=positions;i++)box(q,w*i/positions,h*.534,.077,.112,h*1.033,.116,cream)
  if(!top)return
  box(q,w/2,h+.362,0,w,.061,.11,cream)
  for(let s of [-1,1])for(let a=-.307;a<w+.331;a+=.158){
   const lo=Math.max(0,Math.min((0-a)*s,(w-a)*s))
   const hi=Math.min(.342,Math.max((0-a)*s,(w-a)*s))
   if(hi<=lo)continue
   const t=group(a+s*lo,h+lo,s*.013,0,q)
   t.rotation.z=-s*pi/4
   box(t,0,(hi-lo)*.707,0,.038,(hi-lo)*1.414,.022,cream)
  }
 }
 pales(437.67,232.981,438.862,233.412,1.114)
 pales(438.862,233.412,440.868,232.886,1.174,true)
 const [q,w]=gate(440.868,232.886,441.756,232.736)
 for(let x of [0,w]){
  box(q,x,.819,0,.092,1.62,.098,0x917658,'wood')
  for(let y of [.276,1.157])box(q,x+.072,y,.062,.176,.048,.012,iron)
 }
 for(let k=0;k<8;k++){
  const y=.13+k*.184
  box(q,w/2,y,.054,w-.064,.086,.04,k===4?0xb69b76:0xe0ceab,'wood')
  for(let x of [.064,w-.064])post(q,x,y,.078,.009,.009,iron).rotation.x=pi/2
 }
 box(q,.421,.757,.012,.084,1.337,.033,0xb59b7a)
 for(let [x,z,u,v] of [[437.67,232.981,437.443,227.34],[437.443,227.34,437.195,222.57],
  [437.195,222.57,437.072,218.19],[437.072,218.19,432.819,218.169]])pales(x,z,u,v,1.105)
 const a=park(p,436.363,230.745,.019,0x24282e,1)
 // Narrow upright bars behind the rings and bright lower side trim.
 box(a,0,.673,2.473,.804,.284,.022,0x191c21)
 for(let i=-7;i<=7;i++)box(a,i*.054,.673,2.489,.014,.284,.015,0xbababa)
 for(let s of [-1,1]){
  box(a,.407*s,.673,2.477,.022,.274,.033,0xb3b8bc)
  box(a,0,.673+s*.142,2.476,.814,.021,.032,0xc0c5c7)
 }
 for(let i=0;i<4;i++)part(a,new T.TorusGeometry(.046,.008,5,16),(i-1.5)*.075,.713,2.512,1,1,1,0xdddcd1)
 for(let s of [-1,1]){
  box(a,s*.933,.336,0,.018,.035,1.893,grey)
  box(a,s*.613,1.725,-.655,.042,.038,1.937,grey)
 }
 // Broad flared tree base and low fork next to the latch.
 onSite(p,438.257,233.416,(x,s)=>tree(x,s,18.963,6.547,0x5e732c,32,1.277,.615))
 // Low sprays droop toward the hood and screen the rear wall.
 const fork=[438.164,1.932,233.368],tip=[437.106,5.683,233.266]
 beam(p,fork,[437.886,3.612,233.403],.177,0x574937)
 beam(p,[437.886,3.612,233.403],tip,.127,0x574937)
 for(let j=0;j<14;j++){
  const d=j*2.399,w=range(1.166,3.701),x=438.21+w*Math.sin(d),z=233.366+w*Math.cos(d)
  const h=range(3.014,6.817)+.133*w
  const base=x<438?tip:[438.241,Math.min(4.86,h-.76),233.358]
  const mid=[(base[0]+x)*.5,(h+base[1])*.5+.197,(base[2]+z)*.5]
  beam(p,base,mid,.049,0x493d32)
  beam(p,mid,[x,h,z],.024,0x564537)
  for(let i=0;i<6;i++)onSite(p,x+range(-.614,.61),z+range(-.687,.731),
   (X,S)=>spray(X,h+range(-.311,.484),-S,.964,.754,.936,pick([0x537126,0x485b2d,0x728636])))
 }
 recordParcel(p,438.257,233.416,.79,.785,false,2)
 seed=save
}
