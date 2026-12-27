// Street View source: Jack’s Pizza (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=r6YJKukm4jLmseT88spRdg&heading=65&pitch=4&fov=65.49
// The parking surface rises away from the crossing. All the vehicles,
 // their contact patches and the parking stripes follow the same plane.
{
 const level=group(-199.694,0,11.418,.0191,p)
 const slope=.03533
 const lot=group(0,.018,0,0,level)
 lot.rotation.x=-Math.atan(slope)
 const [X,Z]=axis(level,0,0),e=level.matrixWorld.elements
 banks.push({X,Z,ca:e[0],sa:-e[2],x1:-56.168,x2:0,z1:0,z2:20.54,sample:(x,z)=>[.036+slope*z*(1-T.MathUtils.smoothstep(z,11.175,20.357)*T.MathUtils.smoothstep(x,-5.802,-.007))]})
 patch(lot,-30.424,10.299,51.571,20.632,0xdec3ad,'washed',.022)
 patch(lot,-2.307,5.169,4.731,10.382,0xbfa991,'washed',.022)
 // Slab drops toward the delivery door. Use a series of cross-sections
 // so the entry slope clears the first parking space along Gerald.
 const pt=(x,z)=>{
  const a=T.MathUtils.smoothstep(z,11.175,20.357)
  return [x,.044+z*slope*(1-a*T.MathUtils.smoothstep(x,-5.802,-.007)),z]
 }
 for(let i=0;i<19;i++)for(let j=0;j<9;j++){
  const x=-4.714+.526*j,z=10.299+.543*i
  face(level,[pt(x,z),pt(x,z+.544),pt(x+.527,z+.544),pt(x+.527,z)],0xbba694,'washed')
 }
 for(let i=0;i<14;i++){
  let x=-.435-2.681*i
  if(i!==8)patch(lot,x,2.891,.097,5.607,0xeee8db,'plain',.043)
  if(i>1&&i<15)patch(lot,x,17.299,.093,5.691,0xf2eee2,'plain',.047)
 }
 for(let i=0;i<6;i++){
  let x=-38.628-2.713*i
  if(i===0)continue
  patch(lot,x,6.603,.097,5.41,light,'plain',.043)
 }
 for(let j of [-45.824,-47.703])patch(lot,j,9.125,.086,1.636,white,'plain',.044)
 patch(lot,-46.761,8.309,1.941,.09,white,'plain',.044)
 for(let i=0;i<11;i++){
  let chain=[[-.881-4.689*i,range(1.11,12.337)]]
  for(let j=0;j<17;j++)chain.push([chain.at(-1)[0]+range(-.817,.478),chain.at(-1)[1]+range(-.324,.582)])
  pavedPath(lot,chain,.029,0x886f62,'plain',.045)
 }
 for(let [x,z,yaw,col,t] of [
  [-1.886,3.334,-.016,0x242932,2],[-10.014,3.965,.019,0xd6dada,7],
  [-18.028,4.175,-3.112,0x93a2a2,6],[-20.781,4.121,3.162,0x252938,0],
  [-25.969,4.107,3.115,0xb4bec2,8],[-28.615,3.953,.013,0xe4e1db,0],
  [-31.285,3.91,-3.122,0xdadad6,8],[-33.99,3.963,3.164,0x282a34,0],
  [-13.047,16.763,.038,0x24232a,0],[-25.896,16.554,.003,0xe7e3d7,2],
  [-38.814,17.076,.056,0x465054,0],[-54.53,6.219,-3.12,0x242020,2],
  [-2.319,22.381,-1.554,0xe2e0db,0]
 ]){
  if(z>20)park(p,-201.469,33.879,-1.549,0xe5e6e3,0)
  else park(lot,x,z,yaw,col,t)
 }
 for(let j=0;j<12;j++){
  let f=group(-40.484-j*.893,0,10.206,0,lot)
  patch(f,0,0,.883,1.115,0xbaafa0,'cement',.053)
 }
 for(let i=0;i<17;i++)patch(lot,-4.659-2.035*i,20.013,2.023,.979,0xc7b39f,'cement',.051)
 // High roadside light box, two different display faces, charge leads
 // and the freestanding illustrated menu board at the foot of the sign.
 const posts=group(-22.829,.153,3.669,pi*.5,level)
 posts.scale.y=.955
 const pole=0x484742
 for(let x of [-.537,.537])box(posts,x,3.629,0,.181,7.064,.136,pole)
 for(let [h,y,b,dep,col] of [[1.356,.683,1.967,.734,0x787671],[.58,2.131,2.181,.391,0xe2dac8],[1.689,3.345,2.244,.47,0x282425],[2.107,5.349,1.971,.402,0xcccac5],[1.448,7.366,2.721,.497,0xc3b9aa]])box(posts,0,y,0,b,h,dep,col)
 for(let s of [1,-1]){
  let f=group(0,0,0,s===1?0:pi,posts)
  for(let j=0;j<12;j++)box(f,0,.099+j*.105,.384,1.781,.046,.05,0x96978e)
  for(let x of [-.924,.924])box(f,x,.715,.394,.097,1.337,.097,wood,'wood')
  box(f,0,1.326,.379,1.931,.084,.104,wood,'wood')
  decal(f,0,2.142,.204,2.111,.531,'BIKE RENTALS','#e9e7d9','#212529')
  sign(f,0,3.352,.238,2.09,1.567,s<0?'#d4ddd7':'#241f22',(g,t)=>{
   g.save();g.translate(1.391,.81);g.rotate(-.28)
   for(let j=0;j<8;j++){
    g.fillStyle=s===1?(j%2?'#502634':'#a7a194'):(j%2?'#00687b':'#e8cd67')
    g.fillRect(-.326+j*.084,-.657,.051,1.31)
   }
   g.restore()
   t(s===1?'APEX':'BIKES',.492,.512,.307,.856,s===1?'#ef5b77':'#1b3537','900')
   t(s===1?'LIMIT':'FOR RENT',.497,.888,.177,.801,s===1?'#eee4db':'#28413e','800')
   g.fillStyle=s>0?'#ae3154':'#285449';g.fillRect(.051,1.233,1.977,.14)
  })
  sign(f,0,5.359,.208,1.914,2.01,'#dfdbcf',(g,t)=>{
   g.fillStyle='#1e2730';g.fillRect(0,0,1.916,.657)
   t('OUTER',.946,.133,.124,.742,'#e5e2d9')
   t('LIMIT',.951,.325,.211,.827,'#e5dfd8','900')
   t('SPORTS',.941,.535,.102,.752,'#e4e1d8')
   t('♛',.949,.874,.339,.667,'#25231f')
   t('KING OF CLUBS',.961,1.149,.204,1.501,'#292521','600')
   g.fillStyle='#a2a494';g.fillRect(.029,1.408,1.86,.02)
   t('Jane’s Dumplings',.956,1.742,.237,1.866,'#a63834')
  })
  sign(f,0,7.346,.254,2.616,1.398,'#f0ede3',(g,t)=>{
   t('Jack’s',1.043,.342,.471,1.749,'#a22e2d','italic 600')
   t('PIZZA',1.313,.818,.605,2.373,'#ac282a','italic 900')
   g.fillStyle='#21493c';g.fillRect(0,1.087,2.619,.322)
   t('628-8888 ♥ We Deliver',1.324,1.258,.227,2.4,'#eee9d9')
  })
 }
 twinCharging(group(1.036,.922,0,pi/2,posts),0,0,0)
 recordParcel(posts,0,0,1.955,.751,false,2)
 const menu=group(-23.153,.082,1.521,pi*.478,level)
 box(menu,0,.788,0,.829,1.539,.119,0xbcb5a9)
 box(menu,0,.069,0,1,.079,.73,0x755f51)
 for(let s of [-1,1])sign(menu,0,.779,s*.064,.782,1.484,'#c78641',(g,t)=>{
  for(let j=0;j<3;j++){
   const x=.309+.238*(j%2),y=.265+.328*j
   g.fillStyle=['#edd7ad','#e7b875','#c34c2a'][j]
   g.beginPath();g.arc(x,y,.237,0,tau);g.fill()
   for(let k=0;k<7;k++){
    g.fillStyle=k%2?'#863b1d':'#629355'
    g.beginPath();g.arc(x+.146*Math.sin(k*2.356),y+.146*Math.cos(k*2.356),.044,0,tau);g.fill()
   }
  }
  t('Jane’s',.384,1.206,.157,.717,'#9c3125')
  t('Dumplings',.38,1.355,.107,.736,'#9d3024')
 },s===1?0:pi)
}
