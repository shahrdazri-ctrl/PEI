// Street View source: 84 Walthen (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=31EKz2QiE5RYKtRF0-bnJw&heading=65&pitch=3&fov=99.54
// No. 84. This is the summer panorama with the two bicycles on the
// lawn. The oblique view from farther north shows the dormer return,
// the chimney and the steps beyond the end post more clearly.
{
 const c=0xe8e6db,grey=0x69645e,navy=0x384a5c
 const h=group(-67.196,0,17.391,pi,p)
 walls(h,8.083,9.583,7.741,c,.778)
 hip(h,8.331,9.743,7.793,2.741,0x5a5c60)
 const dormer=group(.091,0,-.492,0,h)
 box(dormer,0,8.632,-1.175,2.596,1.699,2.339,c,'side')
 pane(dormer,0,8.887,.085,1.745,.94,2)
 box(dormer,-.45,8.887,.173,.721,.882,.035,0x8894a1,'glass').rotation.y=-.435
 box(dormer,0,9.459,-1.13,2.761,.158,2.563,white)
 hip(dormer,2.487,2.451,9.531,.324,0x616268)
 chimneypot(h,-2.154,10.494,-4.185,.538,2.795,0x764230)
 for(let y of [2.615,6.302]){
  let u=-1.862
  pane(h,u,y,.085,1.991,1.729,2)
  for(let d of [-1,1]){
   let x=u+1.346*d
   box(h,x,y,.091,.597,1.942,.112,0x314256)
   for(let k of [-1,1]){
    box(h,x,y+k*.46,.176,.411,.803,.046,0x2b394c)
    box(h,x,y+k*.463,.204,.366,.72,.028,0x405164)
   }
  }
 }
 pane(h,2.821,6.033,.11,.949,1.932)
 box(h,2.676,5.026,.182,1.11,.964,.096,0xcabfb1,'wood')
 starMedallion(h,.765,6.219,.164,.526,0x524e3f)
 for(let side of [-1,1]){
  let f=group(4.072*side,0,-4.842,side*pi*.5,h)
  let base=group(4.076*side,0,-6.036,side*pi*.5,h)
  for(let v of [-1.424,.324,2.373])pane(base,v,.48,.092,.89,.374)
  pane(f,.174,6.504,.113,1.376,.811,3)
  if(side<0){
   for(let x of [-2.935,2.671])pane(f,x,2.738,.102,.958,1.363)
   pane(f,2.707,6.049,.117,.945,1.421)
  }
  drain(f,4.753*side,7.656)
 }
 // Facade, open pillared veranda and short accessible upper terrace.
 const deckH=1.049,depth=2.026
 box(h,0,.522,depth*.5,8.192,1.035,depth,0x50565a,'wood')
 box(h,0,.998,depth*.5,8.341,.139,depth+.142,0xb9a08b,'wood')
 porchRoof(h,-2.001,4.416,4.823,depth+.343,.676,0x635f59)
 box(h,2.217,4.391,1.125,4.321,.316,2.433,white)
 box(h,2.236,4.592,1.046,4.333,.1,2.451,0x89827a,'tin')
 box(h,0,4.187,2.074,8.412,.222,.225,0xe2ddcf)
 for(let x of [-4.046,-.851,.749,2.379,4.034]){
  box(h,x,2.589,1.992,.153,3.156,.173,white)
  for(let y of [1.157,3.966,4.063])box(h,x,y,1.992,.187,.097,.216,0xedeadd)
  if(x>1)box(h,x,5.11,2.159,.076,1.154,.077,white)
 }
 for(let [x,w] of [[-2.487,3.117],[-.039,1.541],[3.213,1.562]])apartmentRail(h,x,deckH,2.039,w)
 for(let side of [-1,1]){
  apartmentRail(h,side*4.073,deckH,1.022,1.918,pi*.5)
  apartmentRail(h,2.253+side*1.879,4.645,1.095,2.196,pi*.5)
 }
 apartmentRail(h,2.24,4.645,2.188,3.797)
 box(h,.391,4.895,1.109,.096,.557,2.298,c,'side')
 const d=group(1.457,deckH+.028,.103,0,h),red=0x924f36
 box(d,.129,1.159,.024,1.512,2.378,.123,white)
 box(d,0,1.106,.117,1.033,2.19,.105,red,'wood')
 box(d,.695,1.122,.131,.321,2.2,.089,red,'wood')
 box(d,0,1.42,.186,.572,1.102,.052,0x292020,'glass')
 for(let i=-1;i<2;i++){
  box(d,i*.293,.37,.171,.226,.469,.055,0x9a5942,'wood')
  for(let j=0;j<5;j++)box(d,i*.231+j*.047-.097,.709,.191,.031,.123,.041,0x331f1b)
 }
 // The sides and curved corners of the dark inset in the storm door.
 for(let j=0;j<16;j++){
  let a=pi*j/8
  let u=.344*Math.sign(Math.sin(a))*Math.pow(Math.abs(Math.sin(a)),.461)
  let y=1.443+.577*Math.sign(Math.cos(a))*Math.pow(Math.abs(Math.cos(a)),.448)
  let b=pi*(j+1)/8,ux=.344*Math.sign(Math.sin(b))*Math.pow(Math.abs(Math.sin(b)),.461)
  let uy=1.443+.577*Math.sign(Math.cos(b))*Math.pow(Math.abs(Math.cos(b)),.448)
  beam(d,[u,y,.211],[ux,uy,.211],.039,0x28201d)
  if(j%4!==0)post(d,u,y,.204,.051,.059,0x241f1e).rotation.x=pi*.5
 }
 post(d,-.465,1.056,.22,.038,.098,0xbc8855).rotation.x=pi*.5
 box(d,.686,1.445,.195,.243,.967,.036,0x5a5850,'glass')
 for(let k=-4;k<=4;k++)for(let s of [-1,1])beam(d,[.575,1.437+.099*k-.065*s,.22],[.791,1.437+.099*k+.065*s,.22],.005,0x9f9987)
 box(d,.1,2.496,.012,1.469,.165,.118,white)
 sign(d,0,2.476,.096,.318,.191,'rgba(0,0,0,0)',(g,t)=>t('84',.159,.1,.175,.245,'#241f1b'))
 box(d,1.341,1.281,.026,.441,.275,.211,0x333532)
 box(d,1.34,1.437,.042,.478,.042,.277,0x3e3838).rotation.x=.125
 for(let s of [-1,1])beam(d,[1.339+s*.125,1.154,.021],[1.334+s*.125,1.033,.024],.019,iron)
 for(let j=0;j<8;j++){
  let g=group(-1.272,1.455,.061,0,d)
  g.rotation.z=j*pi/4
  part(g,brakeRing,0,.198,0,.874,1.441,.697,0x3f3834)
 }
 part(d,brakeRing,-1.272,1.455,.099,1,1,1,0x252629)
 // Hanging rope chair to the right of the door.
 const chair=group(3.217,2.957,1.128,-.197,h)
 beam(chair,[0,1.042,0],[0,.468,0],.016,iron)
 beam(chair,[-.63,.446,0],[.63,.446,0],.025,0x935b38)
 for(let k of [-1,1]){
  beam(chair,[k*.566,.427,0],[0,.967,0],.009,0xa48a69)
  for(let t=0;t<=6;t++)beam(chair,[k*.558,.419,0],[k*.358,-1.407+.332*Math.sin(.5236*t),-.331+.115*t],.007,0xd3c399)
 }
 for(let i=0;i<9;i++)box(chair,0,-1.369+.2*Math.pow(i/5-1,2),-.279+i*.081,.837,.037,.084,0xc1af8c).rotation.x=.471-.093*i
 steps(h,1.549,2.057,1.058,1.557,5,.315,0x232325,0x75534a)
 for(let i=0;i<5;i++)box(h,1.551,.947-.211*i,2.366+.315*i,1.545,.166,.054,0x895547,'wood')
 borderPath(p,-68.632,7.483,-68.728,13.881,.897,0xb6a69a)
 // Fan-shaped timber edging and the hostas either side of the steps.
 let edging=[[-63.132,15.356],[-63.184,14.558],[-65.151,14.046],[-67.941,13.662],[-69.631,13.615],[-71.636,14.118],[-72.438,15.161],[-72.683,16.647]]
 for(let i=1;i<edging.length;i++){
  if(i===4)continue
  let [x,z]=edging[i-1],[u,v]=edging[i]
  for(let j of [.069,.182])beam(p,[x,j,z],[u,j,v],.071,0x826849)
  post(p,x,.169,z,.077,.334,0x564438)
  ribbon(p,x,z+.31,u,v+.31,.738,0x644532,'washed',.039)
 }
 for(let x of [-63.621,-64.438,-65.375,-66.344,-67.331,-70.167,-70.884,-71.689]){
  const z=14.633+Math.abs(x+68.24)*.118
  plant(p,x,z,.657,range(.557,.813),x<-67||x>-64?0x8a9f62:0x52662c)
  gardenFringe(p,[x-.428,z-.551],[x+.47,z-.47],.394,.39,171,[0x6b8043,0x809358,0x9da969])
  if(x<-67){
   for(let i=0;i<16;i++){
    let a=i*pi/8
    const r=range(.357,.576),dx=Math.sin(a),dz=Math.cos(a)
    let leaf=group(x+dx*r*.403,.047,z+dz*r*.444,a,p)
    face(leaf,[[0,.056,0],[-.085,.373,r*.581],[0,.471,r],[.086,.361,r*.614]],i%2?0xb1c48e:0x809a61)
    beam(leaf,[0,.157,.114],[0,.468,r],.009,0xd6dcb9)
   }
  }
 }
 floweringBorder(p,[[-71.339,15.829],[-72.262,17.367],[-72.481,18.501]],1.039,.875,0x68823c,[0xe8ebe2,0xeee9d7,0xf2f1e9])
 onSite(p,-72.641,10.013,(x,s)=>tree(x,s,14.197,5.837,0x496529,24,1.537,1.036))
 grove(p,[[-62.648,19.493,14.291,5.655,0x5e7025],[-62.992,26.778,12.169,4.034,0x456127]])
 apronLot(p,-62.541,-55.653,7.41,32.276,0x9c8a7d,'road')
 apronLot(p,-77.744,-74.796,7.41,29.62,0xa59481,'lot')
 apronLot(p,-77.873,-71.326,13.196,30.117,0x948370,'lot',.02)
 park(p,-58.272,12.498,-.113,0x786459,1)
 park(p,-76.367,15.078,.079,0xa1a6a9)
 // INCLUDE yardSale
}
