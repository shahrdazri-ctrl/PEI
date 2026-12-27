// Street View source: Fitzroy • light grey gable (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=B27dn2ez4eCCI0be7azrew&heading=137&pitch=0&fov=100
// 190 and 192 share a wall. Keep the changes of level at the two
// entrances and the splice between vertical and horizontal siding.
function crossSash(p,x,y,z,w,h,frame,glassColour=0x3c454e){
 const a=group(x,y,z,0,p)
 box(a,0,0,0,w+.113,h+.116,.107,frame)
 for(let i of [-1,1])for(let j of [-1,1]){
  box(a,w*.254*i,h*.252*j,.066,w*.46,h*.46,.031,j<0?glassColour:0x53606a,'glass')
  if(j>0)box(a,w*.254*i,h*.389,.088,w*.423,.096,.019,0x858986)
 }
 box(a,0,-h*.5-.044,.073,w+.147,.052,.166,frame)
}
{
 const p=euston,q=group(70.021,0,133.913,pi,p),save=seed
 seed=4871264
 const w=19.563,d=10.381,h=6.578,pale=0xbfc9d3,slate=0x646e79,steel=0x252730,brown=0x83543e
 box(q,0,.332,-d*.5,w,.676,d,0x585258,'cement')
 box(q,0,1.952,-d*.5,w,2.686,d,slate,'tin')
 box(q,0,4.896,-d*.5,w,3.364,d,pale,'side')
 box(q,-5.106,3.789,.023,9.315,5.592,.129,pale,'side')
 box(q,-5.146,1.032,.112,9.331,.129,.158,steel)
 box(q,-5.084,.584,.056,9.344,.781,.108,0xadaaa1,'cement')
 for(let i=0;i<3;i++)pane(q,-7.746+2.324*i,.618,.167,1.414,.342,2,0x777873)
 for(let s of [-1,1]){
  box(q,s*9.751,3.506,.042,.129,6.217,.167,steel)
  box(q,s*9.783,3.536,-d*.5,.084,.794,d+.071,brown,'wood')
 }
 box(q,4.639,3.55,.118,10.673,.792,.214,brown,'wood')
 for(let j=0;j<5;j++)box(q,4.636,3.244+j*.163,.243,10.725,.015,.018,0x614030)
 box(q,-.467,1.821,.154,.611,2.718,.183,brown,'wood')
 hip(q,w+.06,d+.13,h,1.839,0x555356)
 face(q,[[-9.824,h,.016],[-5.09,h+.918,.019],[.144,h,.016]],pale,'side')
 pediment(q,-4.997,h-.042,.207,10.068,3.067,6.687,slate,steel,0x494b4f,'tin',.118)
 box(q,-4.998,h-.019,.172,9.669,.164,.246,steel)
 gableVent(group(0,0,.228,0,q),-4.999,8.751,.384,0xd5d5d8)
 const end=group(w*.5,0,0,pi*.5,q)
 for(let x of [1.846,5.127,8.381]){
  crossSash(end,x,5.364,.054,.934,1.173,steel)
  crossSash(end,x,1.936,.054,.852,1.266,steel)
 }
 for(let x of [-8.109,-4.991,-1.838,1.516,4.827,8.142]){
  for(let y of [2.081,5.542]){
   if(y<3&&Math.abs(x)<3)continue
   const a=group(x,y+(y<3&&x<0?.626:0)+(y>3&&x<0?.069:0),.147,0,q)
   const b=x<0?1.401:1.54
   crossSash(a,0,0,0,b,1.396,steel,y>3?0x3d464b:0x313942)
   if(x<0){
    for(let s of [-1,1])for(let k=0;k<3;k++)box(a,s*(.61-.053*k),-.019,.096,.049,1.215,.01,0x5d5962)
   }
  }
 }
 for(let x of [-3.314,-3.167])beam(q,[x,.743,.194],[x,6.419,.194],.04,0x83888a)
 box(q,-3.24,6.297,.231,.393,.248,.127,steel)
 serviceLine(q,[-3.229,6.416,.224],[-9.566,7.904,6.551],.275)
 // Upper door under a mono-pitch canopy. The balustrades are boarded.
 const a=group(-1.886,0,.192,0,q)
 function entry(u,base,tint){
  box(u,0,base+1.122,0,1.144,2.263,.132,0x16191d)
  box(u,0,base+1.137,.07,.972,2.104,.044,tint,'glass')
  box(u,0,base+1.667,.099,.992,.046,.045,0x191a1c)
  beam(u,[.413,base+.861,.155],[.413,base+1.172,.155],.024,0x918c7f)
 }
 entry(a,1.261,0x2b2d31)
 decal(a,.817,2.896,.084,.353,.188,'192','#b1bfc9','#181919')
 box(a,0,.719,.821,1.898,1.095,1.715,0x604535,'wood')
 box(a,0,1.271,.866,2.057,.097,1.727,0x6e5040,'wood')
 for(let x of [-.853,.854]){
  box(a,x,2.656,1.543,.109,2.846,.117,steel)
  box(a,x,1.787,.883,.106,.983,1.516,brown,'wood')
  box(a,x,2.277,.899,.136,.069,1.574,0x633e2d)
  const panel=group(x,0,0,0,a)
  face(panel,[[0,2.232,1.589],[0,1.316,1.589],[0,.269,3.294],[0,1.181,3.294]],brown,'wood')
  for(let i=0;i<9;i++)box(panel,0,1.763-i*.124,1.696+i*.187,.104,.922,.174,brown,'wood')
  beam(panel,[0,2.281,1.535],[0,1.208,3.331],.067,0x634030)
  box(a,x,.698,3.332,.123,1.178,.141,brown)
 }
 steps(group(0,.156,0,0,a),0,1.693,1.129,1.723,6,.28,0,0x6d503e)
 box(a,0,3.81,.806,1.893,.262,1.693,brown,'wood')
 for(let z of [.003,1.666])face(a,[[-.953,3.871,z],[.952,3.871,z],[.952,4.44,z]],brown,'wood')
 box(a,.948,4.062,.82,.115,.716,1.698,brown,'wood')
 box(a,-.028,4.151,.844,2.287,.148,2.024,steel,'roof').rotation.z=.277
 // The lower door serves the short ramp to the paved forecourt.
 const b=group(.774,0,.092,0,q)
 entry(b,.569,0x374046)
 lightFixture(b,0,2.926,.116)
 decal(b,.824,2.222,.063,.303,.16,'190','#66717b','#1a1b1d')
 box(b,.309,.329,.829,1.957,.474,1.69,0x786052,'wood')
 const pitch=.096,run=4.791
 for(let i=0;i<33;i++){
  const x=1.291+i*run/33
  box(b,x,.533-.095*(x-1.291),.955,run/33-.006,.061,1.415,i%2?0x977361:0x8d6552,'wood')
 }
 for(let s of [-1,1]){
  let z=.954+s*.666
  for(let i=0;i<4;i++)box(b,1.237+i*run*.333,.965-i*.153,z,.097,1.041,.094,brown,'wood')
  for(let y of [.347,.883,1.185]){
   const beam=box(b,3.654,y,z,4.926,.103,.066,0x79513b,'wood')
   beam.rotation.z=-pitch
  }
 }
 const shed=group(-4.229,0,1.584,0,q)
 box(shed,0,.619,0,1.33,1.023,.981,0x8c6c59,'wood')
 box(shed,0,1.191,0,1.422,.093,1.028,0x956f59,'wood').rotation.z=.265
 for(let j=0;j<5;j++)box(shed,0,.211+j*.178,.51,1.331,.013,.021,0x534537)
 patch(p,69.796,131.302,20.167,5.831,0x858180,'road',.036)
 patch(p,69.002,130.54,12.884,3.753,0xa7a099,'lot',.039)
 for(let j=0;j<6;j++)for(let k=0;k<2;k++){
  const x=75.361+j*.697+.081*k
  container(p,x,129.373+k*.914,k===0&&j!==5?0x3a553d:0x292e32)
 }
 for(let [x,z] of [[82.921,133.36],[86.132,130.801],[88.224,131.369]])onSite(p,x,z,(a,s)=>tree(a,s,range(10.918,13.255),range(4.561,5.124),x<85?0x334825:0x354829,35,1.213,.475))
 bracePole()
 function bracePole(){
  const pole=group(61.115,0,129.778,pi,p)
  post(pole,0,.79,0,.043,1.571,white)
  box(pole,0,1.323,0,.863,.084,.071,white)
  box(pole,.238,1.065,.026,.518,.39,.043,0xdbdbd4)
  box(pole,.238,1.134,.061,.431,.094,.033,0x8d4036)
  box(pole,.238,.981,.056,.351,.032,.038,0x244463)
 }
 seed=save
}
