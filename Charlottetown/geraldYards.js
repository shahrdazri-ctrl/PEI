// Street View source: Rear garage (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=RU6gZc_ofzesZm5eeVzxcQ&heading=335&pitch=0&fov=100
{
 // Pear-shaped gravel stretch behind the peeling cedar three-entry house.
 const surface=(x,z)=>{
  const t=T.MathUtils.smoothstep(-z,2.777,7.667)
  const t2=.324*T.MathUtils.smoothstep(-z,7.611,13.925)
  const gravel=T.MathUtils.smoothstep(x,22.187,28.358)*T.MathUtils.smoothstep(-x,-37.366,-35.062)*T.MathUtils.smoothstep(z,-12.162,-6.359)
  const road=T.MathUtils.smoothstep(x,36.519,37.986)*T.MathUtils.smoothstep(-x,-43.834,-41.816)
  return [.033+t*.186+t2,gravel,road,.173]
 }
 gardenSurface(p,21.173,44.949,-24.462,-2.955,surface,.292)
 for(let i=0;i<6;i++)gardenFringe(p,[22.493+2.513*i,-3.068],[23.679+2.589*i,-2.811],.14,.097,83,[0x867b3b,0x999440,0xb3a96a],(x,z)=>surface(x,z)[0])
 const tall=group(0,.55,0,0,p)
 park(tall,26.769,-16.971,.046,0x3e524c,4)
 park(tall,29.621,-17.028,-.063,0xe3e5df,5)
 const low=group(0,.222,0,0,p)
 park(low,33.689,-7.226,pi-.121,0x656962,1)
 const shed=group(39.451,.424,-14.066,-.046,p)
 walls(shed,4.066,6.379,2.768,0xece6d8,.133)
 gable(shed,4.066,6.379,2.779,1.079,0xece8df,0x757470)
 serviceBay(shed,0,.127,.028,2.996,2.339,0xbebfbb,0)
 for(let i=0;i<5;i++)box(shed,0,.417+.476*i,.146,2.839,.467,.034,0xe4e4dd,'side')
 plant(p,33.739,-18.873,4.871,11.89,0x466026)
 for(let [i,c] of [0x273128,0x24282a,0x34452c].entries())container(low,35.522,-4.428-.697*i,c)
 gardenFringe(p,[36.882,-4.38],[37.422,-8.049],.441,.583,493,[0x988042,0xb29750,0x6a7932],(x,z)=>surface(x,z)[0])
 // Grade between the parking ramp and the sidewalk on the delivery side.
 for(let i=0;i<38;i++){
  const x=4.167+i*.583,u=x+.585
  let outer=t=>[t,.04+.03533*Math.max(0,t-5.218)*(1-T.MathUtils.smoothstep(t,16.41,25.544)),5.126+.052*(t-5.218)]
  let inner=t=>[t,.089,geraldZ(t,1)+1.321]
  face(p,[inner(x),inner(u),outer(u),outer(x)],0xceb6a2,'washed')
 }
 apronLot(p,25.058,38.851,4.964,12.156,0xc4b3ac,'lot',.029)
 apronLot(p,38.767,50.141,5.036,62.794,0xdac3a8,'washed',.0238)
 apronLot(p,25.05,46.753,55.124,63.42,0xcbb8ae,'lot',.02)
 for(let i=0;i<5;i++)patch(p,26.146+i*2.669,7.989,.084,5.588,0xd8d4c6,'plain',.042)
 patch(p,32.346,7.413,12.394,.037,0x625141,'plain',.042)
 patch(p,32.346,5.853,12.394,.061,0x695346,'plain',.042)
 patch(p,32.346,10.276,12.394,.092,0x78695d,'plain',.042)
 let c=group(37.312,0,6.873,.117,p)
 box(c,0,.559,0,1.241,1.031,.971,0x303136)
 box(c,0,1.081,-.053,1.286,.097,.981,0x242326)
 box(c,0,1.482,.617,1.226,.042,.984,0x2c302e).rotation.x=-1.277
 for(let v of [-.353,.321])box(c,v,.737,-.494,.249,.093,.022,0x8a8a86)
 privacyPanels(p,50.028,9.912,-pi*.5,18.66,1.827)
 plant(p,50.783,7.813,2.097,5.683,0x859338)
 for(let x of [47.479,48.157]){
  plant(p,x,6.428,.528,1.529,0x92a246)
  plant(p,x,8.713,.523,.677,0xa0332c)
 }
 post(p,51.257,1.14,5.972,.031,2.176,0xa7a69c)
 let marker=group(51.257,2.032,5.972,-pi*.731,p)
 box(marker,0,0,0,.731,.91,.031,0x949491)
 for(let j of [1,-1]){
  sign(marker,0,0,.022*j,.654,.836,'#f4f1df',g=>{
   g.fillStyle='#302e2c'
   g.fillRect(.094,.369,.424,.183)
   for(let c of [.176,.472]){
    g.beginPath();g.arc(c,.559,.056,0,tau);g.fill()
   }
   g.strokeStyle='#aa392e';g.lineWidth=.056;g.beginPath();g.arc(.32,.428,.293,0,tau);g.stroke()
   g.beginPath();g.moveTo(.118,.219);g.lineTo(.539,.625);g.stroke()
  },j===1?0:pi)
 }
}
