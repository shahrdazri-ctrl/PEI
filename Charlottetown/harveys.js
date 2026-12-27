// Street View source: Harvey’s & Swiss Chalet (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=7TYDNAXyprFH7_2fyJuFMQ&heading=245&pitch=1&fov=66.87
// A single shared restaurant. The three parts of the facade have independent
// setbacks. The stone gable steps back almost three metres from the brick end.
{
 const stone=0xc99866,sand=0xe1c08a,silver=0xb1ac9f,ink=0x333332,claret=0x9a2c3d
 const x1=-104.625,x2=-78.47,w=x2-x1
 const q=group(-100.08,0,-29.14,0,p)
 const y=5.91
 box(q,0,y*.5,-1.679,9.09,y,3.358,0xd2a46c,'redBlock')
 box(q,0,.147,.038,9.177,.292,.276,0x827568,'cement')
 // Three-part glazed front below a black ribbed canopy.
 arcade(q,-.008,.042,5.746,5,[],{base:.367,high:2.956,head:1.334,trim:0xbdbab0,transom:0x344045})
 box(q,0,4.744,.078,5.944,2.414,.118,0x243038,'tin')
 box(q,0,5.947,.062,9.277,.187,.283,0x615a4f)
 box(q,0,5.738,.076,9.227,.094,.204,0xd4b590)
 slopeAwning(q,0,4.622,.133,5.961,1.455,.986,0x1f2428,.272)
 for(let x of [-3.624,3.624])wallLantern(q,x,2.908,.049)
 channelLetters(q,0,5.191,.234,8.392,1.052,'HARVEY’S','#eb6a3d','900',6)
 // The orange, ribbed volume carries over the double-door lobby.
 let lobby=group(-93.59,0,-30.57,0,p)
 box(lobby,.15,5.728,-.805,6.494,2.729,2.21,0xb77f50,'tin')
 box(lobby,.049,6.988,-.866,6.818,.144,2.419,0x885d44)
 box(lobby,.031,4.324,-.79,6.713,.095,2.671,0xb3a698)
 for(let j=0;j<18;j++)box(lobby,-2.747+.342*j,5.678,.342,.039,2.491,.113,0xa46b45)
 let frame=group(.582,0,-.113,0,lobby)
 arcade(frame,0,.034,4.789,5,[1,2],{base:.124,high:4.287,head:2.13,trim:silver,transom:0x304049})
 for(let v of [1.106,2.886,3.639])box(frame,0,v,.179,4.771,.054,.127,silver)
 for(let k of [-1,1])box(frame,k*2.384,2.248,-.336,.159,4.233,.842,0xb4946e,'redBlock')
 notice(frame,-1.124,1.713,.287,.521,.275,'OPEN','#333638','#e2e2cc')
 // Short return behind the high entrance, with a second pair of doors.
 const link=group(-89.062,0,-32.227,0,p)
 box(link,0,3.959,-.161,2.473,1.146,.437,0xa6a095,'tin')
 box(link,0,1.793,-.307,2.443,3.494,.58,sand,'redBlock')
 arcade(link,.064,.016,2.211,2,[0,1],{base:.123,high:2.856,head:2.117,trim:0xc5bab0})
 metalSoffit(link,0,3.442,.128,2.521,0x7e7870,.508)
 // Shallow steps, return walls and a crossing strip at the shared doors.
 apronLot(p,-104.94,-95.481,-29.351,-27.882,0xcab6a4,'cement',.095)
 apronLot(p,-95.679,-89.956,-30.649,-28.746,0xbfae9e,'cement',.096)
 apronLot(p,-90.507,-77.656,-32.624,-30.471,0xd6c4b2,'cement',.117)
 box(p,-89.886,.093,-29.564,.196,.126,1.612,0xb8ad9e,'cement')
 for(let a=0;a<4;a++)patch(p,-94.746+1.261*a,-28.392,.591,.997,0xc5a65c,'plain',.053)
 // Silver roof with a projecting chimney and a lower stone gable.
 let f=group(-83.18,0,-32.31,0,p)
 box(f,0,1.974,-.19,9.42,3.953,.43,sand,'redBlock')
 pediment(f,0,3.872,.159,9.552,2.882,3.514,0xe3dacc,0xafaa9e,0xb3b5b6,'plain',.193,'tin')
 box(f,0,6.675,-.254,1.114,1.097,1.058,0xded9c6)
 box(f,0,7.242,-.247,1.414,.183,1.262,0xbcb4a6)
 box(f,0,3.874,.119,9.438,.071,.293,0xa7a199)
 for(let i of [-1,0,1]){
  let x=i*2.772
  if(!i)arcade(f,x,.067,1.926,2,[0,1],{base:.141,high:2.957,head:2.164,trim:0xc5c4bf})
  else{
   arcade(f,x,.076,1.439,2,[],{base:1.007,high:2.863,head:.901,trim:0x9a9284})
   box(f,x,1.076,.192,1.501,.122,.372,0xb8a488)
   wallLantern(f,i*1.467,3.241,.097)
  }
  slopeAwning(f,x,4.128,.133,i?1.674:2.007,.869,.717,claret,.107,false)
 }
 channelLetters(f,0,5.721,.342,2.233,.688,'SWISS','#a32f2e','900',9)
 channelLetters(f,0,4.965,.345,3.316,.833,'CHALET','#a42c2b','900',6)
 channelLetters(f,0,4.344,.336,3.176,.178,'ROTISSERIE & GRILL','#3a302d','900',7)
 for(let x of [-2.154,1.561]){
  let m=group(x,0,1.027,.168,f)
  post(m,0,1.069,0,.037,1.892,iron)
  post(m,0,.16,0,.194,.139,0x494543)
  box(m,0,1.359,.056,.548,1.346,.086,0x98332d)
  decal(m,0,1.798,.108,.476,.276,'PICK UP','#a6302c')
  for(let j=0;j<5;j++)box(m,0,1.471-j*.134,.114,.433,.048,.022,0xe7c38b)
 }
 {
  let crate=group(3.074,0,1.022,0,f)
  box(crate,0,.549,.017,1.682,.876,.634,0xb7b6a9,'tin')
  for(let x of [-.831,.831])box(crate,x,.536,0,.068,1.172,.653,iron)
  box(crate,0,1.096,0,1.737,.104,.682,0x474742)
 }
 // Summer faces the long side of the Swiss Chalet dining room. The second
 // lettered gable spans the three middle windows, with two plain end bays.
 const rear=-50.204,depth=-32.406-rear,xc=(x1+x2)/2,zc=rear+depth*.5
 box(p,xc,1.836,zc,w,3.669,depth,0xd6ac79,'redBlock')
 box(p,xc,.173,zc,w+.08,.357,depth+.057,0x958776,'cement')
 box(p,-96.268,4.604,zc,16.712,2.37,depth,0xd5ac78,'redBlock')
 box(p,-96.268,5.85,zc,16.824,.134,depth+.089,0x8b8277)
 box(p,-96.268,5.944,zc,16.603,.046,depth-.112,0x6a6660,'roof')
 box(p,-93.006,2.172,-31.639,5.238,4.336,1.943,0xd4aa76,'redBlock')
 box(p,-91.592,4.393,-33.451,7.092,.246,1.999,0xab9588)
 for(let [x,z,r] of [[-97.021,-39.812,1.47],[-92.562,-45.181,1.413],[-100.33,-35.771,1.173]])roofPack(p,x,5.992,z,r,.784,1.04*r)
 const dining=group(x2,0,zc,pi*.5,p)
 const slate=0x9a9b9d
 for(let s of [-1,1]){
  const incline=group(s*2.355,5.142,-depth*.5,0,f)
  incline.rotation.z=-s*Math.atan2(3.068,4.71)
  box(incline,0,0,.061,5.771,.159,depth+.406,0xa5a7a7,'tin')
  for(let j=0;j<=61;j++)box(incline,0,.084,depth*.5+.204-j*.298,5.744,.028,.019,0x777d7e)
 }
 box(dining,0,3.443,.05,depth+.381,.518,.481,slate)
 pediment(dining,.023,3.49,.297,9.936,2.919,5.253,0xe4d3bd,0xb7b5ac,0xb7b9bb,'plain',.229,'tin')
 // Small pieces of flash trim run down each valley to the gutter.
 for(let s of [-1,1]){
  beam(dining,[s*5.117,3.595,.37],[s*2.753,5.08,-2.251],.055,slate)
  box(dining,s*7.917,1.789,.209,.106,3.347,.094,0xbabcb4)
  beam(dining,[s*7.917,.319,.214],[s*7.917,.105,.368],.061,silver)
 }
 box(dining,0,3.138,.088,9.906,.419,.176,0xd4a978,'redBlock')
 channelLetters(dining,.063,5.092,.372,2.091,.736,'SWISS','#b52e34','900',10)
 channelLetters(dining,.041,4.343,.378,3.095,.848,'CHALET','#af2c31','900',6)
 channelLetters(dining,.053,3.771,.408,2.963,.181,'ROTISSERIE & GRILL','#342b2a','900',7)
 for(let [x,w] of [[-6.708,1.918],[-3.755,1.926],[.033,3.863],[3.831,1.86],[6.91,1.933]]){
  const isDoor=x>6
  if(isDoor){
   arcade(dining,x-.497,.059,.962,1,[0],{base:.186,high:2.762,head:2.486,trim:0xaba396})
   notice(dining,x+.497,2.366,.28,.614,.308,'NOW OPEN','#394743','#d9d5ca')
  }
  let u=isDoor?x+.479:x
  if(isDoor)w*=.488
  arcade(dining,u,.043,w,w>2.7?2:1,[],{base:.766,high:2.884,head:1.013,trim:0xa39a8e,tint:0x292b2b,transom:0x32373b})
  box(dining,u,.597,.104,w+.009,.477,.209,0xcac0ab)
  box(dining,u,.822,.201,w+.057,.074,.093,0xd1c9be)
  if(Math.abs(x)<5)slopeAwning(dining,x,3.631,.258,w+.23,.844,.814,0xaf3e46,.121,false)
 }
 for(let a of [-5.204,-2.304,2.443,5.313])wallLantern(dining,a,2.04,.086)
 // The planted bed has a meandering edge under the windows.
 apronLot(p,-78.647,-75.487,-50.187,-32.364,0x9da564,'grass',.113)
 let pt=i=>[-8.867+i*.552,.144,1.568+.263*Math.sin(i*.719)+.189*Math.sin(i*.403)]
 for(let i=0;i<32;i++)face(dining,[pt(i),pt(i+1),[pt(i+1)[0],.139,-.036],[pt(i)[0],.139,-.036]],0x463828,'lot')
 for(let [x,z,r,h,c] of [[-8.01,1.043,.6,.768,0x879344],[-6.435,.702,.849,.524,0x43562f],[-5.261,.829,.611,1.95,0x3b5424],[-3.772,.658,.572,.621,0x475c2e],[.517,.784,.764,.659,0x4f622d],[1.566,.411,.656,.845,0x87906b],[2.764,.644,.916,.76,0x536133],[4.948,.723,.851,.728,0x405127]])plant(dining,x,z,r,h,c)
 for(let [u,z,tall] of [[-8.299,1.512,.549],[-2.34,.712,1.542],[-1.46,.669,1.597],[-.718,.793,1.334],[5.613,1.191,.543],[4.788,1.486,.454],[6.252,.988,.441]]){
  for(let k=0;k<80;k++){
   let a=r()*tau,xx=u+range(-.257,.251),zz=z+range(-.188,.177),h=range(.326,1)*tall,dx=Math.sin(a),dz=Math.cos(a)
   let c=pick(tall>1?[0xac8249,0xc09350,0x926730,0x86713c]:[0x797d32,0x979737,0xa68b40])
   face(dining,[[xx-.012*dz,.119,zz+.027*dx],[xx+.013*dz,.117,zz-.031*dx],[xx+dx*.167,.193+h*.872,zz+dz*.169],[xx+.31*dx,.089+h,zz+.31*dz]],c)
  }
 }
 // Rear elevation faces the drive-through lane, not University.
 const back=group(-83.18,0,rear,pi,p)
 pediment(back,0,3.522,.144,9.551,3.174,1.753,0xd7c7ad,0xa3a29a,0xb7b9bb,'plain',.167,'tin')
 box(back,0,6.728,-.244,1.205,1.11,1.14,0xdbc8a9)
 box(back,0,7.289,-.244,1.368,.127,1.386,0xaa9c88)
 for(let s of [-1,0,1]){
  arcade(back,s*2.744,.036,1.799,1,[],{base:1.069,high:2.873,head:.953,trim:0xafa598})
  box(back,s*2.744,.706,.057,1.834,.727,.109,0xc3b49b)
 }
 for(let [txt,h,wide,tall] of [['SWISS',5.371,2.233,.834],['CHALET',4.621,3.286,1.026],['ROTISSERIE & GRILL',3.983,3.251,.24]])channelLetters(back,0,h,.24,wide,tall,txt,wide>3.2&&h<4?'#372e2c':'#a52e39','900',5)
 for(let x of [4.803,5.571,7.461]){
  box(back,x,1.782,.163,.675,1.652,.368,x>6?0x8b8276:0xd9a448)
  beam(back,[x,.162,.21],[x,1.07,.21],.025,0x8a857d)
 }
 arcade(back,17.615,.039,1.986,2,[],{base:.851,high:2.658,head:1.75,trim:ink})
 box(back,17.624,.903,.133,2.131,.092,.431,silver)
 wallLantern(back,17.55,3.181,.012)
}
