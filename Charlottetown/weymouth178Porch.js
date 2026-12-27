// Street View source: Front steps at 178 (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=w_jKuugVT53gxBipEeA8xQ&heading=83&pitch=-3&fov=47.76
// The middle light on the lower level is a yellow storm door. Above it
// is a band of red shingles that turns both corners of the projecting box.
{
 const p=weymouth,save=seed
 seed=398863
 const q=group(-163.638,0,12.888,pi,p)
 const red=0x933430,trim=0xe8ebea,tint=0xd1d4d8,shadow=0x46464b
 const sash=(wall,x,y,w,h,curtain=false)=>{
  const u=group(x,y,.062,0,wall)
  box(u,0,0,.009,w+.142,h+.178,.091,trim)
  box(u,0,0,.061,w,h,.021,curtain?0xa4967f:0x36434a,'glass')
  box(u,0,h*.25,.078,w,h*.471,.015,curtain?0xab9c80:0x6d818e,'glass')
  if(curtain){
   for(let k=0;k<12;k++){
    const tone=k%3?0xaca087:0xa39579
    box(u,w*((k+.5)/12-.5),0,.089,w/12+.001,h-.077,.018,tone)
   }
  }
  box(u,0,.044,.119,w,.043,.041,trim)
  box(u,0,h*.243,.121,.023,h*.481,.021,tint)
  box(u,0,-h*.5-.073,.086,w+.179,.061,.196,trim)
 }
 box(q,0,.585,-1.011,2.896,1.171,2.152,red,'cedar')
 box(q,0,2.106,-1.033,2.877,1.916,2.128,trim)
 box(q,0,3.758,-1.038,2.913,1.34,2.125,red,'cedar')
 box(q,0,5.144,-1.037,2.921,1.556,2.149,trim)
 for(let [y,h,w,d,c] of [[1.197,.106,2.961,2.237,trim],[2.917,.094,3.043,2.25,trim],
  [3.011,.063,3.091,2.307,tint],[3.054,.049,3.127,2.354,trim],[5.962,.12,3.314,2.419,trim],
  [6.037,.064,3.324,2.434,tint],[6.093,.067,3.41,2.519,trim]]){
  box(q,0,y,-1.034,w,h,d,c)
 }
 for(let s of [-1,1]){
  const side=group(s*1.459,0,-1.021,s*pi*.5,q)
  for(let x of [-.462,.462]){
   sash(side,x,5.11,.712,1.329)
   sash(side,x,2.025,.707,1.421)
  }
  sash(q,.94*s,2.006,.707,1.44,true)
  box(q,s*1.411,3.542,.064,.097,4.819,.142,trim)
  box(side,0,3.019,.136,2.19,.124,.102,tint)
 }
 for(let j=-1;j<=1;j++)sash(q,j*.843,5.132,.701,1.276)
 const roof=group(0,0,-2.131,0,q)
 porchRoof(roof,0,6.107,3.494,2.327,.481,0x27292f)
 box(q,0,6.112,.205,3.494,.044,.077,0x454345)
 for(let s of [-1,1])box(q,s*1.706,6.113,-.895,.05,.055,2.241,0x555450)
 box(q,1.489,3.511,.107,.058,5.018,.064,tint)
 beam(q,[1.489,5.829,.103],[1.624,6.041,.116],.033,tint)
 box(q,-.105,1.676,.133,1.086,2.348,.161,trim)
 const door=group(-.079,0,.233,0,q)
 box(door,0,1.718,0,.848,2.089,.076,0xebc16e)
 box(door,0,2.217,.053,.674,.869,.031,0x484547,'glass')
 box(door,0,1.261,.054,.702,.859,.023,0xe1b766)
 box(door,0,2.231,.077,.013,.856,.019,0xdac393)
 box(door,.349,1.577,.087,.056,.207,.04,shadow)
 box(door,.32,1.653,.119,.12,.031,.041,0x747271)
 post(door,-.29,1.112,.064,.013,.021,0x977946).rotation.x=pi*.5
 sign(q,.414,2.379,.222,.11,.491,'rgba(0,0,0,0)',(g,t)=>{
  for(let i=0;i<3;i++)t('178'[i],.052,.082+.16*i,.124,.078,'#3c4650')
 })
 for(let i=0;i<3;i++){
  const h=.673-.169*i
  box(q,-.093,h*.5,.422+i*.302,1.248,h,.304,0xa39d96,'cement')
  box(q,-.093,h-.016,.434+i*.302,1.253,.052,.305,0xbfb8b0,'cement')
 }
 recordParcel(q,0,-1.023,2.948,2.117,false)
 seed=save
}
