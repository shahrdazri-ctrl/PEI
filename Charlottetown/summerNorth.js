// Street View source: The white porch (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=YO4Oq0zLqc-LIOgDHeAI2w&heading=331&pitch=1&fov=86.08
// The paired blue doors and the timber porch on the north side.
// The west wall has the high quarter window and chimney, the east face
// is visible across the brick office's lawn from the next station.
{
 const c=0xe0e4e3,paper=0xefece4,blue=0x214681,slate=0x525f7d
 const w=9.121,d=10.281,h=6.002,rise=2.788
 const q=frontage(p,95.34,-12.36,w,d,h,rise,c,true,slate,.232)
 for(let s of [-1,1]){
  for(let j of [-2.17,2.467]){
   let wall=group(s*(w/2+.028),0,-d*.5,s*pi/2,q)
   pane(wall,j,1.979,.054,.946,1.476)
   pane(wall,j,4.769,.048,.794,1.207)
   if(s<0&&j<0)heatPump(wall,-3.823,2.588)
  }
  // Folded metal roof. Ribs follow the pitch all the way to the ridge.
  for(let u=-4.744;u<4.879;u+=.442){
   beam(q,[u,h+.149,-d*.5+s*(d*.5+.024)],[u,h+rise+.163,-d*.5],.018,0x69768b)
  }
  pane(q,s*2.784,2.003,.069,1.517,1.386,2,paper)
  drape(q,s*2.784,2.003,1.517,1.386,.072,s>0?0x9f9d90:0xb5ac94,.281)
  pane(q,s*2.706,5.092,.062,.531,1.205,1,paper)
  drain(q,s*4.528,h+.23)
  post(q,s*5.427,.126,.424,.058,2.024,paper).rotation.z=pi*.468
 }
 const arc=group(-w*.5-.067,0,-1.071,-pi/2,q)
 const pts=[[0,0,0]]
 for(let j=0;j<=12;j++)pts.push([Math.sin(j*pi/24)*.72,Math.cos(j*pi/24)*.72,0])
 face(arc,pts.map(([u,y])=>[u,y+4.967,.048]),0x545c63,'glass')
 for(let [k,l] of pts.entries()){
  let b=pts[(k+1)%pts.length]
  beam(arc,[l[0],l[1]+4.967,.078],[b[0],b[1]+4.967,.078],.044,white)
 }
 pane(q,-.356,5.431,.062,.576,.583)
 for(let [x,z] of [[-4.381,-.931],[-2.823,-6.094],[2.336,-4.013]])chimneypot(q,x,x< -4?7.812:9.382,z,.458,x< -4?7.802:2.697,0xa5614c)
 box(q,-2.718,4.619,.19,.432,.339,.451,0xb5b4af)
 for(let i=0;i<7;i++)box(q,-2.716,4.507+.038*i,.428,.349,.014,.027,0x606568)
 box(q,3.811,5.417,.077,.129,.247,.109,0x827462)
 post(q,3.824,3.783,.096,.027,3.224,0x969791)
 // One broad deck shared by the two entries and a separate stair opening.
 let f=group(-.675,0,.063,0,q),oak=0xca9c68
 entryGlass(f,-.619,.966,.057,0xe6e9e3,0x454039)
 box(f,.631,2.045,.065,1.053,2.219,.082,paper)
 box(f,.631,2.038,.117,.931,2.109,.065,blue)
 for(let i of [-1,1])for(let [y,dh] of [[1.54,.827],[2.556,.985]]){
  box(f,.633+i*.197,y,.153,.347,dh,.047,0x28518f)
  box(f,.633+i*.197,y,.179,.283,dh-.092,.03,blue)
 }
 post(f,.264,1.916,.188,.059,.08,0xafa67a).rotation.x=pi/2
 box(f,-.026,2.862,.182,.232,.298,.217,0xd6d0af,'lamp')
 box(f,-.083,.839,1.155,4.485,.237,2.358,oak,'wood')
 for(let x of [-2.209,-1.076,.331,2.107]){
  box(f,x,1.073,2.234,.104,2.114,.102,oak,'wood')
  box(f,x,2.128,2.234,.125,.082,.134,0xa87850)
 }
 for(let [a,b] of [[-2.208,-1.056],[.372,2.098]]){
  for(let j=0;j<10;j++)box(f,a+(b-a)*j/10,1.521,2.232,.043,1.114,.061,oak,'wood')
  for(let y of [1.034,2.067])box(f,(a+b)*.5,y,2.242,b-a,.081,.131,oak,'wood')
 }
 for(let s of [-1,1]){
  box(f,s*1.278,2.129,1.51,.132,2.359,.119,0xdea966,'wood')
  box(f,s*1.278,3.207,.808,.157,.168,1.708,oak)
  box(f,s*2.171,2.013,1.184,.124,.085,2.139,oak,'wood')
  for(let i=0;i<11;i++)box(f,s*2.178,1.505,.151+i*.193,.047,1.056,.051,oak,'wood')
  box(f,1.017*s,1.712,2.331,.346,.303,.044,0x3c886f)
 }
 pediment(f,0,3.185,1.458,2.816,.537,1.936,paper,paper,0x5c626b,'side',.119)
 box(f,.077,3.207,1.591,2.831,.125,.154,oak)
 steps(f,-.228,2.307,.932,1.224,5,.254,0xb6885a,0xbc936a)
 borderPath(p,94.499,-8.718,95.948,-4.386,.817,0xb19e8a)
 borderPath(p,94.642,-8.294,89.083,-8.073,.798,0xb09b7c)
 let drive=group(87.512,0,-4.347,.049,p)
 apronLot(drive,-1.65,1.663,-24.718,.093,0xdcccb3,'washed',.026)
 // The panel run is hidden behind the house. The open lawn
 // on the right reaches the swing and the hedge uninterrupted.
 privacyPanels(p,88.062,-25.1,.019,9.816,1.403,0x988670)
 // Keep the 6 x 11 previous board draws out of the next garden.
 for(let i=0;i<66;i++)r()
 for(let i=0;i<19;i++)plant(p,86.18+range(-.165,.243),-6.721-.919*i,.988,range(2.688,3.334),pick([0x385030,0x354526,0x4e5c2b]))
 for(let i=0;i<14;i++)plant(p,97.532+range(-.721,.717),-10.254+range(-.712,.892),.546,range(.46,2.061),pick([0x415324,0x61632e,0x68532c]))
 container(p,90.887,-5.321,0x566545)
 // The thicket at the back of the house meets the return behind
 // Gospel Hall. The two crossings see just one broad tree here,
 // with a swing and a thin sapling. See gospelYard.js.
 for(let k=0;k<18;k++){
  const h=range(1.87,2.643)
  const x=98.204+k*.638
  plant(p,x,-31.06+.225*Math.sin(.49*k),1.196,h,0x475526)
 }
 plant(p,87.167,-28.632,2.486,6.427,0x665432)
}
// Off-centre glazed porch, dark shutters, dormer and front walk.
{
 const c=0xeae2cb,stonework=0xc9af94,sh=0x48423b,slate=0x8c8a87
 const w=7.831,h=6.182,d=12.442
 const q=group(77.8,0,-11.66,0,p)
 walls(q,w,d,h,c,.353)
 hip(q,w,d,h,1.816,slate)
 let dorm=group(.208,0,-.836,0,q)
 box(dorm,0,7.002,-.874,2.322,1.513,2.051,c,'side')
 hip(dorm,2.392,2.141,7.737,.368,slate)
 pane(dorm,0,7.018,.178,.838,.596)
 chimneypot(q,-2.814,7.923,-3.228,.526,2.011,0xbd7054)
 for(let i of [-1,1]){
  for(let y of [2.487,5.272]){
   if(i<0&&y<3)continue
   pane(q,i*1.843,y,.066,1.451,1.335,2)
   shutterPair(q,i*1.843,y,.072,1.468,1.487,sh)
  }
  let a=group(i*3.954,0,-d/2,i*pi/2,q)
  for(let u of [-3.238,1.518])for(let y of [2.627,5.278])pane(a,u,y,.079,.917,1.274)
  drain(q,i*3.841,h)
 }
 heatPump(group(3.932,0,-3.014,pi/2,q),1.941,1.486)
 let e=group(-1.86,0,2.379,0,q)
 walls(e,3.487,2.475,3.635,c,.302)
 hip(e,3.536,2.528,3.666,.573,slate)
 entryGlass(e,.175,.828,.037,0xece4d4,0x525348)
 for(let i of [-1,1]){
  pane(e,i*1.133,2.428,.079,.858,1.418,2,0xf6f1e2)
  box(e,i*1.622,2.001,.117,.116,3.109,.134,white)
  let side=group(i*1.774,0,-1.153,i*pi/2,e)
  pane(side,.028,2.409,.047,1.919,1.381,3)
  drape(side,0,2.409,1.87,1.38,.069,0xc8bba9,.236)
 }
 box(e,.228,2.463,.249,.709,1.648,.043,0x9f9988,'glass')
 for(let y of [1.632,2.328,3.28])box(e,.217,y,.283,.73,.052,.046,white)
 steps(e,.222,.244,.813,1.573,4,.374,null)
 borderPath(p,76.182,-7.482,75.725,-4.412,.824,0xbcab97)
 for(let j=0;j<18;j++)plant(p,range(77.032,78.434),range(-9.313,-7.937),.426,range(.43,.953),pick([0x8a9d3e,0x7d832c,0x94a64b]))
 container(p,78.695,-8.286)
 apronLot(p,69.893,73.58,-27.848,-4.313,0xebcfac,'washed',.027)
 privacyPanels(p,69.241,-5.027,pi/2,20.609,1.842,0x925d44)
 for(let j=0;j<17;j++)plant(p,range(67.868,69.626),-5.41-j*1.185,1.036,range(1.116,2.188),pick([0x47562a,0x53652e,0x514d21]))
 grove(p,[[68.794,-7.285,6.238,2.43,0x5a6a28],[68.557,-15.421,7.652,3.936,0x5d6c2c],[69.361,-21.913,7.352,3.296,0x906a36]])
}
