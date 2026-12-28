// Street View source: Concrete walk from Kent (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=neweqfcJcWUE4CFy0Y1RJA&heading=132&pitch=-14&fov=72.25
// Walk from the south curb of Kent through the sheltered entrance. The
// concrete extends to the west wall, then narrows into the courtyard.
// The ground slopes between the high service gate and the residence.
{
 const p=euston,save=seed
 seed=421257
 const walk=[[414.268,419.898,256.412],[414.33,419.861,265.487],[414.327,419.783,271.415],
  [414.357,419.597,273.427],[414.326,418.347,276.385],[414.191,417.881,282.32],
  [413.951,417.846,288.631],[413.251,417.96,291.022],[412.056,418.156,292.344],
  [412.064,418.145,297.949],[412.194,418.185,302.37]]
 function strip([l,r,z],[u,v,t]){
  const n=Math.ceil((t-z)/1.56)
  function at(k,i){
   const x=l+(u-l)*i/n,w=r+(v-r)*i/n,h=z+(t-z)*i/n
   return [x+(w-x)*k/8,.104+.032*softstep(259.3,256.4,h),h]
  }
  for(let i=0;i<n;i++)for(let k=0;k<8;k++){
   const far=k+.997
   face(p,[at(k,i),at(k,i+.994),at(far,i+.994),at(far,i)],k%3===0?0xd7c8b6:0xd9cbb8,'cement')
  }
 }
 for(let i=1;i<walk.length;i++)strip(walk[i-1],walk[i])
 walkLot(p,410.65,453.774,255.775,292.753)
 walkLot(p,411.891,418.126,292.665,302.419)
 walkLot(p,448.112,455.529,257.029,342.35)
 // Form the back of the walk and its expansion joints in profile
 // along the closed side of Edward. The roadbed beyond is unfinished.
 for(let i=0;i<54;i++){
  const z=257.237+(i+.5)*1.553
  const q=group(452.187-.012*(z-257.237),0,z,-.012,p)
  box(q,0,.067,0,1.625,.128,1.544,0xd3c4b3,'cement')
  box(q,.819,.063,0,.176,.147,1.546,0xb9aa9b,'cement')
 }
 // A pair of yellow sleeves protects the stays below the existing
 // pole. Leave the inside of the walk free behind them.
 for(let [x,z,y] of [[452.757,265.164,8.451],[452.611,264.857,6.637]]){
  const foot=[x,.093,z],top=[453.078,y,260.766]
  beam(p,foot,top,.011,iron)
  beam(p,foot,foot.map((a,i)=>a+(top[i]-a)*1.561/y),.036,0xe9a52d)
  recordParcel(p,x,z,.093,.094,false,2)
 }
 // The lamp by the corner is noticeably shorter than the one at the
 // approach. Fit each shade to its finial, retaining the concrete base.
 for(let [x,z,h] of [[420.969,257.332,4.557],[445.921,257.436,4.327],[421.452,279.919,4.26]]){
  const q=group(x,0,z,0,p)
  const top=h-.464
  post(q,0,.219,0,.238,.421,0xada699,'cement')
  post(q,0,(top-.34)/2+.102,0,.066,top-.34,iron)
  for(let [r,y,d] of [[.181,.438,.098],[.113,.843,.764],[.128,1.224,.051],
   [.092,1.286,.064],[.174,top-.404,.122],[.289,top+.224,.061],[.224,top+.299,.109],[.041,top+.403,.116]])
   post(q,0,y,0,r,d,0x29292b)
  part(q,new T.CylinderGeometry(.249,.109,.567,8),0,top-.079,0,1,1,1,0xe9d6b1,'lamp')
  for(let j=0;j<8;j++){
   const a=j*pi/4
   beam(q,[.108*Math.cos(a),top-.361,.108*Math.sin(a)],[.256*Math.cos(a),top+.214,.256*Math.sin(a)],.017,iron)
  }
  recordParcel(q,0,0,.441,.441,false,2)
  luminaire(q,0,top-.075,0)
 }
 const postSign=group(442.672,0,257.09,pi-.048,p)
 post(postSign,0,1.219,0,.037,2.421,0x969593)
 box(postSign,0,2.361,0,.326,.424,.037,white)
 sign(postSign,0,2.361,.022,.326,.424,'#eceadf',(g,t)=>{
  g.lineWidth=.018
  g.strokeStyle='#ba332e'
  g.beginPath();g.arc(.163,.147,.123,0,tau);g.stroke()
  t('P',.163,.147,.19,.191,'#313133')
  g.beginPath();g.moveTo(.076,.062);g.lineTo(.25,.237);g.stroke()
  t('→',.163,.345,.127,.183,'#393838')
 })
 recordParcel(postSign,0,0,.085,.085,false,2)
 plant(p,430.008,289.305,1.64,6.77,0x6d622f)
 for(let [x,z,w,h] of [[412.446,266.119,.93,1.06],[412.191,267.393,1.062,1.149],[411.966,268.81,.972,1.236],
  [412.04,270.333,1.048,1.28],[412.341,272.041,.835,1.32],[412.318,273.267,.825,1.39]]){
  clippedShrub(p,x,z<268?.022:.053,z,w*1.917,h*.934,1.65,0x696336,.828)
  gardenFringe(p,[x-.67,z-.58],[x+.614,z+.663],.357,h*.916,69,[0x6a662e,0x995545,0x986343])
 }
 for(let [x,z,h] of [[412.932,274.142,.941],[412.832,275.408,.968],[411.761,266.417,.871]]){
  post(p,x,h*.5,z,.089,h,0xc9b586)
  post(p,x,h,z,.091,.036,0xd7c69f)
  recordParcel(p,x,z,.178,.178,false,2)
 }
 const grate=group(411.686,.353,265.732,.041,p)
 box(grate,0,0,0,.763,.598,.624,0x677065,'sheet')
 for(let j=0;j<5;j++)box(grate,0,j*.084-.17,-.316,.708,.048,.071,0xa8a692)
 box(grate,0,.319,0,.805,.059,.697,0x95977c)
 recordParcel(grate,0,0,.751,.627,false,2)
 seed=save
}
