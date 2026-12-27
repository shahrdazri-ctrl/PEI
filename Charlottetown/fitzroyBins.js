// Street View source: Bins at the fence (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=mYlpYOO16eRRF8cdkCzS8A&heading=118&pitch=2&fov=25.5
// Green bin against the trellis, lower black container between the two
// carts and the dark wheelie bin, slightly farther out on the gravel.
{
 const black=0x26272c,steel=0x666467
 function cart(x,z,angle,body,lid,h){
  const y=courtGround(x,z),c=group(x,y,z,angle,court)
  const A=.269,B=.318,D=.319
  c.scale.x=.94
  // The walls taper to the axle. A folded lip supports the lid.
  for(let s of [-1,1]){
   const g=group(0,0,0,s<0?pi:0,c)
   face(g,[[-A,.069,.247],[A,.069,.247],[B,h-.11,D],[-B,h-.11,D]],body)
   face(g,[[A,.07,.247],[A,.07,-.219],[B,h-.109,-D],[B,h-.109,D]],body)
   if(s===1)box(g,0,h-.115,0,.671,.091,.677,body)
   for(let d of [-1,1]){
    const p=box(g,d*.246,h-.203,.311,.024,.154,.031,body)
    p.rotation.x=.082
   }
   box(c,s*.194,h-.054,-.326,.083,.138,.098,body)
   post(c,s*.309,.133,-.257,.131,.078,0x1b1c20).rotation.z=pi*.5
   post(c,s*.351,.133,-.257,.067,.024,0x2c2b30).rotation.z=pi*.5
   post(c,s*.367,.133,-.257,.018,.011,steel).rotation.z=pi*.5
  }
  box(c,0,.09,.011,.541,.064,.478,body)
  box(c,0,.046,.189,.441,.083,.061,body)
  post(c,0,.128,-.249,.034,.609,black).rotation.z=pi*.5
  post(c,0,h-.018,-.372,.026,.627,body).rotation.z=pi*.5
  const top=group(0,h-.048,.012,.004,c)
  top.rotation.x=.053
  box(top,0,0,0,.694,.063,.701,lid)
  box(top,0,.041,-.014,.536,.046,.514,lid)
  box(top,0,-.042,.359,.643,.05,.064,lid)
  for(let t of [-1,1])box(top,.127*t,.074,-.039,.047,.027,.365,lid)
  box(top,.121,.087,.012,.157,.011,.082,0xbabbb4)
  box(c,0,h-.332,.303,.191,.026,.009,0x757876)
  patch(c,0,0,1.19,1.281,0xffffff,'shade',.031)
  recordParcel(c,0,0,.643,.69,false,2)
 }
 cart(4.309,17.118,pi-.251,0x285635,0x3e6846,1.078)
 cart(3.235,17.406,pi+.168,0x242630,0x303239,1.025)
 const barrel=group(3.814,courtGround(3.814,17.796),17.796,pi-.382,court)
 post(barrel,0,.391,0,.224,.785,0x272933)
 post(barrel,0,.779,0,.249,.068,black)
 recordParcel(barrel,0,0,.423,.441,false,2)
 // Wrinkled bags on the ground and a pale one in the small bin.
 function bundle(x,z,a,w,h,d,c,raised=0){
  const b=group(x,courtGround(x,z)+raised,z,a,court)
  const geo=new T.IcosahedronGeometry(1,1),pos=geo.attributes.position
  for(let j=0;j<pos.count;j++){
   let x=pos.getX(j),y=pos.getY(j),z=pos.getZ(j)
   const k=.978+.083*Math.sin(27*x+6*z)*Math.cos(9*y-8*x)
   pos.setXYZ(j,(x+.139*y)*k*.5,(.552+.527*Math.max(-.947,y))*(.971-.169*x)*k,z*k*.5)
  }
  geo.computeVertexNormals()
  part(b,geo,0,0,0,w,h,d,c)
  if(h>.175){
   const knot=post(b,.051*w,h*.969,0,.067*w,.115*h,c)
   knot.rotation.z=-.268
   for(let s of [-1,1])face(b,[[.048*w,h,0],[.246*w*s,1.124*h,.016],[.112*w*s,h*1.194,-.046]],c)
  }
 }
 bundle(3.828,17.785,.52,.415,.133,.381,0xe3ded6,.764)
 bundle(3.613,18.087,-.816,.84,.381,.472,0x325dbb)
 bundle(3.226,18.264,.062,.586,.311,.469,0xedc951)
 bundle(2.812,18.212,-.39,.647,.112,.268,0x345397)
 bundle(5.869,17.941,.251,.582,.396,.441,0xe1e4df)
 for(let j=0;j<21;j++){
  const x=range(2.531,4.635),z=range(16.61,18.902)
  patch(court,x,z,range(.014,.061),range(.016,.049),pick([0x92939a,0xd9e0de,0xddd2b1]),'lot',courtGround(x,z)+.022).rotateZ(r()*tau)
 }
}
