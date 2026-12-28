// Street View source: East return at 300 Kent (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=neweqfcJcWUE4CFy0Y1RJA&heading=175&pitch=11&fov=64.14
// East return at the loading yard. The cornice turns below an open
// railing. The medallion belongs to the higher end wall behind it.
{
 const p=group(399.113,1.62,270.358,pi-.031,euston)
 const brick=0xa57369,cap=0xe0d1b9,sill=0xc7bdac,metal=0xa8a58f
 const d=10.087,w=6.382
 box(p,0,4.196,-d/2,w,11.993,d,brick,'redBlock')
 const side=group(-3.196,0,-d/2,-pi/2,p)
 function course(q,w,inside=false){
  const n=Math.round(w/1.068)
  box(q,0,.183,.019,w,3.324,.139,0xafa59a,'cement')
  for(let k=0;k<7;k++)for(let i=0;i<n+(k%2);i++){
   const a=Math.max(0,i-(k%2)/2),b=Math.min(n,i+1-(k%2)/2)
   box(q,w*((a+b)/2/n-.5),k*.418-.831,.105,w*(b-a)/n-.013,.405,.091,[0xd8d6d0,0xd3d1c9,0xe2dbd3][(i+k)%3],'cement')
  }
  for(let [y,h,z,t] of [[1.862,.231,.133,.294],[1.997,.061,.152,.359],[9.937,.242,.093,.25],[10.095,.12,.173,.391],[10.227,.166,.201,.457],[10.354,.082,.235,.602],[10.432,.062,.262,.693]])
   if(!inside||y<3)box(q,0,y,z,w+t*.763,h,t,y>10?cap:sill,'cement')
 }
 course(p,w);course(side,d)
 // Four paired lights, horizontal stone panel beneath each half,
 // three narrow vertical panes above the meeting rail.
 for(let x of [-1.185,1.502])for(let y of [2.069,6.219]){
  const a=group(x,y,0,0,p)
  box(a,0,1.632,.067,2.382,2.273,.099,0x282728)
  for(let s of [-1,1]){
   const u=.585*s
   part(a,plane,u,1.651,.122,1.127,2.154,1,y>5?0x354662:0x38454f,'glass')
   for(let j of [-1,1])box(a,u+j*.19,2.149,.16,.021,1.077,.061,cap)
   box(a,u,.291,.108,1.176,.546,.223,0xbeb29d,'cement')
   box(a,u,.293,.228,1.029,.394,.039,0xddd6c7,'cement')
  }
  for(let j of [-1,0,1])box(a,j*1.165,1.657,.157,j?.049:.069,2.237,.061,metal)
  for(let h of [.561,1.607,2.183,2.728])box(a,0,h,.164,2.399,.045,.068,metal)
  box(a,0,2.86,.116,2.448,.19,.207,sill,'cement')
 }
 function railing(q,x,z,w){
  const n=Math.ceil(w/1.64)
  for(let j=0;j<=n;j++)box(q,x+w*(j/n-.5),11.019,z,.047,1.158,.047,iron)
  for(let j=0;j<n*9;j++)box(q,x+w*(j/n/9-.5),11.037,z,.012,.94,.012,iron)
  for(let h of [10.579,11.557])box(q,x,h,z,w+.063,.042,.061,iron)
 }
 railing(p,.147,-.29,6.087)
 railing(side,0,-.309,9.536)
 railing(group(0,0,-d,pi,p),0,-.301,5.807)
 // Blank end with short lighting bracket. At the street side a
 // security camera hangs just left of the window head.
 box(side,-.361,5.559,.126,.226,.368,.214,0x71594e)
 box(side,-.361,5.522,.248,.168,.159,.022,0xdad9ca)
 box(p,-2.56,5.322,.104,.109,.126,.213,0x797069)
 box(p,-2.56,5.293,.236,.107,.117,.227,white).rotation.x=.45
 post(p,-2.56,5.236,.346,.032,.045,iron).rotation.x=pi/2
 // The small pedestrian entrance is recessed beside the roll-up bay.
 box(p,-1.099,.198,.184,2.521,2.256,.106,0x555354)
 for(let j=0;j<7;j++){
  box(p,-1.104,-.733+j*.314,.249,2.421,.304,.037,0xf2efe6,'sheet')
  for(let s of [-1,1])box(p,-1.101+s*1.167,-.721+j*.314,.277,.064,.048,.022,0xa4a29a)
 }
 box(p,-1.103,1.349,.247,2.568,.089,.138,metal)
 box(p,-2.827,.592,.182,.28,.343,.034,white)
 decal(p,-2.827,.647,.207,.256,.148,'NOTICE','#a1463c','#f4eee6')
 for(let j of [0,1]){
  const x=1.687+j*.815
  box(p,x,.232,.199,.829,2.193,.093,metal)
  box(p,x,.237,.252,.782,2.089,.033,j?0x463e3b:0x403a39)
  post(p,x+(j?-.362:.362),.214,.292,.014,.344,0x9d9d9a)
 }
 box(p,2.099,1.381,.221,1.727,.098,.216,cap)
 for(let y of [-.161,.21])box(p,.998,y,.184,.092,.117,.069,0x555456)
 const corner=group(396.147,1.62,268.303,pi/2-.025,euston)
 course(corner,3.897,true)
 // Carry the two lines of moulding around the main east wall.
 for(let y of [10.186,14.944]){
  // Break the upper courses at the pediment on both sides.
  for(let [x,w] of y>12?[[-1.199,6.678],[-13.168,6.027]]:[[-7.115,18.117]])
   for(let [h,z,t,d] of [[-.303,.061,.218,.349],[-.131,.147,.145,.481],[0,.246,.108,.614]])
    box(corner,x,y+h,z,w,t,d,cap,'cement')
 }
 // Raised pediment on the main academic block.
 const peak=group(395.991,1.62,275.538,pi/2,euston)
 box(peak,0,14.533,-.21,5.364,1.397,.698,brick,'redBlock')
 face(peak,[[-2.686,15.124,.146],[2.686,15.124,.146],[0,17.631,.146]],brick,'redBlock')
 for(let s of [-1,1]){
  const a=group(s*1.451,16.488,.158,0,peak)
  a.rotation.z=-s*.718
  box(a,0,-.185,.068,3.973,.362,.507,cap,'cement')
  box(a,0,.039,.033,4.053,.109,.614,0xafa38d)
  box(a,0,.102,-1.331,4.027,.117,3.438,0x99968a,'tin')
  box(peak,s*5.34,14.923,.007,5.043,.239,.453,cap,'cement')
 }
 for(let k=0;k<32;k++){
  const pt=i=>[.897*Math.cos(i*pi/16),15.225+.897*Math.sin(i*pi/16),.221]
  beam(peak,pt(k),pt(k+1),.077,cap)
 }
}
