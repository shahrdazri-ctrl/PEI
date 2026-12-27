function pizzaBadge(p,x,y,z,diameter=1.689){
 let q=group(x,y,z,0,p)
 post(q,0,0,.066,diameter*.517,.177,0xf5f0ea).rotation.x=pi*.5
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
 const red=0xb4282e,oak=0x8c8278
 let b=unit(p,-46.85,18.665,12.143,20.98,6.249,0,0x424545,0x252426,[],'tin')
 box(b,0,5.606,.145,12.798,1.813,.496,red,'tin')
 box(b,0,4.677,.178,12.879,.11,.531,0xd3ba98)
 box(b,0,.744,.128,12.127,1.272,.322,0xd8d4c5)
 arcade(b,1.464,.245,8.989,6,[],{base:1.273,high:4.218,head:2.886,trim:0x302e2c,tint:0x243035})
 arcade(b,-4.267,.273,2.679,3,[1],{base:.729,high:4.221,head:2.218,trim:0x34383a})
 decal(b,-4.219,3.316,.436,.779,.211,'Welcome','#292f39','#d1a05d')
 pizzaBadge(b,-.179,5.571,.491,1.356)
 for(let s of [-1,1]){
  const flank=group(s*6.088,0,-10.281,s*pi*.5,b)
  box(flank,3.473*s,5.614,.121,14.331,1.812,.49,red,'tin')
  box(flank,s*3.313,4.636,.125,14.674,.118,.491,0xbfa181)
  box(flank,s*3.485,.661,.073,13.231,1.311,.177,0xd1cec1)
  arcade(flank,5.014*s,.166,9.187,6,[],{base:1.246,high:4.234,head:2.911,trim:0x2c2c2d})
  arcade(flank,-3.112*s,.14,3.648,3,[1],{high:3.762,head:2.585,trim:0x313232})
  box(flank,-7.305*s,2.977,.084,3.893,4.571,.122,0xe1dfd7)
  pizzaBadge(flank,-7.366*s,3.561,.166,.936)
 }
 let front=group(.81,0,.221,0,b)
 apronLot(p,-54.313,-39.222,11.418,41.919,0xdbcbbc,'lot',.018)
 // Clipped corner of the deck, railing, benches, overhead string and tied umbrellas.
 let outline=[[-4.416,.126],[4.51,.126],[4.51,4.512],[-2.959,4.512],[-4.416,3.581]]
 face(front,outline.map(([x,z])=>[x,.731,z]),oak)
 for(let i=1;i<outline.length+1;i++){
  let [a,u]=outline[i-1],[c,w]=outline[i%outline.length]
  const angle=Math.atan2(u-w,c-a),d=Math.hypot(a-c,u-w)
  let rail=group((a+c)*.5,0,(u+w)*.5,angle,front)
  box(rail,0,.354,0,d,.751,.146,oak,'tin')
  if(i===1)continue
  for(let y of [.873,1.789])box(rail,0,y,0,d+.079,.121,.125,0x9c968b)
  for(let k=0;k<=Math.ceil(d/.228);k++)box(rail,-d*.5+k*d/Math.ceil(d/.228),1.349,0,.099,.887,.081,0x999081)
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
 let signbase=group(-54.31,0,10.899,-pi*.5,p)
 post(signbase,0,2.514,0,.146,5.048,red)
 box(signbase,0,4.738,0,2.661,1.693,.337,red)
 for(let j of [0,pi]){
  let f=group(0,0,0,j,signbase)
  pizzaBadge(f,0,4.73,.192,1.501)
  coldSign(f,0,3.553,.149,1.767,.459,'DINO’S PIZZA','#b12a2c','#fff4dc')
 }
 post(p,-36.226,.281,14.323,.294,.581,red)
 post(p,-36.226,1.014,14.323,.062,1.978,red)
 let exit=group(-36.226,0,14.323,pi,p)
 box(exit,0,1.778,0,1.274,.851,.204,red)
 pizzaBadge(exit,0,1.922,.111,.423)
 decal(exit,0,1.551,.128,1.061,.327,'EXIT','#ba262d')
}
