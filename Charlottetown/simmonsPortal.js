// Street View source: Carved arch and capitals above the hall doors (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=1vfl4LcaEl0kWjY56IcIbw&heading=23.02&pitch=2.2&fov=25.5
// The stone entrance at the centre of the hall. Seven horizontal
// joints and a heavier square base show under the flared capitals.
// Heights are on the academic block datum, independent of the walk.
{
 const p=simmonsCentre(),stone=0xc6bba9,warm=0xc1b19c,light=0xd4c8b3
 const grime=0x72665c,grey=0x91867b,dark=0x4d4541
 for(const sign of [-1,1]){
  const x=1.371*sign,q=group(x,0,.179,0,p)
  function drum(y,h,r,s,c){
   const stone=new T.CylinderGeometry(s,r,h,28)
   stone.userData.wrapWidth=pi*(s+r)
   part(q,stone,0,y+h/2,0,1,1,1,c,'cement').rotation.y=pi
  }
  box(q,0,4.552,0,.809,.156,.792,0x988976,'cement')
  box(q,0,4.651,0,.788,.063,.764,stone,'cement')
  drum(4.682,.058,.379,.354,0xb2a38e)
  drum(4.74,.047,.354,.342,light)
  drum(4.773,2.843,.301,.286,0x74695e)
  // Slightly tapered drums and two bevels reveal the dark bed joint.
  for(let i=0;i<7;i++){
   const r=.338-.0049*i,y=4.787+i*.397
   drum(y,.021,r-.018,r,grey)
   drum(y+.021,.344,r,r-.003,[0xb3a99d,0xb8afa1,0xb4a99d,0xb6ab9c][(i+(sign===1?2:0))%4])
   drum(y+.365,.024,r-.003,r-.018,stone)
  }
  for(let [y,h,r,s,c] of [
   [7.555,.043,.306,.33,grime],[7.598,.038,.337,.356,light],[7.636,.092,.316,.357,grey],
   [7.728,.05,.356,.367,grime],[7.778,.067,.394,.376,light],
   [7.845,.106,.343,.336,warm],[7.951,.079,.342,.393,stone],[8.03,.041,.394,.368,grey],
   [8.071,.074,.367,.411,light],[8.145,.071,.414,.423,stone]
  ])drum(y,h,r,s,c)
  for(let k=-5;k<=5;k++){
   const a=k*.289,s=Math.sin(a),c=Math.cos(a)
   const t=group(.329*s,7.631,.329*c,a,q)
   part(t,new T.SphereGeometry(1,7,5),0,.062,.019,.034,.097,.045,light,'cement').rotation.x=.42
   beam(t,[-.038,.126,.033],[0,.045,.059],.014,warm)
   beam(t,[.038,.126,.033],[0,.045,.059],.014,stone)
  }
  for(const [y,w,h,d,c] of [[8.236,.831,.079,.83,warm],[8.297,.854,.045,.862,grime],
   [8.361,.91,.077,.899,light],[8.431,.939,.054,.918,grey]]){
   box(q,0,y,0,w,h,d,c,'cement')
  }
  box(p,x,6.447,-.119,.867,3.904,.423,0x94887b,'cement')
  recordParcel(p,x,.182,.762,.77,false,2)
  recordParcel(p,x,-.106,.841,.382,false,2)
 }
 // Segmental arch. The inner stones radiate down to the level
 // lintel. The outer moulding is darkened along its top and edges.
 const rad=2.68,cy=6.89,angle=.857
 const pt=(t,r,d)=>[Math.sin(t)*r,cy+Math.cos(t)*r,d]
 const lip=(t,d)=>[1.464*t,7.773+.015*Math.abs(t),d]
 box(p,0,7.819,.012,2.086,.194,.842,0x796f60,'cement')
 box(p,0,8.103,.102,3.426,.551,.548,grey,'cement')
 for(let j=-6;j<=6;j++){
  const t=(j-.5)/6.5,u=(j+.5)/6.5,d=.461+.018*(j%2)
  const r=2.361,a=angle*(t+.004),b=angle*(u-.004)
  const L=lip(t+.003,d),R=lip(u-.003,d),A=pt(a,r,d),B=pt(b,r,d)
  face(p,[L,R,B,A],[0xbdb5a9,0xc7bdae,0xcac0af,0xbdb3a4][(j+6)%4],'cement')
  face(p,[L,A,pt(a,r,.05),lip(t+.003,.05)],grey,'cement')
  face(p,[R,B,pt(b,r,.05),lip(u-.003,.05)],warm,'cement')
  face(p,[L,lip(t+.003,-.269),lip(u-.003,-.269),R],0x988d7d,'cement')
 }
 for(let [r1,r2,depth,tone] of [[2.351,2.396,.507,grime],[2.396,2.472,.565,0xa39783],
  [2.472,2.525,.533,0x5d564f],[2.525,2.611,.573,grey],[2.611,rad,.612,0x504d48]]){
  for(let j=-17;j<=17;j++){
   const a=angle*(j-.5)/17.5,b=angle*(j+.5)/17.5
   const f=(a,r,z=depth)=>pt(a,r,z)
   face(p,[f(a,r1),f(b,r1),f(b,r2),f(a,r2)],j%5===0?grime:tone,'cement')
   for(let r of [r1,r2])face(p,[f(a,r),f(a,r,.003),f(b,r,.003),f(b,r)],r===r1?grime:tone,'cement')
  }
 }
 // Runoff under the stones. Short, broken streaks are most
 // visible on the shoulders of the arch.
 for(let i=-21;i<=21;i++){
  const t=.0384*i,h=.042+.167*(.5+.5*Math.sin(i*45.91))
  const a=pt(t,2.35,.486),b=pt(t+.017,2.35,.486)
  face(p,[a,b,[b[0]-.009,b[1]-h,.486],[a[0]+.004,a[1]-h*.62,.486]],
   i%3?0xa59a87:0x8f857a,'cement')
 }
 // Relief below the crown. Two round bosses and short flutes
 // frame a shallow fan. Fine lettering is unresolved in every view.
 for(let s of [-1,1]){
  for(let [z,r,d,c] of [[.49,.123,.059,grey],[.541,.105,.055,grime],[.577,.067,.069,stone]])
   part(p,new T.CylinderGeometry(r,r,d,20),s*.302,8.97,z,1,1,1,c,'cement').rotation.x=pi/2
  for(let i=0;i<3;i++)beam(p,[s*(.129+i*.056),8.364,.465],[s*(.172+i*.062),8.847-i*.045,.467],.024,warm)
  for(let i=0;i<3;i++)beam(p,[s*(.16+i*.179),7.814,.464],[s*(.181+i*.202),8.15,.469],.042,stone)
 }
 for(let j=-5;j<=5;j++){
  const y=8.351-.0052*j*j
  box(p,j*.074,y,.504,.066,.109,.053,j%2?grime:0x6d6053,'cement').rotation.z=-.139*j
  for(let [h,d] of [[-.098,.516],[.086,.521]])
   box(p,j*.074,y+h,d,.083,.038,.045,0xa69b8c,'cement').rotation.z=-.139*j
 }
 box(p,0,7.791,.514,.98,.091,.078,0x958873,'cement')
 // Bronze tablet on the right pilaster, small dark button at
 // the jamb and a fitting just past the band of limestone.
 box(p,2.504,6.198,.195,.357,.514,.079,0x27221e)
 box(p,2.504,6.198,.24,.324,.478,.019,0x685948,'sheet')
 box(p,2.504,6.198,.255,.295,.451,.018,0x39322d)
 for(let i=0;i<11;i++)box(p,2.504,6.334-i*.03,.267,i<2?.136:.222,.009,.006,0x827154)
 for(let s of [-1,1])for(let t of [-1,1])post(p,2.504+.126*s,6.198+.195*t,.271,.009,.014,0xc2a478).rotation.x=pi/2
 box(p,1.974,5.776,.084,.212,.241,.163,iron)
 post(p,1.974,5.831,.173,.054,.034,0x85857b).rotation.x=pi/2
 box(p,1.974,5.729,.173,.112,.021,.022,0x35302e)
 box(p,3.244,7.495,.082,.102,.12,.204,0x756455)
 post(p,3.244,7.489,.202,.061,.095,0xcfc7af).rotation.x=pi/2
 post(p,3.244,7.478,.252,.041,.033,0x49362a).rotation.x=pi/2
}
