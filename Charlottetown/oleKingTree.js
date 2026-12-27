// Street View source: Drive, borders and red car (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=sGkKqMvuksPUtTUhSES7zA&heading=296&pitch=-8&fov=100
// The short drive below the balconies and the lawn with an arched
// entrance share a narrow worn track between the two buildings.
{
 const p=euston,save=seed
 seed=397661
 const lawn=(x,z)=>.122+(.351-.066*softstep(140.09,142.93,x))*(1-softstep(183.674,186.667,z))*(.18+.82*softstep(131.083,131.834,x))
 gardenSurface(p,131.029,142.944,182.671,186.776,(x,z)=>{
  const mulch=(1-softstep(183.954,184.785,z))*(.9-.855*softstep(135.5,136.693,x)*(1-softstep(138.271,138.95,x)))
  const dry=1-softstep(.663,1.478,Math.hypot(x-142.139,z-186.117))
  return [lawn(x,z),.049+dry*.245,Math.max(dry*.707,mulch)]
 },.186)
 gardenSurface(p,129.185,131.674,167.559,182.26,(x,z)=>[.143,.578+.177*Math.sin(.822*z),.27],.218)
 gardenSurface(p,129.536,131.1,182.261,186.724,(x,z)=>[.029+.098*softstep(130.666,131.029,x),.214,.293],.215)
 pathSlope(p,129.085,182.031,129.127,186.774,3.17,(x,z)=>.133-.093*softstep(182.152,185.908,z),'road',0x9f8f81,1)
 box(p,127.494,.083,184.273,.121,.267,4.637,0xb8a38a,'cement').rotation.x=.021
 box(p,129.063,.101,182.012,3.193,.283,.168,0xb09d87,'cement')
 pathSlope(p,137.329,184.531,137.488,186.711,1.143,lawn,'cement',0xc5af92,3)
 gardenFringe(p,[127.339,182.285],[127.376,186.154],.068,.221,155,[0x635d2c,0x68772b,0x78843a],()=>.192)
 onSite(p,132.16,183.822,(u,s)=>fir(u,s,.59,3.526,0x547326))
 const earlier=seed
 for(let i=0;i<10;i++){
  const t=i/10,w=.474*(1-.887*t)
  onSite(p,132.153+.045*t,183.802,(u,s)=>rosette(u,.791+t*2.855,-s,w,.436,w,0x658231,13,1))
 }
 seed=earlier
 for(let [x,z,w,h,c] of [
  [132.649,184.212,1.136,1.089,0x324821],[133.382,183.712,1.414,1.344,0x445723],
  [134.127,183.88,1.283,1.379,0x687331],[134.942,184.191,1.305,1.133,0x58652b],
  [135.693,183.627,1.318,1.661,0x394d23],[136.018,184.081,1.039,2.706,0x345025],
  [138.705,183.618,.692,1.714,0x41542a],[139.569,183.661,1.077,1.067,0x647528],
  [140.316,183.593,1.107,1.263,0x4b5622],[140.846,183.703,.792,.95,0x515b24]
 ]){
  clippedShrub(p,x,lawn(x,z)-.026,z,w*.888,h*.929,w*.81,c,.948)
  const old=seed
  for(let j=0;j<148;j++){
   const a=j*2.39996,t=range(.071,1.047),r=range(.478,.693)*Math.sqrt(Math.max(.041,1-(t*1.956-1)**2))
   const u=x+w*Math.cos(a)*r,q=z+w*Math.sin(a)*r*.924,v=lawn(x,z)+h*t
   pushFrond(p.localToWorld(new T.Vector3(u-.074*Math.cos(a),v-.086,q-.064*Math.sin(a))),p.localToWorld(new T.Vector3(u+.077*Math.cos(a),v+range(.133,.327),q+.105*Math.sin(a))),.281,c,range(1.274,2.66),2,a)
  }
  seed=old
 }
 for(let [x,z,w] of [[134.751,184.415,.717],[135.709,184.544,.49],[139.414,184.013,.567],[140.401,184.122,.51]]){
  hostaClump(p,x,lawn(x,z),z,w,.519,0x48611f,0x819736,37)
 }
 gardenFringe(p,[132.043,184.54],[136.243,184.672],.279,.249,337,[0x6c8537,0x4d6a2f,0x84772b],lawn)
 gardenFringe(p,[138.793,184.211],[140.976,183.997],.163,.243,187,[0x657729,0x83913d,0x5a6c26],lawn)
 const pot=group(138.726,lawn(138.726,183.991),183.991,0,p)
 part(pot,new T.CylinderGeometry(.147,.102,.193,12),0,.098,0,1,1,1,0xc29b74)
 post(pot,0,.202,0,.156,.042,0xdec4a0)
 const bud=new T.IcosahedronGeometry(1,0)
 for(let j=0;j<25;j++){
  let a=range(0,tau),s=range(.038,.204),x=s*Math.cos(a),z=s*Math.sin(a),y=.52-s*.723+range(-.079,.036)
  beam(pot,[x*.453,.217,z*.398],[x,y,z],.006,0x4a5924)
  part(pot,bud,x,y,z,.06,.057,.05,pick([0xdc3729,0xeb7559,0xa83417,0xd65a30]))
 }
 for(let [u,c] of [[141.855,0x383d3b],[142.522,0x365232]])onSite(p,u,183.678,(x,s)=>bin(x,s,c,lawn(u,183.678),1.177))
 // A slim, weathered screen wraps the side of the bins. Gaps between
 // boards are visible from the right of the tree.
 const screen=(x,z,length,yaw,n)=>{
  const o=group(x,.298,z,yaw,p)
  for(let i=0;i<n;i++)box(o,(i+.5)*length/n,.785,.002,length/n-.024,1.572,.052,pick([0x696d6a,0x8e9087,0x97968d,0x797d79]))
  for(let y of [.224,1.309])box(o,length*.5,y,-.048,length,.114,.081,0x564f45)
  for(let u of [.031,length-.033])box(o,u,.784,-.071,.095,1.635,.111,0x5d5b54)
 }
 screen(142.934,182.986,2.088,-pi*.5,17)
 screen(141.348,185.001,1.565,0,13)
 onSite(p,142.139,186.117,(u,s)=>tree(u,s,13.86,4.966,0x4c642b,26,1.785,.592))
 // This limb hangs in front of the upper window and partly shades the arch.
 const arm=[[142.166,3.862,186.089],[141.326,4.646,185.86],[140.203,5.126,185.971],[138.931,5.419,185.428],[137.518,5.253,185.596],[136.418,5.079,185.941]]
 for(let j=1;j<arm.length;j++){
  const a=arm[j-1],b=arm[j]
  beam(p,a,b,.168-j*.028,0x48402c)
  for(let i=0;i<5;i++){
   let t=i*.2,dir=i%2?1:-1
   let base=a.map((v,k)=>v+t*(b[k]-v))
   const end=[base[0]-range(.356,.817),base[1]+range(-.431,.691),base[2]+dir*range(.298,.957)]
   beam(p,base,end,.021,0x544933)
   const pos=p.localToWorld(new T.Vector3(...end))
   rosette(pos.x,pos.y,pos.z,.717,.671,.643,pick([0x566b29,0x556323,0x465828,0x6d7625]),11)
  }
 }
 park(p,133.674,189.455,pi*.5+.018,0xa3232e,1)
 park(p,139.079,189.442,pi*.5-.031,0x777e83,8)
 seed=save
}
