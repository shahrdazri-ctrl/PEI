// Street View source: Royal Bank (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=r6YJKukm4jLmseT88spRdg&heading=234&pitch=0&fov=68.86
// Royal Bank, across from the west end of the 330 lot. The corner is
// glass on two sides with two different depths of masonry behind it.
{
 const p=university,save=seed
 seed=64980032
 const f=group(-223.13,0,-12.606,.0241,p),side=group(0,0,0,pi/2,f)
 const w=18.523,d=17.481,red=0x895342,bronze=0x65634f,dry=0xb4a27f,light=0xd3d6d1
 const blue=0x1e3659,stoneGrey=0x848578
 box(f,-w*.5,4.47,-d*.5,w,1.574,d,red,'brick')
 box(f,-w*.5,2.141,-d*.5,w+.073,3.33,d+.075,dry,'brick')
 box(f,-w*.5,5.288,-d*.5,w+.232,.159,d+.211,light)
 box(f,-w*.5,5.268,-d*.5,w-.412,.129,d-.391,0x777467)
 box(f,-w*.5,.211,-d*.5,w+.127,.413,d+.116,stoneGrey,'cement')
 for(let [q,len] of [[f,-w],[side,d]]){
  for(let x of [len*.057,len*.483,len*.915]){
   const pier=x===len*.057?1.063:1.412
   box(q,x,2.709,.102,pier,5.134,.319,red,'redBlock')
  }
  box(q,len*.486,3.482,.099,Math.abs(len)*.92,.124,.219,0x513e32)
  box(q,0,2.681,.046,.392,5.267,.313,red,'brick')
 }
 let upper=group(-9.617,5.32,-8.61,0,f)
 box(upper,0,.523,0,11.639,1.132,10.91,light,'side')
 box(upper,0,1.119,0,11.769,.137,11.067,0x807e75)
 box(upper,0,1.481,0,6.856,.589,4.838,0xa7a6a3,'tin')
 for(let [x,y,z,span] of [[0,.359,5.499,4.076],[0,.362,-5.498,5.362]]){
  box(upper,x,y,z,span,.487,.075,0x323d3f)
  for(let j=0;j<3;j++)box(upper,x+(j-1)*span/3,y,z*1.014,span/3-.107,.343,.034,0x2c414c,'glass')
 }
 for(let s of [1,-1]){
  const q=group(s*7.379,.906,0,s*pi*.5,upper)
  box(q,0,0,0,11.182,.104,3.704,0xe6e5dd,'sheet').rotation.x=.466
  for(let i=0;i<10;i++){
   box(q,-5.454+i*1.209,.044,0,.037,.046,3.636,0xc3c2b6).rotation.x=.466
  }
  for(let k of [1,-1])face(q,[[k*5.489,0,1.644],[k*5.489,0,-1.65],[k*5.489,.87,-1.65],[k*5.489,-.849,1.643]],light,'side')
 }
 roofPack(upper,.064,1.782,-.79,3.831,.781,1.776)
 function bankMark(q,x,y,z,size){
  sign(q,x,y,z,size*.886,size,'#183970',(g,t)=>{
   g.scale(size,size)
   g.strokeStyle='#e2ddcb';g.lineWidth=.011
   g.beginPath();g.moveTo(.067,.047);g.lineTo(.818,.047);g.lineTo(.818,.865);g.lineTo(.442,.956);g.lineTo(.067,.865);g.closePath();g.stroke()
   g.strokeStyle='#dfac42';g.lineWidth=.026
   g.beginPath();g.arc(.58,.471,.169,0,tau);g.stroke()
   g.beginPath();g.ellipse(.58,.47,.081,.171,-.691,0,tau);g.stroke()
   g.beginPath()
   for(let [u,v] of [[.186,.447],[.316,.514],[.528,.595],[.178,.297],[.171,.163],[.233,.112],[.324,.142],[.261,.237],[.318,.243],[.368,.19],[.517,.19],[.461,.242],[.445,.327],[.374,.287],[.313,.319],[.642,.589]])g.lineTo(u,v)
   g.stroke()
   t('RBC',.447,.746,.218,.611,'#f4eee1','700')
  })
 }
 function bankFrieze(q,x,y,z){
  box(q,x,y,z+.095,6.181,1.319,.187,0x1b2740)
  box(q,x,y,z+.19,6.118,1.276,.081,blue)
  bankMark(q,x-2.296,y,z+.239,1.227)
  channelLetters(q,x+.447,y+.086,z+.241,4.2,.437,'RBC Royal Bank','#efedde','600',1.2)
  box(q,x-1.701,y,z+.233,.026,1.151,.05,0xb5964e)
 }
 bankFrieze(f,-4.283,4.386,.158)
 bankFrieze(side,4.815,4.32,.151)
 const trim=0x272724
 function vaultLight(q,x,w,h,count,entrance=false){
  const frame=group(x,0,.172,0,q)
  arcade(frame,0,0,w,count,entrance?[1,2]:[],{base:h,high:3.47,head:2.066,trim,tint:0x19322d,transom:0x364443})
  box(frame,0,3.377,.181,w,.081,.105,0x22261f)
  for(let i=0;i<count;i++){
   if(entrance&&(i===1||i===2))continue
   let u=w*((i+.5)/count-.5)
   box(frame,u,.742,.138,w/count-.021,.041,.143,0x383a31)
   box(frame,u,.53,.129,w/count-.083,.292,.046,0x343631)
   if(i%2===0)box(frame,u,1.837,.129,w/count-.092,.037,.041,0xacb3aa)
  }
 }
 vaultLight(f,-4.221,7.189,.164,8,true)
 vaultLight(f,-12.985,3.65,.476,3)
 for(let x of [2.218,8.217,14.917])vaultLight(side,x,1.569,.303,2)
 for(let x of [10.241,13.624])plazaLight(side,x,4.111,.117)
 for(let i=0;i<=4;i++){
  let u=5.68+i*.465
  box(side,u,1.96,.081,.059,2.664,.074,0xb08566)
 }
 const b=group(-217.492,0,-6.991,.0983,p)
 box(b,0,.583,0,1.852,1.089,1.895,0x8d5f47,'redBlock')
 box(b,0,1.176,0,1.973,.179,1.983,0xbab5a3,'cement')
 box(b,0,1.431,0,1.567,.378,1.571,0x9fa199)
 box(b,0,1.788,0,1.916,.354,1.883,0x283a50)
 box(b,0,2.701,0,1.787,1.637,1.773,blue)
 for(let i=0;i<4;i++){
  let q=group(0,0,0,pi*.5*i,b)
  bankMark(q,0,2.706,.901,1.413)
  box(q,0,1.984,.917,1.806,.082,.183,0x243044)
  for(let j=0;j<7;j++)box(q,-.826+j*.28,.616,.96,.011,.959,.021,0x523a30)
 }
 recordParcel(b,0,0,1.888,1.921,false,1)
 // INCLUDE bankLot
 seed=save
}
