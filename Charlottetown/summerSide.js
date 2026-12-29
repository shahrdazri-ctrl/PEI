// Street View source: Cedar garden gate and hose on Summer Street (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=-dVr4qlN49n0ayZVlrs92Q&heading=142.55&pitch=-6.62&fov=80.89
// The raised side garden, house-side drive and two different
// fences behind it. +X on Upper Prince points back toward Summer.
{
 const p=upperPrince,save=seed
 seed=146484
 const base=summerVerge
 // The flat stones recede beside the white gate. Grass breaks
 // through their joints. Their western end lines up with the latch.
 const stones=[[-135.066,17.522],[-135.183,18.138],[-135.292,18.721],[-135.292,19.342],
  [-135.339,19.955],[-135.33,20.592],[-135.32,21.208],[-135.351,21.825],
  [-135.324,22.459],[-135.369,23.123],[-135.349,23.758],[-135.356,24.404],
  [-135.374,25.052],[-135.398,25.673],[-135.414,26.277]]
 for(let [x,z] of stones){
  const half=range(.254,.301),len=range(.233,.277),skew=range(-.024,.024)
  const slab=(a,b)=>{
   const u=x+a*half+b*skew,w=z+b*len-a*skew
   return [u,base(u,w)+.024,w]
  }
  face(p,[slab(-1,-1),slab(-1,1),slab(1,1),slab(1,-1)],pick([0xa79b88,0xb0a696,0x9c927d,0x988c75]),'cement')
 }
 const x=-134.46,z=23.82
 onSite(p,x,z,(u,s)=>tree(u,s,11.576,3.89,0x435b25,25,.816,.517))
 recordParcel(p,x,z,.369,.366,false,2)
 // Hosta clumps, old dry flower stems and a climbing shrub by
 // the wall-mounted condenser. Stems meet the sloping soil.
 for(let [x,z,w,c] of [[-137.781,12.714,.424,0x5d782c],[-137.789,13.642,.417,0x8c9941],
  [-137.786,14.718,.583,0x627821],[-137.71,16.438,.594,0x647f28],[-137.686,17.259,.64,0x596c1b],
  [-137.629,18.114,.538,0x8c9849],[-137.563,18.795,.477,0x748d29],[-137.42,19.541,.484,0x5c7131],
  [-137.53,21.817,.612,0x7d903c],[-137.687,22.703,.541,0x789043]])gardenHosta(p,x,z,w,c,base)
 gardenFringe(p,[-137.996,12.244],[-137.973,23.279],.277,.196,1029,[0x798130,0x657e26,0x6c812d],base)
 {
  const x=-137.204,z=20.213,y=base(x,z),q=group(x,y,z,0,p)
  for(let i=0;i<23;i++){
   const d=range(.286,.691),a=i*2.4,h=range(.98,2.484)
   const u=Math.cos(a)*d,t=Math.sin(a)*d
   const mid=[u*.455,h*.741,t*.443]
   beam(q,[0,-.015,0],mid,.009,0x775a3e)
   beam(q,mid,[u,h,t],.006,0x776042)
   for(let j=0;j<5;j++){
    const k=1-.16*j,pt=q.localToWorld(v(u*k,h*k,t*k))
    spray(pt.x,pt.y,pt.z,.273,.229,.266,pick([0x55672a,0x718033,0x9a652c,0x6d6c32]))
   }
   for(let r=0;r<6;r++){
    let ang=r*2.4
    part(q,new T.IcosahedronGeometry(1,0),u+.068*Math.sin(ang),h+.079*Math.sin(ang*3),t+.059*Math.cos(ang),
     .065,.069,.065,pick([0xc07359,0xaa775d,0xcf9a69,0x95623b]))
   }
  }
 }
 // Fascia of the older grey fence with a strip of diamond lattice.
 const gray=group(-138.165,0,24.825,pi*.5,p)
 for(let i=-1;i<=1;i++){
  box(gray,1.488*i,2.002,0,.123,2.267,.118,0x958b76,'wood')
  box(gray,1.488*i,3.153,0,.142,.051,.146,0x424541)
 }
 for(let s of [-1,1]){
  const q=group(s*.743,0,0,0,gray)
  for(let i=0;i<11;i++){
   const x=(i-5)*.123
   box(q,x,1.853,0,.116,1.482,.041,pick([0x827764,0x756b57,0x938776,0x73695c]),'wood')
  }
  for(let i=0;i<13;i++)box(q,(i-6)*.102,.621,-.042,.097,1.044,.05,pick([0x827764,0x73695c,0x938776]),'wood')
  box(q,0,1.071,.025,1.419,.065,.239,0x786f5e,'wood')
  for(let y of [1.175,2.623,3.081])box(q,0,y,.039,1.403,.067,.095,0x8d866e,'wood')
  for(let a of [-1,1])for(let i=-9;i<=9;i++){
   const w=i*.093,d=Math.max(-.201,-.69-w),e=Math.min(.201,.69-w)
   if(e>d)beam(q,[w+d,2.85+d*a,.032],[w+e,2.85+e*a,.032],.011,0x70694f)
  }
 }
 recordParcel(gray,0,0,3.09,.119,false)
 // The green hose runs out of the coils and back across the bottom
 // rail to the house. The white downspout turns out over the lawn.
 const hook=group(-138.093,2.404,26.066,pi*.5,p)
 for(let x of [-.101,.101]){
  box(hook,x,-.172,.037,.026,.39,.027,0x252721)
  for(let j=0;j<3;j++)beam(hook,[x,j*.083-.252,.058],[0,j*.083-.208,.058],.015,iron)
  beam(hook,[x,.021,.042],[0,.061,.041],.014,iron)
  beam(hook,[x,-.25,.047],[x,-.242,.202],.016,iron)
  beam(hook,[x,-.242,.202],[x,-.178,.23],.013,iron)
 }
 for(let i=0;i<6;i++){
  function pt(j){
   const a=j*tau/34
   return [(.202+.025*i)*Math.cos(a)+.139*Math.sin(a)+.061*Math.sin(i*1.79),
    (.432+.063*i)*(Math.sin(a)-1)-.209,.081+.021*i+.077*(1-Math.sin(a))+.072*Math.sin(2*a+i*2.4)]
  }
  for(let j=0;j<34;j++)beam(hook,pt(j),pt(j+1),.014,pick([0x91b863,0xbdca86,0x94b26d]))
 }
 const tube=t=>[-137.839+.041*Math.sin(t*6),2.071-.79*t-.474*Math.sin(t*pi),26.087-2.866*t]
 for(let i=0;i<24;i++)beam(p,tube(i/24),tube((i+1)/24),.017,0x7a9853)
 for(let h of [1.284,3.973,6.283])box(p,-138.066,h,23.276,.096,.048,.108,0xc5c1bc)
 beam(p,[-138.066,6.665,23.276],[-138.06,6.766,23.859],.051,0xe5e3d6)
 box(p,-138.066,3.929,23.276,.086,5.524,.093,0xe5e3d6)
 beam(p,[-138.066,1.198,23.276],[-136.991,.918,23.169],.066,0xd8dbd2)
 // The cedar gate and the grey panel are staggered. A shallow
 // porch is visible behind them. The parked sedan faces the street.
 const gate=group(-139.178,0,27.716,pi*.5,p)
 const honey=0xc6925d,cream=0xe3d5bc
 const nail=0x362e27
 function boards(q,left,right,bottom,cap,count){
  let w=(right-left)/count
  for(let j=0;j<count;j++){
   const x=left+(j+.5)*w,y=cap(x)
   box(q,x,(bottom+y)*.5,0,w-.003,y-bottom,.046,pick([0xbc8955,0xb68351,0xbc905d,0xc79867,0xc89863]),'wood')
  }
  for(let y of [bottom+.27,bottom+1.276])box(q,(left+right)*.5,y,-.061,right-left,.083,.061,honey,'wood')
  recordParcel(q,(left+right)*.5,0,right-left,.106,false)
 }
 boards(gate,-.596,.59,.79,u=>2.362-.624*u*u,13)
 boards(gate,-4.764,-.704,.633,u=>2.292+.008*Math.cos(u*9),31)
 boards(gate,.705,1.349,.757,()=>2.266,5)
 const step=group(-138.642,0,26.364,0,p)
 boards(step,-.531,.487,.757,()=>2.271,8)
 for(let x of [-4.731,-2.762,-.643,.646,1.344]){
  const y=Math.abs(x)<1?2.58:2.324
  box(gate,x,(y+.623)*.5,0,.099,y-.623,.102,honey,'wood')
  box(gate,x,y+.013,0,.138,.044,.142,0x333138)
  if(Math.abs(x)<1){
   box(gate,x,2.196,.067,.089,.592,.038,cream)
   beam(gate,[x,2.408,.061],[x,2.227,.132],.032,cream)
   beam(gate,[x,2.227,.132],[x,2.017,.068],.032,cream)
   for(let y of [1.121,1.922]){
    box(gate,x*.93,y,.046,.124,.076,.038,nail)
    post(gate,x*.964,y,.077,.011,.079,iron)
   }
  }
 }
 box(gate,-.834,2.201,.089,.291,.044,.242,honey)
 post(gate,-.83,2.148,.14,.075,.088,iron)
 part(gate,new T.SphereGeometry(.098,12,8),-.83,2.061,.144,1,1,1,0xe7ded0,'lamp')
 for(let i=0;i<43;i++){
  const a=2.4*i,r=range(.153,.229)
  part(gate,new T.IcosahedronGeometry(1,0),Math.cos(a)*r,1.849+Math.sin(a)*r,.097,.087,.048,.066,
   pick([0x694137,0x542f23,0x6a4d42,0x503932])).rotation.z=a+pi*.5
 }
 beam(gate,[0,2.146,.057],[0,2.009,.088],.006,0x5b4a39)
 // Facing the garage, the high boards are on a slope. Line up the
 // fasteners and dark caps separately from the gate posts.
 const cross=group(-133.981,0,32.601,-.009,p)
 for(let j=0;j<4;j++){
  const x=-1.733*j,y=summerDriveLevel(-133.94+x)+2.037
  box(cross,x,y*.5,0,.111,y,.113,honey,'wood')
  box(cross,x,y+.021,0,.137,.032,.144,0x353039)
  for(let k=0;k<2;k++)box(cross,x,y+.046+k*.011,0,.122-k*.053,.018,.125-k*.054,nail)
  if(j===3)continue
  for(let k=0;k<15;k++){
   const u=x-(k+.5)*1.733/15,h=summerDriveLevel(-133.94+u)+1.971
   box(cross,u,h*.5,0,.114,h,.041,pick([honey,0xca9863,0xb98a5a,0xc69b68]),'wood')
  }
  for(let h of [.31,1.407]){
   box(cross,x-.8665,y-2.037+h+.099,.051,1.741,.104,.063,0xb88e61,'wood').rotation.z=-.114
  }
 }
 recordParcel(cross,-2.598,0,5.305,.132,false)
 box(p,-139.135,.402,29.595,.244,.813,5.862,0x615849,'cement')
 // Clusters hung on the inside face of the cedar boards.
 const basket=group(-136.676,2.153,32.69,pi*.5,p)
 for(let a of [-1,1])beam(basket,[0,.187,0],[a*.187,-.055,.125],.006,iron)
 part(basket,new T.CylinderGeometry(.205,.116,.178,11),0,-.149,.131,1,1,1,0x6f4d36)
 for(let i=0;i<38;i++){
  const a=i*2.4,d=range(.063,.26)
  part(basket,new T.IcosahedronGeometry(.047,0),Math.sin(a)*d,range(-.228,.018),.131+Math.cos(a)*d,1,1,1,
   pick([0xb53423,0x80546b,0xca3123,0x486122,0x56642e]))
 }
 seed=save
}
