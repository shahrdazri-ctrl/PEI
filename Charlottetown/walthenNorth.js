// Street View source: Two red chairs (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=q-ZYdmNOT36J0cOwJyMYPQ&heading=335&pitch=5&fov=86.08
// Across from the side garden, the white end house has an almost centred
// entrance. Two three-over-three sash pairs sit under a narrow shingle skirt.
{
 const cloud=0xebece6,ink=0x38372e
 const houseFront=frontage(p,16.428,16.541,9.344,9.79,5.624,2.6,cloud,true,0x605f58,.531)
 const q=houseFront
 for(let s of [-1,1]){
  pane(q,2.691*s,4.739,.079,.818,1.432,1,ink,true)
  for(let j of [-1,1])pane(q,2.71*s+j*.486,1.941,.09,.861,1.685,1,ink,true)
  drain(q,s*4.596,5.93)
 }
 pane(q,-.04,4.988,.087,.599,.745,1,ink,true)
 box(q,0,3.257,.241,10.038,.118,.919,0x444648,'roof').rotation.x=.533
 box(q,0,3.016,.646,9.923,.125,.127,white)
 door(q,-.041,.639,.169,0x393b39,true)
 pane(q,-.585,1.842,.198,.261,1.791,1,ink)
 wallLantern(q,.813,2.186,.171)
 gable(group(0,0,1.684,0,q),2.497,2.488,3.018,.681,cloud,0x565450)
 for(let x of [-1.087,1.085]){
  box(q,x,1.789,1.416,.144,2.489,.143,white)
  box(q,x,.591,1.441,.264,1.117,.341,0x974b2f,'redBlock')
  box(q,x,1.124,1.436,.321,.123,.372,white)
 }
 deck(q,0,2.61,.567,1.574,0xc8bead,false)
 const balcony=group(5.474,0,-3.115,pi*.5,q)
 walls(balcony,6.318,1.128,3.119,cloud,.423)
 for(let x of [-1.894,.672])pane(balcony,x,1.939,.068,1.264,1.433,2,ink,true)
 box(q,5.114,3.157,-2.689,2.121,.187,7.125,cloud)
 apartmentRail(q,5.998,3.226,-2.618,6.741,pi*.5,cloud)
 apartmentRail(q,5.3,3.226,.78,1.46,0,cloud)
 pane(q,5.281,2.147,.13,1.066,1.446,1,ink,true)
 const cl=group(4.729,0,-4.862,pi*.5,q)
 box(cl,.599,4.531,.066,.682,9.073,.672,0xa5513c,'redBlock')
 box(cl,.586,9.036,.064,.754,.135,.784,0x7c4034)
 for(let x of [-2.148,1.866])pane(cl,x,4.631,.084,.947,1.372,1,ink,true)
 const end=group(-4.714,0,-4.687,-pi*.5,q)
 pane(end,2.414,1.926,.083,.982,.994)
 pane(end,.832,4.629,.091,.653,1.225,1,ink)
 pane(end,-.819,4.509,.087,.683,1.311,1,ink)
 box(end,-1.607,1.586,.125,.42,.378,.179,0xb8bcb6)
 
 apronLot(p,15.879,16.879,7.381,14.708,0xb59a79,'redBlock',.044)
 for(let [a,b] of [[15.633,9.182],[16.962,23.874]])clippedHedge(p,a,8.471,b,8.421,.87,.557)
 for(let x of [15.285,17.698])clippedHedge(p,x,8.772,x,14.384,.837,.486)
 clippedHedge(p,24.973,9.949,24.589,25.444,.788,.43)
 plant(p,24.891,8.207,4.593,15.173,0x526b23)
 plant(p,23.117,8.083,1.067,1.413,0x425a26)
 plant(p,12.253,14.952,.947,1.173,0x728537)
 plant(p,19.209,14.638,1.293,1.142,0x688629)
 columnFir(p,6.582,12.509,1.214,4.103,0x354b2a)
 // The adjacent single garage has a low hipped cap and angled driveway.
 let garage=group(3.109,0,18.167,pi,p)
 walls(garage,4.521,6.814,2.633,0xe5e9e7,.241)
 hip(garage,4.535,6.799,2.628,1.258,0x4f5152)
 serviceBay(garage,0,.081,.079,3.284,2.263,0xe8e7df,0)
 pavedPath(p,[[3.652,7.336],[3.838,12.754],[3.221,17.973]],3.342,0xb4a99e,'lot',.025)
 plant(p,5.06,17.668,1.461,2.533,0x405a2d)
 for(let [x,z] of [[8.392,21.775],[10.379,27.474],[8.606,32.127]])plant(p,x,z,3.834,11.342,0x425927)
}
// Rose siding and pointed double gable behind a thin wooden fence.
{
 const peach=0xd2af98,top=0x6c5d4c,trim=0xeee7d9
 const houseA=frontage(p,26.689,-10.283,8.382,12.986,5.197,2.221,peach,true,top,.945)
 const a=group(-2.268,0,.674,0,houseA)
 walls(a,3.399,.679,3.582,peach,.931)
 gable(a,3.436,7.163,3.569,4.172,peach,top)
 for(let x of [-1.414,1.414])drain(a,x,3.745)
 pane(a,.025,5.301,.084,.729,1.119,1,trim,true)
 pane(a,-.689,2.649,.076,.73,1.189,1,trim,true)
 door(a,.782,1.021,.087,0x303336,true)
 const porch=group(.796,0,1.749,0,a)
 gable(porch,1.539,2.213,3.143,1.489,peach,top)
 for(let x of [-.656,.681]){
  box(porch,x,1.977,-.119,.121,2.358,.112,trim)
  apartmentRail(porch,x,1.124,-.817,1.624,pi*.5,0x43413e)
 }
 box(porch,0,.893,-.803,1.658,.239,1.831,0x998578,'wood')
 steps(porch,-.016,.068,1.034,1.506,6,.249,iron)
 let dorm=group(1.921,0,.221,0,houseA)
 box(dorm,0,5.478,-.742,2.462,1.507,1.495,peach,'side')
 box(dorm,0,6.464,-1.056,2.797,.134,2.645,top,'roof').rotation.x=.187
 pane(dorm,0,5.385,.111,1.799,1.523,2,trim,true)
 pane(houseA,1.921,2.504,.123,1.844,1.643,2,trim,true)
 box(houseA,.543,6.909,-3.572,.454,1.993,.497,0x9e4a32,'redBlock')
 for(let k of [-1,1]){
  let end=group(k*4.241,0,-6.042,k*pi*.5,houseA)
  for(let x of [-3.187,.423,3.443]){
   pane(end,x,5.241,.074,.861,1.387,1,trim,true)
   pane(end,x,2.249,.085,1.18,1.109,2)
  }
 }
 const detached=frontage(p,32.357,-22.508,3.917,5.022,2.479,1.217,0xbfa48d,false,0x726458,.146)
 serviceBay(detached,0,.058,.066,3.028,2.184,0xccb095,0)
 apronLot(p,31.26,34.631,-22.707,-5.039,0xae9681,'lot')
 park(p,32.662,-10.571,pi+.06,0x292b36,0)
 pavedPath(p,[[25.065,-5.156],[25.222,-6.886]],.927,0xb8a491,'washed',.022)
 gardenPickets(p,5.215,-5.655,24.198,-5.531,1.178,0xe8e1d1,.157)
 gardenPickets(p,24.326,-5.448,24.346,-8.037,1.137,0xf8f4e7,.148)
 netRail(p,4.987,-5.721,4.947,-10.473,1.043,white,false)
 gardenPickets(p,4.947,-10.468,4.812,-20.91,1.036,0xe7e0cd,.152)
 gardenPickets(p,34.276,-7.134,34.502,-25.875,1.388,0xe8e3dc,.189)
 for(let [x,z,w,h,c] of [
  [13.297,-8.759,5.396,18.234,0x596525],[8.547,-14.881,4.03,13.182,0x436025],
  [5.642,-10.178,3.428,6.978,0x465825],[8.998,-8.276,1.862,2.538,0x466922],[6.339,-7.862,1.794,2.752,0x466628],[5.5,-15.855,2.571,5.135,0x38552d],[12.24,-19.896,3.126,9.447,0x506d28],
  [25.836,-8.109,1.319,1.553,0x687139],[28.281,-8.53,1.104,1.403,0x4d6227],
  [29.84,-8.311,.952,2.361,0x833f28],[37.321,-21.934,3.931,11.73,0x69702a]
 ])plant(p,x,z,w,h,c)
 beam(p,[34.303,7.344,-5.498],[34.674,.168,-11.814],.015,iron)
 beam(p,[34.522,2.719,-9.58],[34.655,.167,-11.821],.038,0xefc652)
 // Trampoline with a raised net and stacks of support tubes.
 let ring=group(17.353,0,-11.402,0,p)
 post(ring,0,.829,0,1.87,.054,0x2a2e34)
 for(let i=0;i<16;i++){
  let f=(n,y,d=1.827)=>[Math.sin(n*pi/8)*d,y,Math.cos(n*pi/8)*d]
  for(let y of [.823,2.501])beam(ring,f(i,y),f(i+1,y),y===.823?.05:.015,y<1?0x517088:iron)
  if(i%2===0){beam(ring,f(i,.036),f(i,2.525),.029,0x5f676a);beam(ring,f(i,1.473),f(i,2.545),.048,0x2379a4)}
  for(let j=0;j<5;j++)beam(ring,f(i+j*.2,.878),f(i+j*.2,2.504),.006,0x404444)
 }
}
