// Street View source: Balconies at 27 (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=vp45PswXMlCzxHsD7WhGfA&heading=317&pitch=8&fov=88.44
// The upper rail sits in front of a pair of doors. At ground level
// the opening is offset slightly from the middle of the front wall.
// Each stringer on the concrete flight rises to the lower balustrade.
{
 const p=euston,save=seed
 seed=386677
 const o=group(123.391,0,180.067,0,p),trim=0xf0ede0,worn=0xcac1ad,dark=0x55493c
 const x0=-.008
 box(o,x0,2.705,.103,2.141,2.435,.154,trim)
 for(let s of [-1,1]){
  box(o,x0+s*.743,3.125,.207,.417,1.189,.071,0x686c68,'glass')
  box(o,x0+s*.743,3.109,.25,.395,.021,.01,0xc6bfac)
  for(let i=-3;i<=3;i++)box(o,x0+s*.743+i*.049,3.11,.245,.027,1.164,.011,0xaba697)
  box(o,s*.512,2.702,.226,.091,2.311,.122,trim)
  box(o,s*.743,2.476,.208,.516,.066,.117,trim)
  const lantern=group(s*1.436,3.582,.129,0,o)
  box(lantern,0,.016,0,.117,.203,.094,0x47443e)
  beam(lantern,[0,.068,0],[0,.173,.136],.018,0x423c36)
  post(lantern,0,.028,.162,.065,.189,0xe9e1b5,'lamp')
  part(lantern,new T.ConeGeometry(.125,.12,5),0,.184,.162,1,1,1,0x3f3932)
  post(lantern,0,-.081,.162,.074,.048,0x433e33)
  luminaire(lantern,0,.033,.157)
 }
 box(o,0,2.707,.203,.942,2.208,.102,0xad9475,'wood')
 box(o,0,3.081,.263,.794,1.151,.062,dark)
 box(o,0,3.079,.305,.702,1.071,.048,0x57585a,'glass')
 for(let s of [-1,1]){
  box(o,s*.201,2.028,.26,.341,.563,.041,0xb69e81,'wood')
  box(o,s*.201,2.028,.285,.281,.508,.022,0xb29a7e)
  beam(o,[s*.3,2.54,.337],[s*.079,2.789,.337],.009,0x8c856a)
  beam(o,[s*.298,3.604,.337],[s*.075,3.375,.337],.009,0x8c856a)
 }
 post(o,.393,2.587,.34,.039,.089,0x625037).rotation.x=pi*.5
 box(o,1.456,3.033,.124,.451,.276,.122,0x685741,'wood')
 box(o,-1.339,3.183,.114,.276,.272,.113,trim)
 box(o,-1.339,3.183,.179,.22,.214,.044,0x363533)
 box(o,-1.373,2.538,.153,.517,.331,.201,0x545354)
 box(o,-1.373,2.705,.169,.558,.044,.207,0x363534)
 sign(o,-1.376,2.933,.188,.325,.219,'rgba(0,0,0,0)',(g,t)=>t('27',.164,.107,.178,.282,'#282421'))
 // Narrow glass doors behind the upper guard.
 box(o,0,6.019,.074,1.764,2.512,.133,trim)
 for(let s of [-1,1]){
  box(o,s*.417,6.047,.17,.758,2.304,.079,0xc0bba9)
  box(o,s*.417,6.224,.216,.631,1.868,.042,0x696e71,'glass')
  box(o,s*.417,6.414,.244,.667,.054,.032,trim)
  box(o,s*.421,7.011,.244,.634,.19,.044,0xbeb6a6)
 }
 // The two porch floors and triple fascia lines are at separate heights.
 box(o,0,.788,1.158,3.982,1.527,2.284,0xa89275,'wood')
 for(let j=0;j<29;j++)box(o,(j-14)*.134,.927,2.319,.128,1.132,.057,j%3?0x958577:0x9e8e7a,'wood')
 for(let j=0;j<18;j++)box(o,0,1.538,.178+j*.125,4.027,.078,.119,j%2?0xb09b85:0xa89179,'wood')
 for(let s of [-1,1]){
  const x=s*1.812
  for(let [a,b] of [[1.576,4.118],[4.864,7.472]]){
   box(o,x,(a+b)*.5,2.138,.185,b-a,.185,trim)
   box(o,x,(a+b)*.5,.347,.156,b-a,.142,trim)
   for(let [y,width,h] of [[a+.081,.245,.16],[a+.181,.258,.05],[b-.106,.24,.115],[b-.024,.289,.064]]){
    box(o,x,y,2.139,width,h,width,trim)
   }
  }
 }
 for(let [base,roof] of [[4.076,false],[7.462,true]]){
  const n=roof?.427:.669
  const board=roof?0xe3ddce:0xcabda9
  box(o,0,base+n*.5,1.139,4.029,n,2.269,board,'wood')
  for(let i=-24;i<=24;i++)box(o,i*.079,base+n*.391,2.283,.075,n*.728,.036,i%3===0?board:worn,'wood')
  for(let i=0;i<3;i++){
   let y=base+n*(i?1-(i-1)*.219:0),w=i===1?4.351:4.186
   box(o,0,y,1.164,w,i===1?.092:.079,i===1?2.538:2.451,trim)
  }
  box(o,0,base-.019,1.114,3.931,.074,2.316,0xe9e1d2)
  box(o,0,base+n+.066,1.184,4.322,.048,2.412,roof?0x74716b:0x9f9586,roof?'roof':'wood')
  post(o,0,base-.092,1.367,.053,.119,0xd0c7b6)
 }
 const rail=(x,y,z,w,a,n,h)=>{
  const q=group(x,y,z,a,o)
  for(let j=0;j<n;j++){
   const u=(j+.5)*w/n-w*.5
   box(q,u,y>3?h*.52:h*.474,0,.054,h-.063,.071,trim)
  }
  box(q,0,h,0,w+.051,.084,.106,worn)
  box(q,0,h+.048,0,w+.092,.033,.127,y>3?trim:0xa79980)
  box(q,0,.077,0,w,.071,.087,trim)
 }
 rail(0,4.827,2.149,3.606,0,23,1.011)
 for(let s of [-1,1]){
  rail(s*1.808,4.827,1.241,1.794,pi*.5,12,1.011)
  rail(s*1.798,1.575,1.244,1.799,pi*.5,11,.752)
  rail(s*1.351,1.575,2.155,.797,0,5,.751)
 }
 for(let k=0;k<7;k++){
  const y=1.544-k*.157,z=2.365+k*.278
  box(o,0,y*.5,z,1.827,y,.281,0xb7a48d,'cement')
  box(o,0,y-.031,z+.115,1.846,.062,.071,0xcfc3af,'cement')
 }
 for(let s of [-1,1]){
  const x=s*.919
  for(let j=0;j<=12;j++){
   const f=j/12,y=1.557-1.034*f,z=2.229+1.927*f
   box(o,x,y+.392,z,j===0||j===12?.117:.052,.865,j===0||j===12?.117:.059,j===0||j===12?0x98866c:0xd5c8b6,'wood')
  }
  const incline=group(x,1.859,3.191,0,o)
  incline.rotation.x=.492
  box(incline,0,0,0,.124,.101,2.315,0x998368,'wood')
  box(incline,0,-.749,-.382,.109,.137,2.272,0xac987a,'wood')
 }
 seed=save
}
