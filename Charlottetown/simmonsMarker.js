// Street View source: Prince of Wales Campus marker on the Performance Hall lawn (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=QfhxxFUvm0Rl4i1jdS0IFg&heading=42&pitch=0&fov=25.51
// The Prince of Wales Campus marker and the small garden on the
// south lawn. The scroll at the top is separate from the dark tablet.
{
 const saved=seed,p=group(0,1.2,0,0,euston)
 seed=140718
 const q=group(180.545,0,313.59,-pi/2-.104,p)
 const postTone=0x252427,edge=0x42403e
 const datum=terrain.floor('simmonsMarker.js')+1.2
 const lawn=(x,z)=>terrain.at(...axis(p,x,z))-datum
 const base=(x,z)=>terrain.at(...axis(q,x,z))-datum
 box(q,0,4.191,0,2.56,.411,.503,0x804535,'faceBrick')
 recordParcel(q,0,0,2.56,.503,false,2)
 // Five courses in front, with stretcher returns at each end.
 box(q,0,4.205,.253,2.558,.385,.01,0x9a8171)
 const fired=[0x884432,0x7b4035,0x88493c,0x76392a,0x8b5246]
 for(let j=0;j<5;j++)for(let i=0;i<=11;i++){
  const u=-1.28+2.56/11*(i-(j%2)*.5)
  const a=Math.max(-1.28,u),b=Math.min(1.28,u+2.56/11)
  if(b>a+.02)box(q,(a+b)/2,4.05+.077*j,.26,b-a-.008,.068,.018,pick(fired))
 }
 // The left and right caps overhang the end bricks. Soil shows
 // between the back of the coping and the stems below the sign.
 box(q,0,4.389,0,2.64,.024,.573,0x736962,'cement')
 for(let j=0;j<10;j++){
  for(let s of [-1,1])box(q,(j-4.5)*.264,4.444,s*.213,.256,.09,.172,pick([0xb1a696,0xaaa296,0x9a9182]),'cement')
 }
 for(let s of [-1,1]){
  box(q,1.231*s,4.444,0,.172,.091,.251,0xaea590,'cement')
  const x=s*.956
  box(q,x,5.279,0,.078,1.571,.086,postTone)
  box(q,x,5.274,.044,.049,1.503,.006,edge)
  box(q,x,4.497,0,.143,.054,.139,postTone)
  box(q,x,4.538,0,.099,.037,.109,edge)
  box(q,x,6.047,0,.096,.023,.097,postTone)
  post(q,x,6.067,0,.021,.029,0x65563c)
  part(q,new T.SphereGeometry(.033,12,8),x,6.112,0,1,1,1,postTone)
  for(let y of [5.194,5.399,5.604,5.809,5.997]){
   const u=group(s*.851,y,0,0,q)
   part(u,new T.TorusGeometry(.064,.006,4,16),0,0,0,1,.873,1,edge)
   for(let k of [-1,1])beam(u,[s*.036,k*.043,.002],[s*.067,k*.094,.002],.005,postTone)
  }
  // Curled iron ends overlap the supporting arc.
  const points=[[.003,6.207],[.135,6.191],[.251,6.146],[.411,6.07],[.532,6.051]]
  for(let j=0;j<=22;j++){
   const a=-1.73+j*.278,r=.109-j*.0038
   points.push([.554+Math.cos(a)*r,6.136+Math.sin(a)*r])
  }
  for(let j=1;j<points.length;j++){
   const pt=([u,y])=>[s*u,y,-.005]
   beam(q,pt(points[j-1]),pt(points[j]),.006,postTone)
  }
  beam(q,[s*.221,6.024,0],[s*.078,6.16,0],.006,postTone)
 }
 part(q,new T.TorusGeometry(.115,.009,6,30),0,6.109,.008,1,1,1,edge)
 post(q,0,6.107,.015,.094,.011,0x897048).rotation.x=pi/2
 post(q,0,6.107,.023,.073,.006,0xc09a5c).rotation.x=pi/2
 box(q,0,5.589,0,1.587,.86,.055,0x191a20)
 // The date and emblem do not resolve clearly. The inscription is
 // only drawn on the side observed from the street.
 sign(q,0,5.589,.03,1.57,.846,'#16171c',g=>{
  g.fillStyle='#c6a16c';g.textAlign='center';g.textBaseline='middle'
  for(const [y,str,h,w] of [[.221,'HOLLAND COLLEGE',.117,1.21],[.368,'Prince of Wales Campus',.107,1.229],
   [.498,'Visited by',.072,.423],[.603,'His Royal Highness The Prince of Wales',.071,1.361]]){
   g.font='bold '+h+'px Georgia,serif';g.fillText(str,.785,y,w)
  }
  g.fillStyle='#b69565bd'
  for(let i=0;i<12;i++)if(i!==2&&i!==7){
   const u=.594+i*.033,h=.012+.009*(i%4)
   g.fillRect(u,.706-h,.007,h)
   g.fillRect(u+.005,.688+(i%3)*.004,.017,.008)
   g.fillRect(u+.014,.675,.008,.013+(i%2)*.005)
  }
 })
 // The uplight is several metres in front, partly in the grass.
 const l=group(177.217,lawn(177.217,313.55),313.55,-pi/2-.023,p)
 box(l,0,.042,0,.418,.057,.224,0x626364)
 for(let s of [-1,1]){
  box(l,s*.183,.127,0,.035,.169,.168,0x626364)
  post(l,s*.204,.14,0,.022,.013,0x857f74).rotation.z=pi/2
 }
 box(l,0,.201,.05,.401,.025,.068,0x626364)
 const tilt=group(0,.146,0,0,l)
 tilt.rotation.x=.566
 box(tilt,0,0,0,.339,.128,.124,0x262729)
 box(tilt,0,0,-.065,.311,.093,.009,0xb9b79c,'lamp')
 for(let i=0;i<4;i++)box(tilt,0,(i-1.5)*.031,.069,.341,.012,.027,0x393b3b)
 luminaire(tilt,0,0,-.073)
 box(q,0,4.42,0,2.291,.024,.257,0x584236)
 // Burgundy stems in the brick planter. Bent pairs of small leaves
 // keep the gap below the plaque open, as in the oblique views.
 for(let [x,h] of [[-.64,.274],[-.456,.208],[.011,.346],[.252,.371],[.592,.288],[.791,.248]]){
  for(let i=0;i<9;i++){
   const tx=x+range(-.198,.194),tz=range(-.123,.171),y=4.43+h*range(.48,1.071)
   beam(q,[x,4.422,0],[tx,y,tz],.005,0x51362a)
   hostaClump(q,tx,y-.083,tz,.195,.14,0x58342c,pick([0x654239,0x685139,0x384832]),16)
  }
 }
 for(const [x,z,r,h] of [[180.523,311.925,.729,.746],[180.578,315.143,.781,.705],[181.269,315.356,.721,.498]]){
  clippedShrub(p,x,lawn(x,z)-.087,z,r,h,r*1.048,0x465025,.87)
 }
 for(const [x,z,r,h] of [[179.64,313.39,.436,.353],[179.83,312.516,.314,.244],[179.614,314.59,.274,.193]]){
  hostaClump(p,x,lawn(x,z)-.019,z,r,h,0x49612c,0xa8b476,48)
 }
 for(let i=0;i<24;i++){
  const x=-1.396+i*.118,z=range(.61,.99)
  if(Math.abs(x)<.41)continue
  hostaClump(q,x,base(x,z)-.021,z,.205,range(.132,.245),0x455427,pick([0x778a48,0x878749,0x898653]),16)
 }
 const soil=[[0,.791],[1.407,.787],[1.836,.311],[1.927,-.311],[1.41,-.92],[-1.34,-.735],[-1.99,-.293],[-1.941,.412],[-1.268,1.131],[0,1.39],[1.407,1.131]]
 const dirt=([x,z])=>[x,base(x,z)+.034,z]
 for(let i=2;i<soil.length;i++)face(q,[dirt(soil[0]),dirt(soil[i-1]),dirt(soil[i])],0x514032,'cement')
 seed=saved
}
