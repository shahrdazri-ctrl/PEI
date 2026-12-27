// Street View source: Club front (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=8w72hhVbmJ_xgOgUEf-Rww&heading=65&pitch=0&fov=100
{
 const side=group(41.437,-.403,10.659,0,a),origin=group(-4.712,0,0,-pi/2,side)
 box(side,.954,2.547,-5.329,11.216,6.598,10.671,0x717d7e,'side')
 box(side,5.983,2.827,-5.422,2.32,6.218,10.711,0xb68156,'cedar')

 box(side,4.919,2.488,.031,.113,4.932,.254,0x6b503c)
 const front=storefront(side,-.493,6.49,1.137,11.439,3.128,[-.859,1.891])
 const end=storefront(origin,-4.925,6.49,1.395,12.211,3.128,[-4.991,-1.411])
 for(let [q,j] of [[front,1],[end,-1]]){
  coin(q,-.799*j,-1.621,.529,2)
  channelLetters(q,-4.701*j,-.818,.094,1.381,.739,'330','#2e2e2e','700')
  clubLogo(q,1.783*j,-1.563,.768)
 }
 // Wrap left fascia onto delivery side
 box(side,5.858,4.591,.524,2.694,2.431,1.17,0xaf7a54,'cedar')
 box(side,5.854,5.821,.529,2.741,.108,1.23,0xddded3)
 box(side,0,.366,.067,9.263,.731,.137,0x7e9193,'side')
 box(origin,-5.339,.341,.014,10.446,.68,.179,0x869493,'side')
 for(let s of [-1,1])box(side,-.131+s*4.493,1.739,.114,.171,3.373,.175,0xbbbdb1)
 arcade(side,-2.145,.069,4.74,4,[],{...frame,base:.7,high:3.111,head:2.332})
 arcade(side,1.167,.069,1.823,2,[0,1],{...frame,base:.021,high:3.113,head:2.154})
 arcade(side,3.293,.069,2.429,2,[],{...frame,base:.701,high:3.112,head:2.331})
 arcade(origin,-3.086,.137,5.739,5,[],{...frame,base:.713,high:3.094,head:2.318})
 arcade(origin,-7.211,.14,2.419,2,[0,1],{...frame,base:.048,high:3.094,head:2.237})
 for(let j of [0,1]){
  sign(side,2.682+j*1.207,1.871,.297,1.123,2.126,'#5a585d',(g,t)=>{
   const grad=g.createLinearGradient(0,0,0,2.126)
   grad.addColorStop(0,'#9b9092');grad.addColorStop(1,'#32313b')
   g.fillStyle=grad;g.fillRect(0,0,1.123,2.126)
   g.beginPath();g.moveTo(0,1.411)
   for(let i=0;i<10;i++)g.lineTo(i*.129,.991+.204*Math.cos(i*3.43+j))
   g.lineTo(1.19,1.511);g.lineTo(1.19,2.17);g.lineTo(0,2.17);g.closePath();g.fillStyle='#302d34';g.fill()
   g.save();g.translate(.53,1.007);g.rotate(j?-.36:.214);g.strokeStyle='#e2dfdb';g.lineWidth=.021
   for(let x of [-.285,.285]){g.beginPath();g.arc(x,0,.179,0,tau);g.stroke()}
   g.beginPath();g.moveTo(-.285,0);g.lineTo(-.125,-.203);g.lineTo(-.043,.017);g.lineTo(.181,-.247);g.lineTo(-.113,-.193);g.lineTo(-.175,-.305);g.lineTo(-.029,.029);g.lineTo(-.268,0);g.stroke()
   g.beginPath();g.moveTo(.135,-.361);g.lineTo(.285,0);g.stroke()
   g.restore()
   t(j?'LIMIT':'OUTER',.53,1.766,.164,.956,'#eae4de','900')
   if(j)t('SPORTS',.53,1.937,.097,.963,'#ede4d7','700')
  })
 }
 twinCharging(side,5.961,1.739,.058)
 for(let c of [[6.113,1.736,.086,1.025,.027,.033],[6.839,2.718,.069,.029,2.17,.044],[6.651,1.758,.076,.373,.038,.046]])box(side,...c,0x26231e)
 for(let j=0;j<4;j++){
  let zz=.672+j*.603
  trailBike(side,-5.51,-zz,-2.032+range(-.191,.225),[0x282a28,0x232325,0x414844,0x313642][j],-.097,.132)
 }
 for(let u of [-2.899,-.121]){
  beam(side,[-5.691,-.033,u],[-5.691,.776,u],.041,iron)
  beam(side,[-5.691,.776,u],[-5.377,.771,u],.041,iron)
 }
 beam(side,[-5.684,.21,-2.953],[-5.684,.21,-.057],.034,iron)
 recordParcel(side,-5.603,-1.652,1.268,2.62,false,1)
}
