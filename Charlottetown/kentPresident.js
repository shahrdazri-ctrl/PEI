// Street View source: President’s Office at 285 Kent (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=3_cyaoqMgAShxLQL4KfwDA&heading=318&pitch=7&fov=90.62
// The centre gable rises through the hip. The left bay moves forward
// only 0.66 m. Its angled cheeks each hold two narrow sash windows.
{
 const p=group(251.904,1.2,230.335,.004,euston),clad=0xc1bdb2,w=11.033,d=8.765
 box(p,0,1.656,-d/2,w-.026,5.761,d-.038,0x766e65,'cement')
 box(p,0,7.467,-d/2,w,5.992,d,clad,'cedar')
 box(p,0,4.554,-d/2,w+.048,.084,d+.06,white)
 hip(p,w+.308,d,10.607,3.779,0x817871)
 for(let s of [-1,1]){
  const side=group(s*w/2,0,0,s*pi/2,p)
  box(side,0,7.5,0,.146,5.871,.139,white)
  for(let x of [0,d]){
   post(side,s*x,7.378,.082,.049,6.251,white)
   beam(side,[s*x,4.304,.085],[s*x,3.951,.747],.048,white)
  }
  if(s>0){
   for(let x of [1.026,6.751])kentLight(side,x,8.609,10.001,.817,1,2)
   for(let x of [6.083,7.149])kentLight(side,x,5.29,7.204,.984,1,2)
   post(side,4.821,7.362,.082,.053,6.091,0xafa89b)
   box(side,3.94,9.377,.142,.511,.497,.186,white).rotation.z=pi/4
   box(side,3.419,9.017,.139,.372,.35,.168,white)
  }else{
   kentLight(side,-6.331,8.524,9.924,.887,1,2)
   kentLight(side,-7.091,5.403,7.179,1.009,1,2)
  }
 }
 const peak=group(.081,0,.038,0,p)
 box(peak,0,10.833,-1.62,5.23,1.681,3.218,clad,'cedar')
 face(peak,[[-2.615,11.657,0],[2.615,11.657,0],[0,14.219,0]],clad,'cedar')
 for(let s of [-1,1]){
  const o=group(s*1.425,12.912,-1.966,0,peak)
  o.rotation.z=-s*.729
  box(o,0,.05,0,3.882,.144,4.396,0x817871,'roof')
  box(o,0,-.028,2.189,3.953,.223,.213,white)
  box(o,0,-.14,2.135,3.75,.09,.117,0x4d4035)
  box(peak,s*.628,12.449,.059,.089,1.512,.092,white)
  box(peak,s*1.105,12.231,.071,1.258,.086,.097,white).rotation.z=s*.796
 }
 for(let [y,width] of [[11.73,5.213],[12.701,3.489]])box(peak,0,y,.079,width,.09,.118,white)
 box(peak,0,13.332,.08,.081,1.361,.097,white)
 box(peak,0,12.191,.069,.321,.483,.073,0x80796c)
 for(let j=-3;j<=3;j++)box(peak,0,12.192+j*.061,.125,.357,.031,.064,clad)
 chimneypot(p,-2.871,14.651,-3.967,.68,3.18,0xa75c45)
 const bay=group(-3.151,0,.678,0,p)
 box(bay,0,7.407,-.351,1.803,5.77,.728,clad,'cedar')
 box(bay,0,1.625,-.336,1.796,5.708,.692,0x756e69,'cement')
 function openings(q,x,w){
  kentLight(q,x,5.334,7.292,w,1,2,0x332f35)
  kentLight(q,x,8.628,10.032,w-.076,1,2,0x38343a)
 }
 openings(bay,0,1.247)
 for(let s of [-1,1]){
  const q=group(s*1.31,0,-.343,s*.688,bay)
  box(q,0,7.359,-.132,1.108,5.741,.251,clad,'cedar')
  box(q,0,1.619,-.132,1.107,5.721,.249,0x756e69,'cement')
  openings(q,0,.851)
  box(q,0,10.151,0,1.34,.121,.449,white)
  box(q,0,4.516,0,1.133,.078,.073,white)
 }
 box(bay,0,10.156,.094,1.975,.153,.287,white)
 porchRoof(p,-3.151,10.229,3.821,.936,.477,0x91877c)
 for(let x of [3.018,4.046])kentLight(p,x,5.347,7.209,.997,1,2)
 for(let x of [.139,3.558])kentLight(p,x,8.58,10.02,x<1?.909:1.073,1,2)
 // Six individual rises from the garden to the door.
 for(let j=0;j<6;j++){
  const z=.485+j*.321,level=4.867-j*.177
  box(p,.184,level-.522,z,1.667,1.023,j?.326:.821,0xb19b86,"cement")
  box(p,.184,level,z,1.713,.061,j?.337:.832,0xd7bda4,"cement")
 }
 for(let s of [-1,1]){
  const x=.184+s*.867
  for(let j=0;j<=12;j++)post(p,x,5.233-j*.074,.444+j*.141,j%6?.014:.026,.927,iron)
  for(let y of [4.943,5.703])beam(p,[x,y,.444],[x,y-.888,2.136],.029,iron)
  recordParcel(p,x,1.289,.092,1.743,false,2)
 }
 const q=group(.183,4.889,0,0,p)
 box(q,0,1.085,.066,1.266,2.209,.17,white)
 box(q,0,1.047,.136,.962,2.09,.077,0xe9e5dc)
 box(q,0,1.406,.178,.552,.93,.055,0x211f26)
 sign(q,0,1.406,.209,.54,.876,'#211f26',(g,t)=>{
  t("PRESIDENT’S",.27,.287,.065,.457,'#ecd69b')
  t("OFFICE",.27,.372,.063,.442,'#ecd69b')
  t("HC",.27,.589,.121,.27,'#e5d2ae')
 })
 box(q,.411,1.025,.221,.077,.158,.048,0x84765c)
 decal(q,0,2.275,.117,.552,.194,'285','#e2d7bf','#382a21')
 box(q,.793,1.101,.149,.377,.243,.302,iron)
 box(q,.793,1.243,.132,.428,.048,.359,0x5f564e)
 const hood=group(0,0,.979,0,q)
 gable(hood,2.076,.998,2.407,.595,white,0x908780)
 box(hood,0,2.358,-.507,2.191,.127,1.121,white)
 for(let s of [-1,1]){
  box(q,s*.804,1.747,.068,.104,1.24,.138,white)
  beam(q,[s*.804,1.151,.147],[s*.804,2.343,.943],.069,white)
 }
 // The lower flight runs parallel to the garden rail down to Kent.
 // Keep each tread horizontal on the steep bank.
 for(let j=0;j<6;j++){
  const z=237.094+j*.427,y=3.171-j*.134
  box(euston,252.084,1.2+y-.144,z,1.386,.288,.427,0xc4b19d,'cement')
  box(euston,252.084,1.2+y,z+.198,1.4,.032,.073,0xd1bfaa,'cement')
 }
}
