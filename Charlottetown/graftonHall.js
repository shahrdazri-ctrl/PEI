// Street View source: Holland College from across Grafton (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=umNPPZQqG_ANcKFJ4vglqg&heading=351&pitch=9&fov=73.27
// The Grafton end of the mall wall. Door, two inset brick panels and
// coping are surveyed from the south side. Use the mall's floor datum.
{
 const p=group(311.568,1.2,349.528,-.0273,euston)
 const w=29.475,brick=0xb5816d,stone=0xf1e3cf,seal=0x685951
 // The return behind the east end is not visible from the crossing.
 // Leave the service door reveal between the two runs of brickwork.
 for(const [a,b] of [[0,1.964],[3.893,w]]){
  box(p,(a+b)/2,4.253,-.202,b-a,9.642,.404,brick,'faceBrick')
  recordParcel(p,(a+b)/2,-.202,b-a,.404)
 }
 box(p,2.928,5.512,-.202,1.931,7.122,.404,brick,'faceBrick')
 recordParcel(p,2.928,-.342,1.934,.122)
 box(p,w/2,-1.159,-.194,w,1.179,.397,0xd6c1ae,'cement')
 for(let i=0;i<28;i++)box(p,(i+.5)*w/28,-1.041,.007,w/28-.009,.93,.025,i%3===1?0xcab29d:0xcdb7a3,'cement')
 const a=7.628,b=25.923,r=1.706
 function band(left,right,inside=false){
  const n=Math.round((right-left)/(inside?.082:.939)),u=(right-left)/n
  for(let i=0;i<n;i++)box(p,left+(i+.5)*u,1.699,.018,u-(inside?.008:.013),.313,.065,
   inside?(i%3?0xb27762:0xc48169):i%3?stone:0xdbc9b8,'cement')
 }
 band(0,1.962);band(3.897,a-r);band(a-r,a+r,true);band(a+r,b-r);band(b-r,b+r,true);band(b+r,w)
 // Narrow voussoirs follow the semicircles. The pale keystone rises
 // above both rings and is wider at its top.
 for(const x of [a,b]){
  const y=6.594,inner=r-.143,outer=r+.143
  for(const s of [-1,1])for(let j=0;j<37;j++)
   box(p,x+s*r,-.574+(j+.5)*.19375,.032,.285,.186,.069,j%5?0xf5e6d0:0xe9d6c0,'cement')
  const at=(angle,rad,z)=>[x+Math.sin(angle)*rad,y+Math.cos(angle)*rad,z]
  for(let j=-23;j<=23;j++){
   if(!j)continue
   const u=(j-.467)*pi/47,v=(j+.467)*pi/47
   const colour=j%4?0xe5d2ba:0xdbc5ae
   face(p,[at(u,inner,.071),at(v,inner,.071),at(v,outer,.071),at(u,outer,.071)],colour,'cement')
   for(let d of [inner,outer])face(p,[at(u,d,.071),at(v,d,.071),at(v,d,0),at(u,d,0)],0xbca58f,'cement')
  }
  face(p,[[x-.144,y+inner,.081],[x+.144,y+inner,.081],[x+.207,y+2.003,.081],[x-.207,y+2.003,.081]],0xeadbc7,'cement')
 }
 for(const [y,h,d,c] of [[9.097,.197,.123,stone],[9.553,.72,.154,0xe7dccd],[9.973,.123,.242,0xbbaea2],
  [10.135,.202,.331,stone],[10.269,.093,.482,0xada498],[10.399,.183,.55,0xe8dece],[10.526,.075,.587,seal]]){
  box(p,w/2,y,-.048,w+1.78*d,h,1.94*d,c,'cement')
 }
 for(let i=1;i<23;i++)box(p,w*i/23,9.551,.107,.012,.721,.014,0xab9e90)
 for(let x of [1.919,12.146,23.221,28.096])box(p,x,4.298,.006,.021,9.37,.009,0x9c6a54)
 for(let x of [2.917,a,16.818,b]){
  box(p,x,4.773,.069,.151,.329,.162,0x635048)
  post(p,x,4.789,.183,.071,.259,0xe2ded3,'lamp')
  for(let y of [4.641,4.939])post(p,x,y,.183,.082,.04,0x776959)
  luminaire(p,x,4.563,.293)
 }
 for(let [x,y,t] of [[.094,6.325,-1.013],[28.374,3.621,.759]]){
  const q=group(x,y,0,t,p)
  box(q,0,0,.043,.174,.173,.113,stone)
  beam(q,[0,0,.049],[0,.024,.27],.024,0xc5bbaf)
  box(q,0,.036,.289,.124,.134,.186,0xe3dcd2).rotation.x=.33
  post(q,0,.005,.378,.041,.017,0x312e32).rotation.x=pi/2
 }
 const side=group(0,0,0,-pi/2,p)
 box(side,-1.408,.138,.093,.477,.428,.213,0xb2aaa0,'sheet')
 box(side,-1.408,.138,.209,.453,.42,.029,0xbfb7af)
 box(side,-1.241,.126,.237,.032,.069,.034,iron)
 for(let z of [2.781,7.344,11.394,19.642]){
  const u=-z
  const q=group(u,.105,z*.0157,.0157,side)
  box(q,0,0,.069,.42,.326,.039,0xa5988a)
  sign(q,0,0,.092,.406,.315,'#ded9cc',(g,t)=>{
   t('NO PARKING',.203,.071,.064,.371,'#302426')
   g.fillStyle='#a82c23';g.fillRect(.045,.203,.315,.019)
   g.beginPath();g.moveTo(.382,.213);g.lineTo(.314,.179);g.lineTo(.314,.246);g.fill()
  })
 }
 // Projecting panel in the later Grafton pass. The anniversary
 // graphics in the service lane imagery belong to another date.
 box(p,16.815,2.473,.059,3.314,1.231,.113,0x743036)
 sign(p,16.815,2.473,.12,3.294,1.212,'#84353a',(g,t)=>{
  function fill(ink,points){
   g.fillStyle=ink;g.beginPath()
   for(let q of points)g.lineTo(...q)
   g.fill()
  }
  fill('#e37f31',[[0,.48],[.61,0],[3.294,0],[3.294,.59],[2.593,1.212],[0,1.212]])
  fill('#eeeae3',[[0,.834],[.651,0],[3.294,0],[3.294,.176],[2.631,1.212],[0,1.212]])
  for(let j=0;j<3;j++){
   const y=.287+j*.161
   fill(['#c0402c','#a03432','#762930'][j],[[.639,y],[.812,y+.109],[.984,y],[.984,y+.123],[.812,y+.244],[.639,y+.125]])
  }
  t('HOLLAND',1.857,.482,.281,1.521,'#753138')
  t('C O L L E G E',1.83,.793,.187,1.42,'#7c3237','normal')
 })
}
