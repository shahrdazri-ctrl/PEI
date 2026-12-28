// Street View source: Ajar lid in the lane (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=vV053zMYi0DSmRivHeqxvw&heading=255&pitch=-4&fov=25.93
function wheeledCart(p,x,grade,z,angle,paint,h,lift=0){
 const cart=group(x,grade,z,angle,p)
 const tyre=0x16171a,shadow=0x222729,steel=0x424344,lip=new T.Color(paint).multiplyScalar(.778).getHex()
 const w=.291,d=.349
 for(let s of [-1,1]){
  const f=group(0,0,0,s===1?0:pi,cart)
  face(f,[[-w+.047,.09,d-.064],[w-.047,.09,d-.064],[w,h-.09,d],[-w,h-.09,d]],paint)
  face(f,[[w-.047,.09,d-.064],[w-.047,.09,-d+.064],[w,h-.09,-d],[w,h-.09,d]],paint)
  for(let j of [-1,1]){
   beam(f,[j*(w-.047),.093,d-.064],[j*w,h-.093,d],.017,paint)
   box(f,j*.278,h-.119,.033,.046,.085,.617,lip)
  }
  const wheel=group(s*(w+.018),.125,-.221,0,cart)
  post(wheel,0,0,0,.133,.076,tyre).rotation.z=pi*.5
  post(wheel,.042*s,0,0,.097,.029,shadow).rotation.z=pi*.5
  post(wheel,.062*s,0,0,.031,.033,steel).rotation.z=pi*.5
  box(cart,s*.23,h-.081,-.361,.089,.126,.146,paint)
  post(cart,s*.223,h-.016,-.428,.035,.127,lip).rotation.z=pi*.5
 }
 post(cart,0,h-.017,-.428,.019,.542,steel).rotation.z=pi*.5
 box(cart,0,.09,0,.508,.091,.548,lip)
 box(cart,0,.042,.218,.411,.066,.111,shadow)
 box(cart,0,h-.082,0,.635,.064,.731,paint)
 box(cart,0,h-.047,0,.543,.016,.642,tyre)
 for(let s of [-1,1])box(cart,s*.222,h-.181,.345,.023,.167,.015,lip)
 const lid=group(0,h-.027,-.339,0,cart)
 lid.rotation.x=-lift
 box(lid,0,0,.346,.642,.041,.769,lip)
 box(lid,0,.024,.346,.581,.023,.685,paint)
 box(lid,0,.024,.717,.289,.041,.047,lip)
 for(let k of [-1,0,1])box(lid,k*.172,.038,.329,.052,.015,.576,paint)
 for(let j=0;j<5;j++)box(cart,-.168+.025*j,h-.221,.354,.017,range(.015,.031),.007,0xa9aca4)
 if(lift>.15){
  for(let [x,z,size] of [[.066,.178,.118],[-.056,.136,.136]]){
   part(cart,new T.DodecahedronGeometry(size,0),x,h+.002,z,.996,.918,.998,0x847974)
  }
  box(cart,.067,h+.075,.158,.188,.083,.141,0xb6ae9f).rotation.z=.17
 }
 recordParcel(cart,0,0,.61,.691,false,1)
}
// Along the wall under the two heat pumps. A wide gap separates
// the first dark pair from the green group. The last dark lid
// rests on a pale item and a loose sack lies just in front.
{
 const p=euston,keep=seed
 seed=165631
 const cart=(x,z,...rest)=>wheeledCart(p,x,cornerGrade(x,z),z,...rest)
 cart(288.541,150.827,-.009,0x343337,1.002)
 cart(289.233,150.845,.039,0x303236,1.004)
 cart(290.234,150.899,-.073,0x566e35,1.004)
 cart(290.954,150.821,.051,0x475b2c,1.036)
 cart(291.669,150.816,-.136,0x344825,1.031)
 cart(292.714,150.914,.037,0x292c35,1.054,.31)
 const bag=group(292.308,cornerGrade(292.308,151.441),151.441,-.234,p)
 // Unequal rings lean toward the wall. Tighten the top at the
 // knot and twist a few vertical creases into the plastic.
 const profile=[[.001,.108,.084],[.011,.16,.123],[.077,.184,.129],
  [.159,.204,.151],[.272,.164,.134],[.342,.143,.117],
  [.392,.084,.071],[.423,.027,.033],[.453,.072,.046],[.477,.029,.044]]
 const pos=[],ix=[],color=[]
 for(let [j,[dy,a,b]] of profile.entries()){
  const t=dy/.48
  for(let i=0;i<24;i++){
   const u=i*tau/24,rib=Math.sin(7*u+1.33*t),dent=Math.sin(3*u-4.113*t)
   const taper=1+.136*rib+.12*dent+.049*Math.cos(11*u)
   const y=dy+Math.min(t,.25)*(.078*dent+.047*Math.sin(u*5+t))
   pos.push(-.048+.143*t*t+a*taper*Math.cos(u),y,-.071*t+b*taper*Math.sin(u))
   const light=.764+.192*rib-.101*dent
   const col=new T.Color(j>=3&&j<6&&Math.sin(u*3+t)>.517?0x90867c:0xbac6c9)
   color.push(col.r*light,col.g*light,col.b*light)
   if(j){
    const x=j*24+i,z=j*24+(i+1)%24
    ix.push(x-24,x,z,z,z-24,x-24)
   }
  }
 }
 const sack=new T.BufferGeometry()
 sack.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 sack.setAttribute('fields',new T.Float32BufferAttribute(color,3))
 sack.setIndex(ix)
 sack.computeVertexNormals()
 part(bag,sack,0,0,0,1,1,1,0xffffff)
 for(let j=0;j<2;j++){
  const loop=group(.101,.439,0,0,bag)
  loop.rotation.z=j?.61:-.64
  part(loop,new T.TorusGeometry(.047,.008,5,13),0,.014,0,.875,1.143,.94,0xa6b6ba)
 }
 const shell=new T.DodecahedronGeometry(1,0)
 for(let j=0;j<11;j++){
  const x=range(288.751,294.218),z=range(151.32,151.672)
  part(p,shell,x,cornerGrade(x,z)+.024,z,.032,.03,.052,pick([0xabb2a9,0xa8aa9a,0x8c815e]))
 }
 seed=keep
}
