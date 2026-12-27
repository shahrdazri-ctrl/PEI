// Street View source: Oval window above the bay (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=UMFbaBR3uwgeRO2B4jhLoA&heading=227&pitch=19&fov=91.88
// The dark house above the line of spearhead railings. Front, driveway
// and the Fitzroy elevation have different bays and intersecting gables.
{
 const p=hillsborough,q=group(-93.09,0,-15.94,0,p),save=seed
 seed=523336
 const ash=0x626063,shingle=0x4d4c4f,cream=0xe9e7df,trim=0xe3e2da,taupe=0x887563
 const w=10.843,d=17.592,h=9.527,base=2.48,band=5.841
 const panel=(a,b,depth,height,stoneHeight)=>{
  box(a,0,stoneHeight*.5,-depth*.5,b,stoneHeight,depth,taupe,'block')
  box(a,0,(height+stoneHeight)*.5,-depth*.5,b,height-stoneHeight,depth,ash,'side')
 }
 panel(q,w,d,h,base)
 shade(q,0,-d*.5,w+5,d+6)
 function belt(a,b,top=h){
  for(let [y,height,offset] of [[base,.223,.179],[band-.158,.211,.14],[band+.062,.229,.196],[band+.196,.079,.238],[top-.391,.208,.148]]){
   box(a,0,y,offset*.419,b+.08,height,offset,cream)
  }
  for(let k of [-1,1])box(a,k*(b*.5-.073),(top+base)*.5,.079,.184,top-base,.141,cream)
 }
 const driveSide=group(w*.5,0,-d*.5,pi*.5,q)
 const fitzSide=group(-w*.5,0,-d*.5,-pi*.5,q)
 belt(q,w);belt(driveSide,d);belt(fitzSide,d)
 // Two narrow foundation lights interrupt the sandstone under the blank wall.
 for(let x of [-4.077,-1.877]){
  box(q,x,2.154,.048,1.298,.411,.119,0x3c3932)
  for(let j=-2;j<=2;j++)box(q,x+j*.225,2.136,.115,.193,.287,.023,0x605e52,'glass')
 }
 post(q,-4.422,base,.198,.086,.123,0x89271c).rotation.x=pi*.5
 drain(q,-w*.5+.013,9.263)
 const bay=group(2.447,0,1.069,0,q)
 panel(bay,4.397,1.167,9.194,base)
 belt(bay,4.397,9.627)
 const middle=group(0,4.279,.113,0,bay)
 box(middle,0,0,0,3.231,2.777,.115,cream)
 box(middle,0,0,.077,2.976,2.506,.059,0x434b50,'glass')
 for(let side of [-1,1]){
  box(middle,.791*side,.016,.142,.158,2.58,.098,cream)
  box(middle,1.193*side,-.316,.134,.561,.064,.058,trim)
  box(middle,1.318*side,-.229,.116,.162,1.983,.019,0xc5c0b8)
  box(bay,side*1.63,4.084,.127,.168,3.15,.162,cream)
 }
 for(let i=-3;i<=3;i++)box(middle,.169*i,1.016,.122,.014,.377,.022,0x818079)
 box(middle,0,.814,.155,3.079,.107,.093,cream)
 box(middle,0,-1.347,.134,3.249,.113,.215,trim)
 for(let i=0;i<10;i++){
  const h=range(.037,.18)
  box(middle,range(-.629,.62),-1.257+h*.5,.117,.092,h,.028,pick([0x78614b,0x817970,0x8f7d5d]))
 }
 pane(bay,0,7.917,.085,1.235,1.878,1,cream)
 for(let side of [-1,1]){
  box(bay,.784*side,7.658,.143,.155,2.965,.143,cream)
  const s=group(side*2.199,0,-.527,side*pi*.5,bay)
  belt(s,1.09,9.45)
  for(let y of [4.321,7.815])pane(s,0,y,.123,.638,y<6?2.372:1.993,1,cream)
 }
 box(bay,0,7.979,.189,1.114,.687,.024,0x85837d)
 box(bay,0,8.594,.181,1.107,.399,.022,0x878580)
 // Deep overhangs and narrow fascia float above the offset bay.
 hip(q,w+.517,d+.735,h,5.794,shingle)
 box(q,0,9.423,-d*.5,w+1.263,.173,d+1.271,0xd1ccc0)
 box(q,0,9.474,.455,w+1.317,.178,.142,0x444445)
 box(bay,-.482,9.341,-.329,5.946,.147,1.614,0xe1dfd1)
 box(bay,-.477,9.422,.468,5.995,.132,.161,0x4b4a46)
 face(bay,[[-3.474,9.481,.499],[2.545,9.481,.499],[1.841,10.231,-1.929],[-2.299,10.231,-1.929]],shingle,'roof')
 function upperGable(parent,x,z,b,bottom,eave,rise,depth){
  const a=group(x,0,z,0,parent)
  box(a,0,(bottom+eave)*.5,-depth*.5,b,eave-bottom,depth,ash,'side')
  pediment(a,0,eave,.086,b+.846,rise,depth,ash,cream,shingle,'side',.274)
  const slope=Math.atan2(rise,b*.5+.423)
  for(let hand of [-1,1]){
   box(a,hand*(b*.5-.127),(eave+bottom)*.5,.062,.201,eave-bottom+.311,.118,cream)
   const roofEdge=group(0,eave+rise,.111,0,a)
   roofEdge.rotation.z=-slope*hand
   const len=Math.hypot(rise,b*.5+.423)
   box(roofEdge,hand*len*.5,-.247,.144,len,.094,.171,0xd1cfc9)
   for(let t of [.136,.538,.922])box(roofEdge,hand*len*t,-.241,.186,.291,.214,.288,0x666261)
   const px=hand*b*.213
   pane(a,px,eave-1.434,.105,b*.152,1.798,1,trim)
   box(a,px,eave-1.411,.218,b*.135,.079,.048,cream)
   box(a,px,eave-2.391,.183,b*.195,.087,.262,cream)
   box(a,px,eave-.46,.117,b*.173,.094,.163,cream)
  }
  return a
 }
 const front=upperGable(q,-.719,-.397,6.814,9.503,12.519,3.655,6.413)
 const jewel=group(0,13.424,.169,0,front)
 const oval=new T.CylinderGeometry(1,1,1,32)
 for(let [a,b,z,c] of [[.783,.487,0,0xd6d3c8],[.683,.39,.069,cream],[.55,.287,.113,0x444e51]]){
  part(jewel,oval,0,0,z,a,.093,b,c).rotation.x=pi*.5
 }
 for(let k of [-1,1]){
  box(jewel,k*.765,0,.068,.204,.178,.217,cream)
  box(jewel,0,k*.48,.063,.134,.215,.21,cream)
  box(jewel,k*.239,0,.173,.027,.52,.023,0xc7c9c2)
 }
 box(jewel,0,0,.173,1.09,.027,.021,0xd8d7d0)
 // Close the return under each deep rake and the narrow triangles at
 // the cross-gable junction. Both can be seen from the traffic island.
 for(let s of [-1,1]){
  const u=s*3.391
  face(front,[[u,12.354,.043],[u,12.354,-6.399],[u,13.099,-6.399],[u,13.099,.043]],ash,'side')
  face(front,[[u,12.394,.066],[0,16.137,.066],[0,12.394,.066]],ash,'side')
 }
 face(front,[[-3.742,12.437,-6.403],[0,16.091,-6.403],[3.742,12.437,-6.403]],ash,'side')
 chimneypot(q,-1.943,15.941,-5.177,.694,2.491,0x816453)
 // Both faceted projections have a wide central light, narrow returns
 // and a second row of transoms slightly below the soffit.
 const side=group(.748,0,0,0,fitzSide)
 for(let hand of [-1,1]){
  const bay=group(5.185*hand,0,0,0,side)
  for(let i of [-1,0,1]){
   const b=i?1.673:2.578
   const a=group(i*1.924,0,i?.543:1.076,i*.697,bay)
   box(a,0,1.248,-.057,b,2.496,.132,taupe,'block')
   box(a,0,5.914,-.042,b,6.926,.11,ash,'side')
   belt(a,b)
   for(let [cy,height] of [[4.29,2.366],[7.849,1.986]]){
    const windowW=b*(i?.607:.798)
    pane(a,0,cy,.074,windowW,height,1,cream)
    box(a,0,cy+.324*height,.193,windowW,.108,.087,cream)
    box(a,0,cy-.031,.205,windowW,.11,.054,i?cream:0x666967)
    if(!i)box(a,0,cy-.028,.213,windowW-.091,.167,.038,0x41474a,'glass')
   }
   box(a,0,8.325,.227,b,.107,.109,0x414044)
  }
  box(bay,0,9.325,.467,5.263,.219,1.481,0xdcd9cc)
  box(bay,0,9.476,.46,5.456,.127,1.612,shingle)
  face(bay,[[-2.78,9.534,1.28],[2.78,9.534,1.28],[2.13,10.236,-.774],[-2.13,10.236,-.774]],shingle,'roof')
 }
 const cross=group(0,0,-.209,0,side)
 box(cross,0,10.526,-2.346,7.828,2.197,4.837,ash,'side')
 pediment(cross,0,11.584,.045,8.452,3.085,6.189,ash,cream,shingle,'side',.294)
 pane(cross,0,10.757,.221,3.023,1.625,3,cream)
 post(cross,0,11.407,.215,1.001,.191,cream).rotation.x=pi*.5
 post(cross,0,11.339,.318,.841,.059,0x44494b,'glass').rotation.x=pi*.5
 for(let j=0;j<=6;j++){
  const a=pi*j/6
  beam(cross,[0,11.414,.365],[.881*Math.cos(a),11.414+.881*Math.sin(a),.365],.023,cream)
 }
 box(cross,0,11.381,.37,1.885,.084,.102,cream)
 box(cross,0,9.823,.414,5.913,.338,.853,0xc8c3b7)
 for(let i=-20;i<=20;i++)box(cross,i*.132,10.322,.759,.064,.736,.068,cream)
 for(let y of [9.97,10.692])box(cross,0,y,.759,5.579,.092,.139,cream)
 for(let x of [-2.757,2.757])box(cross,x,10.364,.759,.175,1.144,.177,cream)
 for(let i=-8;i<=8;i++){
  const br=group(i*.958,9.222,.381,0,side)
  box(br,0,0,0,.133,.169,.923,0x706d62)
  box(br,0,-.196,.049,.129,.143,.571,0xded9c9).rotation.x=-.626
 }
 // Recessed three-part window and curved porch on the Fitzroy approach.
 for(let i of [-1,0,1])pane(side,i*1.528,7.457,.091,i?.756:1.969,1.527,1,cream)
 for(let hand of [-1,1]){
  let a=group(hand*1.969,0,.258,0,side)
  box(a,0,7.18,0,.156,1.548,.171,cream)
  for(let j=0;j<7;j++){
   const xy=k=>[-hand*.657*(1-Math.cos(k*pi/14)),7.906+.673*Math.sin(k*pi/14),0]
   beam(a,xy(j),xy(j+1),.093,cream)
  }
 }
 box(side,0,8.582,.267,2.662,.179,.163,cream)
 door(side,0,2.651,.177,0x302f2e,true)
 for(let i of [-1,1])pane(side,i*1.501,4.331,.127,.969,1.962,1,cream)
 const arc=(i,r,y)=>[Math.sin(i*pi/28)*r,y,Math.cos(i*pi/28)*r+.111]
 for(let i=-14;i<14;i++){
  const a=arc(i,2.682,5.764),b=arc(i+1,2.682,5.764)
  face(side,[a,b,[0,6.234,.069]],shingle,'roof')
  const cap=group(...arc(i+.5,2.676,5.572),(i+.5)*pi/28,side)
  box(cap,0,0,0,.315,.386,.173,cream)
  box(cap,0,.086,.091,.326,.091,.122,0x555651)
  box(cap,0,-.18,.11,.334,.063,.074,cream)
  for(let k of [-1,1])box(cap,k*.078,-.064,.086,.042,.117,.038,0xaaa69d)
  face(side,[a,[0,5.473,.076],b],0x9b978e)
  const c=arc(i,2.538,2.651),e=arc(i+1,2.538,2.651)
  face(side,[c,e,[0,2.651,.037]],0x827765,'wood')
  face(side,[c,[c[0],1.61,c[2]],[e[0],1.61,e[2]],e],0x6e685b,'side')
  if(i>=-3&&i<3)continue
  for(let y of [2.766,3.541])beam(side,arc(i,2.387,y),arc(i+1,2.387,y),.048,cream)
  for(let k of [0,.5])box(side,...arc(i+k,2.383,3.129),.058,.747,.058,trim)
 }
 for(let i of [-13,-9,-4,-3,3,4,9,13]){
  const column=group(...arc(i,2.374,2.621),i*pi/28,side)
  post(column,0,1.354,0,.099,2.731,cream)
  for(let y of [.047,.166,2.57,2.708])post(column,0,y,0,.143,.077,0xd8d4c5)
  for(let y of [.04,2.749])box(column,0,y,0,.311,.117,.311,trim)
 }
 for(let i=0;i<5;i++)box(side,0,2.572-i*.157,2.618+i*.289,1.654,.172,.294,0x58534d,'wood')
 for(let s of [-1,1]){
  let a=s*.783
  for(let j=0;j<6;j++)post(side,a,2.99-j*.157,2.538+j*.289,.026,.868,0x252527)
  beam(side,[a,3.484,2.473],[a,2.569,4.081],.037,iron)
 }
 box(cross,0,11.503,-2.221,7.944,.331,4.577,ash,'side')
 for(let hand of [-1,1]){
  box(cross,hand*3.897,11.699,-2.873,.141,.463,5.921,ash,'side')
 }
 // Raised service balcony on the opposite wall, with an open timber stair.
 for(let x of [-4.448,-.367,1.179,4.238,5.768])pane(driveSide,x,7.858,.074,.868,1.816,1,cream)
 const dormer=group(.063,9.447,-.723,0,driveSide)
 box(dormer,0,.957,-1.935,5.563,2.24,3.929,ash,'side')
 pediment(dormer,0,2.071,.079,5.869,1.603,4.305,ash,cream,shingle,'side',.172)
 for(let i of [-1,0,1])pane(dormer,i*1.226,1.053,.096,.807,1.343,1,trim)
 const stair=group(-.452,0,0,0,driveSide)
 box(stair,0,3.945,1.044,3.024,3.529,2.167,ash,'side')
 box(stair,0,5.828,1.11,3.415,.246,2.449,cream)
 for(let x of [-1.453,1.453])box(stair,x,4.066,2.137,.164,3.489,.14,trim)
 const raw=0xb18a5f
 box(stair,.534,6.068,1.789,4.155,.189,3.77,raw,'wood')
 for(let i=0;i<24;i++)box(stair,-1.422+i*.169,6.625,3.541,.069,1.008,.07,raw,'wood')
 for(let y of [6.217,7.084])box(stair,.491,y,3.543,4.061,.103,.117,raw,'wood')
 for(let j=0;j<12;j++){
  box(stair,-1.477,6.616,3.396-.267*j,.071,.957,.064,raw,'wood')
 }
 for(let y of [6.224,7.081])box(stair,-1.477,y,1.807,.108,.087,3.517,raw,'wood')
 for(let j=0;j<21;j++){
  const x=2.547+j*.254,y=6.022-j*.193
  box(stair,x,y,2.987,.26,.078,1.269,raw,'wood')
  for(let k of [-1,1])box(stair,x,y+.463,2.983+.581*k,.079,1.044,.078,raw,'wood')
 }
 for(let k of [-1,1]){
  let z=2.983+.581*k
  for(let y of [5.922,7.047])beam(stair,[2.453,y,z],[7.833,y-4.085,z],.085,raw)
  for(let x of [1.655,2.476])box(stair,x,4.041,z,.137,4.214,.136,0x96734e,'wood')
 }
 seed=save
}
