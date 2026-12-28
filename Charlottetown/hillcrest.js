// Street View source: Hillcrest at Orlebar (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=7LXg5bJI1dxG7w_7uq8prg&heading=65&pitch=0&fov=100
// Four views along the north sidewalk and ten stations spanning the two
// T junctions. Narrow dark resurfacing stops beside the second utility pole.
const hillcrest=group(-60.919,0,474.276,-pi/2+.0097)
{
 const p=hillcrest,save=seed
 seed=605139
 const recent=0x888380,mended=0xb3a7a0
 roadRun(p,7.912,45.311,-3.645,2.81,recent,[false,true],.0317)
 roadRun(p,45.311,51.519,-3.645,2.81,mended,[false,true],.0317)
 roadRun(p,51.519,61.936,-3.645,2.81,mended,[false,false],.0317)
 roadRun(p,61.936,111.957,-3.645,2.81,mended,[false,true],.0317)
 drivewayPath(p,7.293,110.746,-3.64,1.136,[[25.629,29.067],[42.09,45.286],[49.971,54.154],[84.008,87.977],[93.817,98.334],[109.197,110.9]])
 for(let [a,b] of [[7.192,8.949],[26.978,27.599],[46.063,108.817]])for(let x=a;x<b;x+=range(1.74,4.111)){
  const start=range(-3.106,.736)
  let pos=[[x,start]]
  for(let j=1;j<=23;j++)pos.push([Math.min(b,pos.at(-1)[0]+range(-.078,.188)),pos.at(-1)[1]+range(-.167,.171)])
  pavedPath(p,pos,range(.012,.029),pick([0x645751,0x6a5f58,0x84746a]),'plain',.038)
 }
 for(let [x,z,r] of [[52.744,-.845,.359],[108.919,-1.939,.334],[111.038,1.407,.334],[111.28,-2.476,.23]])grate(p,x,z,r)
 // Patchwork at the east stop and both corner aprons.
 for(let [x,z,w,d,c] of [[108.687,-1.692,2.098,3.274,0x9b9287],[109.973,1.436,1.084,2.665,0x9d9285],[108.469,2.042,.989,.739,0x958880],[109.128,-3.004,2.079,.983,0x938779]])patch(p,x,z,w,d,c,'road',.0352+.0001*z)
 apronLot(p,54.212,60.765,2.742,6.297,mended,'road',.0333)
 for(let [x,d,r] of [[51.237,1,3.019],[62.206,-1,1.467]]){
  for(let i=0;i<11;i++){
   let curve=j=>[x+d*r*Math.sin(j*pi/22),.0334,2.78+r*(1-Math.cos(j*pi/22))]
   face(p,[curve(i),[x+d*r,.0334,2.78],curve(i+1)],mended,'road')
  }
 }
 drivewayPath(p,94.196,109.423,2.937,.103,[],[],.059)
 cornerStop(p,62.852,4.596,0)
 signPost(p,62.852,4.596,0,'UPPER HILLSBOROUGH','HILLCREST')
 cornerStop(p,109.125,2.728,-pi/2)
 signPost(p,109.125,2.728,0,'ORLEBAR','HILLCREST')
 powerRun(p,[[-6.192,-3.257,10.732,null],[24.29,-4.91,9.083,false],[50.59,-4.927,9.661,true],[83.401,-5.881,9.44,false],[111.431,-7.638,9.93,true]],[6.245,7.128,9.976],.397)
 serviceLine(p,[24.29,5.489,-4.9],[22.077,5.972,-7.383],.167)
 serviceLine(p,[50.588,6.45,-4.914],[53.59,8.011,15.59],.361,.019)
 serviceLine(p,[50.587,5.946,-4.923],[58.642,6.427,-9.025],.259)
 serviceLine(p,[83.401,5.948,-5.881],[75.125,5.994,7.911],.265)
 serviceLine(p,[111.431,6.473,-7.638],[104.143,5.633,6.01],.46,.019)
 for(let [x,z,t,h,u,b] of [[83.401,-5.881,6.652,81.543,-6.135,2.064],[53.59,15.59,7.293,52.417,10.18,2.319],[53.59,15.59,8.049,52.417,10.447,2.166]]){
  beam(p,[x,t,z],[h,0,u],.012,0x60615a)
  beam(p,[h,0,u],[h+(x-h)*b/t,b,u+(z-u)*b/t],.042,0xd9b450)
 }
 for(let [x,z,h] of [[111.006,-7.219,1.362],[50.907,-5.285,.981]]){
  box(p,x,h*.5,z,.533,h,.482,0x6c7150)
  box(p,x,h-.066,z,.572,.152,.526,0x747956)
  for(let i=-4;i<=4;i++)box(p,x+.05*i,.191,z+.242,.012,.37,.006,0x373b31)
  box(p,x-.166,.799,z+.245,.095,.071,.024,0x453f39)
 }
 communityPost(p,15.162,-5.671,0)
 apronLot(p,25.61,29.365,-18.864,-4.69,0xae9b8b,'lot')
 apronLot(p,42.128,45.283,-14.225,-4.735,0xbba594,'lot')
 for(let x of [26.456,28.336,42.434,44.294])ribbon(p,x,-4.73,x+.138,-14.2,.49,0xa2917d,'lot',.021)
 gardenPickets(p,23.237,-8.796,25.701,-8.796,1.211,0xc6b7a3,.131)
 gardenPickets(p,26.076,-16.736,43.33,-16.736,1.314,0xb9ada3,.137)
 grove(p,[[27.255,-19.293,7.901,2.086,0x8d9831],[31.373,-16.939,8.38,3.103,0x768a2e],[35.839,-15.977,7.81,2.995,0x515c29],[39.421,-18.668,7.733,2.883,0x586d32],[44.566,-17.859,6.991,2.497,0x576127],[46.373,-7.468,6.088,2.356,0xa39a42],[48.276,-10.236,5.629,2.18,0x7f8b32],[45.99,-14.511,7.61,2.218,0x8b862e],[49.652,-6.638,4.17,1.591,0x747c2d]])
 for(let x=45.224;x<49.67;x+=.51)plant(p,x,range(-6.612,-5.718),.97,range(1.111,2.421),pick(greens))
 post(p,38.84,1.735,-14.211,.065,3.477,0xccccbd)
 box(p,38.84,3.509,-14.211,.544,.291,.421,0xe2dfc7)
 box(p,38.84,3.464,-13.97,.465,.134,.082,iron)
 permitSign(p,44.552,5.172,pi)
 permitSign(p,21.926,5.818,pi)
 grove(p,[[49.958,15.835,12.757,4.383,0x55692e]])
 const boulder=part(p,new T.DodecahedronGeometry(1,0),49.152,.279,8.924,.807,.595,.717,0x9e9992,'cement')
 boulder.rotation.set(.442,.797,.199)
 for(let x=48.263;x<49.941;x+=.439)plant(p,x,8.466,.218,.214,0x638233)
 // INCLUDE hillcrestBalcony
 // INCLUDE hillcrestPorches
 // INCLUDE hillcrestBlue
 // INCLUDE hillcrestGarden
 seed=save
}
