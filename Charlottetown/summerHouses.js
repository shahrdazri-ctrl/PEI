// Street View source: Mint dormer (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=D4fMqAKYd3Y_7lkqSuDgwQ&heading=335&pitch=5&fov=98.48
// The first house on this side is a long narrow bungalow, set well
// back to make room for two parking accesses.
{
 const f=frontage(p,-83.996,-10.733,4.856,13.434,4.142,1.076,0xb99a7e,false,0x615c54,.883)
 box(f,0,.433,-6.709,4.913,.889,13.51,0x818e95,'cement')
 for(let x of [-1.272,1.192])pane(f,x,3.061,0,.809,1.113,1,0xe5e5db)
 pane(f,-1.223,.476,.039,.768,.563)
 gableVent(f,.012,4.599,.409)
 for(let s of [-1,1])drain(f,2.473*s,4.148)
 powerMeter(f,-2.154,1.881,4.794)
 let wall=cheek(f,1,4.856,13.434,4.142,[[-4.763,2.655,.663,1.233],[.496,3.147,2.076,.931],[2.918,2.971,.552,1.033],[5.388,3.171,.944,1.041]])
 box(wall,-3.121,1.364,.048,1.939,2.363,.128,0xf1f1ec)
 entryGlass(wall,-3.452,.198,.117,0xd4d6cd)
 pane(wall,-2.774,1.657,.192,.341,1.273)
 for(let x of [-1.449,1.023])pane(wall,x,.426,.042,.803,.46)
 heatPump(wall,-.537,.301)
 cheek(f,-1,4.856,13.434,4.142,[[.481,.471,1.236,.567]])
 let marker=group(-85.842,0,-7.119,.029,p)
 post(marker,0,.872,0,.066,1.715,white)
 decal(marker,0,1.642,.083,.317,.228,'27','#405344')
 container(p,-82.653,-8.671,0x425138);container(p,-83.209,-8.404,0x37393a)
 // Gravel yard with parallel trailers at the back
 apronLot(p,-100.081,-86.889,-32.429,-5.369,0xd5b499,'washed',.029)
 for(let k=0;k<18;k++){
  let x=range(-99.431,-87.827),z=range(-31.084,-7.316)
  patch(p,x,z,range(.191,.871),range(.489,2.162),pick([0xdfb595,0xc7ad97,0xbc9d80]),'washed',.0321+k*.0001)
 }
 fence(p,-86.944,-14.834,-86.924,-31.119,1.174,0x8b7866)
 fence(p,-86.935,-31.173,-101.061,-31.598,1.908,0x928977)
 park(p,-89.796,-21.435,-.113,0x912d30,0)
 for(let i=0;i<2;i++){
  let r=group(-93.235+i*3.003,0,-24.324,i?-.132:-.035,p)
  box(r,0,1.841,-2.713,2.519,2.611,5.392,0xc9c8c4,'tin')
  box(r,0,3.189,-2.706,2.576,.086,5.498,0xbdbbb7)
  for(let s of [-1,1]){
   box(r,s*.618,1.835,.038,1.196,2.464,.088,0xc5c5c1)
   post(r,s*.233,1.834,.104,.033,2.519,0x736f69)
   box(r,s*1.216,.364,-.357,.124,.692,.117,iron)
   for(let z of [-3.523,-4.524]){
    post(r,s*1.051,.472,z,.437,.331,0x191b1e).rotation.z=pi*.5
    post(r,s*1.24,.465,z,.224,.114,0x8d8e8d).rotation.z=pi*.5
   }
  }
 }
 for(let z of [-11.958,-9.481,-12.544,-16.768])plant(p,-86.493,z,.233,.413,0x566126)
}
{
 // 23, pale mint clapboard. A short, forward-facing gable sits on the
 // long slate roof. Four dark oval lights in the white storm door.
 const w=9.247,d=7.608,h=4.596,c=0xd8e4c3
 let q=frontage(p,-104.755,-6.967,w,d,h,2.807,c,true,0x605e65,.374)
 for(let x of [-2.942,1.856])pane(q,x,2.388,.002,.728,1.345)
 let l=cheek(q,1,w,d,h,[[-1.865,2.057,.802,1.432],[1.131,2.079,.821,1.446],[-1.159,5.402,.712,1.175],[1.092,5.403,.718,1.17]])
 let u=cheek(q,-1,w,d,h,[[1.225,2.066,.738,1.392],[-1.056,5.376,.71,1.213],[1.112,5.383,.727,1.171]])
 for(let x of [-1.27,1.77])box(u,x,1.117,.083,.022,2.292,.03,0xb2b6a9)
 post(u,-2.791,3.289,.262,.406,.107,0xb4b5ba).rotation.x=1.374
 beam(u,[-2.795,3.294,.157],[-2.778,3.165,.691],.024,iron)
 const dorm=group(.071,4.913,-.537,0,q)
 box(dorm,0,.829,-.841,1.585,1.73,1.704,c,'side')
 gable(dorm,1.624,2.289,1.691,.629,c,0x626064)
 pane(dorm,0,.812,0,.679,1.265)
 for(let s of [-1,1])box(dorm,.769*s,.791,.047,.089,1.552,.08,white)
 for(let x of [-4.558,4.609])drain(q,x,4.47)
 chimneypot(q,2.819,7.861,-3.735,.453,1.59)
 // Side shed visible over the gravel
 box(q,.333,1.342,-8.132,8.501,2.513,1.531,0xd3debf,'side')
 box(q,.337,2.684,-8.146,8.821,.163,2.136,0x73716a,'roof').rotation.x=-.151
 pane(group(4.603,0,-8.178,pi/2,q),0,1.862,.011,.599,.568)
 let entry=.021
 door(q,entry,.791,.028,0xf6f2e9)
 box(q,entry,2.329,.161,.763,.85,.042,0xe8e7dc)
 for(let k=0;k<4;k++){
  let a=k*pi*.5
  const grp=group(entry+.24*Math.sin(a),2.326+.233*Math.cos(a),.192,-.007,q)
  grp.rotation.z=-a
  const disk=post(grp,0,0,0,.148,.031,0x333937)
  disk.rotation.x=pi*.5;disk.scale.x=.103
 }
 box(q,entry,1.445,.191,.656,.641,.034,0x62635b,'glass')
 box(q,.742,2.033,.116,.485,.24,.166,white)
 wallLantern(q,.724,2.739,.088)
 decal(q,.78,2.312,.204,.406,.211,'2 3','#edeae0','#393830')
 powerMeter(q,-1.186,1.908,4.796)
 serviceLine(q,[-3.721,7.539,2.829],[-1.104,4.678,.18],.158,.024)
 box(q,-1.512,.648,.331,4.681,.294,.681,0xb09a83,'wood')
 steps(q,.032,.688,.719,1.683,4,.297,null,0xae9d8a)
 let panel=(x,z,len,h,rot,clr)=>{
  let f=group(x,0,z,rot,q)
  let n=Math.ceil(len/.137)
  for(let k=0;k<n;k++){
   let h1=h+range(-.034,.038)
   box(f,(k+.51)*len/n,h1*.5+.073,0,len/n-.008,h1,.039,clr,'wood')
  }
  for(let y of [.391,1.287])box(f,len*.5,y,-.083,len,.091,.087,0x967358,'wood')
  for(let k=0;k<4;k++)box(f,k*len/3,h*.5,-.084,.104,h+.09,.095,clr)
 }
 panel(-7.329,.989,6.468,1.491,0,0x956041)
 panel(-7.351,-8.282,9.203,1.489,-pi*.5,0x83715f)
 panel(.882,.088,1.135,1.395,-pi*.5,0x8a4e31)
 panel(-.907,.964,.877,1.386,-pi*.5,0x915539)
 plant(q,-5.611,-6.509,2.997,8.423,0x756e39)
 for(let j=0;j<16;j++)plant(q,-7.194+j*.39,1.251,.255,range(.218,.531),0x6f7a39)
 hydrant(p,-112.577,-5.741)
 apronLot(p,-116.991,-113.105,-21.328,-5.178,0xa69c94,'washed',.022)
 park(p,-115.042,-8.94,-.027,0xabaeae,4)
}
{
 // White clapboard gable with enclosed porch, blue flower boxes and
 // a contrasting green storm door on the right hand side.
 const w=7.019,d=10.339,t=0xf0efeb,cream=0xdbc398,weathered=0x8a7665
 const f=frontage(p,-120.912,-8.271,w,d,5.633,4.174,t,false,cream,.394,'tin')
 for(let x of [-1.251,1.251])finWindow(f,x,5.614,.724,1.582,weathered)
 finWindow(f,0,7.643,.476,.856,weathered)
 chimneypot(f,.11,9.649,-6.561,.522,2.103)
 cheek(f,-1,w,d,5.638,[[1.319,2.938,.773,.646],[-3.348,2.316,.596,1.731],[-3.438,.51,.667,.283]])
 cheek(f,1,w,d,5.638,[[-3.706,2.68,.546,.557]])
 let q=group(.008,0,1.414,0,f)
 walls(q,6.335,1.475,3.937,0xeae9e4,.387)
 porchRoof(f,.023,4.009,6.818,1.786,.671,0xedd6a6)
 for(let x of [-3.122,3.144])drain(q,x,3.817)
 for(let i=0;i<4;i++){
  let x=-2.302+i*1.198
  pane(q,x,2.539,.024,1.037,1.281,1,white,false)
  drape(q,x,2.519,1.088,1.361,.091,0x884d34,.34)
  for(let j=-2;j<3;j++)box(q,x+j*.219,2.546,.222,.018,1.344,.019,0xdacfc2)
  for(let j of [-1,0,1])box(q,x,2.564+.329*j,.222,1.097,.022,.024,0xebe5d3)
  box(q,x,1.579,.246,1.026,.188,.282,0x385892)
  box(q,x,1.678,.251,1.084,.056,.331,0x2f4b73)
  floweringBorder(q,[[x-.451,.277],[x+.451,.277]],1.691,.173,0x64733e,[0xd5a939,0xf3cf72,0xd6dcba])
 }
 for(let s of [-1,1]){
  const g=group(3.169*s,0,-.738,s*pi*.5,q)
  pane(g,0,2.499,0,1.191,1.29,2,white,true)
  box(g,0,1.553,.219,1.013,.218,.273,0x2e5389)
  floweringBorder(g,[[-.481,.221],[.481,.221]],1.673,.283,0x587641,[0xd7cb4b,0xe67e42])
 }
 door(q,2.477,1.186,.067,0x578438,true)
 for(let x of [2.192,2.381,2.572,2.76])box(q,x,1.567,.182,.018,.516,.022,0x476735)
 steps(q,2.473,.16,1.192,1.392,6,.212,0x8b8979)
 for(let k=0;k<15;k++){
  let a=-3.467+.347*k
  plant(q,a,range(.338,1.267),range(.136,.491),range(.272,1.16),pick([0x576231,0x656729,0x708037,0x4c672a]))
 }
 let petals=[0xdeb344,0xe6a951,0xe9d9a2,0xe2b179,0xab7654]
 for(let z of [.396,.753,1.144])floweringBorder(q,[[-4.516,z],[-3.369,z+.084],[.113,z],[1.665,z+.068]],.045,.727,0x4f692c,petals)
 floweringBorder(q,[[-3.317,-4.739],[-3.701,-1.776],[-3.523,.313]],.045,.831,0x445e2e,petals)
 apronLot(p,-129.377,-125.139,-19.721,-5.412,0xc3b09b,'washed',.0221)
 park(p,-127.736,-9.945,pi-.112,0xa82330,0)
 container(p,-130.067,-6.332,0x405b3a)
 container(p,-130.827,-6.425,0x2c3635)
 plant(p,-130.131,-9.714,1.143,2.615,0x507434)
 plant(p,-129.295,-15.267,2.266,5.772,0x6c8140)
 plant(p,-116.322,-19.913,3.739,8.827,0x687239)
}
