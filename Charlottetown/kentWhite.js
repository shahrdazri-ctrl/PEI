// Street View source: White dormer on Kent (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=arLgB-lEIj_48bjO5ibleA&heading=320&pitch=8&fov=87.44
// White dormer west of the centre. The asymmetric upper sash and the
// segmented fanlight are visible over the walk. The rear is screened.
{
 const q=group(189.868,1.2,232.195,-.011,euston)
 const frost=0xebece5,cream=0xf3ede4,roofing=0xb6a58a,w=9.196,d=8.331
 box(q,0,1.651,-d*.5,w-.07,5.61,d-.058,0x99897a,'cement')
 box(q,0,6.241,-d*.5,w,3.75,d,frost,'cedar')
 gable(group(-w/2,0,-d/2,-pi/2,q),d,w,8.122,3.246,frost,roofing)
 box(q,0,4.531,.041,w+.01,.209,.127,cream)
 for(let s of [-1,1]){
  box(q,s*4.514,6.28,.06,.167,3.761,.125,cream)
  box(q,0,8.096,s===1?.294:-d-.294,w+.775,.161,.186,cream)
  const bay=group(s*2.771,0,.023,0,q)
  kentLight(bay,0,5.141,7.216,1.049,2,4,0x413932)
  for(let y of [5.662,6.16,6.659])box(bay,0,y,.145,.91,.03,.02,0x584534)
  box(bay,0,6.172,.147,.037,1.974,.028,0x584534)
  if(s===-1){
   box(bay,0,6.573,.111,.912,1.168,.014,0x998c72)
   box(bay,0,5.451,.117,.926,.442,.009,0xe6cc9b)
  }else for(let j=0;j<15;j++)box(bay,-.408+j*.058,6.319,.106,.06,1.654,.01,j%2?0xe0cdac:0xcabab0)
  post(q,s*4.575,6.31,.155,.047,3.782,cream)
 }
 const returnWall=group(w*.5,0,0,pi/2,q)
 for(const x of [1.682,4.271])kentLight(returnWall,x,8.174,9.526,.789,2,3)
 const dormer=group(0,0,.121,0,q)
 box(dormer,0,9.459,-1.553,3.54,2.407,3.117,frost,'side')
 gable(dormer,3.562,3.119,10.625,.944,cream,roofing)
 for(let s of [-1,1]){
  kentLight(dormer,s*.451,8.609,10.244,.905,2,4,0x574b40)
  box(dormer,s*1.403,9.461,.062,.178,2.293,.117,white)
  for(let j=0;j<6;j++)box(dormer,s*.447-.35+.135*j,9.495,.108,.13,1.373,.013,j%2?0xd5c6b4:0xc9baa7)
 }
 chimneypot(q,2.554,11.706,-3.423,.599,1.846,0x984835)
 const gate=group(0,4.498,.07,0,q)
 box(gate,0,1.418,.074,2.11,2.871,.164,cream)
 box(gate,0,1.025,.164,.942,2.05,.132,0x493932,'wood')
 for(let s of [-1,1]){
  for(let j=0;j<3;j++)box(gate,s*.221,.337+j*.669,.246,.334,.567,.036,0x54443a)
  kentLight(group(0,0,.152,0,gate),s*.681,.723,2.074,.31,1,2)
  box(gate,s*.681,.382,.165,.282,.531,.114,0x7f6957)
  box(gate,s*.681,.385,.226,.168,.428,.061,cream)
  lightFixture(gate,s*1.163,2.208,.092)
 }
 const upper=i=>[.8*Math.cos(pi*i/14),2.209+.345*Math.sin(pi*i/14),.199]
 for(let j=0;j<14;j++){
  face(gate,[[0,2.209,.199],upper(j),upper(j+1)],0x4b392e,'glass')
  beam(gate,upper(j),upper(j+1),.024,cream)
  if(j%2===0)beam(gate,[0,2.209,.215],upper(j),.013,0xb48056)
 }
 box(gate,0,2.176,.221,1.841,.087,.217,white)
 post(gate,.373,.948,.267,.046,.075,0xb69665).rotation.x=pi/2
 post(q,1.341,5.885,.113,.135,.053,0x795134).rotation.x=pi/2
 for(let j=0;j<3;j++)box(q,1.34,5.908-j*.032,.15,.17-j*.019,.01,.009,0xc6a679)
}
