// Street View source: Service door and green bin (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=9ji-KmVbFna8zmuhnRvtxQ&heading=116&pitch=0&fov=30.79
// Dark green taper-sided wheelie bin. The two wheels are set into
// the lower corners, with a raised through handle and projecting lip.
{
 const x=254.81,z=136.817
 const b=group(x,shopGrade(x,z),z,-1.441,p)
 const lid=0x273c30,forest=0x284534,steel=0x4c564d,tyre=0x121419
 for(let a of [0,pi*.5,pi,pi*1.5]){
  const f=group(0,0,0,a,b)
  const depth=a%pi===0?.304:.255,width=a%pi===0?.254:.303
  face(f,[[-width+.033,.094,depth-.032],[width-.033,.094,depth-.032],
   [width,.937,depth],[-width,.937,depth]],forest)
  for(let s of [-1,1]){
   beam(f,[s*(width-.032),.091,depth-.032],[s*width,.936,depth],.02,forest)
  }
 }
 box(b,0,.119,0,.46,.068,.551,0x1c3025)
 for(let s of [-1,1]){
  const wheel=group(s*.286,.142,.217,0,b)
  post(wheel,0,0,0,.144,.099,tyre).rotation.z=pi*.5
  post(wheel,.049*s,0,0,.107,.033,0x17191d).rotation.z=pi*.5
  post(wheel,.066*s,0,0,.038,.038,0x363639).rotation.z=pi*.5
  for(let k=0;k<8;k++){
   let r=group(.073*s,0,0,0,wheel)
   r.rotation.x=k*pi*.25
   box(r,0,.062,0,.012,.058,.014,0x292b2b)
  }
  const hinge=group(s*.234,.948,.351,0,b)
  box(hinge,0,0,0,.059,.087,.238,forest)
  post(hinge,0,.041,.096,.043,.099,lid).rotation.z=pi*.5
  box(b,.252*s,.926,.211,.062,.104,.068,forest)
 }
 post(b,0,.983,.434,.027,.548,steel).rotation.z=pi*.5
 box(b,0,.916,0,.629,.077,.712,forest)
 box(b,0,.956,-.024,.653,.038,.742,lid)
 box(b,0,.99,-.014,.601,.04,.684,0x36513e)
 for(let s of [-1,1])box(b,s*.131,1.013,0,.052,.014,.521,0x384b3e)
 box(b,0,1.014,-.253,.247,.009,.059,0x455b4b)
 box(b,-.152,.632,.313,.084,.026,.009,0xa3ada4)
}
