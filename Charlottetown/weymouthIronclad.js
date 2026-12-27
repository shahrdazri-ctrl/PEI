// Street View source: Ironclad cargo trailer (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=CzKRq_y4fJ1f3BL4F-FYSg&heading=45&pitch=-11&fov=79.45
// The tandem-axle enclosed trailer has a tapered nose. The street
// side, both rear doors and the drawbar have separate photo angles.
{
 const p=weymouth,save=seed
 seed=398819
 const q=group(-164.61,.034,6.565,pi-.018,p)
 const length=4.221,back=length*.5,half=1.017
 const steel=0xb5b9bc,zinc=0x90979e,aluminium=0xdbdbdb,black=0x15161c,tire=0x232227
 parkCustom(q,'Cargo trailer',length,2.098,2.464,aluminium)
 recordParcel(q,-2.655,0,1.076,.607,false,1)
 shade(q,-.142,0,6.256,3.415)
 // Hollow freight body. The footprint belongs to the parked trailer
 // and the drawbar occupies a separate, narrower strip ahead of it.
 for(let s of [-1,1]){
  box(q,0,1.423,s*(half-.021),length,2.001,.042,black,'sheet')
  box(q,(back-.021)*s,1.423,0,.042,2.001,2*half-.084,black,'sheet')
 }
 box(q,0,.411,0,length+.092,.069,2.071,steel,'sheet')
 box(q,0,2.439,0,length+.094,.079,2.073,aluminium,'sheet')
 for(let x=-2.029;x<back;x+=.524)box(q,x,.364,0,.127,.075,1.964,0x4c4d4d)
 // Coral bands are mirrored over the centreline. The lettering is kept
 // facing out on each side.
 for(let s of [-1,1]){
  const side=group(0,0,s*half,0,q)
  for(let x of [-back,back])box(side,x,1.406,0,.072,2.017,.081,steel)
  for(let i=0;i<5;i++){
   const x=1.874-i*.909
   box(side,x,1.388,s*.003,.012,1.931,.012,0x17171b)
   for(let j=0;j<8;j++)post(side,x,.543+j*.248,s*.016,.008,.012,0x5c5d5f).rotation.x=pi*.5
  }
  for(let [l,r,c] of [[.034,1.031,0xc6604c],[1.03,1.239,0xac4539],[1.238,1.46,0x803433]]){
   face(side,[[-back+Math.max(.035,l-.961),.451,s*.018],[-back+Math.max(.037,r-.961),.451,s*.018],
    [-back+r,2.404,s*.018],[-back+l,2.404,s*.018]],c)
  }
  post(side,-1.921,2.215,s*.036,.107,.052,0x19191e).rotation.x=pi*.5
  for(let y of [2.154,2.198,2.242,2.286])box(side,-1.922,y,s*.067,.139,.013,.009,0x373536)
  for(let [x,c] of [[-1.984,0xd99835],[2.011,0xad1c20]]){
   box(side,x,.725,s*.021,.085,.047,.035,c)
   post(side,x,.68,s*.039,.018,.017,0xb0a283).rotation.x=pi*.5
  }
  const crestX=s>0?-.391:1.502
  const crest=group(crestX,1.768,s*.032,s<0?pi:0,side)
  face(crest,[[-.145,-.162,0],[.141,-.162,0],[.141,.083,0],[.011,.206,0],[-.145,.079,0]],0xba5743)
  for(let i=0;i<3;i++)box(crest,-.11+.038*i,-.028+.017*i,.011,.016,.211+.036*i,.017,0x2c1c23)
  sign(crest,.981,.064,.013,1.525,.273,'rgba(0,0,0,0)',(g,t)=>{
   // A square sans face with rounded outer corners and open counters.
   g.strokeStyle='#bec8d4'
   g.lineWidth=.039
   g.lineCap='butt'
   g.lineJoin='round'
   const trace=(i,...pairs)=>{
    g.beginPath()
    for(let [j,[x,y]] of pairs.entries())g[j?'lineTo':'moveTo'](.029+i+x,.049+y)
    g.stroke()
   }
   trace(0,[0,0],[0,.192])
   trace(.079,[0,.192],[0,0],[.112,0],[.112,.092],[0,.092])
   trace(.079,[.055,.092],[.124,.193])
   trace(.284,[0,0],[.111,0],[.111,.177],[0,.177],[0,-.015])
   trace(.482,[0,.194],[0,-.002],[.113,.18],[.113,-.017])
   trace(.679,[.112,.05],[.112,0],[0,0],[0,.177],[.112,.177],[.112,.124])
   trace(.875,[0,-.018],[0,.177],[.129,.177])
   trace(1.07,[0,.194],[0,0],[.111,0],[.111,.194])
   trace(1.07,[0,.092],[.111,.092])
   trace(1.267,[0,0],[.113,0],[.113,.177],[0,.177],[0,-.018])
  })
 }
 // Steel wheels with a separate rim, eight vent holes and five lugs.
 const roller=new T.CylinderGeometry(1,1,1,24)
 for(let s of [-1,1]){
  for(let x of [-.064,.806]){
   const w=group(x,.326,s*1.059,s>0?0:pi,q)
   const disc=(r,d,z,c)=>{part(w,roller,0,0,z,r,d,r,c).rotation.x=pi*.5}
   disc(.329,.221,0,tire)
   disc(.283,.207,.024,0x302f34)
   disc(.241,.177,.05,0x181819)
   disc(.219,.079,.107,steel)
   disc(.193,.033,.134,0x91959d)
   disc(.179,.026,.144,0x9ca2a9)
   disc(.082,.032,.158,0x7b8083)
   disc(.046,.057,.169,steel)
   for(let [n,r,d,c] of [[10,.142,.019,0x333337],[5,.077,.013,0x58585b]])for(let j=0;j<n;j++){
    const a=tau*j/n
    post(w,r*Math.cos(a),r*Math.sin(a),.164,d,.026,c).rotation.x=pi*.5
   }
   shade(q,x,s*1.052,.704,.642)
  }
  const fender=[]
  for(let j=0;j<2;j++)for(let k=0;k<=12;k++){
   const a=pi*(1-.5*j-k/24)
   fender.push([[-.064,.806][j]+.496*Math.cos(a),.306+.487*Math.sin(a)])
  }
  for(let i=1;i<fender.length;i++){
   const [x,y]=fender[i-1],[u,t]=fender[i]
   face(q,[[x,y,s*.991],[u,t,s*.991],[u,t,s*1.228],[x,y,s*1.228]],steel)
   // The apron dips to a shallow V between the tyre openings.
   const edge=u-x>.8?[[x,y],[.139,.793],[.371,.793],[.604,.793],[u,t]]:[[x,y],[u,t]]
   const at=(a,b)=>b-.066-.147*Math.max(0,1-Math.abs(a-.371)/.391)
   for(let j=1;j<edge.length;j++){
    const [l,h]=edge[j-1],[r,k]=edge[j]
    face(q,[[l,h,s*1.226],[r,k,s*1.226],[r,at(r,k),s*1.226],[l,at(l,h),s*1.226]],steel)
   }
   beam(q,[x,y,s*1.228],[u,t,s*1.228],.012,aluminium)
  }
 }
 for(let x of [-.064,.806])post(q,x,.341,0,.043,2.069,0x433f40).rotation.x=pi*.5
 box(q,.287,.064,1.153,.169,.113,.264,0xbeb6ad,'cement').rotation.z=.138
 // Black doors, four galvanized hinges, centre locking bar and handle.
 const rear=group(back,0,0,pi*.5,q)
 for(let s of [-1,1]){
  box(rear,s*.495,1.417,.029,.958,1.927,.066,steel)
  box(rear,s*.485,1.421,.068,.892,1.754,.027,0x18181d)
  for(let y of [.729,2.081]){
   box(rear,s*.887,y,.094,.158,.057,.043,steel)
   post(rear,s*.972,y,.116,.019,.134,zinc)
   for(let b of [.837,.917])post(rear,s*b,y,.119,.009,.022,0x4e4941).rotation.x=pi*.5
  }
 }
 post(rear,.011,1.412,.119,.026,1.802,zinc)
 for(let y of [.584,1.352,2.266])box(rear,0,y,.107,.149,.081,.061,steel)
 box(rear,.081,1.377,.165,.257,.036,.042,steel).rotation.z=.158
 decal(rear,.548,2.111,.087,.291,.101,'IRONCLAD','#bac2c9','#20202b')
 // V-shaped aluminium nose, support jack and plank under its foot.
 for(let s of [-1,1]){
  const a=[-back,half*s],b=[-2.592,0]
  for(let [y,h,c] of [[.402,.518,steel],[.918,1.516,black],[2.405,.065,aluminium]]){
   face(q,[[a[0],y,a[1]],[b[0],y,b[1]],[b[0],y+h,b[1]],[a[0],y+h,a[1]]],c,'sheet')
  }
  face(q,[[-back,2.465,s*half],[-2.594,2.465,0],[-back,2.465,0]],steel)
  beam(q,[-1.887,.366,.779*s],[-3.027,.357,.024*s],.046,zinc)
 }
 const chain=t=>[-2.589-.491*t,.359-.16*Math.sin(pi*t),.097+.046*Math.sin(pi*t)]
 for(let k=0;k<17;k++)beam(q,chain(k/17),chain((k+1)/17),.008,k%2?0x333432:0x5f5d55)
 for(let j=0;j<5;j++)post(q,-3.085+j*.029,.389,.031,.009,.023,0x595957)
 box(q,-3.036,.34,0,.342,.106,.129,zinc)
 post(q,-3.149,.334,0,.079,.111,steel)
 post(q,-2.976,.324,.105,.034,.592,steel)
 beam(q,[-2.969,.631,.114],[-2.944,.631,.218],.014,0x6b6b67)
 post(q,-2.949,.661,.217,.019,.067,black)
 box(q,-2.967,.041,.076,.224,.076,.549,0x6a5135,'wood')
 seed=save
}
