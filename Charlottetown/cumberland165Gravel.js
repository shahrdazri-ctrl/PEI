// Street View source: Lane at 161 and 165 (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=w1Th6tb4RvEt1AmVoE11vA&heading=217&pitch=-12&fov=75.37
// The white crushed stone gathers in two curved strips and alongside
// the join with the asphalt. Keep the middle of each approach dark.
{
 const chips=[0x948272,0xa99989,0xb7a898,0x646060,0x827060]
 const pale=[0xbdbbb1,0xc9c6c0,0x999689,0x86817b,0xd2d2c7]
 const bank=[0x506620,0x64742f,0x7a7136,0x405728,0x686930]
 const grass=(a,b,d,n,hgt=.059)=>gardenFringe(p,a,b,d,hgt,n,bank,h)
 // Loose chips as one mesh. Push the darker face into the ground.
 const pts=[],fields=[],idx=[]
 function flake(x,z,r,c){
  const a=range(0,tau),u=Math.cos(a)*r,t=Math.sin(a)*r
  const v=pts.length/3,y=h(x,z),b=new T.Color(c)
  pts.push(x-u,y+.001,z-t,x+t*.66,y+.002,z-u*.66,
   x+u,y+.002,z+t,x-t*.76,y+.004,z+u*.76,x,y+.009+r*.354,z)
  for(let k=0;k<5;k++){
   const f=k===4?1.033:range(.541,.917)
   fields.push(b.r*f,b.g*f,b.b*f)
   if(k<4)idx.push(v+(k+1)%4,v+k,v+4)
  }
 }
 for(let i=0;i<2196;i++){
  const lane=r()<.58,lip=lane?front:rearApron
  const x=range(301.516,303.282),t=(x-301.51)/1.771,s=r()<.5?1:-1
  const edge=lane?136.369+softstep(.01,.99,t)*.263+s*(1.577+.402*t):153.158+s*(2.866+.189*t)
  const width=lane?3.147:5.762
  const z=r()<.725?edge-s*range(-.036,.235):edge-s*range(.179,width)
  if(x<lip(z)+.013||x>walkEdge(z)-.063)continue
  const coloured=Math.abs(z-edge)>.242||r()<.29
  flake(x,z,range(.006,.029),pick(coloured?chips:pale))
 }
 for(let j=0;j<554;j++){
  const z=range(150.243,156.072),x=rearApron(z)+.09+range(.025,.139)
  flake(x,z,range(.007,.022),pick(r()<.54?pale:chips))
 }
 for(let j=0;j<242;j++){
  const x=range(302.641,303.157),z=range(138.917,143.696)
  flake(x,z,range(.006,.022),pick([0x9c6043,0x773f24,0x6d3f2a,0x93624b]))
 }
 const grit=new T.BufferGeometry()
 grit.setAttribute('position',new T.Float32BufferAttribute(pts,3))
 grit.setAttribute('fields',new T.Float32BufferAttribute(fields,3))
 grit.setIndex(idx)
 grit.computeVertexNormals()
 part(p,grit,0,0,0,1,1,1,0xffffff,'tuft')
 for(let s of [-1,1]){
  const z=136.31+s*1.64
  grass([291.625,z],[301.372,z],.109,533)
  grass([301.433,z],[303.147,z+.239+s*.451],.078,154)
 }
 grass([291.37,134.797],[291.397,137.911],.069,264)
 grass([296.887,150.207],[301.523,150.156],.099,347,.073)
 grass([302.591,139.008],[302.841,143.319],.179,282,.039)
 // The warm repair in the first apron and two pale marks on the
 // shared drive are visible from either end of Cumberland.
 for(let [x,z,w,d,c] of [[302.214,136.839,.164,.118,0x9e6945],
   [300.443,152.588,.142,.137,0xb6aea7],[300.302,152.431,.151,.119,0xd1cac6]]){
  const mark=group(x,h(x,z)+.01,z,0,p)
  mark.rotation.z=Math.atan2(h(x+.102,z)-h(x-.102,z),.204)
  post(mark,0,0,0,w*.481,.013,c,'cement').scale.z=d*.506
 }
 for(let j=0;j<68;j++){
  let x=range(288.327,301.965),z=range(130.588,134.563)
  grass([x-.21,z],[x+.26,z+.197],.117,26,range(.036,.084))
 }
}
