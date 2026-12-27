// Street View source: Tactile ramp at Fitzroy (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=5HI3u9C_Cxo72sMcYzZ4OA&heading=131.5&pitch=-32&fov=100
// The walk beside 165 turns at right angles. The far walk has an
// apron cut diagonally across the yellow panel at the corner.
{
 function panel(a,b,c,d,tone){
  const top=d?[a,b,c,d]:[a,b,c]
  face(p,top,tone,'cement')
  for(let j=0;j<top.length;j++){
   const [x,h,z]=top[j],[u,y,t]=top[(j+1)%top.length]
   face(p,[[x,h,z],[x,.006,z],[u,.006,t],[u,y,t]],j%2?0x9f978f:0xbcb1a5,'cement')
  }
 }
 const fresh=[0xe1dad0,0xe4ded6,0xdcd7cf,0xe1d8cf],old=[0xd1c4b4,0xcebfae,0xcebdaf]
 const west=z=>303.229+.078*softstep(134.72,153.418,z)
 const east=z=>315.409-.253*softstep(130,139,z)+.028*softstep(143,154,z)
 const gap=.014
 const pieces=(rows,edge,swatches)=>{
  for(let j=1;j<rows.length;j++){
   const start=rows[j-1],end=rows[j]-gap
   const [a,b]=edge(start),[c,d]=edge(end)
   panel(a,c,d,b,pick(swatches))
   // Cut lines beside the formed joints.
   if(j!==rows.length-1){
    const [u,w]=edge(end-.022)
    const [v,t]=edge(end-.029)
    face(p,[u,w,t,v].map(([x,h,z])=>[x,h+.0018,z]),0xb6aea2,'cement')
   }
   if(j%7===1){
    const [s,t]=edge(rows[Math.min(j+6,rows.length-1)])
    const middle=(a,b)=>axis(p,(a[0]+b[0])/2,(a[2]+b[2])/2)
    walkStrips.push([middle(a,b),middle(s,t),Math.hypot(b[0]-a[0],b[2]-a[2])])
   }
  }
 }
 panel([302.964,.047,129.05],[302.964,.087,130.374],[304.486,.121,130.483],[304.478,.082,129.236],0xd9cfc1)
 const breaks=[130.486,131.982,133.519,134.993,136.482,137.977,139.461,140.963,142.43,143.936,145.444,146.961,148.438,149.938,151.438,152.951,154.456,155.981,157.329]
 const drive=z=>Math.max(softstep(133.381,134.449,z)*softstep(139.863,138.543,z),softstep(149.786,150.801,z))
 pieces(breaks,z=>{
  const a=west(z),drop=drive(z)
  return [[a,.126-.024*drop,z],[a+1.281,.121-.043*drop,z]]
 },fresh)
 // The second ramp is broader, going from the old narrow panels
 // toward the fence and the newer poured paving on Cumberland.
 panel([314.27,.059,129.189],[314.264,.093,130.359],[316.251,.124,130.389],[316.291,.08,129.172],0xe4dbce)
 const ramp=group(315.014,.086,129.621,-.019,p)
 ramp.rotation.x=-.033
 box(ramp,0,0,0,.642,.012,.609,0xd6a53c)
 const stud=new T.CylinderGeometry(.009,.014,.0065,7)
 for(let i=-5;i<=5;i++)for(let j=-5;j<=5;j++)part(ramp,stud,.055*i,.009,.0535*j,1,1,1,0xedc361)
 for(let x of [-.296,.296])for(let z of [-.271,.271])post(ramp,x,.008,z,.008,.005,0x866f45)
 panel([315.417,.099,130.376],[315.404,.104,131.731],[316.247,.127,130.393],null,0xd1c5b6)
 const southBreaks=[130.372,131.732,133.186,134.628,136.018,137.453,138.91,140.344,141.772,143.23,144.686,146.118,147.575,149.03,150.472,151.9,153.383,154.813,156.255,157.329]
 pieces(southBreaks,z=>{
  const a=east(z),drop=softstep(151.136,152.392,z)
  return [[a,.119-.033*drop,z],[a-1.137,.102-.025*drop,z]]
 },fresh)
 const oldRun=[316.3,317.741,319.183,320.696,322.136,323.641,325.124,326.559,328.036,329.657,331.186]
 pieces(oldRun,x=>{
  const z=129.166+.021*softstep(316,331,x)
  return [[x,.078,z],[x,.116,z+1.16]]
 },old)
 // The existing curb stops short of the resurfaced corner, curving
 // away from the lawn at the end of the one-way approach.
 const lip=[[317.385,127.974],[317.711,127.979],[318.381,127.996],[319.477,128.01],[320.579,127.984],[321.977,127.969],[323.47,127.965],[325.195,127.95],[326.674,127.941],[328.22,127.933],[329.736,127.922],[331.186,127.913]]
 for(let j=1;j<lip.length;j++){
  const [a,b]=lip[j-1],[c,d]=lip[j]
  const h=x=>.069+.091*softstep(317.385,317.967,x)
  panel([a,h(a),b],[a,h(a)+.007,b+.157],[c-.009,h(c)+.007,d+.157],[c-.009,h(c),d],0xcbbeb1)
  face(p,[[a,h(a)-.008,b+.143],[a,.083,129.183],[c,.083,129.183],[c,h(c)-.008,d+.143]],0x96aa68,'grass')
 }
}
