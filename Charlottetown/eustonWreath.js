// Street View source: Wreath at 225 Euston (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=js_Q8rxrx5Pl6bVr8397hg&heading=311&pitch=19&fov=100
// Street View at the Orlebar corner shows a later charcoal renovation
// than the pale facade seen from the adjoining lane. The narrow entrance
// faces Euston. Its white corner panel wraps around the return window.
{
 // Hold the Euston corner while turning the return to follow the
 // Orlebar sill and shortening it to the gate. Keep all assemblies.
 const p=euston,q=group(52.554,0,-7.791,-.257,p)
 q.scale.z=.779
 const w=9.483,d=16.612,h=7.303,rise=4.671
 const warm=0xefece5,pale=0xe3ded2,ink=0x353339,slate=0x4a4947,black=0x23242b
 const saved=seed
 seed=6371432
 box(q,0,.327,-d*.5,w,.694,d,0x8b604a,'redBlock')
 box(q,0,3.989,-d*.5,w,6.677,d,ink,'side')
 gable(q,w,d,h,rise,ink,slate,null,'tin')
 const east=group(w*.5,0,-d*.5,pi*.5,q),west=group(-w*.5,0,-d*.5,-pi*.5,q)
 const back=group(0,0,-d,pi,q)
 function boards(a,l,r,lo,t,b=t){
  face(a,[[l,lo,.056],[r,lo,.056],[r,b,.056],[l,t,.056]],warm)
  const n=Math.ceil((r-l)/.158)
  for(let j=0;j<=n;j++){
   const u=j/n,top=t+(b-t)*u
   box(a,l+(r-l)*u,(top+lo)*.5,.077,.027,top-lo,.061,pale)
  }
 }
 function light(a,x,y,b,wide=false){
  pane(a,x,y,.137,b,1.496,wide?2:1,warm)
  for(let s of [-1,1]){
   box(a,x+s*(b*.5+.042),y,.211,.074,1.688,.057,warm)
   box(a,x,y+.787*s,.193,b+.133,.074,.088,warm)
  }
  if(wide)drape(a,x,y,b,1.47,.176,0x958e84,.13)
 }
 function wallLamp(a,x,y){
  box(a,x,y,.127,.187,.292,.071,warm)
  box(a,x,y,.165,.133,.361,.105,black)
  box(a,x,y-.143,.222,.097,.032,.026,0xe3d5c0,'lamp')
  luminaire(a,x,y-.19,.227)
 }
 for(let a of [q,back]){
  for(let k of [-1,1])box(a,k*4.717,3.917,.036,.138,6.988,.129,warm)
  box(a,0,.69,.087,w+.153,.211,.142,warm)
  for(let k of [-1,1]){
   const slope=group(2.37*k,h+.5*rise,.174,0,a)
   slope.rotation.z=-k*Math.atan2(rise,w*.5)
   box(slope,0,-.101,.018,6.871,.171,.351,pale)
   box(slope,0,.191,.185,6.899,.093,.109,0x7e7b76)
  }
 }
 boards(q,2.102,4.728,.733,9.841,7.248)
 boards(q,-2.004,-1.128,3.113,5.631)
 for(let y of [4.163,7.303])box(q,3.437,y,.134,2.614,.088,.132,warm)
 for(let y of [2.385,5.711]){
  light(q,-1.574,y,.703)
  light(q,3.353,y,1.422,true)
 }
 light(q,-1.593,8.862,.759)
 light(q,1.008,8.862,1.506,true)
 for(let x of [-3.311,.643])wallLamp(q,x,4.234)
 for(let s of [-1,1])box(q,s*.476,1.955,.107,.092,2.313,.211,warm)
 box(q,0,1.951,.093,.942,2.215,.197,0xebebe8)
 box(q,0,3.085,.113,1.049,.102,.209,warm)
 box(q,0,2.353,.204,.558,.954,.042,0x4b4c54,'glass')
 for(let k of [-1,1]){
  box(q,k*.245,2.354,.233,.046,.938,.018,0x888183)
  box(q,0,1.443+k*.286,.222,.511,.042,.055,0xc8c5bc)
  box(q,k*.257,1.449,.221,.041,.604,.051,0xd3d1c8)
  post(q,.39,1.884+k*.083,.231,.034,.11,black).rotation.x=pi*.5
 }
 box(q,0,2.792,.267,.022,.442,.026,0x91704c)
 // The small wreath has an open middle, folded petals and a hanging cord.
 const floret=new T.IcosahedronGeometry(1,0)
 for(let j=0;j<36;j++){
  const t=j*tau/36,x=Math.cos(t)*.217,y=2.346+Math.sin(t)*.215
  part(q,floret,x,y,.276,.037,.041,.043,0x716538)
  for(let i=0;i<3;i++){
   const col=pick([0xb84535,0xd59b38,0xa72522,0xf19573,0xc44737,0xe2755e])
   const bud=part(q,floret,x+range(-.028,.029),y+range(-.031,.032),range(.293,.329),.029,.044,.022,col)
   bud.rotation.z=range(-1.57,1.57)
  }
 }
 const plaque=group(1.326,0,.107,0,q)
 box(plaque,0,2.533,0,.167,.446,.067,black)
 box(plaque,0,2.449,.034,.172,.173,.081,0xf2ecdd,'lamp')
 for(let s of [-1,1])box(plaque,.071*s,2.474,.109,.021,.292,.038,black)
 luminaire(plaque,0,2.431,.148)
 sign(plaque,0,2.166,.097,.541,.267,'rgba(0,0,0,0)',(g,t)=>{
  t('225',.354,.121,.187,.328,'#f5f4ee')
  t('EUSTON STREET',.266,.23,.053,.499,'#eeeae4')
  g.fillStyle='#fcfaf3'
  for(let j=0;j<3;j++){
   let y=.043+j*.034,u=.028+j*.019
   g.beginPath();g.moveTo(.088,y-.023);g.lineTo(.088+u,y+.072);g.lineTo(.088-u,y+.072);g.fill()
  }
 })
 for(let k=0;k<3;k++){
  let u=-2.789+.243*k
  box(q,u,.706,.204,.207,.161,.163,0xc9c9c0)
  for(let j=0;j<4;j++)box(q,u,.668+.028*j,.291,.149,.012,.027,0x777775)
 }
 for(let j=0;j<3;j++)box(q,0,.293-.096*j,.286+j*.311,1.193+j*.294,.583-.191*j,.403,0xb89981,'cement')
 borderPath(q,.038,.933,.029,4.39,1.481,0xd6c5af,.041)
 apronLot(q,-1.12,4.797,.197,2.227,0xa88d73,'lot',.0231)
 for(let i=0;i<132;i++){
  let x=range(1.226,4.68),z=range(.379,2.079)
  part(q,floret,x,.044,z,range(.018,.063),range(.008,.039),range(.011,.041),pick([0xa36247,0xc09d81,0x926957,0x805646,0xc9ab97]))
 }
 post(q,1.411,.189,1.171,.213,.377,0x254151)
 post(q,1.411,.364,1.171,.243,.065,0x27393c)
 floweringBorder(q,[[1.22,1.16],[1.397,1.228],[1.554,1.107],[1.29,1.029]],.348,.126,0x669448,[0xcb3b77,0xdc757a,0xd66a77])
 plant(q,3.762,1.269,.784,1.931,0x4b632a)
 plant(q,4.62,1.471,.696,1.282,0x53712b)
 plant(q,-2.663,.784,.721,.538,0x688631)
 for(let a of [east,west]){
  box(a,0,.683,.073,d,.199,.134,warm)
  box(a,0,h-.069,.183,d+.326,.202,.196,warm)
  drain(a,d*.5-.137,h-.18)
  drain(a,-d*.5+.126,h-.19)
 }
 // Orlebar side, with a board return, paired lights and a high dormer.
 boards(east,-8.27,-5.754,.677,7.23)
 boards(east,1.378,3.228,1.618,6.524)
 boards(east,6.322,8.234,1.522,6.487)
 const paneSeed=seed
 light(east,7.295,2.396,.855)
 light(east,7.295,5.745,.855)
 seed=paneSeed
 box(east,-7.014,4.152,.127,2.537,.092,.118,warm)
 for(let y of [2.396,5.745]){
  light(east,-7.186,y,.932)
  light(east,2.328,y,1.664,true)
 }
 wallLamp(east,-3.219,4.151)
 wallLamp(east,5.994,4.068)
 entryGlass(east,4.137,.626,.065,warm)
 steps(east,4.137,.153,.584,1.219,3,.241,null)
 const loft=group(-1.884,0,.071,0,east)
 box(loft,0,8.139,-1.854,3.335,1.957,3.916,warm,'side')
 gable(loft,3.326,3.681,9.057,1.286,warm,slate,null,'tin')
 pane(loft,0,8.336,.164,.82,1.176)
 entryGlass(west,6.783,.653,.024,pale)
 steps(west,6.783,.128,.622,1.155,3,.276,null)
 light(west,6.721,5.745,.788)
 entryGlass(west,.164,3.753,.037,0xe6e5e1)
 box(west,.306,3.652,.644,2.116,.192,1.282,0x67686b)
 for(let k of [-1,1])box(west,-.527,1.792,.661+k*.466,.085,3.586,.085,0x565756)
 for(let i=0;i<16;i++){
  const x=1.399+i*.267,y=3.637-i*.215
  box(west,x,y,.658,.283,.061,1.106,0xbebfb8)
  if(i%2===0)post(west,x,y+.529,1.201,.022,1.117,0x676971)
 }
 for(let z of [.128,1.207])for(let y of [3.517,4.609]){
  beam(west,[1.137,y,z],[5.649,y-3.539,z],.041,0x737475)
  beam(west,[-.721,y+.06,z],[1.199,y+.06,z],.034,0x737475)
 }
 for(let j=0;j<13;j++)post(west,-.717+.151*j,4.185,1.199,.018,.985,0x707379)
 for(let y of [2.42,5.609])for(let x of [-3.043,.111,2.913])light(back,x,y,.811)
 light(back,.014,8.838,1.413,true)
 shade(q,-.153,-6.428,14.181,21.831)
 shade(q,.129,.011,11.938,4.487)
 seed=saved
}
