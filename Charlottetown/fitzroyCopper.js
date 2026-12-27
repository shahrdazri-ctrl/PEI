// Street View source: Copper hatchback at 246 (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=MyGhnbGPXUgig7nyU27Vlg&heading=165&pitch=-5&fov=31.77
// Copper five-door hatch on the sloping strip beyond 246. Both
// visible wheel axes converge on a car just off square to the road.
// The rear bumper is mostly hidden in the photographs.
{
 const keep=seed
 seed=409835
 const pad=group(282.285,.477,132.959,pi-.04,euston)
 const q=group(0,0,0,0,pad)
 q.rotation.order='YXZ'
 q.rotation.x=.0563
 q.rotation.z=-.045
 const {panel,cord,blend}=bodyPanels(q)
 const body=0x9f4830,lit=0xb96140,deep=0x773827,copper=0x94432c,edge=0xbc7b56
 const dark=0x1b1e24,seal=0x25282d,tyre=0x222225,rim=0xa5acb3,chrome=0xd2d6d4
 const glass=0x202936,screen=0x354f6b,red=0xae2836,black=0x13171a,steel=0x67717b
 const R=.293,arch=.339,axle=1.256,hub=k=>axle*k-.008
 parkCustom(pad,'Copper hatchback on the narrow drive',1.729,4.005,1.522,body)
 shade(q,0,0,2.572,5.446)
 shade(q,0,.091,2.21,4.896)
 function distance(z){return Math.abs(Math.abs(z+.008)-axle)}
 function sill(z){
  const d=distance(z)
  if(d<arch)return R+Math.sqrt(Math.max(0,arch*arch-d*d))
  return .178+.037*softstep(.886,1.644,-z)+.041*softstep(1.453,1.841,z)
 }
 const belt=z=>.955-.042*z-.147*softstep(1.011,1.884,z)+.018*softstep(1.185,1.781,-z)
 const hoodZ=1.826,tailZ=-1.864
 function profile(z,y){
  const terminal=.113*softstep(1.566,1.962,z)+.096*softstep(1.641,2.018,-z)
  const waist=.035*Math.sin(softstep(.16,.901,y)*pi)
  const fold=.012*softstep(.034,0,Math.abs(y-(.419-.034*z)))
  const shoulder=.028*softstep(belt(z)-.094,belt(z),y)
  const roll=.029*softstep(.452,.196,y)
  const swell=.032*softstep(.51,.261,distance(z))*softstep(.847,.367,y)
  return .811-terminal+waist+fold-shoulder-roll+swell
 }
 const side=(s,y,z,gap=.001)=>[s*(profile(z,y)+gap),y,z]
 function edgeTop(s,z){return side(s,belt(z),z,0)}
 // A pressed belt line and a lower raised moulding follow both doors.
 // Body-coloured flanges turn inside the wheel wells.
 const closed=[tailZ,hub(-1)-arch,hub(-1)+arch,hub(1)-arch,hub(1)+arch,hoodZ]
 box(q,0,.346,0,1.292,.322,3.697,black)
 for(let s of [-1,1]){
  for(let i=0;i<5;i++){
   const u=closed[i],v=closed[i+1],cut=i%2===1
   panel(cut?28:17,17,(t,f)=>{
    const z=blend(u,v,cut?.5-.5*Math.cos(pi*t):t)
    return side(s,blend(sill(z),belt(z),f),z,0)
   },body,'clearcoat',s===1)
   if(!cut){
    panel(14,3,(t,l)=>{
     const z=blend(u+.001,v-.001,t)
     return side(s,sill(z)-.022+l*.048,z,.004)
    },deep,'sheet',s===1)
    panel(16,1,(t,l)=>{
     const z=blend(u+.001,v-.001,t),y=sill(z)-.021
     return side(s,y,z,.005-.223*l)
    },dark,'plain',s===1)
   }
  }
  // The centre trim stands proud of the shallow crease in the door.
  const rub=(t,y,gap)=>side(s,.431-.032*blend(-.878,.831,t)+y,blend(-.878,.831,t),gap)
  panel(32,4,(t,f)=>rub(t,(f-.5)*.054,.014+.015*Math.sin(pi*f)),copper,'clearcoat',s===1)
  cord(t=>rub(t,.018,.029),24,.007,edge)
  cord(t=>rub(t,-.027,.015),24,.007,deep)
  cord(t=>{
   const z=blend(-1.683,1.066,t)
   return side(s,belt(z)-.059,z,.005)
  },32,.005,lit)
  for(let k of [-1,1]){
   const lip=(u,r,bias)=>{
    const y=R+Math.sin(pi*u)*r,z=hub(k)+r*Math.cos(pi*u)
    return side(s,y,z,bias)
   }
   panel(32,2,(u,t)=>lip(u,arch,.009-.222*t),dark,'plain',s<0)
   panel(32,5,(u,t)=>lip(u,arch-.002+.062*t,.002+.013*Math.sin(pi*t)),body,'clearcoat',s<0)
   cord(u=>lip(u,arch-.003,.013),29,.008,deep)
   cord(u=>lip(u,arch+.055,.009),29,.005,lit)
   for(let j of [-1,1]){
    const z=hub(k)+arch*j
    panel(3,3,(u,t)=>side(s,blend(sill(z+j*.002)-.014,R+.012,t),z+.056*j*u,.009),
     body,'clearcoat',s===j)
    box(q,s*(profile(z,.249)-.081),.247,z,.172,.118,.022,dark)
   }
  }
 }
 // INCLUDE fitzroyCopperCabin
 // INCLUDE fitzroyCopperNose
 // INCLUDE fitzroyCopperWheels
 seed=keep
}
