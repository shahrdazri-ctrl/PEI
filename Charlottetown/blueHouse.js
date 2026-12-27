// Street View source: 26 Maloney Drive (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=S6IwPFGIbs2PrCUTnpzXqw&heading=315&pitch=-1&fov=93.01
// The façade, ridge, porch, bin and service drop are tied to the
// multiple views in measurements/blue.json. True dimensions remain estimates.
const blue=0xbfd8ed, porch=0x8d8175
const blueCottage=home(127.305,15.103,1,.009)
blueCottage.position.y=.726
{
 const p=blueCottage,ww=7.37,d=9.38,h=3.087,trim=0xebe9e1,whiteDoor=0xe5dfca
 walls(p,ww,d,h,blue,.338)
 box(p,0,-.369,-d*.5,ww,.762,d,0xa99c8a)
 // The rear of the roof pitches gently in the same direction as the front.
 // The first vertical section is the rear wall above the ground floor.
 let side=group(-ww*.5,0,-d*.5,-pi/2,p)
 const slopes=[[-d*.5,0],[-d*.5,3.884],[-2.30,3.64],[d*.5,0]]
 gable(side,d,ww,h,3.884,blue,0xd2d9e1,slopes)
 // Attic louvres, corner boards, sill, soffit and eavestrough
 for(let a of [-1,1]){
  let q=group(a*ww*.5,0,-d*.5,pi*.5*a,p)
  let xx=a*1.64
  box(q,xx,5.348,.048,.51,.402,.132,trim)
  box(q,xx,5.348,.117,.399,.326,.064,0x2b3030)
  for(let i=0;i<6;i++)box(q,xx,5.22+.052*i,.151,.391,.026,.048,0x645f56).rotation.x=.32
  for(let [xx,yy] of [[-d*.5*a,3.05],[d*.5*a,6.95]])box(q,xx,yy*.5,.026,.108,yy,.07,trim)
  box(q,0,.373,.03,d,.052,.085,trim)
  for(let i=1;i<slopes.length;i++){
   if(i===1)continue
   const [x,y]=slopes[i-1],[x1,y1]=slopes[i]
   const run=(x1-x)*-a,len=Math.hypot(y1-y,x1-x)
   const edge=group(-(x+x1)*.5*a,h+(y+y1)*.5,.133,0,q)
   edge.rotation.z=Math.atan2(y1-y,run)
   box(edge,0,-.062,0,len+.09,.062,.306,trim)
   box(edge,0,.154,.19,len+.16,.026,.094,0x4f5151)
  }
 }
 box(p,0,3.037,.192,7.94,.104,.38,trim)
 box(p,0,3.13,.359,7.99,.092,.16,0xe2ded6)
 box(p,0,3.199,.382,8.01,.025,.172,0xe5e1d7)
 box(p,0,3.055,.383,7.97,.034,.122,0xc3bca9)
 for(let x=-3.56;x<3.71;x+=.724)box(p,x,3.128,.386,.027,.152,.15,0xd0cdbd)
 beam(p,[3.49,3.055,.356],[3.49,2.693,.125],.052,trim)
 box(p,3.49,1.492,.113,.086,2.476,.103,trim)
 for(let y of [.48,2.45])box(p,3.49,y,.113,.122,.038,.121,0xe1ded5)
 beam(p,[3.49,.283,.111],[3.49,.19,.32],.057,trim)
 box(p,3.49,.2,.646,.096,.08,.699,trim)
 // Double-hung windows with separate sash, screen, meeting rail and sill.
 function sash(o,x,y,w=1,ht=1.61,vertical=true){
  box(o,x,y,.024,w+.16,ht+.14,.085,trim)
  box(o,x,y,.079,w,ht,.037,0x596064)
  for(let i of [-1,1]){
   box(o,x+.5*i*(w-.064),y,.111,.062,ht,.048,trim)
   box(o,x,y+.5*i*(ht-.075),.108,w,.068,.05,trim)
   box(o,x,y+i*ht*.233,.113,w-.13,ht*.466-.072,.02,i===1?0x344249:0x484948,'glass')
   if(i===1)for(let q=1;q<=7;q++)box(o,x,y+(ht*.44-.015*q),.126,w-.147,.008,.017,0x7c837e)
  }
  box(o,x,y,.135,w-.084,.04,.041,trim)
  box(o,x,y-ht*.5-.056,.085,w+.204,.031,.221,trim)
  box(o,x,y+ht*.5+.078,.057,w+.193,.025,.14,0xf1e8de)
 }
 sash(p,-2.188,2.046,.77,1.496)
 sash(p,2.038,2.05,.805,1.492)
 // Screen door, recessed panels, brass hardware, light and mailbox.
 const doorX=-.017
 box(p,doorX,1.696,.054,1.07,2.204,.131,trim)
 box(p,doorX,1.687,.126,.887,2.059,.079,0x514c44)
 box(p,doorX,1.687,.169,.843,2.026,.03,whiteDoor)
 for(let j=0;j<2;j++){
  box(p,doorX,1.941+j*.413,.192,.59,.392,.019,0x2b3034,'glass')
  box(p,doorX,1.738+j*.414,.207,.616,.025,.026,0xede6d8)
 }
 for(let i of [-1,1]){
  box(p,doorX+i*.164,1.098,.192,.283,.536,.014,0xd4cdbb)
  box(p,doorX+i*.164,1.098,.201,.237,.481,.012,0xece5d7)
 }
 for(let y of [1.49,1.61]){
  post(p,.347,y,.226,.044,.073,0x8c7649).rotation.x=pi*.5
  post(p,.347,y,.25,.03,.043,0x665431).rotation.x=pi*.5
 }
 box(p,-.86,2.142,.113,.334,.152,.137,0x9caeb6)
 box(p,-.86,2.226,.132,.389,.046,.197,0x718187)
 for(let i of [-1,1])beam(p,[-.86+.128*i,2.104,.1],[-.86+.128*i,2.005,.146],.014,0x59533f)
 label(p,-.787,2.16,.185,.146,.086,'26','#a9bac7','#36424a')
 box(p,-.804,2.658,.111,.118,.136,.162,0x474641)
 post(p,-.804,2.61,.214,.079,.124,0xd4bf8d,'lamp')
 post(p,-.804,2.688,.214,.092,.047,0x433826)
 luminaire(p,-.804,2.578,.451,true)
 for(let x of [3.042,3.192]){
  post(p,x,.813,.075,.037,.37,iron)
  post(p,x,.638,.08,.056,.046,0x242526)
 }
 // Open steps with separate weathered boards and square posts.
 const treads=[0x8b7c6c,0x897a67,0x948576,0x867967,0x817564,0x928475,0x837566]
 let w=2.704,cx=-.402
 for(let i=0;i<10;i++){
  box(p,cx,.596,.073+.143*i,w,.055,.136,treads[i%7],'wood')
 }
 for(let k=0;k<2;k++){
  const height=.534-k*.162,z=1.405+.274*k
  box(p,cx,height-.073,z,w-.056,.15,.045,treads[k*4],'wood')
  for(let l=0;l<2;l++)box(p,cx,height-.136,z+.076+.139*l,w+.019,.046,.135,treads[l+3],'wood')
 }
 for(let a of [-1,1]){
  const u=cx+a*(w*.5-.06)
  box(p,u,.526,.649,.118,.134,1.476,treads[4],'wood')
  for(let z of [.116,1.408]){
   box(p,u,.933,z,.102,1.178,.105,treads[0],'wood')
   box(p,u,1.536,z,.118,.056,.122,treads[4],'wood')
   post(p,u,1.592,z,.038,.064,0x5e5546)
   post(p,u,1.634,z,.065,.026,0x554f46)
  }
  for(let j=1;j<9;j++)box(p,u,1.068,.12+j*.142,.048,.69,.049,treads[(j+2)%7],"wood")
  for(let y of [.703,1.411])box(p,u,y,.713,.081,.09,1.383,treads[2],'wood')
  box(p,u,1.473,.708,.133,.038,1.437,treads[5],'wood')
 }
 box(p,-.084,.643,.548,1.19,.029,.686,0x393c3d)
 for(let x of [-3.441,-1.55,1.21,3.3])box(p,x,.304,.057,.12,.187,.075,stone)
 // Snow pusher leaning against the siding.
 const shovel=group(-3.052,.298,.287,.029,p)
 shovel.rotation.x=-.225
 for(let i=0;i<5;i++)box(shovel,0,.049+.068*i,.058-.044*i,.407,.081,.043,0xf0a523).rotation.x=-.29
 for(let x of [-.148,-.055,.055,.147])beam(shovel,[x,.071,.119],[x*.584,.324,-.049],.011,0xe38010)
 for(let i of [-1,1]){
  beam(shovel,[i*.071,.26,-.035],[i*.113,1.189,-.056],.015,0x2b2b26)
  beam(shovel,[i*.113,1.18,-.056],[i*.082,1.24,-.067],.015,iron)
 }
 beam(shovel,[-.084,1.24,-.067],[.084,1.24,-.067],.023,0x1c2024)
 beam(shovel,[-.084,1.229,-.066],[.078,1.228,-.066],.018,0x222523)
 box(shovel,0,.059,.118,.427,.028,.038,0xb6721d)
 // Chimney penetrates roof plane. Separate flashing, brick courses and cap.
 let chimneyBase=group(.474,4.585,-3.389,0,p)
 let boot=box(chimneyBase,0,.344,0,.756,.064,.787,0xa7a29b)
 boot.rotation.x=.48
 box(chimneyBase,0,.241,0,.572,.64,.617,0x968e88)
 box(chimneyBase,0,.515,0,.453,.962,.525,0x816156)
 for(let i=0;i<10;i++)for(let j=0;j<2;j++){
  let a=i%2===0
  box(chimneyBase,a?0:.23*(j-.5),.142+i*.096,a?.266*(j-.5):0,a?.472:.222,.087,a?.259:.537,[0xa5513b,0x984836,0xa0513e,0xac533d][(j+i)%4])
 }
 box(chimneyBase,0,1.059,0,.489,.045,.553,0x954934)
 // Side entrance, two windows, utility meter and blue stairs.
 let entry=group(ww*.5,0,-d*.5,pi/2,p)
 sash(entry,-.504,1.96,.776,1.307)
 sash(entry,2.891,1.945,.789,1.312)
 door(entry,.774,.872,.013,0xdee3df,true)
 let col=0x9fc3e8
 box(entry,.874,.755,.67,1.526,.198,1.335,col,'side')
 for(let y of [1.19,1.452])box(entry,.881,y,1.305,1.466,.382,.1,col,'side')
 box(entry,.141,1.316,.69,.089,.864,1.317,col,'side')
 for(let a of [.16,1.62])for(let b of [.06,1.293])box(entry,a,.879,b,.112,1.763,.112,col)
 for(let k=0;k<5;k++){
  let h=.848-.189*k
  box(entry,1.762+k*.276,h-.053,.713,.286,.095,1.203,col)
  box(entry,1.762+k*.276,h-.14,.713,.114,.177,1.14,0x7390af)
 }
 for(let z of [.114,1.303]){
  box(entry,3.045,.251,z,.094,1.238,.091,col)
  beam(entry,[1.576,1.684,z],[3.227,.794,z],.052,col)
  beam(entry,[1.484,.653,z],[3.076,-.28,z],.085,0x779ac3)
 }
 box(entry,3.324,-.303,.693,.641,.118,1.34,0x968b80)
 post(entry,-1.431,2.561,.118,.029,4.467,0x635f56)
 box(entry,-1.431,1.71,.163,.218,.411,.158,0x777d7c)
 post(entry,-1.431,1.818,.274,.091,.147,0xc2beb0).rotation.x=pi*.5

 sash(side,2.097,1.709,.871,.836)
 sash(side,-3.371,1.778,.856,1.38)
}

