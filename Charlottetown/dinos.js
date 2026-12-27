// Street View source: Dino’s Pizza (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=vLAM2C5jtsK1wEbtMaxcXQ&heading=72&pitch=0&fov=88.44
function pizzaBadge(p,x,y,z,diameter=1.689){
 let q=group(x,y,z,0,p)
 part(q,new T.CylinderGeometry(diameter*.514,diameter*.514,.177,36),0,0,.066,1,1,1,0xf5f0ea).rotation.x=pi*.5
 let size=diameter*.795
 sign(q,0,0,.161,size,size*.748,'#f4efe8',(g,t)=>{
  t("DINO’S",size*.493,size*.101,size*.181,size*.846,'#ac332d','900')
  t("PIZZA",size*.497,size*.669,size*.193,size*.832,'#a52c26','900')
  g.scale(size,size)
  g.fillStyle='#b85d27';g.beginPath();g.moveTo(.25,.298);g.lineTo(.795,.413);g.lineTo(.442,.555);g.fill()
  g.fillStyle='#dfba58';g.beginPath();g.moveTo(.31,.327);g.lineTo(.753,.41);g.lineTo(.471,.502);g.fill()
  for(let [u,w] of [[.411,.374],[.499,.441],[.574,.398]]){
   g.fillStyle='#943423';g.beginPath();g.arc(u,w,.044,0,tau);g.fill()
  }
 })
}
{
 const red=0xc4363c,oak=0x8c8278
 let b=unit(p,-46.85,18.665,12.143,12.78,6.249,0,0x424545,0x252426,[],'tin')
 box(b,0,5.606,.145,12.798,1.813,.496,red,'tin')
 box(b,0,4.677,.178,12.879,.11,.531,0xd3ba98)
 box(b,0,.744,.128,12.127,1.272,.322,0xd8d4c5)
 arcade(b,1.464,.245,8.989,6,[],{base:1.273,high:4.218,head:2.886,trim:0x302e2c,tint:0x243035})
 arcade(b,-4.267,.273,2.679,3,[1],{base:.729,high:4.221,head:2.218,trim:0x34383a})
 decal(b,-4.219,3.316,.436,.779,.211,'Welcome','#292f39','#d1a05d')
 pizzaBadge(b,-.179,5.571,.491,1.356)
 for(let s of [-1,1]){
  const flank=group(s*6.088,0,-6.39,s*pi*.5,b)
  // The white side wall steps back behind the red, projecting parapet.
  box(flank,0,1.682,.112,12.733,3.348,.237,0xe5e2d9,'side')
  box(flank,-3.963*s,5.631,.225,7.67,1.841,.783,red,'tin')
  box(flank,-3.956*s,4.669,.224,7.771,.106,.789,0xbaa082)
  box(flank,-3.021*s,.687,.163,6.498,1.387,.266,0xe6e0d5,'side')
  arcade(flank,-3.654*s,.289,5.395,3,[],{base:1.324,high:4.298,head:3.39,trim:0x2e3030})
  arcade(flank,-.493*s,.255,.994,1,[0],{base:.125,high:4.296,head:2.789,trim:0x353837})
  box(flank,-3.436*s,.814,.372,6.126,.156,.216,0xdcd6c6)
  pizzaBadge(flank,-4.082*s,5.566,.638,1.293)
  pizzaBadge(flank,3.308*s,1.779,.248,1.879)
  for(let u of [-5.013,-1.462])gooseneck(flank,-u*s,4.789,.087)
  let rack=group( .51*s,0,.352,0,flank)
  for(let z of [0,.891])post(rack,0,1.528,z,.041,3.118,iron)
  box(rack,0,3.061,.438,.063,.075,1.063,iron)
  box(rack,0,1.576,.44,.069,.078,.944,iron)
 }
 let rear=group(0,0,-12.803,pi,b)
 box(rear,0,1.683,.051,12.105,3.341,.156,0xe2e1da,'side')
 door(rear,-2.415,.058,.124,iron)
 for(let x of [-4.217,-.599,.763,3.744]){
  heatPump(rear,x,.774,.143)
  post(rear,x+.134,2.378,.224,.041,3.127,0x8c908d)
  box(rear,x,3.543,.198,.299,.387,.187,0x8a8681)
 }
 chimneypot(b,4.813,7.417,-10.421,.474,1.542,0x9a5541)
 for(let x of [-2.673,.857,2.466])roofPack(b,x,6.25,-7.154,1.113,.537,.819)
 let front=group(.81,0,.221,0,b)
 apronLot(p,-54.313,-39.222,11.418,41.919,0xdbcbbc,'lot',.018)
 // Clipped corner of the deck, railing, benches, overhead string and tied umbrellas.
 let outline=[[-4.416,.126],[4.51,.126],[4.51,3.896],[-2.959,3.896],[-4.416,3.153]]
 face(front,outline.map(([x,z])=>[x,.731,z]),oak)
 for(let i=1;i<outline.length+1;i++){
  let [a,u]=outline[i-1],[c,w]=outline[i%outline.length]
  const angle=Math.atan2(u-w,c-a),d=Math.hypot(a-c,u-w)
  let rail=group((a+c)*.5,0,(u+w)*.5,angle,front)
  box(rail,0,.354,0,d,.751,.146,oak,'tin')
  if(i===1)continue
  for(let y of [.873,1.677])box(rail,0,y,0,d+.079,.121,.125,0x9c968b)
  for(let k=0;k<=Math.ceil(d/.228);k++)box(rail,-d*.5+k*d/Math.ceil(d/.228),1.275,0,.099,.806,.081,0x999081)
 }
 deck(b,-4.582,2.245,.753,1.085,oak,false,4)
 let last=[-5.411,4.636,.527]
 for(let x of [-2.092,1.032,3.571]){
  let z=x<1?2.632:3.062
  let table=group(x,0,z,0,front)
  box(table,0,1.503,0,1.554,.118,1.158,0xc59b69)
  for(let s of [-1,1]){
   box(table,0,1.161,s*.78,1.626,.092,.353,oak)
   for(let j of [-1,1])beam(table,[j*.486,.72,s*.817],[j*.486,1.498,s*.326],.067,oak)
  }
  post(table,0,2.668,0,.033,3.758,0x474139)
  part(table,new T.CylinderGeometry(.089,.304,1.261,10),0,3.524,0,1,1,1,red)
  for(let k=0;k<9;k++){
   let a=k*.698
   beam(table,[.071*Math.cos(a),4.061,.071*Math.sin(a)],[.307*Math.cos(a),2.793+.112*Math.sin(a*3),.307*Math.sin(a)],.051,k%2?red:0xca3c41)
  }
  const stop=[x,4.473,z]
  serviceLine(front,last,stop,.396,.009)
  for(let m=0;m<9;m++){
   let t=m/9
   let [u,y,d]=stop.map((value,i)=>last[i]+t*(value-last[i]))
   post(front,u,y-.396*Math.sin(pi*t)-.036,d,.022,.104,0xf2c285)
  }
  last=stop
 }
 let signbase=group(-64.237,0,13.839,pi*.5,p)
 post(signbase,0,2.443,0,.137,4.887,red)
 box(signbase,0,4.347,0,2.731,1.781,.337,red)
 for(let j of [0,pi]){
  let f=group(0,0,0,j,signbase)
  pizzaBadge(f,0,4.352,.192,1.544)
  coldSign(f,0,3.103,.149,1.767,.459,'620-5555','#b12a2c','#fff4dc')
 }
 post(p,-36.226,.281,14.323,.294,.581,red)
 post(p,-36.226,1.014,14.323,.062,1.978,red)
 let exit=group(-36.226,0,14.323,pi,p)
 box(exit,0,1.778,0,1.274,.851,.204,red)
 pizzaBadge(exit,0,1.922,.111,.423)
 decal(exit,0,1.551,.128,1.061,.327,'EXIT','#ba262d')
}
