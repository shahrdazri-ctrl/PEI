// Street View source: Fitzroy • white box trailer (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=40C89ekBKru8ibqlkItaVQ&heading=137&pitch=0&fov=73.29
// The open yard beside the two small houses has an empty boat trailer
// and a detached freight body. Seen head-on they almost line up.
{
 const p=euston,save=seed
 seed=701017
 const ice=0xc9cdd1,zinc=0x949599,rust=0x763e2e,ironwork=0x2e2824,rubber=0x212026
 const q=group(97.303,0,141.293,pi-.042,p),w=2.405,d=12.309
 recordParcel(q,0,-d*.5,w,d,false,1)
 box(q,0,2.588,-d*.5,w,2.613,d,0xbec5c8,'sheet')
 for(let y of [1.247,3.889])box(q,0,y,-d*.5,w+.117,.092,d+.084,y>3?zinc:ironwork,'sheet')
 box(q,0,1.092,-d*.5,1.636,.263,d-.149,0x3d3228)
 for(let x of [-1.16,-.253,.258,1.16])box(q,x,2.571,.022,.029,2.542,.038,zinc)
 for(let y of [3.222,3.801])box(q,.005,y,.038,.498,.066,.064,zinc)
 box(q,0,1.556,.067,.477,.641,.157,0x232328)
 for(let x of [-.119,.114])post(q,x,1.637,.149,.09,.074,0x524639).rotation.x=pi*.5
 for(let h of [1.693,2.028])box(q,.755,h,.073,.392,.101,.083,0xd3d6d7)
 const tyre=new T.CylinderGeometry(1,1,1,19)
 function wheel(a,x,z,r,s,depth){
  const puck=(u,k,b,c,m)=>{part(a,tyre,x+s*u,r,z,k,b,k,c,m).rotation.z=pi*.5}
  puck(0,r,depth,rubber)
  puck(.466*depth,r*.714,depth*.138,0x36353a)
  puck(depth*.51,r*.546,.076,0xa8a7a0,'sheet')
  puck(depth*.542,r*.412,.083,0x494541)
  puck(depth*.589,r*.227,.117,0x797975,'sheet')
  for(let i=0;i<6;i++)post(a,x+s*(depth*.5+.083),r+r*.359*Math.cos(i*pi/3),z+r*.359*Math.sin(i*pi/3),r*.048,.041,0xb5af9f).rotation.z=pi*.5
  shade(a,x,z,r*2.616,r*2.816)
 }
 for(let s of [-1,1]){
  const f=group(s*w*.5,0,0,s*pi*.5,q)
  for(let i=0;i<28;i++)box(f,s*(.041+i*.452),2.568,.044,.066,2.672,.089,0x899397,'sheet')
  for(let i=0;i<10;i++){
   box(f,s*(.588+i*1.19),1.226,.091,.227,.046,.042,i%2?rust:0xbbbaa9)
  }
  for(let z of [-9.508,-10.832]){
   wheel(q,.928*s,z,.501,s,.337)
   post(q,0,.49,z,.096,1.916,ironwork).rotation.z=pi*.5
  }
  const stand=group(s*.854,0,-2.244,0,q)
  box(stand,0,.635,0,.125,1.186,.161,ironwork)
  box(stand,0,.071,0,.374,.109,.317,rust)
  beam(stand,[0,.347,0],[-1.22*s,1.172,0],.045,ironwork)
  beam(stand,[0,.247,0],[0,1.061,-1.61],.053,ironwork)
 }
 shade(q,0,-d*.516,4.551,d*1.305)
 const cone=group(.524,0,-.545,0,q)
 box(cone,0,.057,0,.306,.07,.33,rubber)
 part(cone,new T.CylinderGeometry(.031,.127,.471,12),0,.284,0,1,1,1,0xb65028)
 // Angled channel rails converge on the tow eye, with an upright winch,
 // timber bunks inside and curved white mudguards over the small wheels.
 const hull=group(101.641,0,141.059,pi-.226,p)
 recordParcel(hull,0,-3.1,1.907,5.78,false,1)
 for(let s of [-1,1]){
  box(hull,s*.96,.443,-4.103,.101,.154,3.913,0xc1c1ba,'sheet')
  beam(hull,[0,.456,-.816],[.961*s,.454,-2.183],.072,ice)
  wheel(hull,s*1.121,-4.619,.343,s,.207)
  for(let j=-3;j<=3;j++){
   const a=j*.404
   box(hull,s*1.121,.375+.424*Math.cos(a),-4.619+.411*Math.sin(a),.318,.048,.179,ice,'sheet').rotation.x=a
  }
  for(let z of [-2.546,-4.225,-5.681]){
   box(hull,s*.444,.572,z,.086,.38,.056,zinc)
   box(hull,0,.391,z,1.836,.094,.097,zinc)
  }
  box(hull,s*.449,.738,-4.116,.114,.152,3.534,0x332822,'wood').rotation.z=-s*.295
  box(hull,s*1.021,.474,-2.544,.025,.053,.269,0xad3928)
 }
 box(hull,0,.464,-.514,.116,.114,1.157,zinc,'sheet')
 beam(hull,[0,.498,-.889],[0,1.472,-1.138],.049,zinc)
 beam(hull,[0,.521,-.027],[0,.912,-.944],.035,zinc)
 for(let [x,y,z,r,len] of [[.116,.287,-.191,.021,.535],[.117,.042,-.195,.103,.043],[-.071,.457,.038,.061,.1]])post(hull,x,y,z,r,len,ironwork)
 post(hull,0,1.174,-1.059,.119,.238,0xc8973b).rotation.z=pi*.5
 box(hull,0,.077,-.392,.141,.065,.23,0x636262)
 for(let [x,z,l] of [[104.497,143.136,2.363],[104.388,145.612,2.787],[104.799,143.276,2.036]])beam(p,[x,.147,z],[x+.245,.133,z+l],.169,0x68503b)
 // Timber fence and propped sheet at the side of the gravel tracks.
 gardenPickets(p,105.516,135.079,105.692,152.684,1.22,0x918574,.145)
 const lean=group(104.912,.578,136.693,-1.021,p)
 lean.rotation.x=-.826
 box(lean,0,0,0,.883,1.42,.043,0xb4b8b2,'sheet')
 for(let x of [-.44,.441])box(lean,x,0,.049,.079,1.416,.079,0xc9c9b9)
 box(lean,0,.342,.041,.733,.317,.02,0x4c4b4c)
 for(let [x,z,h,w] of [[105.135,136.384,11.488,4.113],[104.697,144.911,10.396,3.442],[91.515,150.389,13.283,2.214]]){
  onSite(p,x,z,(u,t)=>tree(u,t,h,w,0x3f5125,27,.948,.276))
 }
 // The drive is grass worn away in patches. Feather the paths into the
 // turf with shared vertices so there are no hard-edged strips of dirt.
 {
  const buf=[],cols=[],idx=[],n=48,m=70
  const turf=new T.Color(0xc4f6ae),mud=new T.Color(0xf79a88)
  for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
   const a=i/n,b=j/m,x=93.462+12.116*a,z=128.844+18.06*b
   const edge=Math.min(1,Math.min(i,n-i,j*3,m-j)*.26)
   const u=x-.61*Math.cos(b*2.38)-.321*Math.sin(b*7.42)
   const dist=Math.min(Math.abs(u-97.075),Math.abs(u-98.707),Math.abs(u-101.573))
   const shoulder=Math.max(0,1.35-dist)*(1-b*.46)
   const fade=Math.max(0,1-Math.abs(u-98.9)*.27)*(1-b)
   const amount=Math.min(1,Math.max(0,(shoulder*.43+fade*.768+range(-.235,.341))))*edge
   const c=turf.clone().lerp(mud,amount)
   c.multiplyScalar(1-range(.151,.393)*amount)
   cols.push(c.r,c.g,c.b)
   buf.push(x,.009,z)
   const k=j*(n+1)+i
   if(j&&i)idx.push(k-n-2,k-1,k,k,k-n-1,k-n-2)
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(buf,3))
  g.setAttribute('fields',new T.Float32BufferAttribute(cols,3))
  g.setIndex(idx);g.computeVertexNormals()
  part(p,g,0,0,0,1,1,1,white,'grass')
 }
 for(let j=0;j<213;j++){
  const x=range(95.728,104.43),z=range(128.954,140.243),s=range(.028,.094)
  face(p,[[x-s,.018,z],[x,.024,z+s*.453],[x+s,.018,z-.011],[x+.25*s,.019,z-s*.392]],pick([0x61452d,0x978966,0x685443,0xb59160]))
 }
 for(let j=0;j<7;j++){
  const x=95.817+j*1.391
  gardenFringe(p,[x,129.125],[x-.705,147.903],.661,.186,212,[0x616131,0x706939,0x88794b,0x4b5528])
 }
 gardenFringe(p,[95.17,144.807],[95.366,152.602],.611,.85,232,[0x484e23,0x62552e,0x545528])
 for(let x of [93.923,94.75,95.279,99.013,99.63,103.242,104.441])plant(p,x,150.44+range(-.183,.136),.61,range(.703,1.444),pick([0x60562e,0x415223,0x596535]))
 // A small garden shed is visible above the empty trailer frame.
 const shed=group(103.094,0,152.493,pi+.024,p)
 box(shed,0,1.091,-1.764,3.405,2.103,3.547,0x756453,'wood')
 pediment(shed,0,2.133,.044,3.741,1.006,3.655,0x695949,0x675c50,0x494240,'wood',.091)
 for(let s of [-1,1]){
  box(shed,s*.61,1.012,.037,1.186,1.883,.061,s>0?0x675843:0x524a40,'wood')
  for(let y of [.242,1.669])box(shed,s*.973,y,.079,.423,.06,.047,0x231e18)
  post(shed,.106*s,.99,.119,.041,.112,ironwork).rotation.x=pi*.5
 }
 seed=save
}
