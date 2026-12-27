// Street View source: Clipped gables (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=5p93csbw8GNPGyARkyrXgQ&heading=177&pitch=0&fov=95.23
// The navy cape. Its single wide dormer has two *pairs* of windows under
// standing seam metal. The roof flattens as it crosses the glazed porch.
{
 const c=0x465479,metal=0x657790,edge=0xeeeadd
 const a=group(73.49,0,15.11,pi,p)
 const w=7.961,h=4.956,d=9.48,rise=4.266
 walls(a,w,d,h,c,1.014)
 
 for(let sideSign of [-1,1]){
  let q=group(sideSign*(w/2+.011),0,-d/2,sideSign*pi/2,a)
  face(q,[[-d/2,h,.001],[.0,h+rise,.001],[d/2,h,.001]],c,'side')
  pane(q,.487,6.223,.056,.924,1.298)
  gableVent(q,.026,8.094,.468)
  for(let u of [-2.073,2.927])pane(q,u,3.151,.056,1.151,1.231,2)
  drain(a,sideSign*w/2,4.951)
 }
 const ridge=-d*.5,top=h+rise
 function sheet(x1,x2,z1,y1,z2,y2){
  face(a,[[x1,y1,z1],[x2,y1,z1],[x2,y2,z2],[x1,y2,z2]],metal,'tin')
  let n=Math.ceil((x2-x1)/.263)
  for(let j=0;j<=n;j++){
   let u=x1+(x2-x1)*j/n
   beam(a,[u,y1+.027,z1],[u,y2+.027,z2],.022,0x8999a9)
  }
  for(let u of [x1,x2])beam(a,[u,y1,z1],[u,y2,z2],.078,edge)
  box(a,(x1+x2)/2,y1-.034,z1,x2-x1,.149,.125,edge)
 }
 sheet(-4.263,4.263,.025,h,ridge,top)
 sheet(-4.263,4.263,-d-.123,h,ridge,top)
 sheet(-4.267,4.267,2.628,4.119,-.354,5.211)
 box(a,.028,2.529,1.081,7.781,3.287,2.349,c,'side')
 for(let s of [-1,1]){
  let f=group(3.895*s,0,1.138,pi/2*s,a)
  face(f,[[-1.126,4.083,0],[1.126,4.083,0],[-s*1.126,4.923,0]],c,'side')
  pane(f,.007,3.074,.064,2.004,1.432,3)
  box(a,s*3.865,2.559,2.297,.126,3.201,.118,edge)
 }
 let dorm=group(.041,0,-.541,0,a)
 box(dorm,0,5.912,-1.202,5.292,2.104,2.562,c,'side')
 for(let s of [-1,1]){
  face(dorm,[[2.635*s,6.881,0],[2.635*s,6.882,-1.953],[2.635*s,9.147,-4.153]],c,'side')
  pane(dorm,1.302*s,5.919,.132,1.374,1.267,2,edge)
  drape(dorm,1.302*s,5.919,1.369,1.249,.153,0xc6c2ac,.262)
 }
 sheet(-2.89,2.995,-.071,6.647,ridge,top+.04)
 chimneypot(a,-.617,9.877,-4.819,.713,1.512,0x955346)
 for(let [u,b,n] of [[-2.339,2.679,4],[-.047,1.643,2],[3.015,1.288,2]]){
  pane(a,u,3.079,2.318,b,1.413,n,edge)
  drape(a,u,3.079,b,1.436,2.337,0xd8d0b6,.354)
  for(let j=0;j<Math.floor(b*7);j++)box(a,u-.459*b+j*.139,3.067,2.447,.061,1.359,.021,0xd7cdb9)
 }
 entryGlass(a,1.679,1.687,2.348,0x73846c)
 const deck=group(1.693,1.002,2.461,0,a)
 box(deck,0,.597,.446,2.141,.174,1.107,0xcac4b4,'wood')
 for(let k of [-1,1]){
  for(let u of [.891,1.267])box(deck,k*u,.889,.946,.089,1.733,.091,edge)
  for(let y of [.913,1.304,1.68])box(deck,k*1.271,y,.959,1.233,.093,.094,edge)
 }
 steps(deck,0,.923,.681,1.236,4,.292,edge,0xa79b8d)
 function high(x,z){return localBank(...axis(p,x,z))}
 pathSlope(p,71.794,10.769,70.948,3.14,.641,(x,z)=>.063+high(x,z),'cement',0xac957b,33)
 for(let [x,z,w,h] of [[69.338,14.113,.719,2.761],[69.095,13.072,.77,2.479],[72.961,11.239,.537,1.923],[76.201,11.496,1.72,2.136],[76.905,7.231,1.11,1.797],[78.913,5.359,.904,2.127]]){
  plant(p,x,z,w,h,pick([0x354829,0x3b5029,0x777237,0x626e2e]))
 }
 gardenFringe(p,[73.168,9.577],[75.048,4.663],1.071,.682,1260,[0xaba05a,0x9e8b46,0x737032],high)
 gardenFringe(p,[68.333,12.014],[68.415,19.223],.311,.621,518,[0x926f36,0x93912d,0x697131],high)
 floweringBorder(p,[[68.282,11.864],[69.927,11.26],[70.441,10.948]],.956,.551,0x496331,[0x966891,0xce7451,0xb3944d])
}

