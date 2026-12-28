// Street View source: Green cabinets between masonry screens (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=jPiu6yZEhD2mUnLiWZZVxQ&heading=162&pitch=-1&fov=26.45
// Three masonry fins enclose two green double cabinets. Their coping
// is almost level across the two unequal gaps. The back is obscured.
{
 const p=group(295.472,1.2,285.844,-.008,euston)
 const stone=0x746055,cap=0xa38f7f
 function screen(x,z,w,d){
  box(p,x,.593,z,w,2.359,d,stone,'block')
  box(p,x,1.753,z,w+.044,.024,d+.046,0x51453c)
  box(p,x,1.789,z,w+.068,.062,d+.063,cap,'cement')
  recordParcel(p,x,z,w,d,false,2)
 }
 for(let z of [.103,3.23,5.314])screen(-1.074,z,2.148,.206)
 screen(-2.036,2.714,.224,5.019)
 function cabinet(x,z,w,h,paint,latch){
  const q=group(x,0,z,pi*.5,p)
  box(q,0,-.143,0,w+.128,.611,.822,0x838076,'cement')
  box(q,0,h/2+.011,0,w,h-.235,.61,paint,'sheet')
  box(q,0,h-.083,0,w+.065,.113,.669,0x989987,'sheet')
  for(let s of [-1,1]){
   const x=s*w*.251
   box(q,x,h/2+.014,.315,w*.488,h-.293,.041,s<0?paint:0x516459,'sheet')
   box(q,x,h-.328,.341,.154,.159,.016,0xd6d1bd)
   box(q,x,h-.273,.351,.14,.026,.009,0xa0342a)
   box(q,x,h-.364,.351,.06,.04,.01,0x403937)
   for(let y of [.328,h-.461])box(q,s*(w*.495),y,.347,.027,.112,.037,iron)
   for(let j=0;j<5;j++)box(q,x,.242+j*.033,.34,w*.317,.016,.011,0x2c3934)
  }
  box(q,0,latch,.356,.108,.193,.043,0x262f2c)
  beam(q,[0,latch-.053,.395],[0,latch+.058,.395],.018,0xc4c2b6)
  recordParcel(q,0,0,w+.06,.682,false,2)
 }
 cabinet(-.531,1.592,1.436,1.503,0x63796c,.788)
 cabinet(-.571,4.432,1.244,1.789,0x657b72,1.06)
}
