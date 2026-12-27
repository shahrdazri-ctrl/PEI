// Street View source: Three entries (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=Fjhc4yqUyps1P7ciztTHwg&heading=103&pitch=0&fov=100
// The three boarded entrances are staggered from the six upper sash
// centres. The north shoulder of Gerald rises into the garden on this side.
{
 const w=14.75,d=9.439,cedar=0xb3ada3,brick=0xa04a36,shale=0x53504c
 const q=group(-180.79,0,15.45,pi,p)
 const t=(x,z)=>{
  const s=T.MathUtils.smoothstep(x,-191.15,-187.083)*T.MathUtils.smoothstep(-x,164.155,168.117)
  let ground=T.MathUtils.smoothstep(z,11.002,15.117)
  const track=T.MathUtils.smoothstep(-z,-15.118,-11.13)
  let fade=(1-T.MathUtils.smoothstep(z,22.885,26.517))
  return [.034+(.72-.286*T.MathUtils.smoothstep(z,16.505,24.65))*s*ground*fade,Math.pow(1-s,1.4)*.482,0,.167+.084*track]
 }
 gardenSurface(p,-191.044,-164.385,10.984,26.538,t)
 box(q,0,.559,-d/2,w-.006,1.118,d,brick,'redBlock')
 box(q,0,4.22,-d/2,w,6.239,d,cedar,'cedar')
 box(q,0,7.329,.073,w+.023,.189,.389,white)
 const end=group(w*.5,0,-d*.5,pi*.5,q)
 gable(end,d,w,7.367,4.127,cedar,shale)
 for(let k of [-1,1])for(let b of [0,-d])box(q,k*w*.5,4.089,b,.126,6.518,.117,white)
 for(let j=0;j<3;j++){
  const x=-6.469+4.884*j
  for(let u of [x,x+2.351]){
   pane(q,u,6.183,.078,.717,1.407,1,white)
   box(q,u,6.268,.223,.027,1.251,.026,0xd6d2c4)
  }
  chimneypot(q,x+1.123,12.064,-4.706,.409,1.271,0xa25839)
  for(let i of [0,1]){
   let u=x+i*2.357,hi=i?2.443:2.558,span=i?1.268:.968
   box(q,u,2.648,.097,span+.112,hi+.132,.113,0x675f54,'wood')
   box(q,u,2.624,.179,span,hi,.068,i?0x726e64:0x67655c,'wood')
   for(let r of [-1,1]){
    box(q,u,2.632+hi*.503*r,.236,span+.212,.097,.123,0x999281,'wood')
    for(let f of [-1,1])box(q,u+f*(span*.5-.05),2.634+hi*.433*r,.226,.024,.028,.013,iron)
   }
   box(q,u,2.624,.224,span,.019,.02,0x433e37)
  }
  let b=group(x,0,1.137,0,q)
  gable(b,1.267,1.225,4.182,.691,white,0x504b4b)
  for(let i of [-1,1]){
   let a=group(i*.552,4.125,-.567,0,b)
   for(let k of [0,.117,.227])beam(a,[0,-.751+k,-.494],[0,-.059,.092+k],.042,0x897e69)
   let center=i*.186
   post(b,center,4.421,.096,.129,.165,0x77705d).rotation.x=pi*.5
   box(b,center,4.201,.091,.273,.396,.163,0x77705d)
  }
  box(b,0,4.128,-.574,1.443,.115,1.194,0xab9c7b,'wood')
  post(b,0,4.033,-.433,.067,.178,0x282822)
  post(b,0,3.934,-.421,.091,.123,0xe1dab2)
  let c=j?0x969083:0x965044
  let stair=group(x,.61,.167,0,q)
  steps(stair,.026,0,.713,1.234,4,.301,null,c)
  for(let s of [-1,1])box(stair,s*.559,.326,.597,.097,.214,1.214,c,'wood').rotation.x=.465
  if(j===0){
   for(let k of [0,1]){
    box(stair,.604,.87-.365*k,.174+.851*k,.069,1.189,.073,c)
    beam(stair,[.616,1.431,.072],[.602,1.099,1.061],.041,c)
   }
  }
  let u=-180.79-x
  for(let n=0;n<4;n++){
   const z=11.464+n*.671,xx=u+.038*n
   let block=box(p,xx,t(xx,z)[0]+.015,z,1.131,.061,.47,n%2?0xbcb19e:0xd3c5b0,'cement')
   block.rotation.x=-.251
   block.rotation.y=range(-.064,.042)
  }
  for(let v of [0,.124])post(q,x+1.274+v,1.685,.193,.027,1.147,0x685845)
  box(q,x+.8,2.393,.213,.372,.212,.188,0x564f42)
 }
 pane(end,2.397,5.839,.095,.679,1.319,1,white,true)
 pane(end,2.809,3.035,.102,.761,.867)
 pane(end,.216,8.438,.093,.701,.974)
 box(end,1.359,.717,.088,.64,.267,.097,0x5d4b3a)
 meterRail(end,-.742,2.372,3,6.179)
 for(let k of [-1,1]){
  post(end,-.761+k*.335,3.604,.204,.029,4.331,0x6e726b)
  serviceLine(end,[-.752+k*.349,5.873,.212],[-4.891,6.291,1.357],.229,.013)
 }
 // Back doors, plank walkway and temporary scaffold visible past the pole.
 const back=group(0,0,-d,pi,q)
 for(let u of [-5.433,.006,5.129]){
  pane(back,u,6.149,.07,.829,1.312)
  door(back,u,1.261,.068,0xedede8,true)
  for(let x of [-.111,.111])box(back,u+x,2.584,.222,.023,.988,.02,white)
 }
 for(let i=0;i<11;i++)box(back,0,1.161,.14+.137*i,w-.164,.117,.132,0x9f8c72,'wood')
 for(let i=-7;i<=7;i+=2)box(back,i,.691,1.511,.104,.967,.118,0x887355,'wood')
 steps(group(-4.37,.429,1.621,0,back),0,0,.776,1.36,4,.277,null,0xae9876)
 for(let i=0;i<5;i++)container(group(0,.407,0,0,back),-3.121+.641*i,1.971,i===4?0x456237:0x464648)
 for(let x of [3.019,6.981])for(let z of [.173,1.521])post(back,x,3.581,z,.029,5.201,0xa44f2e)
 for(let y of [1.499,3.767])for(let s of [1,-1])beam(back,[3.02,y+(s+1)*.951,1.521],[6.981,y+(1-s)*.951,1.521],.016,0xad8452)
 box(back,4.999,4.617,.963,4.468,.123,1.797,0xb39567,'wood')
 for(let j of [1.337,2.17])box(back,-.87,j,1.549,5.231,.114,.196,0xd8c8a6,'wood')
 for(let j=-3.447;j<=1.711;j+=.213)box(back,j,1.769,1.554,.136,.776,.093,0xc0b091,'wood').rotation.z=.164
 hydrant(group(0,.263,0,0,p),-187.588,12.181)
 signPost(p,-190.722,16.363,0,'GERALD','UNIVERSITY')
 cornerStop(p,-190.693,16.349,0)
 permitSign(p,-190.693,16.336,.004,true)
 plant(p,-168.846,15.677,3.491,10.719,0x55632b)
 plant(p,-170.419,20.342,2.829,8.938,0x637a32)
 for(let i=0;i<231;i++){
  let x=range(-165.914,-158.359),z=range(11.448,14.669)
  let y=x<-164.382?t(x,z)[0]:surface(x,z)[0],f=range(.027,.096)
  post(p,x,y+f+.039,z,.016,f+.059,0x61712d)
  box(p,x,y+f*1.49+.041,z,.058,.035,.048,0xe7e3cd)
 }
}
