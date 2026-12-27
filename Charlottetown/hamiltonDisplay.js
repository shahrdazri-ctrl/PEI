// Street View source: Hamilton west rear (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=9GBtMop5yah1LcmTvTol5A&heading=155&pitch=0&fov=100
 {
  // Summer Street exposes the rear across the open car park. Unlike the
  // south face, this wall has pale cladding between the stacked balconies.
  let back=group(0,0,-d,pi,a)
  box(back,0,2.161,.047,w,4.309,.154,cream,'tin')
  for(let [x,n] of [[-19.138,2],[-15.563,2],[-11.677,2],[-8.581,3],[-1.787,2],[1.379,2],[8.151,3],[12.068,3],[19.273,2]]){
   for(let y of [6.122,9.074,12.015])casements(back,x,y,.012,n===2?1.728:2.716,1.247,n,black,x===12.068?2:-1)
  }
  for(let x of [-15.619,-8.582,1.379,8.151,12.068,19.273])casements(back,x,2.633,.107,2.023,.697,2,black)
  for(let x of [-5.123,4.697,15.74]){
   box(back,x,9.114,.04,3.259,9.264,.112,0x636365,'side')
   for(let j=0;j<3;j++){
    let y=4.566+2.941*j
    const q=group(x,y,.137,0,back)
    arcade(q,0,.021,2.476,2,[1],{base:.062,high:2.267,head:2.129,trim:black})
    box(q,0,.047,.551,3.339,.163,1.413,cream)
    for(let h of [.241,1.212])box(q,0,h,1.168,3.056,.067,.052,black)
    for(let u of [-1.509,0,1.509])post(q,u,.698,1.164,.039,1.133,black)
    for(let s of [-1,1]){
     for(let h of [.216,1.214])box(q,s*1.512,h,.583,.056,.067,1.129,black)
     box(q,s*1.629,1.563,.586,.075,3.034,1.354,cream,'side')
     for(let k of [1,-1])beam(q,[0,.684+.431*k,1.178],[s*1.512,.684-.431*k,1.178],.018,black)
    }
    if(j===2)box(q,0,2.916,.579,3.353,.203,1.496,cream)
   }
  }
  for(let x of [-16.268,-4.721,7.622])plazaLight(back,x,3.82,.144)
  plazaDoor(back,-1.268,.137,.112,0xdcd6c9)
  for(let x of [-10.721,2.264,13.812])plant(back,x,1.743,.867,3.622,0x838b35)
 }
 {
  // Pale display furniture, lamp shades, wicker and the stack of open
  // shelving that can be seen through the glass from the sidewalk.
  const shop=group(0,1.029,0,0,a)
  box(shop,11.739,-.042,-3.323,18.313,.091,6.76,0x93775c,'wood')
  box(shop,11.763,2.452,-3.309,18.241,.098,6.714,0x75716b)
  for(let x of [7.041,10.172,16.159,19.289]){
   box(shop,x,2.267,.127,2.592,.205,.082,0xe0e1cd)
   box(shop,x,2.412,.286,2.659,.082,.066,0x211e1e)
   box(shop,x,.141,.281,2.664,.135,.091,0x201e22)
  }
  let seatGeo=new T.SphereGeometry(1,12,8)
  // Compress the ellipsoid's corners to give the cushions a gentle radius.
  let buf=seatGeo.attributes.position
  for(let i=0;i<buf.count;i++){
   let convex=u=>Math.sign(u)*Math.pow(Math.abs(u),.366)
   buf.setXYZ(i,convex(buf.getX(i)),convex(buf.getY(i)),convex(buf.getZ(i)))
  }
  seatGeo.computeVertexNormals()
  for(let [x,z,yaw] of [[7.171,-.727,.029],[10.089,-.92,-.053],[19.031,-.883,.089]]){
   let couch=group(x,0,z,yaw,shop)
   for(let s of [-1,1])for(let m of [-1,1])post(couch,.863*s,.119,.391*m,.049,.225,0x785744)
   box(couch,0,.247,0,1.989,.161,.981,0xebe4cf)
   for(let s of [-1,1]){
    part(couch,seatGeo,.458*s,.382,.037,.439,.113,.406,0xece4cf)
    part(couch,seatGeo,.421*s,.624,-.306,.459,.346,.116,0xf9efde).rotation.x=-.224
    part(couch,seatGeo,.955*s,.482,.006,.122,.267,.466,0xeae5d8)
    if(x<13)part(couch,seatGeo,.632*s,.665,-.052,.226,.231,.139,s<0?0xc7bdb2:0x918474).rotation.z=.382*s
   }
  }
  for(let [x,z] of [[6.91,-5.92],[9.105,-5.91],[11.387,-5.913],[16.993,-2.735],[18.978,-5.729]]){
   let shelf=group(x,0,z,0,shop)
   for(let u of [-.953,.957])box(shelf,u,1.032,0,.045,2.079,.374,0xc59e6f,'wood')
   for(let j=0;j<6;j++){
    let y=.203+j*.369
    box(shelf,0,y,0,1.922,.029,.407,0xcaac87,'wood')
    for(let k=-3;k<=3;k++){
     let h=range(.113,.297),col=pick([0xf4eedf,0x998365,0xd6d1b1,0xcab38b,0xafac96])
     if((j+k)%3===0)box(shelf,k*.259,y+.5*h,0,.224,h,.327,col)
     else post(shelf,k*.261,y+h/2,0,range(.05,.092),h,col)
    }
   }
  }
  for(let [x,z] of [[14.884,-2.997],[6.191,-1.631],[19.92,-.316],[12.655,-3.611]]){
   let lamp=group(x,0,z,0,shop)
   post(lamp,0,.844,0,.026,1.664,0x615840)
   post(lamp,0,.03,0,.236,.059,0x765f3c)
   part(lamp,new T.CylinderGeometry(.187,.254,.355,16),0,1.521,0,1,1,1,0xf4ebdf)
   for(let i=0;i<3;i++)part(lamp,seatGeo,0,.65+.182*i,0,.114,.115,.114,0xb69067)
  }
  for(let x of [15.527,16.628]){
   const chair=group(x,0,-.742,-.286,shop)
   for(let s of [-1,1]){
    post(chair,s*.339,.382,-.254,.026,.767,0xa68357)
    post(chair,s*.339,.202,.226,.031,.404,0xa68357)
   }
   post(chair,0,.339,0,.445,.211,0x966d4e)
   for(let j=0;j<23;j++){
    const pt=(i,y)=>[.437*Math.cos(tau*i/23),y,.437*Math.sin(tau*i/23)]
    beam(chair,pt(j,.191),pt(j+1,.536),.014,0xe2c6a0)
    beam(chair,pt(j+1,.191),pt(j,.536),.014,0xc9a87a)
   }
   part(chair,seatGeo,0,.572,.05,.429,.144,.387,0xf1ebd7)
   if(x<16)part(chair,seatGeo,0,.703,-.264,.411,.331,.128,white)
  }
 }
