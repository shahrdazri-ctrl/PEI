// Street View source: Two trees and the narrow lane (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=DRyEcBTgyutilY5xygO3WQ&heading=126&pitch=1&fov=57.96
// A large forked trunk sits to the left of the walk, and a young
// tree in grass in front of the large paired panes. There is a slight
// step down from the grass to the narrow lane beside the power meters.
{
 const grade=(x,z)=>{
  const edge=softstep(186.983,187.767,x)*softstep(194.729,193.225,x)
  const flank=softstep(193.092,193.931,x)*softstep(132.641,136.051,z)
  const rise=.513*softstep(129.91,132.82,z)+.27*softstep(132.821,135.619,z)
  const skirt=softstep(133.978,136.108,z)*softstep(188.466,187.089,x)
  return .032+.106*softstep(186.091,187.708,x)*(1-skirt)+rise*edge*(1-.65*flank-.79*skirt)
 }
 const surface=(x,z)=>{
  const bed=Math.hypot((x-188.475)*.65,(z-133.21)*1.34)+.042*Math.sin(x*6.091)
  return [grade(x,z),softstep(1.095,.794,bed),.199]
 }
 gardenSurface(f,185.966,195.241,129.978,136.197,surface,.117)
 gardenSurface(f,192.96,195.044,136.184,144.434,surface,.224)
 // Asphalt is continuous from the curb to the stair nosing, with
 // a narrow concrete lip against the exposed foundation.
 apronLot(f,184.668,187.181,134.98,146.111,0xb0a9a4,'road',.0452)
 face(f,[[183.949,.0451,129.749],[185.35,.0451,129.749],[187.17,.0451,134.989],[184.461,.0451,135.433]],0xb4adab,'road')
 face(f,[[183.945,.0451,129.749],[184.781,.0451,134.997],[183.932,.0451,134.997]],0xaaa29e,'road')
 ribbon(f,187.052,135.564,187.121,141.964,.177,0x8a8277,'cement',.056)
 for(let j=0;j<6;j++){
  const x=190.846-.056*j,z=130.233+j*.517
  const slope=Math.atan2(grade(x,z+.239)-grade(x,z-.239),.478)
  const slab=group(x,grade(x,z)+.016,z,-.161+.037*Math.sin(j),f)
  slab.rotation.x=-slope
  box(slab,0,0,0,.724,.091,.497,j%2?0x989182:0x807a70,'cement')
 }
 for(let i=0;i<340;i++){
  const u=range(-1.736,1.732),x=188.429+u,z=133.461-range(.046,.959)*Math.sqrt(1-u*u/3.061)
  const h=grade(x,z)+.012+.095*softstep(132.417,133.728,z)
  box(f,x,h,z,.155,.051,range(.098,.213),pick([0x39281b,0x49342a,0x30231c,0x271c18]),'wood').rotation.y=i*.72
 }
 hostaClump(f,188.408,.76,132.731,.293,.253,0x50612a,0xa69e4b,11)
 gardenFringe(f,[187.342,132.461],[189.706,132.47],.194,.142,238,[0x415329,0x455028,0x7a7138],grade)
 const buds=[0x45531e,0x405428,0x4d622d,0x73834a]
 function planted(x,z,old){
  const r=group(x,grade(x,z)-.085,z,0,f)
  const pt=(x,y,z)=>r.localToWorld(v(x,y,z)),u=pt(0,0,0)
  const trunkMesh=trunk(u.x,u.z)
  const arm=(pts,widths,k=7)=>trunkMesh.woodPath(pts.map(a=>pt(...a)),widths,k)
  if(old){
   arm([[0,-.307,0],[.02,.084,.027],[-.077,.414,.011],[-.117,1.257,-.013],[-.143,1.901,-.018],[-.562,3.41,-.281],[-.929,4.806,-.02],[-1.139,6.094,-.149]], [.409,.317,.307,.269,.237,.167,.082,.019],10)
   arm([[-.135,1.011,-.03],[.219,2.259,-.111],[.817,3.624,-.039],[1.097,5.573,.144],[.962,7.648,.199]],[.151,.174,.135,.083,.016])
   arm([[-.168,1.536,-.072],[-.415,2.671,.611],[-.965,3.811,1.193],[-1.611,5.519,1.539]],[.165,.111,.087,.018])
   arm([[-.095,.969,0],[.083,2.067,-.46],[.297,3.717,-1.476],[.508,4.863,-1.646]],[.124,.123,.077,.012])
   for(let i=0;i<8;i++){
    const x=Math.cos(.78*i),z=Math.sin(.78*i)
    arm([[0,.436,0],[.302*x,.047,.305*z],[.611*x,-.141,.652*z]],[.134,.093,.023],5)
   }
   const colors=[0x314322,0x294020,0x32431e,0x475a25,0x394a20,0x3a481f]
   mapleCrown(u.x,-u.z,4.532,10.033,2.371,colors)
   mapleCrown(u.x-.371,-u.z+.51,3.991,8.846,2.525,colors)
  }else{
   arm([[0,-.13,0],[0,.227,0],[.013,.946,-.031],[.042,1.689,-.043],[.068,2.771,-.007],[.126,3.347,-.144]], [.088,.056,.048,.045,.026,.011])
   for(let j=0;j<26;j++){
    const a=j*2.39996,height=1.841+j*.031,d=range(.836,2.02)*(1-.514*j/26)
    const x=d*Math.cos(a),z=d*Math.sin(a),y=range(.087,1.076)
    arm([[.046,height,-.033],[x*.479,height+y*.617,z*.403],[x,height+y,z]],[.014,.009,.003],4)
    for(let k=0;k<6;k++){
     const u=pt(x*range(.636,1.097),height+y*range(.701,1.264),z*range(.679,1.126))
     rosette(u.x,u.y,u.z,.283,.202,.364,pick(buds),7,0)
    }
   }
   post(r,0,.476,0,.057,.808,0xb2afa4)
  }
  trunkMesh.place()
  shade(r,0,0,old?3.816:1.027,old?3.921:1.37)
  recordParcel(r,0,0,old?.639:.117,old?.641:.107,false,2)
 }
 planted(193.491,131.386,true)
 planted(188.382,130.816,false)
 // The narrower driveway has a gravel centre, a run of vertical
 // timber boards and the rear lights of a single silver sedan.
 apronLot(f,194.363,197.112,129.841,152.874,0xb4aaa3,'washed',.152)
 for(let k=0;k<2;k++){
  const a=194.988+k*1.507
  ribbon(f,a,129.969,a-.16,140.731,.566,0xb1aaa4,'road',.154)
  ribbon(f,a-.16,140.728,a-.326,148.123,.56,0xbbada1,'washed',.154)
 }
 for(let j=0;j<96;j++){
  const x=range(195.079,196.363),z=range(129.997,149.986)
  patch(f,x,z,range(.012,.075),range(.021,.089),pick([0x757167,0x463c34,0xb2a68a]),'plain',.155).rotateZ(.67*j)
 }
 const boundary=privacyPanels(f,193.612,144.49,-pi*.5,9.28,1.836,0x9c9288)
 recordParcel(boundary,4.64,0,9.28,.103,false,2)
 for(let s of [-1,1]){
  const x=195.732+1.353*s
  face(f,[[x,.022,129.841],[x,.152,129.841],[x,.152,152.871],[x,.022,152.871]],0x706653,'washed')
 }
 face(f,[[194.363,.046,129.394],[197.112,.046,129.394],[197.112,.152,129.847],[194.363,.152,129.847]],0xbdb3ac,'washed')
 const car=park(f,195.723,149.129,-.016,0x9ba5ab,0)
 car.userData.vehicle.subject='Silver sedan deep in the narrow lane'
 car.position.y=.156
 // The lane ends against a run of trees behind the timber screen.
 for(let [x,z,w,h] of [[194.662,155.531,3.612,7.873],[198.189,156.781,3.336,9.814],[190.877,155.412,2.919,6.56]]){
  plant(f,x,z,w,h,0x385024)
 }
}
