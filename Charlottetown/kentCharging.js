// Street View source: Charging points under Shipping and Receiving (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=mgXfclKoknjb4NSnFklZUg&heading=319&pitch=2&fov=100
// The side facing the two charging spaces. Heights follow the level
// bands above shipping, with the foundation dropping to the asphalt.
{
 const q=group(294.526,1.2,318.727,.017,euston)
 const pale=0xece8dc,sill=0xb7a58f
 for(let [y,h] of [[7.082,.207],[2.717,.433]]){
  for(let j=0;j<9;j++)box(q,-.54-1.077*j,y,.035,1.067,h,.12,sill,'cement')
 }
 for(let x of [-8.287,-5.076,-1.866]){
  for(let y of [3.911,8.076]){
   const a=group(x,y,0,0,q)
   box(a,0,1.289,.035,1.486,2.761,.096,0x543f38)
   part(a,plane,0,1.316,.103,1.364,2.64,1,0x2d3a44,'glass')
   const drop=y<7&&x>-3?2.423:1.631
   box(a,0,2.64-drop*.5,.112,1.284,drop,.015,0x9c9e8d)
   for(let j=1;j<drop/.094;j++)box(a,0,2.64-j*.094,.125,1.249,.012,.009,0x878976)
   for(let u of [-.651,0,.651])box(a,u,1.316,.163,.072,2.633,.089,pale)
   for(let u of [-.327,.327])box(a,u,1.843,.137,.016,1.555,.014,pale)
   for(let v of [.012,1.063,2.606])box(a,0,v,.163,1.362,.064,.086,pale)
   for(let v of [1.585,2.102])box(a,0,v,.14,1.297,.017,.018,pale)
   box(a,0,-.085,.119,1.601,.138,.267,sill,'cement')
  }
 }
 box(q,-4.747,-.363,.049,9.538,1.278,.148,0x9c8a76,'cement')
 box(q,-6.037,1.404,.058,6.997,2.357,.143,0xb1967a,'cement')
 box(q,-4.433,1.877,.145,.883,.661,.049,0x4b3c34)
 for(let i=0;i<6;i++)box(q,-4.433,1.612+i*.103,.203,.857,.046,.068,0xc0ad92).rotation.x=.427
 // Reflective black plaque, brass border and two green notices.
 box(q,-.754,3.386,.107,1.487,.907,.117,0x97816b)
 sign(q,-.754,3.386,.169,1.463,.881,'#2c211d',(g,t)=>{
  const c='#edd5ad'
  t('H O L L A N D   C O L L E G E',.729,.089,.073,1.234,c)
  t('SHIPPING and',.729,.298,.181,1.307,c,'bold')
  t('RECEIVING',.729,.516,.191,1.341,c,'bold')
  t('P R I N C E  O F  W A L E S  C A M P U S',.729,.756,.063,1.382,c)
 })
 for(let [x,y] of [[-2.346,3.279],[-.654,.716]]){
  const w=x<-1?.432:.33
  box(q,x,y,.092,w+.017,.577,.043,pale)
  sign(q,x,y,.117,w,.556,'#51963e',(g,t)=>{
   g.fillStyle='#302b26'
   g.fillRect(0,0,w,.114)
   t('HOLLAND',w/2,.061,.06,w*.9,'#f2ebd9','bold')
   g.fillStyle='#ebe8d9'
   g.fillRect(w*.183,.211,w*.644,.054)
   g.fillRect(w*.304,.163,w*.346,.064)
   t('ELECTRIC',w/2,.334,.056,w*.92,'#ffffff','bold')
   t('VEHICLE',w/2,.397,.057,w*.91,'#ffffff','bold')
   t('CHARGING',w/2,.486,.043,w*.9,'#ffffff')
  })
 }
 // Surface wiring, hanging charge leads and the free-standing bracket.
 for(let [x,y,w,h] of [[-3.936,.369,.162,.223],[-2.882,.41,.12,.226],[-2.534,.399,.201,.307],[-2.263,1.932,.123,.228],[-1.791,.474,.186,.412]]){
  box(q,x,y,.197,w,h,.131,x>-2.3?iron:0xbfb8a8)
 }
 for(let [x,y,t,u] of [[-3.936,.373,-3.936,-.137],[-3.936,-.137,-2.454,-.137],[-2.882,.42,-3.686,.42],[-3.686,.42,-3.686,1.774]]){
  beam(q,[x,y,.194],[t,u,.194],.015,pale)
 }
 post(q,-1.262,.239,.255,.057,2.298,pale)
 for(let y of [-.723,-.077])for(let i=0;i<2;i++)beam(q,[-1.257,y,.255],[-1.816,y+.193*i-.082,.282],.041,pale)
 for(let [x,y,end,bottom] of [[-2.296,1.897,-2.18,-.729],[-1.796,.321,-1.275,-.86],[-1.735,.269,-1.175,-.764],[-2.868,.323,-2.534,-.113]]){
  const tip=end<-2.4?.402:end<-2?1.82:1.287
  const point=t=>[x+(end-x)*t+.032*Math.sin(t*7),bottom+Math.pow(2*t-1,2)*(t<.5?y-bottom:tip-bottom),.292+.132*Math.sin(pi*t)]
  for(let j=0;j<20;j++)beam(q,point(j/20),point((j+1)/20),.018,0x242323)
 }
}