// Two clipped gable roofs. The sloping end facets start above the attic
// windows and stop short of the ridge. The hip length differs at each end.
{
 function clipped(x,z,w,d,h,c,tile,cut,cap,peak){
  const q=group(x,0,z,pi,p),s=w*.5
  walls(q,w,d,h,c,.264)
  q.remove(q.children[q.children.length-1])
  const e=.216,a=s+e,b=cut+.139
  for(let t of [0,-d]){
   let edge=t===0?1:-1
   let front=group(0,0,t,edge<0?pi:0,q)
   face(front,[[-s,h,0],[s,h,0],[cut,cap,0],[-cut,cap,0]],c,'side')
   face(front,[[-b,cap,e],[b,cap,e],[0,peak,-cut*1.286]],tile,'roof')
   box(front,0,cap,e,b*2,.172,.127,white)
   for(let i of [-1,1]){
    beam(front,[i*a,h,e],[i*b,cap,e],.088,white)
    beam(front,[i*b,cap+.023,e],[0,peak+.043,-cut*1.286],.059,0x63544a)
   }
  }
  for(let i of [-1,1]){
   face(q,[[a*i,h,e],[a*i,h,-d-e],[b*i,cap,-d-e],[b*i,cap,e]],tile,'roof')
   face(q,[[b*i,cap,e],[b*i,cap,-d-e],[0,peak,-d+cut*1.286],[0,peak,-cut*1.286]],tile,'roof')
   box(q,a*i,h,-d*.5,.14,.148,d+.482,white)
   drain(q,i*s,h+.061)
  }
  beam(q,[0,peak,-cut*1.286],[0,peak,-d+cut*1.286],.082,tile)
  return q
 }
 const azure=0x8eabd0,dusk=0x5d6274,slate=0x68636a
 let a=clipped(56.561,13.106,7.146,10.759,5.325,azure,0x686871,1.141,7.486,8.499)
 let b=clipped(45.892,13.566,7.158,13.727,5.649,dusk,0x8f726b,1.363,7.822,9.262)
 for(let [q,depth,mat] of [[a,10.759,azure],[b,13.727,dusk]]){
  for(let s of [-1,1]){
   const side=group(s*3.603,0,-depth*.5,pi*.5*s,q)
   for(let [u,y,w,h,n] of [[-2.861,3.103,1.138,1.056,2],[2.205,3.053,1.602,1.109,3],[-.121,1.221,.726,.617,2]]){
    pane(side,u,y,.047,w,h,n,white)
   }
   box(side,0,2.392,.037,depth-.13,.123,.062,mat)
   if(s>0&&q===b){
    entryGlass(side,-.882,.398,.084,white)
    steps(side,-.862,.211,.404,1.074,2,.278,iron,0x977c66)
   }
  }
  chimneypot(q,1.756,q===a?8.063:8.567,-5.116,.579,2.216,0x885644)
 }
 // Three narrow upper lights and a skylight on the side of the blue roof.
 pane(a,.109,5.798,.059,2.043,1.233,3,white)
 for(let j of [-1,1])box(a,.109+j*.333,5.796,.184,.081,1.227,.051,white)
 let skylight=group(-2.629,6.364,-5.077,-pi/2,a)
 skylight.rotation.order='YXZ'
 skylight.rotation.x=-.821
 pane(skylight,0,0,.042,1.041,1.223,1,0x989890)
 for(let x of [-.868,.944])pane(b,x,5.941,.043,.792,1.547,1,white)
 // The upper room projects through the west roof, facing the unmarked lane.
 const dorm=group(3.051,0,-6.691,pi/2,b)
 box(dorm,0,6.227,-1.117,3.107,2.139,2.315,dusk,'side')
 gable(dorm,3.192,2.974,7.295,.91,dusk,0x92594d)
 pane(dorm,.518,6.528,.129,1.593,1.072,2)
 pane(dorm,-.829,6.537,.133,.603,1.074)
 let e=group(.061,0,2.146,0,a)
 walls(e,4.991,2.216,4.003,azure,.382)
 porchRoof(a,.078,4.122,5.64,2.54,.867,0x45404a)
 entryGlass(e,1.261,1.178,.091,0xd59880,0x625248)
 for(let [x,w] of [[-1.881,.887],[-.802,.937],[.293,.951],[2.076,.373]]){
  pane(e,x,2.847,.072,w,1.596,1,white,true)
  drape(e,x,2.811,w,1.596,.081,0xbeafa7,.251)
  box(e,x,3.595,.181,w+.075,.263,.04,0xe7e5d7,'side')
 }
 for(let x of [-1.872,-.792]){
  box(e,x,1.924,.257,1.022,.227,.363,0x443130,'wood')
  box(e,x,2.031,.244,1.099,.078,.41,0x64534e)
  floweringBorder(e,[[x-.449,.285],[x+.437,.26]],2.041,.313,0x394f20,[0xa6494d,0xa186a1,0xedd3bf])
 }
 for(let t of [-1,1]){
  let side=group(t*2.511,0,-1.074,t*pi/2,e)
  pane(side,0,2.844,.021,1.752,1.726,2,white,true)
  for(let k=0;k<14;k++)box(e,-2.414+.238*k,.51,.094,.026,.461,.06,white).rotation.z=t*.68
 }
 steps(e,1.487,.222,1.154,1.632,6,.294,0x3e4348)
 borderPath(p,54.983,9.031,53.353,3.013,.721,0xb99d85)
 for(let i=0;i<8;i++)plant(p,range(55.8,59.014),range(10.19,10.875),.394,range(.614,1.482),pick([0x324423,0x384524,0x495327]))
 borderPath(p,55.843,9.621,59.537,9.881,.149,0x827363)
 let c=group(1.173,0,2.011,0,b)
 walls(c,3.889,2.149,3.941,dusk,.367)
 porchRoof(b,1.163,4.023,4.538,2.375,.643,0x715346)
 entryGlass(c,1.078,1.053,.051,0xcecbc1)
 for(let x of [-1.357,-.181]){
  pane(c,x,2.839,.066,1.026,1.434,1,white,true)
  box(c,x,2.723,.187,1.008,.363,.036,0xddd9d3,'side')
 }
 pane(b,-1.994,2.588,.067,1.678,1.648,2,white,true)
 for(let s of [-1,1]){
  let side=group(s*1.963,0,-1.072,s*pi/2,c)
  pane(side,.02,2.817,.04,1.768,1.446,2)
  box(c,1.043+s*.548,2.422,.103,.086,2.958,.119,white)
 }
 steps(c,1.086,.176,1.077,1.728,6,.301,0x483a38,0x966f5a)
 for(let [x,z,w,h] of [[52.858,12.321,1.125,2.348],[59.527,11.145,1.178,2.837],[60.546,14.211,.737,1.661],[60.538,17.774,.987,1.641],[60.652,19.946,.938,1.553],[48.538,10.116,1.397,1.187],[46.626,10.388,.707,.911],[45.27,10.236,.67,.707]]){
  plant(p,x,z,w,h,pick([0x40552b,0x455522,0x375025,0x4e6329]))
 }
 // Rounded yellow-leaf shrub breaking the sightline through the gap.
 for(let j=0;j<19;j++){
  let a=j*2.399,r=.199+.314*Math.sqrt(j)
  let x=51.178+r*Math.cos(a),z=7.467+r*.91*Math.sin(a)
  let tip=3.986-.486*r*r+range(-.124,.214)
  beam(p,[51.201,.044,7.498],[x,tip*.68,z],range(.026,.056),0x645343)
  onSite(p,x,z,(u,s)=>rosette(u,tip*.596,-s,.616,.764,.763,pick([0x8e8339,0x798035,0x899040,0x6d7831]),12,1))
 }
 onSite(p,51.178,7.391,(u,s)=>mapleCrown(u,s,2.307,4.097,.384,[0x83913e,0x8c7438,0x607232,0x8c8a46]))
 grove(p,[[43.156,5.777,10.978,4.609,0x405726],[50.28,27.641,9.721,4.878,0x5c662b],[67.668,29.146,12.764,5.111,0x455128]])
 // Split, weathered concrete in front of the two sheds. Long grass follows
 // the central joint and the offsets at each transverse seam.
 let lane=group(63.554,0,3.049,-.022,p),n=14
 for(let k=0;k<n;k++){
  let z=k*2.104,mid=.076*Math.sin(k*.725)
  for(let s of [-1,1]){
   let u=mid+.769*s
   const slab=box(lane,u,.023,z+1.061,1.461+range(-.038,.012),.079,2.048+range(-.049,.018),pick([0xd0b9a0,0xc4ae99,0xd9c6ae,0xd1bca2]),'cement')
   slab.rotation.y=range(-.016,.015)
   let path=[]
   for(let j=0;j<12;j++)path.push([mid+s*(j*.131),z+.521+.357*Math.cos(j*.365+k*.944)+range(-.064,.079)])
   if(k%2===1)pavedPath(lane,path,.012,0x6f5f4c,'plain',.065)
   gardenFringe(lane,[mid,z],[mid+1.411*s,z],.031,.103,44,[0x5c6329,0x877b33,0x5d732d],()=>.01)
  }
  gardenFringe(lane,[mid,z],[mid,z+2.104],.046,.114,74,[0x69732b,0x565624,0x698038],()=>.014)
 }
 const shed=frontage(p,62.337,33.173,5.093,5.739,2.968,1.237,0x9fa6a4,false,slate)
 serviceBay(shed,-.211,.112,.113,2.768,2.209,0xefeddf,0)
 const barn=frontage(p,55.545,32.189,6.769,7.223,2.742,.513,0xd0cfbf,false,0x747475)
 door(barn,-.586,.064,.144,0x938f83)
 park(p,64.226,25.731,3.123,0xdcdfdc,1)
 privacyPanels(p,43.637,23.717,-pi*.504,8.271,1.911,0x845746)
}
