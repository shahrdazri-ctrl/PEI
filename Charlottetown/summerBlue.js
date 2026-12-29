// Street View source: Slate return (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=8K-Nj3i3Ilw7dqy6-dIKWw&heading=155&pitch=0&fov=100
// Blue house at Upper Prince. The street-facing gable windows are on
// Summer, but the green doors and broad steps face the other direction.
{
 const p=upperPrince,save=seed
 seed=1385015
 const slate=0x535e76,trim=0xf1eee4,grey=0x656668,grass=0x8a8e3b
 const t=frontage(p,-142.828,13.606,9.286,6.506,6.863,2.397,slate,true,grey,.393)
 // A cross-gable projects over the three glazed doors. The
 // kitchen to its left is under a separate low roof. The siding
 // turns the corner and reaches the second green door on the drive.
 const rear=group(-139.985,0,23.247,0,p)
 walls(rear,3.658,3.221,6.679,slate,1.073)
 gable(rear,3.677,6.46,6.671,1.718,slate,grey)
 const wing=group(-145.357,0,24.529,0,p)
 walls(wing,7.574,4.323,4.148,slate,1.219)
 // The narrow end of the shed roof can be seen by the downspout.
 box(wing,0,4.404,-2.137,7.997,.148,4.793,0x737674,'roof').rotation.x=.109
 for(const side of [-1,1]){
  const x=side*3.799
  face(wing,[[x,4.12,.01],[x,4.12,-4.352],[x,4.614,-4.352]],slate,'cedar')
  box(wing,side*3.988,4.374,-2.139,.09,.213,4.826,trim).rotation.x=.109
  const u=side*3.769
  box(wing,u,2.792,.071,.096,2.886,.086,trim)
  beam(wing,[u,4.131,.081],[u,4.204,.242],.054,trim)
  if(side<0)beam(wing,[u,1.398,.085],[u-.661,1.036,.237],.052,trim)
 }
 for(let s of [-1,1]){
  const v=s===1?.224:-4.489
  box(wing,0,4.378-.252*s,v,7.981,.193,.117,trim)
  box(wing,0,4.43-.252*s,v+.056*s,7.993,.063,.114,0xe4e0d8)
 }
 box(rear,0,4.151,.068,3.7,.116,.088,trim)
 const lead=[[-2.011,6.595,.293],[-1.92,6.47,.291],[-1.417,6.201,.124],[-1.409,4.556,.125],[-1.466,4.246,.26]]
 for(let j=1;j<lead.length;j++)beam(rear,lead[j-1],lead[j],.043,trim)
 const porch=group(-147.928,0,20.206,pi,p)
 box(porch,0,2.766,.046,2.258,2.681,.127,trim)
 box(porch,0,3.829,.13,2.057,.29,.042,0x514e48,'glass')
 box(porch,0,3.837,.169,.29,.09,.075,iron)
 for(let i of [-1,1]){
  post(porch,i*.063,3.837,.206,.036,.036,0xbbb9a6,'lamp').rotation.x=pi/2
  box(porch,i*.771,2.613,.149,.408,2.074,.054,0x7d7368,'glass')
  box(porch,i*.999,2.58,.183,.063,2.179,.062,trim)
 }
 door(porch,.006,1.518,.162,grass)
 box(porch,0,2.657,.305,.788,.721,.07,grass)
 for(let s of [-1,1])box(porch,.102*s,3.174,.312,.027,.444,.031,trim)
 box(porch,0,2.971,.312,.701,.041,.033,trim)
 wreath(porch,0,2.726,.342,.145,.145,[0x844126,0x642f23,0x75312a])
 box(porch,0,1.447,.486,1.987,.136,1.068,0x8b735e,'wood')
 for(let j=0;j<4;j++){
  const h=1.493-.164*j
  box(porch,0,(h+.53)/2,1.144+j*.237,1.942,h-.53,.234,0x8e7662,'wood')
  box(porch,0,h,1.145+j*.237,1.994,.046,.25,0xb19479,'wood')
 }
 recordParcel(porch,0,.956,2.011,1.92,false)
 post(porch,.781,1.643,.669,.131,.258,0x583f33)
 post(porch,.781,1.722,.669,.144,.048,0x473a32)
 pumpkin(porch,.781,1.769,.669,.168)
 for(let g of [t,wing,rear])g.traverse(m=>{if(m.userData.m==='side')m.userData.m='cedar'})
 // On this house only the upper sash is divided. The paired units
 // on the Summer wall are shorter and keep a single clear lower light.
 function sash(q,x,y,z,w,h,n=1,columns=3){
  box(q,x,y,z,w,h,.083,trim)
  box(q,x,y,z+.049,w-.123,h-.115,.033,0x838785)
  box(q,x,y-h*.5+.001,z+.045,w+.048,.054,.132,white)
  const d=(w-.144)/n
  for(let i=0;i<n;i++){
   const u=x+(i-(n-1)*.5)*d
   box(q,u,y,z+.077,d-.028,h-.149,.032,0x303840,'glass')
   box(q,u,y+h*.226,z+.104,d-.045,h*.421,.014,0x71808b,'glass')
   for(let s of [-1,1])box(q,u+s*(d/2-.008),y,z+.118,.039,h-.104,.033,trim)
   box(q,u,y+.012,z+.125,d,.054,.044,trim)
   box(q,u,y+h*.231,z+.137,d,.016,.019,trim)
   for(let a=1;a<columns;a++)box(q,u+(a/columns-.5)*d,y+h*.23,z+.138,.018,h*.414,.018,trim)
   box(q,u,y-h*.5+.082,z+.112,d-.027,.032,.038,0xd6d1c7)
  }
 }
 // The glass and mullions project beyond the trim on the two returns.
 sash(rear,0,5.746,.069,1.16,1.548)
 drape(rear,0,5.368,1.03,.764,.09,0xc7c0b9,.159)
 sash(wing,.937,2.917,.056,3.318,1.586,3)
 for(let x of [-.121,.94,2.003])drape(wing,x,2.554,1.011,.803,.078,0xb9afa1,.34)
 const over=group(-146.313,0,20.166,0,p)
 sash(over,0,5.754,.055,1.125,1.461)
 drape(over,0,5.394,1.04,.731,.084,0xc8c2ba,.296)
 post(over,1.383,5.759,.103,.038,1.803,trim)
 box(rear,-.022,2.672,.067,2.871,2.191,.093,trim)
 for(let i=-1;i<=1;i++){
  const u=.935*i-.021
  box(rear,u,2.66,.127,.865,2.036,.033,i?0xe0dfd8:0xaba9a3)
  box(rear,u,2.872,.156,.532,1.371,.035,0x394445,'glass')
  for(let j of [-1,1]){
   box(rear,u+j*.089,2.871,.186,.015,1.388,.015,trim)
   box(rear,u,2.871+j*.229,.187,.548,.016,.016,trim)
  }
  post(rear,u+.312,2.519,.194,.027,.057,0x746350).rotation.x=pi/2
 }
 box(rear,1.603,3.513,.076,.153,.187,.094,iron)
 box(rear,1.603,3.599,.152,.212,.063,.188,0x272526)
 post(rear,1.603,3.525,.192,.048,.089,0xd6c9a3,'lamp')
 post(wing,2.652,2.762,.151,.032,2.094,0x576257)
 for(let y of [2.878,3.043]){
  serviceLine(wing,[2.65,y,.159],[-8.716,y-.21,3.633],.087,.006,0x878885)
  post(wing,2.646,y,.174,.052,.073,0x8a8981).rotation.x=pi/2
 }
 // The stairs are partly hidden by the fence. Use the visible tops
 // of the balustrades to fix each end of the landing.
 const deckWood=0x837863,hand=0x736955
 box(p,-140.388,1.443,25.426,4.489,.203,1.852,deckWood,'wood')
 box(p,-139.929,1.444,23.87,3.552,.199,1.352,deckWood,'wood')
 function rail(x,z,u,t){
  const L=Math.hypot(u-x,t-z),q=group(x,0,z,Math.atan2(z-t,u-x),p)
  for(let y of [1.665,2.524])box(q,L*.5,y,0,L,.089,.079,hand,'wood')
  box(q,L*.5,2.586,0,L+.178,.053,.173,deckWood,'wood')
  const count=Math.ceil(L/.153)
  for(let i=1;i<count;i++)box(q,i*L/count,2.096,-.007,.043,.894,.042,pick([0x847968,0x746e60,0x8a7c68]),'wood')
  for(let x of [0,L])box(q,x,1.492,.01,.112,2.144,.115,deckWood,'wood')
  recordParcel(q,L*.5,0,L+.117,.139,false)
 }
 rail(-142.601,26.347,-142.27,24.638)
 rail(-140.311,26.267,-138.156,26.296)
 for(let i=0;i<41;i++){
  const a=2.4*i,x=-140.123+.041*i,z=25.916+.093*Math.cos(a),h=range(2.737,3.217)
  beam(p,[x,1.531,z],[x+.111*Math.cos(a),h,z+.085*Math.sin(a)],.013,pick([0x8e7662,0x644e37,0x907768]))
 }
 box(t,0,4.097,.054,9.361,.114,.089,trim)
 for(let x of [-2.16,2.616])sash(t,x,5.707,.098,1.151,1.496)
 sash(t,2.614,2.93,.114,2.067,1.511,2)
 drape(t,2.614,2.93,1.984,1.414,.128,0xbbaf9b,.137)
 for(let u of [2.137,3.092])for(let j=0;j<10;j++){
  box(t,u,3.027+j*.056,.226,.832,.012,.013,0xc9bfa7).rotation.z=-.021
 }
 for(let x of [-2.16,2.616])drape(t,x,5.337,1.002,.76,.137,0xc1bbac,.232)
 for(let k of [-1,1]){
  let e=group(k*4.681,0,-3.231,k*pi*.5,t)
  box(e,0,4.083,.073,6.471,.12,.093,trim)
  for(let x of [-.984,1.267])sash(e,x,5.694,.088,1.161,1.537)
  sash(e,.317,3.158,.093,1.754,1.104,2)
  sash(e,-k*2.18,3.159,.089,.575,1.072,1,2)
  gableVent(e,0,8.148,.586,white)
  if(k>0)drain(e,2.813,6.737)
  if(k<0){
   const e2=group(-138.138,0,21.642,pi*.5,p)
   sash(e2,.119,3.441,.056,.887,.684)
   sash(e2,-.136,5.704,.061,1.108,1.468)
   box(e2,0,4.127,.057,3.224,.117,.084,trim)
   heatPump(e,-2.066,1.978,.226)
   for(let x of [-2.539,-2.412])post(e,x,3.562,.111,.033,5.799,0xa7aeab)
   box(e,-2.744,2.712,.176,.283,.394,.199,0x8c8b7f)
   post(e,-2.744,2.711,.301,.071,.069,0xb7b4aa).rotation.x=pi/2
   post(e,-2.744,2.711,.342,.062,.018,0x626662).rotation.x=pi/2
   box(e,2.703,1.367,.111,.151,.14,.074,0xd0cdc3)
   for(let i=0;i<3;i++)box(e,2.703,1.347+i*.022,.151,.128,.009,.009,0x868783)
   for(let h of [4.193,5.267,6.585])beam(e,[-2.41,h,.12],[.05,h+.115,.146],.012,iron)
   const outlet=[[2.746,7.048,.124],[2.746,6.462,.124],[3.229,6.314,.132]]
   const offset=[[3.485,6.855,.085],[3.447,6.641,.123],[3.293,6.538,.12],[3.279,4.399,.104],[3.166,4.157,.156],[3.132,3.811,.185]]
   for(let i=1;i<offset.length;i++)beam(e,offset[i-1],offset[i],.041,trim)
   for(let i=1;i<outlet.length;i++)beam(e,outlet[i-1],outlet[i],.042,trim)
   for(let i=0;i<63;i++){
    const u=range(-2.711,3.144),y=range(1.291,6.693)
    const spot=part(e,new T.IcosahedronGeometry(1,0),u,y,-.029,range(.008,.041),range(.009,.026),.018,0xb4ac98)
    spot.rotation.z=range(-1,1)
   }
  }
 }
 for(let x of [-4.493,4.513])drain(t,x,6.863)
 chimneypot(t,.841,9.246,-3.363,.487,1.182,0x847367)
 // The small shingled gable projects to the rain barrel. The main
 // roof behind it is taller and runs at right angles to this one.
 const proj=group(-2.798,0,4.002,0,t)
 walls(proj,3.528,4.106,3.862,slate,1.067)
 gable(proj,3.576,4.166,3.871,1.763,slate,0x737577)
 for(let m of proj.children)if(m.userData.m==='side')m.userData.m='cedar'
 sash(proj,-.017,3.048,.079,1.505,1.271,2,2)
 box(proj,0,4.697,.059,.384,.431,.077,trim)
 box(proj,0,4.697,.103,.291,.338,.021,0x656962)
 for(let j=-3;j<=3;j++)box(proj,0,4.697+.043*j,.128,.284,.029,.033,0xbdbdb5).rotation.x=-.55
 for(let k of [-1,1]){
  const s=k*1.812
  box(proj,s,3.831,-2.054,.152,.123,4.799,0xd4d6d4)
  box(proj,s,3.89,-2.052,.161,.046,4.808,0xb2b6b4)
  beam(proj,[s,3.827,.174],[s,3.66,.112],.061,trim)
 }
 box(proj,1.798,2.379,.096,.089,2.637,.093,trim)
 beam(proj,[1.798,1.077,.096],[1.625,.742,1.282],.067,trim)
 let flank=group(1.774,0,-1.232,pi*.5,proj)
 sash(flank,.466,2.841,.057,.69,1.203,1,2)
 function wreath(q,x,y,z,w,h,col){
  for(let i=0;i<36;i++){
   const a=i*tau/36
   const rim=part(q,new T.IcosahedronGeometry(1,0),x+w*Math.cos(a),y+h*Math.sin(a),z,.056,.092,.054,pick(col))
   rim.rotation.z=a
  }
 }
 wreath(flank,-.268,2.668,.112,.208,.277,[0x816051,0x916047,0xbc7947])
 // The entrance is an enclosed projection, with two full-height
 // sidelights and three concrete risers. The iron rail is on one side.
 const entry=group(.223,0,2.216,0,t)
 walls(entry,2.207,2.281,3.837,slate,1.183)
 gable(entry,2.487,2.553,3.904,1.039,slate,0x6e7175)
 for(let m of entry.children)if(m.userData.m==='side')m.userData.m='cedar'
 for(let s of [-1,1]){
  box(entry,s*1.212,3.829,-1.201,.167,.146,2.937,0xd6d6d1)
  box(entry,s*.761,2.423,.093,.542,2.104,.109,trim)
  box(entry,s*.761,2.761,.158,.452,1.286,.037,0x606765,'glass')
  for(let j=-8;j<=8;j++)box(entry,s*.761+j*.025,2.761,.188,.009,1.273,.022,0x9f9682)
  box(entry,s*.761,1.732,.161,.42,.514,.049,0xdededa)
  if(s>0){
   box(entry,.764,1.98,.223,.283,.351,.097,0x303437)
   box(entry,.764,2.133,.277,.31,.067,.149,0x24272b).rotation.x=.18
   for(let j of [-1,1])box(entry,.764+j*.103,1.757,.257,.019,.124,.021,iron)
   box(entry,.764,1.711,.251,.279,.03,.039,iron)
   box(entry,1.128,2.237,-.014,.086,3.192,.105,trim)
   beam(entry,[1.128,.881,-.014],[1.924,.631,-.027],.057,trim)
  }
 }
 box(entry,0,2.436,.103,1.079,2.133,.134,white)
 box(entry,0,2.438,.191,.924,2.039,.089,grass)
 box(entry,0,2.966,.249,.737,.786,.065,0x54615b,'glass')
 for(let a of [-1,1])box(entry,a*.124,2.965,.288,.026,.771,.053,0xced3bf)
 box(entry,0,2.973,.281,.711,.029,.042,0xcfcebe)
 for(let i=0;i<3;i++){
  box(entry,(i-1)*.249,1.979,.233,.217,.966,.041,0x7d8136)
  box(entry,(i-1)*.249,1.979,.252,.181,.918,.025,grass)
 }
 for(let y of [2.104,2.319])post(entry,.381,y,.268,.04,.052,0xb6ac91).rotation.x=pi/2
 beam(entry,[.381,2.001,.329],[.381,2.182,.329],.018,0xcfc7b5)
 wreath(entry,0,2.817,.341,.192,.191,[0x99452b,0x9a5931,0x516327,0xa13519])
 box(entry,0,3.625,.097,.348,.091,.121,0x353633)
 for(let j of [-1,1])post(entry,j*.075,3.623,.159,.037,.031,0xa5a393,'lamp').rotation.x=pi*.5
 sign(entry,1.059,2.794,.134,.113,.483,'rgba(0,0,0,0)',(g,t)=>{
  for(let [i,c] of [...'138'].entries())t(c,.057,.081+i*.15,.162,.104,'#273349')
 })
 box(entry,0,.737,.499,2.307,1.394,1.139,0xae9b8a,'cement')
 for(let i=0;i<3;i++){
  const y=1.409-.185*i,z=1.192+.312*i
  box(entry,0,y-.269,z,2.288,.517,.314,0xa78f7e,'cement')
  box(entry,0,y-.027,z,2.337,.055,.341,0xbfaa96,'cement')
 }
 recordParcel(entry,0,1.412,2.284,1.075,false)
 box(entry,0,1.444,.424,.912,.023,.428,0x584336)
 for(let i=0;i<9;i++){
  const z=.251+.148*i,y=2.342-.555*softstep(.79,1.667,z)
  box(entry,1.069,(1.411+y)*.5-.129,z,.022,y-1.152,.021,0x2c3231)
  if(i===3||i===6)box(entry,1.069,1.876,z,.023,.094,.098,0x4b514e).rotation.x=.785
 }
 for(const a of [[.25,2.352,.806,2.352],[.806,2.352,1.607,1.782]])beam(entry,[1.069,a[1],a[0]],[1.069,a[3],a[2]],.031,0x2b3031)
 for(let s of [-1,1]){
  const q=group(s*.977,.801,1.863,0,entry)
  post(q,0,.039,0,.126,.082,0x605345)
  post(q,0,.13,0,.062,.161,0x49362e)
  part(q,new T.CylinderGeometry(.159,.073,.242,12),0,.263,0,1,1,1,0x503b34)
  post(q,0,.398,0,.173,.061,0x473b30)
  pumpkin(q,0,.418,0,.119)
 }
 part(entry,new T.CylinderGeometry(.177,.112,.47,12),-.854,1.681,.265,1,1,1,0xe6e4d8)
 pumpkin(entry,-.854,1.909,.261,.123)
 box(entry,-.85,1.577,.522,.179,.274,.183,0xceb04a)
 for(let k of [-1,1])box(entry,-.85+.064*k,1.734,.521,.05,.217,.305,0x804731).rotation.z=k*.54
 post(entry,-.85,1.61,.624,.031,.019,0x4c3927).rotation.x=pi*.5
 pumpkin(entry,-.695,1.44,.554,.085)
 // The brick walk runs down the bank in a curve around the wire
 // sphere. Join both edges of each course to the next one.
 const path=[[-143.047,9.673,1.94],[-143.063,9.468,1.79],[-143.126,9.214,1.527],
  [-143.201,8.871,1.316],[-143.534,8.161,1.129],[-143.981,7.451,1.083],
  [-144.527,6.757,1.067],[-145.201,6.163,1.029],[-145.998,5.771,1.003],
  [-146.872,5.581,.994],[-147.644,5.487,.975]]
 function edge(i,side){
  const [x,z,w]=path[i],a=path[Math.max(i-1,0)],b=path[Math.min(i+1,path.length-1)]
  const H=Math.atan2(b[1]-a[1],b[0]-a[0])
  const u=x+side*w*.5*Math.sin(H),v=z-side*w*.5*Math.cos(H)
  return [u,v]
 }
 // At the drive, the crossfall changes sign in less than one metre.
 // A single flat quad between stations cuts through the bank.
 const brick=(u,v)=>[u,summerVerge(u,v)+.024,v]
 for(let i=1;i<path.length;i++){
  function course(r,j){
   const [x,z]=edge(i-1,j*.25),[u,v]=edge(i,j*.25)
   return brick(x+(u-x)*r/6,z+(v-z)*r/6)
  }
  for(let r=1;r<=6;r++)for(let j=-4;j<4;j++){
   face(p,[course(r-1,j),course(r-1,j+1),course(r,j+1),course(r,j)],0xa77f6a,'redBlock')
  }
 }
 const sx=-146.998,sz=7.99,sy=summerVerge(sx,sz)
 const sphere=group(sx,1.355,sz,0,p)
 post(sphere,0,(sy-1.672)*.5,0,.033,1.062-sy,iron)
 for(let n=0;n<32;n++){
  const a=group(0,0,0,n*.987,sphere)
  a.rotation.x=range(-1.488,1.488)
  const pt=i=>[.423*Math.sin(i*pi/12),.411*Math.cos(i*pi/12),.042*Math.sin(i*pi/3+n)]
  for(let i=0;i<24;i++)beam(a,pt(i),pt(i+1),.007,0x282627)
 }
 function bed(x,z,w,d){
  const pt=(a,r=1)=>{
   const u=x+w*r*Math.cos(a),t=z+d*r*Math.sin(a)
   return [u,summerVerge(u,t)+.023,t]
  }
  for(let j=0;j<24;j++){
   const a=j*tau/24,b=(j+1)*tau/24
   for(let k=0;k<5;k++){
    const s=k/5,t=(k+1)/5
    const points=[pt(a,s),pt(b,t),pt(a,t)]
    if(k)points.splice(1,0,pt(b,s))
    face(p,points,0x584231,'mulch')
   }
  }
 }
 bed(sx,sz,.759,.693)
 bed(-140.052,9.148,1.926,.734)
 box(proj,0,.881,.278,.249,.359,.238,0x7b664e,'wood')
 pumpkin(proj,.051,1.051,.292,.241)
 pumpkin(proj,.476,.794,.462,.131)
 const figure=group(.362,1.328,.212,0,proj)
 box(figure,0,.083,0,.043,1.299,.051,0x9e7b4d,'wood')
 beam(figure,[-.388,.354,0],[.384,.304,.018],.029,0x664730)
 for(let i=-4;i<=4;i++){
  box(figure,i*.045,.174,.038,.052,.462,.066,i%2?0x764c39:0x4b5153,'wood').rotation.z=-i*.069
 }
 part(figure,new T.IcosahedronGeometry(.124,1),0,.512,.035,1,1.127,1,0xc39765)
 post(figure,0,.63,.043,.178,.045,0x483936)
 post(figure,0,.718,.043,.102,.167,0x50423b)
 for(let j of [-1,1])post(figure,j*.053,.544,.148,.017,.012,0x392e28).rotation.x=pi/2
 for(let u of [-146.759,-145.482,-144.668]){
  const z=12.947,h=summerVerge(u,z)
  onSite(p,u,z,(x,s)=>bush(x,s,.426,.626,0x4e6a36,h))
  for(let j=0;j<8;j++){
   const a=j*2.4
   const x=u+.349*Math.sin(a),y=h+range(.271,.572),v=z+.278*Math.cos(a)
   beam(p,[u,h+.04,z],[x,y,v],.007,0x667337)
   for(let k=0;k<9;k++){
    const d=2.4*k,r=.068*Math.sin(k*.35)
    part(p,new T.IcosahedronGeometry(1,0),x+r*Math.sin(d),y+.071*Math.cos(k*.35),v+r*Math.cos(d),
     .043,.038,.046,pick([0xece7ca,0xd1cf9a,0xdcdbba,0xb7be74,0xece5ce])).rotation.y=d
   }
  }
 }
 for(let [x,z] of [[-146.423,7.519],[-147.334,8.462],[-138.503,9.076],[-139.143,9.002],[-140.334,8.787],[-141.211,8.607]]){
  onSite(p,x,z,(a,b)=>bush(a,b,.267,.427,0x677537,summerVerge(x,z)))
 }
 // The narrow throat opens to the right behind the newer black patch.
 // The bank under the tree holds the same height as the edge of the
 // pavement. Sample it from the walk camera as well as from the tyres.
 const way=princeDriveHeight
 const left=z=>-151.901-.216*softstep(4.64,7.91,z)-1.408*softstep(8.15,16.187,z)
 const right=z=>-148.492+.892*softstep(3.913,5.132,z)+.171*softstep(9.066,12.164,z)-1.763*softstep(17.991,18.587,z)
 const end=20.438
 const yard=(x,z)=>{
  const side=softstep(-158.253,-154.804,x)
  const start=5.619-1.83*princeShift(x),lip=softstep(start,start+.518,z)
  const tree=.149*Math.exp(-1.7*((x+152.992)**2+(z-7.734)**2))
  const ramp=way(z)-.027+tree
  const edge=.048+lip*(.496+.158*softstep(4.551,10.995,z))
  let h=(ramp+(edge-ramp)*softstep(left(z)-.021,left(z)-.687,x))*side
  if(x>right(z))h=princeDriveHeight(z)-.031
  if(x < -154.401){
   const toe=softstep(-169.724,-168.399,x)*(1-softstep(7.501,12.634,z))
   h=edge*Math.max(side,toe)
  }
  return [h]
 }
 gardenSurface(p,-158.253,-147.642,3.762,26.694,yard,.142)
 gardenSurface(p,-169.724,-158.253,3.773,12.636,yard,.126)
 // Short earthen return under the pickets beyond the porch.
 gardenSurface(p,-158.253,-139.132,26.694,34.063,(x,z)=>{
  const h=softstep(-158.253,-154.314,x)*(1-softstep(32.421,34.063,z))
  return [h*(.782+.067*softstep(-147.432,-142.53,x)+.01*Math.sin(x*3.5+.53*z))]
 },.24)
 const stations=[3.739,3.912,4.155,4.42,4.596,4.766,4.972,5.125,5.411,5.839,6.21,6.716,7.168,7.546,7.923,8.32,8.721,9.041,9.521,10.363,11.284,12.647,14.039,15.291,16.55,17.909,18.263,18.592,19.271,end]
 for(let j=1;j<stations.length;j++){
  const a=stations[j-1],b=stations[j]
  const point=(z,t)=>{
   const x=left(z)+(right(z)-left(z))*t
   return [x,way(z)+.003,z]
  }
  const tone=j<=6?0x686565:j<=23?0xd6cfc5:0xdfd4c4
  face(p,[point(a,0),point(b,0),point(b,1),point(a,1)],tone,j<=6?'lot':'washed')
 }
 // The hedge, green carts and little planter are set back from
 // the flared part of the drive. A timber arch ends the upper walk.
 const chair=group(-147.932,.741,17.68,-2.575,p)
 for(let i of [-1,1]){
  for(let j of [-1,1])beam(chair,[i*.208,.401,j*.166],[i*.224,-.008,j*.253],.011,0x737371)
  beam(chair,[i*.201,.417,-.165],[i*.202,.734,-.267],.014,0x92928f)
 }
 box(chair,0,.421,0,.461,.046,.401,0xc7beb1)
 box(chair,0,.672,-.232,.452,.216,.039,0xcac7bd).rotation.x=-.244
 recordParcel(chair,0,0,.451,.476,false)
 const fence=group(0,.494,0,0,p)
 gardenPickets(fence,-154.449,4.405,-154.459,23.972,1.139,0xe7dfd7,.153)
 gardenPickets(fence,-154.459,23.972,-149.141,24.052,1.156,0xe4ded7,.148)
 recordParcel(p,-154.451,14.19,.116,19.61,false)
 recordParcel(p,-151.774,24.01,5.324,.126,false)
 gardenFringe(p,[-154.199,5.047],[-154.176,20.646],.395,.289,673,[0x839149,0x65752f,0x8b8e58],(x,z)=>yard(x,z)[0])
 onSite(p,-152.993,7.731,(x,s)=>tree(x,s,9.764,3.626,0x4c662d,31,1.134,.477))
 recordParcel(p,-152.993,7.731,.389,.417,false,2)
 for(let [x,z,c] of [[-153.46,11.983,0x494a42],[-153.819,11.298,0x566042]]){
  onSite(p,x,z,(u,s)=>bin(u,s,c,yard(x,z)[0],-.29))
  recordParcel(p,x,z,.578,.661,false)
 }
 for(let [x,z,w,h,c] of [[-154.102,10.81,.483,.934,0x4a682e],[-153.914,12.811,.681,1.931,0x435d21],
  [-153.996,13.571,.577,1.351,0x3c541c],[-149.336,18.689,.473,.564,0x63742e]]){
  onSite(p,x,z,(u,s)=>bush(u,s,w,h,c,yard(x,z)[0]))
 }
 // A single border tree spreads over the neighbouring yard. The
 // side panel of the fence is picked out through its lower boughs.
 gardenPickets(fence,-154.45,4.405,-168.27,4.851,1.066,0xe2e0d7,.159)
 const fenceSide=group(-161.36,0,4.628,.032,p)
 recordParcel(fenceSide,0,0,13.821,.12,false)
 // The posts continue below the lower rail on the road side.
 for(let j=0;j<=6;j++)box(p,-154.45-13.82*j/6,.344,4.362+.445*j/6,.114,.498,.118,0xe2dfda,'wood')
 gardenFringe(p,[-167.586,4.764],[-154.838,4.295],.19,.214,631,[0x6d7438,0x89954e,0x8f834d],(x,z)=>yard(x,z)[0])
 // Three low clumps against the wire sculpture's support.
 for(const [x,z,w] of [[-147.283,7.521,.372],[-146.718,7.904,.351],[-147.136,8.387,.329]])
  gardenHosta(p,x,z,w,0x485e21,summerVerge)
 for(let i=0;i<11;i++){
  const a=2.4*i,r=range(.081,.377),x=-147.035+Math.sin(a)*r,z=7.946+Math.cos(a)*r
  const h=summerVerge(x,z)
  beam(p,[x,h,z],[x+.042,h+.302,z],.003,0x787148)
  for(let j=0;j<4;j++)part(p,new T.IcosahedronGeometry(.021,0),x+.041*Math.cos(j),h+.314+range(-.024,.018),z+.034*Math.sin(j),1,.792,1,pick([0xecdbbc,0xc7bda1,0x9b6238]))
 }
 for(const [x,z,w,c] of [[-155.271,6.612,.522,0x4e6c2d],[-156.11,5.895,.467,0x517225],[-157.692,5.472,.49,0x49622b],[-158.792,5.541,.393,0x4a6b26]]){
  gardenHosta(p,x,z,w,c,(u,v)=>yard(u,v)[0])
 }
 seed=save
}
