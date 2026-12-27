// Street View source: Drain and cracked paving (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=PF4-XKFeupkkzjSz8T0aEQ&heading=132&pitch=-10&fov=43.16
// The first diagonal crack forks toward the sidewalk. The web of
// smaller fractures beside the pale residue is densest near the lane.
// Use narrow flat strips that follow the same height field as the ramp.
{
 const pos=[],colors=[],ix=[]
 const layer=group(257,0,133,0,p)
 const vertex=(x,z,c,h)=>{
  pos.push(x-257,shopGrade(x,z)+h,z-133)
  colors.push(c.r,c.g,c.b)
 }
 function crack(nodes,width=.023,split=false){
  const pts=[nodes[0]]
  for(let k=1;k<nodes.length;k++){
   const [x,z]=nodes[k-1],[u,t]=nodes[k]
   const n=Math.ceil(Math.hypot(u-x,t-z)/.11)
   for(let j=1;j<n;j++){
    const v=j/n
    pts.push([x+(u-x)*v+range(-.035,.035),z+(t-z)*v+range(-.032,.032)])
   }
   pts.push(nodes[k])
  }
  for(let k=0;k<pts.length;k++){
   const [x,z]=pts[k],[u,t]=pts[Math.min(pts.length-1,k+1)]
   const [a,b]=pts[Math.max(0,k-1)]
   const c=new T.Color(pick([0x29272a,0x29282a,0x1f2222,0x222125,0x27282a,0x39373a]))
   const v=Math.atan2(t-b,u-a),w=width*range(.217,.668)
   const n=pos.length/3
   for(let s of [-1,1])vertex(x+Math.sin(v)*s*w,z-Math.cos(v)*s*w,c,.0067)
   if(k)ix.push(n-2,n-1,n+1,n-2,n+1,n)
   if(split&&k>1&&k<pts.length-1&&r()<.135){
    const len=range(.126,.553),theta=v+pick([-1,1])*range(.581,1.331)
    const branch=[x+len*Math.cos(theta),z+len*Math.sin(theta)]
    // Add after the primary strip to keep its triangle indices adjacent.
    branches.push([[x,z],branch])
   }
  }
 }
 const branches=[]
 for(let line of [
  [[258.443,130.015],[258.311,130.79],[258.105,131.33],[258.234,131.94],[257.813,132.326],[257.733,133.39]],
  [[258.108,131.314],[257.841,130.892],[257.466,130.756],[257.235,130.245]],
  [[257.45,130.044],[257.754,131.127],[257.794,132.146],[257.761,132.727],[257.116,133.028],[256.781,132.892]],
  [[256.249,130.067],[256.115,131.273],[256.179,132.252],[255.832,132.538],[255.687,132.939],[255.373,133.496]],
  [[255.538,130.011],[255.6,130.613],[255.723,131.09],[256.174,131.479],[255.973,132.321]],
  [[255.687,132.953],[254.518,132.517],[253.647,132.697],[252.976,133.283],[252.632,133.976]],
  [[256.187,132.226],[256.753,132.452],[257.384,132.716],[257.992,133.642]],
  [[254.193,132.517],[253.859,133.632],[254.249,134.066],[254.372,135.766],[254.144,136.273],[254.257,137.709],[253.251,139.291]],
  [[259.646,130.033],[259.963,130.711],[260.635,131.202],[260.955,131.86],[260.821,132.37],[261.771,133.128]],
  [[262.943,130.087],[262.659,131.569],[263.213,132.607],[262.709,133.396],[262.55,134.003],[261.767,134.495]],
  [[251.816,132.671],[252.032,134.149],[251.834,135.203],[252.212,136.583],[251.988,137.716],[252.441,138.514]],
  [[252.836,144.663],[252.924,143.133],[253.821,141.035],[253.819,140.535],[254.028,139.986],[254.491,138.809]]
 ])crack(line,.024,true)
 for(let j=0;j<34;j++){
  const x=range(253.315,255.592),z=range(131.397,133.43),a=range(.129,.398)
  crack([[x,z],[x+range(-.363,.441),z+a],[x+range(-.38,.403),z+a*1.21]],.017,true)
 }
 for(let b of branches)crack(b,.011)
 // Pale irregular stain on top of the larger patch and beside the spout.
 for(let j=0;j<101;j++){
  const a=j*2.3999,l=range(.052,.626)
  const x=255.791+.957*l*Math.cos(a),z=133.331+.885*l*Math.sin(a)
  const w=range(.059,.182)*(1.07-l),h=range(.045,.198)*(1.08-l)
  const n=pos.length/3,col=new T.Color(pick([0x949390,0xaaa9a4,0xa6a59f,0xbeb8aa,0x878782]))
  for(let k=0;k<7;k++){
   const f=k*tau/7,y=range(.483,1.114)
   vertex(x+Math.sin(f)*w*y,z+Math.cos(f)*h*y,col,.0085+j*.000043)
   if(k>1)ix.push(n,n+k-1,n+k)
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 g.setAttribute('fields',new T.Float32BufferAttribute(colors,3))
 g.setIndex(ix);g.computeVertexNormals()
 part(layer,g,0,0,0,1,1,1,0xffffff,'tuft')
 const x=256.68,z=131.567
 const lid=group(x,shopGrade(x,z)+.006,z,0,p)
 lid.rotation.x=-Math.atan2(shopGrade(x,z+.081)-shopGrade(x,z-.081),.162)
 for(let [rad,h,c] of [[.183,.016,0x242426],[.149,.026,0x413936],[.121,.03,0x2c2525],[.109,.036,0x574941]]){
  part(lid,new T.CylinderGeometry(rad,rad,.012,24),0,h-.015,0,1,1,1,c)
 }
 for(let j=-3;j<=3;j++){
  const len=2*Math.sqrt(.094**2-(j*.024)**2)
  box(lid,0,.031,j*.024,len,.009,.008,0x302929)
 }
 for(let k=0;k<6;k++)post(lid,Math.sin(k*pi/3)*.132,.017,Math.cos(k*pi/3)*.132,.011,.009,0x786760)
}
