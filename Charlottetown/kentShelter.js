// Street View source: Holland College welcome board (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=d3GnhR-NRmyk_BFVfcyzVw&heading=118&pitch=3&fov=89.03
// On the two sides of the sign the braces run in opposite directions.
// Use absolute heights on the campus datum. The timber in the grass
// is separate from both braces, visible behind the right post.
{
 const save=seed,p=group(0,1.2,0,0,euston)
 seed=261407
 const datum=terrain.floor('kentShelter.js')+1.2
 const ground=(x,z)=>terrain.at(...axis(euston,x,z))-datum
 function stock(a,b,w,d,c,m){
  const u=v(...a),end=v(...b),axis=end.clone().sub(u)
  const o=box(p,...u.lerp(end,.5).toArray(),w,axis.length(),d,c,m)
  o.quaternion.setFromUnitVectors(v(0,1,0),axis.normalize())
  return o
 }
 function block(a,b,w,d){
  const [x,,z]=a,[u,,t]=b
  const q=group((x+u)*.5,0,(z+t)*.5,Math.atan2(z-t,u-x),p)
  recordParcel(q,0,0,Math.hypot(u-x,t-z)+.052,Math.max(w,d),false,2)
 }
 function prop(a,b,w,d,c,solid=true){
  stock(a,b,w,d,c,'wood')
  if(solid)block(a,b,w,d)
 }
 const board=group(170.346,5.526,259.899,-2.156,p)
 const q=group(0,0,0,0,board)
 q.rotation.x=-.224
 q.rotation.z=-.013
 box(q,0,0,0,2.452,1.223,.035,0x9c805d,'wood')
 for(let i=0;i<4;i++){
  const x=i*.61-.915
  box(q,x,.001,-.021,.608,1.214,.009,i===2?0xcbb48e:0xc8b18f,'wood')
 }
 const toe=(x,z)=>[x,ground(x,z)-.055,z]
 // Orient both supports in the sheet frame. Their front faces
 // meet the plywood backing along its full height.
 const anchor=(x,y)=>p.worldToLocal(q.localToWorld(v(x,y,-.066))).toArray()
 for(let x of [-.967,.967]){
  box(q,x,-.633,-.066,.094,2.464,.081,x<0?0x8a745b:0x95755a,'wood')
  block(anchor(x,-1.792),anchor(x,-.571),.101,.101)
 }
 prop(anchor(-.967,-.954),toe(171.93,259.315),.069,.071,0x795637)
 prop(anchor(.967,-.982),[168.793,3.994,260.134],.061,.049,0x74543c)
 prop([169.05,4.169,260.228],toe(169.134,260.198),.062,.051,0x694a32)
 prop([170.203,ground(170.203,260.623)+.018,260.623],[169.732,ground(169.732,262.125)+.016,262.125],.06,.03,0xb19972,false)
 // The square section uprights meet the rear of the sheet. Leave the
 // gap below the right brace and keep the collision at the posts.
 recordParcel(board,0,.075,2.45,.163,false,2)
 for(let x of [-.967,.967])for(let y of [-.497,.486]){
  post(q,x,y,-.04,.019,.063,0x484239).rotation.x=pi*.5
 }
 sign(q,0,0,.019,2.451,1.222,'#99342e',(g,t)=>{
  const tint=g.createLinearGradient(0,0,2.43,1.16)
  tint.addColorStop(0,'#802b2a');tint.addColorStop(.62,'#ab3e32');tint.addColorStop(1,'#872a2a')
  g.fillStyle=tint;g.fillRect(0,0,2.451,1.222)
  g.fillStyle='#792826';g.fillRect(.931,0,.657,.235)
  g.fillStyle='#e1d6c8';g.fillRect(1.01,.082,.117,.116)
  for(let i=0;i<5;i++){
   g.fillStyle='#943a31'
   g.fillRect(1.022+i*.019,.096,.009,.062+i*.007)
  }
  t('HOLLAND',1.326,.115,.083,.371,'#f2e7d8')
  t('C O L L E G E',1.311,.177,.041,.301,'#e6d2bc')
  for(let i=0;i<370;i++){
   g.fillStyle=pick(['#bd5647','#b6523c','#822d2a','#c97453'])
   g.fillRect(range(.011,2.422),range(.167,1.18),range(.003,.014),range(.002,.015))
  }
  g.fillStyle='#b8b3ac'
  g.beginPath();g.moveTo(.137,1.069);g.lineTo(.207,1.096);g.lineTo(.14,1.132);g.fill()
  for(const [j,s] of Array.from('WELCOME').entries()){
   g.save()
   g.translate([.438,.766,.981,1.198,1.491,1.815,2.135][j],[.588,.626,.558,.631,.555,.592,.556][j])
   g.rotate([-.087,-.087,-.041,.115,-.159,.089,-.068][j])
   const width=[.488,.278,.245,.337,.33,.375,.271][j]
   t(s,.026,.067,.496,width,'#5f2624','900')
   t(s,.016,.042,.496,width,'#692627','900')
   for(let i=0;i<6;i++)t(s,.021*Math.cos(i*pi/3),.013*Math.sin(i*pi/3),.496,width,'#eee4d4','900')
   t(s,0,0,.496,width,'#fff2ea','900')
   g.restore()
  }
  for(let [i,s] of Array.from('TO HOLLAND COLLEGE!').entries())t(s,.275+i*.107,.995,.149,.099,'#ffefe2','900')
  for(let x of [.257,2.193])for(let y of [.102,1.108]){
   g.fillStyle='#b89e91';g.beginPath();g.arc(x,y,.008,0,tau);g.fill()
  }
 })
 // Turf rises just short of the slab on three sides. The footings
 // of the two letterboxes break the bank farther south. Preserve
 // the lowered joint at the sidewalk and the chipped corner by Kent.
 const inside=z=>z<273.072?162.82-.01926*(z-261.54):162.534-.01865*(z-273.072)
 const outside=(x,z)=>Math.max(265.28-z,z-268.291,x-164.996)
 const shoulder=(x,z)=>{
  const rise=.111*softstep(1.326,.017,outside(x,z))
  const g=ground(x,z)
  const t=softstep(0,.088,x-inside(z))*softstep(175,172,x)*softstep(257.782,258.96,z)*softstep(277.41,275,z)
  const step=softstep(163.131,162.712,x)*softstep(269.41,268.53,z)
  const slope=.019+.008*Math.sin(x*4.29-z*4.55)+.004*Math.cos(z*8.68-x*2.355)
  // Dip under the small pads. The plinth is exposed at each side.
  const d=Math.max(162.99-x,x-164.015,Math.min(Math.abs(z-269.748),Math.abs(z-270.606))-.279)
  const under=softstep(.242,.024,d)
  const grade=g+t*(Math.max(slope,rise,.072*step)*(1-under)-.049*under)-.016*(1-t)
  return outside(x,z)>.227?grade:Math.min(grade,3.31+.018*(x-162.718)-.0147*(z-266))
 }
 const turf=stripYard(p,168.7,267.261,112,202,(u,v)=>{
  const z=257.78+v*19.641,x=inside(z)+12.61*u
  const thin=.058*Math.cos(x*7.274-z*3.082)+.056*Math.sin(x*.93+z*5.179)
  const traffic=.112*softstep(.472,0,Math.abs(x-162.992))*softstep(3.09,0,Math.abs(z-269.466))
  // Feather the grass finish into the common six-metre turf mesh.
  const edge=Math.min(z-257.78,277.421-z,12.61*(1-u))
  const fade=-1.66*softstep(3.768,.43,edge)
  return [x,shoulder(x,z),z,range(.071,.254)+thin+traffic,fade,.534]
 })
 turf.userData.paved=false
 const blades=[0x737734,0x5f651e,0x383f13,0x6b7132,0x454e1a,0x82723a]
 for(const z of [265.254,268.367])gardenFringe(p,[162.809,z],[164.998,z],.049,.074,261,blades,shoulder)
 gardenFringe(p,[165.065,265.335],[165.065,268.266],.047,.073,272,blades,shoulder)
 for(const [a,b] of [[259.096,265.18],[268.4,276.8]]){
  gardenFringe(p,[inside(a)+.087,a],[inside(b)+.073,b],.064,.069,653,blades,shoulder)
 }
 mapleLitter(p,litter=>{
  for(let i=0;i<1362;i++){
   const x=range(162.9,174.967),z=range(257.898,276.836)
   if(outside(x,z)<.022||x<164.158&&z>269&&z<271.01)continue
   if(r()>.43&&Math.hypot(x-170.2,z-259.61)>5.48)continue
   litter(x,z,shoulder(x,z)+.008)
  }
 })

 // Four post feet. The clear south end and two rear sheets have
 // polished edges. The vertical hairline behind the notices is a seam.
 const black=0x1f2026,trim=0x2c2e34,seal=0x202123,cap=0x35363d
 const north=265.608,south=267.967,front=163.538,rear=164.766
 const slab=(x,z,off=0)=>[x,3.331+.018*(x-162.718)-.0147*(z-266)+off,z]
 const curb=z=>162.789-.01926*(z-261.54)
 const foot=[[curb(265.272),265.272],[curb(268.333),268.333],[164.981,268.231],[165.02,265.321]]
 face(p,foot.map(pt=>slab(...pt)),0xc1b7a7,'cement')
 for(let j=0;j<4;j++){
  const a=foot[j],b=foot[(j+1)%4]
  face(p,[slab(...a),slab(...b),slab(...b,-.158),slab(...a,-.158)],0x817365,'cement')
 }
 // Fine broom marks and the edge of the dark circular repair.
 for(let i=0;i<66;i++){
  const z=265.331+.0437*i
  if(r()<.32)continue
  const x=range(162.802,163.29),u=range(164.22,164.925)
  face(p,[slab(x,z,.002),slab(u,z,.002),slab(u,z+.006,.002),slab(x,z+.006,.002)],pick([0xb6ab9b,0xc7bdae]),'cement')
 }
 const round=(a,r,h)=>slab(163.147+r*Math.cos(a),267.238+r*Math.sin(a),h)
 for(let i=0;i<24;i++){
  const a=i*tau/24,b=(i+1)*tau/24
  face(p,[round(a,0,.002),round(b,.312,.002),round(a,.312,.002)],pick([0x706e67,0x696761,0x67635e]))
  face(p,[round(a,.316,.002),round(b,.316,.002),round(b,.328,.002),round(a,.328,.002)],0x6f6964)
 }
 walkLot(p,162.44,164.978,265.274,268.289)
 const [X,Z]=axis(p,0,0),m=p.matrixWorld.elements
 banks.push({X,Z,ca:m[0],sa:-m[2],x1:162.649,x2:164.991,z1:265.298,z2:268.269,
  sample:(x,z)=>[slab(x,z)[1]-ground(x,z)]})
 for(const x of [front,rear])for(const z of [north,south]){
  const y=slab(x,z)[1]
  box(p,x,y+.009,z,.163,.024,.155,trim)
  box(p,x,y+.044,z,.103,.062,.103,black)
  box(p,x,(5.477+y)*.5,z,.089,5.477-y,.094,black)
  for(const i of [-1,1]){
   box(p,x+i*.041,(5.47+y)*.5,z-.046,.007,5.45-y,.007,cap)
   for(const j of [-1,1])post(p,x+i*.065,y+.024,z+j*.059,.009,.012,0x7c7a73)
  }
  recordParcel(p,x,z,.096,.098,false,2)
 }
 // The display cabinet has depth on both sides of the north posts.
 const middle=164.132,along=(north+south)/2
 box(p,middle,4.416,north,1.177,2.048,.226,black)
 for(const s of [-1,1]){
  box(p,middle,4.5,north+.117*s,1.162,1.807,.032,trim)
  for(const i of [-1,1]){
   box(p,middle+.573*i,4.5,north+.124*s,.019,1.823,.039,seal)
   box(p,middle,4.5+.893*i,north+.124*s,1.149,.014,.039,seal)
  }
  box(p,middle,3.522,north+.115*s,1.121,.126,.014,0x3c3b3c,'sheet')
 }
 recordParcel(p,middle,north,1.184,.276,false,2)
 for(let j=0;j<2;j++){
  const z=along+(j?1:-1)*.567
  box(p,rear,4.424,z,.011,2.048,1.131,0x526e68,'displayGlass')
 }
 box(p,rear,4.424,along,.012,2.046,.007,0xc2d1cc,'displayGlass')
 box(p,(front+rear)*.5,4.417,south,1.143,2.055,.011,0x4d655e,'displayGlass')
 box(p,rear,3.401,along,.029,.015,2.269,0x839588,'displayGlass')
 box(p,(front+rear)*.5,3.389,south,1.142,.015,.018,0x8ea49c,'displayGlass')
 for(const z of [north+.054,south-.054])box(p,rear,4.429,z,.026,2.038,.018,seal)
 for(const x of [front+.052,rear-.052])box(p,x,4.429,south,.017,2.038,.026,seal)
 recordParcel(p,rear,along,.019,2.274,false,2)
 recordParcel(p,(front+rear)/2,south,1.156,.019,false,2)
 box(p,front-.047,4.659,south-.012,.004,.073,.036,0xb7bfca).rotation.x=-.09
 // Riveted ridge and three smoky roof panels on each side.
 const a=265.197,b=268.404,peak=6.124,eave=5.577
 const slope=(x,z,h=0)=>[middle+x,peak-.559*Math.abs(x)+h,z]
 for(const dir of [-1,1]){
  const edge=.979*dir,battens=[north,266.394,267.169,south]
  for(let i=1;i<4;i++){
   const l=battens[i-1],r=battens[i]
   const panel=[slope(0,l),slope(edge,l),slope(edge,r),slope(0,r)]
   face(p,panel,dir<0?[0x343b47,0x343947,0x363d48][i-1]:0x484e58,'sheet')
   face(p,panel.slice().reverse().map(([x,y,z])=>[x,y-.025,z]),0x373d40)
  }
  for(const z of battens){
   stock(slope(0,z,.009),slope(edge,z,.009),.032,.041,trim)
   for(let i=1;i<6;i++)post(p,...slope(i*edge/6,z,.025),.006,.006,0xa3a29e)
  }
  const x=middle+edge,z=dir<0?a:b
  box(p,x,5.522,(a+b)/2,.048,.115,b-a+.046,black)
  box(p,x,5.573,(a+b)/2,.051,.012,b-a+.052,cap)
  box(p,middle,5.522,z,1.993,.115,.049,black)
  box(p,middle,5.575,z,2.001,.009,.053,cap)
  box(p,dir<0?front:rear,5.45,along,.076,.059,2.43,trim)
  box(p,middle,5.443,dir<0?north:south,1.321,.05,.08,trim)
 }
 box(p,middle,peak+.008,along,.055,.047,2.412,trim)
 // Short lower hips leave recessed triangles visible at the two ends.
 for(let [z,t] of [[north,a],[south,b]]){
  face(p,[slope(0,z),slope(-.534,z),slope(.534,z)],0x817465,'sheet')
  const top=x=>[middle+x,5.831,z],lip=x=>[middle+x,eave,t]
  stock(top(-.523),top(.523),.028,.04,black)
  stock(top(0),lip(0),.032,.038,trim)
  for(const s of [-1,1]){
   face(p,[lip(0),lip(.978*s),top(.524*s),top(0)],0x3c424a,'sheet')
   face(p,[lip(.978*s),slope(.979*s,z),top(.524*s)],0x343948,'sheet')
   stock(lip(.978*s),top(.524*s),.033,.022,trim)
   stock(slope(.979*s,z),top(.524*s),.03,.029,trim)
  }
 }
 // Original canvas drawings. The tiny text in the bubbles and on
 // the three tape-up notices is too soft to resolve from the road.
 function ellipse(g,x,y,w,h,c,a=0){
  g.fillStyle=c;g.beginPath();g.ellipse(x,y,w,h,a,0,tau);g.fill()
 }
 function fill(g,x,y,w,h,c,r=0){
  g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()
 }
 function stroke(g,pts,w,c){
  g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round'
  g.beginPath();for(let [x,y] of pts)g.lineTo(x,y);g.stroke()
 }
 sign(p,middle,4.49,north+.145,1.073,1.713,'#e9efe9',(g,t)=>{
  const navy='#1d3346',gold='#e4a44f',brown='#9c5945'
  for(let i=0;i<10;i++)
   fill(g,i*.11,0,.111,1.377,pick(['#739283','#6e8a84','#5e7a77','#516767']))
  for(let i=0;i<3;i++)fill(g,i*.413+.11,0,.043,1.2,'#415854')
  fill(g,0,1.01,1.09,.423,'#bac9b7')
  // Chair with two small casters and a bent footrest.
  for(const x of [.162,.424]){
   ellipse(g,x,1.274,.067,.075,'#2b3332')
   ellipse(g,x,1.274,.047,.057,'#c3c9b6')
   stroke(g,[[x,1.273],[x+.015,.966]],.021,'#35454a')
  }
  stroke(g,[[.066,.586],[.095,1.223],[.455,1.217],[.481,1.163]],.027,'#2a3736')
  fill(g,.091,.719,.403,.074,'#2f4855',.032)
  stroke(g,[[.143,.7],[.414,.634],[.503,.806],[.558,1.065]],.119,'#b68b68')
  stroke(g,[[.129,.647],[.318,.722],[.28,.921],[.213,1.136]],.142,'#8b6248')
  stroke(g,[[.21,1.133],[.289,1.149]],.057,'#44342b')
  ellipse(g,.139,.195,.091,.144,'#382826',-.121)
  ellipse(g,.181,.228,.074,.101,brown)
  fill(g,.131,.279,.068,.102,brown)
  ellipse(g,.117,.393,.132,.168,'#c18565',-.236)
  fill(g,.067,.358,.223,.279,'#be664b',.052)
  for(let i=0;i<4;i++)stroke(g,[[.068,.397+.052*i],[.247,.404+.052*i]],.021,i%2?'#7b4945':'#dd9a68')
  stroke(g,[[.11,.426],[.181,.571],[.321,.487]],.06,brown)
  fill(g,.294,.419,.057,.086,'#ffda99',.009)
  function bubble(x,y,w,h,c,text,side){
   fill(g,x,y,w,h,c,h*.41)
   const a=x+(side<0?.127:.88)*w
   g.beginPath();g.moveTo(a,y+.76*h);g.lineTo(a+.046*side,y+h+.052)
   g.lineTo(a-.088*side,y+h-.015);g.fill()
   for(let j=0;j<2;j++)for(let k=0;k<4;k++)
    fill(g,x+w*(.146+.185*k),y+h*(.36+.219*j),w*range(.088,.166),.007,text)
  }
  bubble(.378,.093,.625,.167,navy,'#b7c8c4',-1)
  bubble(.432,.473,.573,.161,gold,'#ffe0a8',1)
  bubble(.353,.821,.357,.087,navy,'#d9e0d6',-1)
  bubble(.414,1.039,.571,.167,gold,'#fff5db',1)
  fill(g,0,1.362,1.08,.363,'#f5f6f3')
  ellipse(g,.177,1.511,.063,.065,'#d19c47')
  stroke(g,[[.142,1.503],[.176,1.539],[.218,1.479]],.016,'#f8eacf')
  t('CREDIT',.381,1.475,.073,.268,navy)
  t('UNION',.375,1.546,.075,.26,navy)
  for(let j=0;j<6;j++)fill(g,.827,1.408+j*.032,range(.078,.16),.006,'#8c9792')
  fill(g,0,1.686,1.08,.028,navy)
 })
 sign(p,middle,4.51,north-.145,1.11,1.68,'#1c211d',(g,t)=>{
  const shade=g.createLinearGradient(0,0,.88,1.43)
  shade.addColorStop(0,'#42382d');shade.addColorStop(.719,'#1b201a');shade.addColorStop(1,'#141915')
  fill(g,0,0,1.11,1.68,shade)
  t('SUB',.145,.096,.106,.197,'#edaa3b','900')
  t('WAY',.359,.096,.106,.231,'#edeee5','900')
  for(let i=0;i<14;i++){
   const a=.05+i*tau/14,b=a+.068
   g.fillStyle=i%3?'#b57a35':'#d79539';g.beginPath()
   g.moveTo(.78,.399);g.lineTo(.78+.319*Math.cos(a),.399+.326*Math.sin(a))
   g.lineTo(.78+.126*Math.cos(b),.399+.139*Math.sin(b));g.fill()
  }
  ellipse(g,.785,.398,.212,.211,'#d9a046')
  ellipse(g,.78,.411,.152,.141,'#397648',.264)
  t('$',.676,.365,.137,.095,'#ffffdc','900')
  t('4',.819,.409,.276,.199,'#f8f6e4','900')
  ellipse(g,.573,1.172,.459,.043,'#110f0d')
  fill(g,.136,1.002,.829,.155,'#ad642b',.068)
  fill(g,.14,.972,.827,.132,'#cb8a45',.062)
  for(let i=0;i<96;i++)ellipse(g,range(.119,.984),range(.963,1.039),range(.02,.059),range(.013,.046),pick(['#397636','#678939','#85aa46','#305b2c','#95ab53']),r()*pi)
  stroke(g,[[.11,.978],[.257,.948],[.408,.966],[.754,.928],[.968,.957]],.025,'#efe0c0')
  for(let i=0;i<5;i++){
   const x=.547+(i-2)*.166
   ellipse(g,x,.909,.164,.052,'#942e1f')
   ellipse(g,x,.892,.147,.043,'#d65331')
   for(let j=0;j<6;j++)ellipse(g,range(x-.089,x+.089),range(.877,.91),.01,.005,'#ee9b63')
  }
  for(let i=0;i<3;i++){
   const line=Array.from({length:14},(_,j)=>[.091+j*.072,.802+.031*i+.027*Math.sin(j*2.37+i)])
   stroke(g,line,.049,'#903d21');stroke(g,line,.016,'#d08155')
  }
  ellipse(g,.54,.761,.432,.058,'#e39339')
  const bun=g.createLinearGradient(0,.519,0,.746)
  bun.addColorStop(0,'#efbc7e');bun.addColorStop(.55,'#e6a85f');bun.addColorStop(1,'#ca7f32')
  g.fillStyle=bun;g.beginPath();g.ellipse(.543,.746,.396,.208,0,pi,tau);g.fill()
  for(let j=0;j<99;j++){
   const x=range(-.38,.38)
   ellipse(g,.543+x,.746-range(.006,.2)*Math.sqrt(1-(x/.381)**2),.009,.004,pick(['#e7ab62','#f2c582','#c88744']),range(-1,1))
  }
  for(let [i,s] of ['NEW','BLT','SNACKWICH'].entries())
   t(s,[.198,.168,.403][i],1.323+.106*i,.111,[.249,.192,.671][i],'#eff6e7','900')
  fill(g,.077,1.633,.615,.007,'#757971')
  const glaze=g.createLinearGradient(0,0,.519,1.593)
  glaze.addColorStop(0,'#13203552');glaze.addColorStop(.35,'#3953454f')
  glaze.addColorStop(.54,'#7c692d28');glaze.addColorStop(1,'#13263344')
  fill(g,0,0,1.11,1.68,glaze)
 },pi)
 function sticker(x,y,z,w,h,angle,j){
  sign(p,x,y,z,w,h,j===0?'#e8c057':j===1?'#293e67':'#eae8e3',(g,t)=>{
   if(j===1){
    fill(g,.011,.01,w-.022,.038,'#df9f47')
    ellipse(g,.032,.033,.017,.017,'#c63731')
    for(let i=0;i<4;i++)fill(g,.018,.06+i*.021,i===3?.072:w-.032,.011,'#e2e9eb')
    fill(g,.013,h-.053,w-.026,.026,'#59789c')
   }else{
    const a=j?w*.5:w*.79,b=j?.048:.073
    ellipse(g,a,b,w*.094,w*.109,j?'#212124':'#853c35')
    for(let i=0;i<5;i++)fill(g,.013,(j?.086:.028)+i*.014,j?w-.026:w*.43,.006,'#464340')
    fill(g,w*.742,h-.033,.022,.019,'#737570')
   }
  },angle)
 }
 sticker(rear-.008,4.968,266.446,.204,.143,-pi*.5,0)
 sticker(rear-.008,4.789,267.025,.207,.265,-pi*.5,1)
 sticker(rear-.008,4.806,267.57,.211,.269,-pi*.5,2)
 for(const z of [267.025,267.57])box(p,rear+.008,4.797,z,.002,.267,.209,0xd9dadd)
 sticker(164.089,4.984,south-.008,.201,.149,pi,0)
 seed=save
}
