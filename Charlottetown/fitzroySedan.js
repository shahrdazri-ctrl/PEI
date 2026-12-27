// Street View source: Blue-grey sedan below the meters (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=ckr8acH97aWJq4Ox4kOiIw&heading=156&pitch=-4&fov=25.87
// The blue-grey saloon in the lane below the three meters. The two
// visible wheel centres sit about 2.64 m apart. The car points toward
// Cumberland and its near wheels run slightly oblique to the house.
{
 const save=seed
 seed=165827
 const pad=group(294.895,cornerGrade(294.895,136.166),136.166,pi*.5-.015,euston)
 const q=group(0,0,0,0,pad)
 q.rotation.order='YXZ'
 q.rotation.x=.0218
 const {panel,cord,blend}=bodyPanels(q)
 const body=0x6e839d,light=0x899fb4,deep=0x475669,shadow=0x364455,lip=0xa1b1c0
 const black=0x101419,seal=0x202429,dark=0x292d34,metal=0x57616a
 const chrome=0xc9d0d2,rim=0xb9c1c6,tyre=0x1c1d21,amber=0xc77431
 const glass=0x202e41,screen=0x29394b
 const sphere=new T.SphereGeometry(1,16,9)
 const R=.32,axle=1.322,arch=.36,front=2.012,back=-2.109
 parkCustom(pad,'Blue-grey sedan below the three meters',1.767,4.675,1.49,body)
 shade(q,0,-.038,2.681,5.773)
 shade(q,0,-.036,2.04,5.268)
 shade(q,0,-.016,2.23,4.617)
 for(let s of [-1,1])for(let k of [-1,1])shade(q,s*.738,k*axle,.748,1.044)
 const wheel=z=>Math.abs(Math.abs(z)-axle)
 const sill=z=>.168+.086*softstep(1.581,2.232,-z)+.025*softstep(1.521,2.028,z)
 const shoulder=z=>.977-.013*z-.145*softstep(.974,2.19,z)+.021*softstep(1.566,2.08,-z)
 const fold=z=>.363-.019*z
 const profile=(z,y)=>{
  const end=.173*softstep(1.582,2.202,z)+.153*softstep(1.763,2.276,-z)
  const belly=.026*Math.sin(pi*softstep(.207,.804,y))
  const recess=.02*softstep(fold(z)-.042,fold(z)-.012,y)*softstep(fold(z)+.124,fold(z),y)
  const line=.005*softstep(.066,.003,Math.abs(shoulder(z)-.149-y))
  const arc=.03*softstep(.56,.31,wheel(z))*softstep(.86,.474,y)
  return .837-end+belly+arc+line-recess-.039*softstep(shoulder(z)-.106,shoulder(z),y)-.061*softstep(.324,.196,y)
 }
 const side=(s,y,z,bias=0)=>[s*(profile(z,y)+bias),y,z]
 const at=(s,z)=>side(s,shoulder(z),z)
 box(q,0,.321,0,1.325,.307,4.071,black)
 for(let s of [-1,1]){
  const limits=[back,-axle-arch,-axle+arch,axle-arch,axle+arch,front]
  for(let i=0;i<5;i++){
   const a=limits[i],b=limits[i+1],cut=i%2===1
   const bottom=z=>cut?R+Math.sqrt(Math.max(0,arch*arch-wheel(z)**2)):sill(z)
   const warp=u=>blend(a,b,cut?.5-.5*Math.cos(pi*u):u)
   panel(cut?27:i===2?22:11,19,(u,t)=>{
    const z=warp(u),y=blend(bottom(z),shoulder(z),t)
    return side(s,y,z)
   },body,'clearcoat',s>0)
   if(cut)continue
   panel(17,2,(u,t)=>{
    const z=warp(u)
    return side(s,sill(z),z,.002-.231*t)
   },dark,'plain',s>0)
   for(let h of [0,.03])cord(u=>{
    const z=warp(u)
    return side(s,sill(z)+h,z,.007)
   },18,h?.009:.014,h?light:dark)
  }
  // The upper crease passes just below each black handle. A second,
  // sharp return catches the sky above the narrow polished rocker.
  const press=(u,t)=>{
   const z=blend(-.911,.907,u),h=.083*Math.min(1,Math.sin(pi*u)*6)
   return side(s,fold(z)+t*h,z,.01+.0032*Math.sin(t*pi))
  }
  panel(28,4,press,light,'clearcoat',s>0)
  cord(t=>press(t,0),22,.006,lip)
  cord(t=>press(t,1),22,.004,deep)
  const trim=(u,t)=>{
   const z=blend(-.941,.94,u),y=.196+.031*t
   return side(s,y,z,.033)
  }
  panel(22,1,trim,metal,'sheet',s>0)
  cord(t=>trim(t,1),19,.009,chrome)
  cord(t=>{
   const z=blend(-1.963,1.712,t)
   return side(s,shoulder(z)-.146,z,.008)
  },47,.005,light)
  // Flared wings. Return the inner skin behind the tyre instead of
  // ending the panel on the edge of the arch.
  for(let k of [-1,1]){
   function flange(t,r,off){
    const a=t*pi,y=R+r*Math.sin(a),z=axle*k+r*Math.cos(a)
    return side(s,y,z,off)
   }
   panel(28,1,(u,t)=>flange(u,arch,.011-.217*t),black,'plain',s<0)
   panel(28,4,(u,t)=>flange(u,arch+.052*t,.008+.012*Math.sin(pi*t)),body,'clearcoat',s<0)
   cord(t=>flange(t,arch,.008),28,.009,deep)
   cord(t=>flange(t,arch+.049,.011),28,.004,light)
   for(let j of [-1,1]){
    const z=axle*k+arch*j
    panel(4,4,(u,t)=>side(s,blend(sill(z),R+.018,t),z+j*.046*u,.009),
     body,'clearcoat',s*j>0)
    box(q,s*(profile(z,.258)-.105),.257,z,.143,.116,.022,black)
   }
   const mud=group(s*.762,.182,axle*k-.367,0,q)
   mud.rotation.x=.073
   box(mud,0,0,0,.156,.224,.019,dark)
   box(mud,s*.073,-.063,-.008,.014,.108,.023,seal)
  }
 }
 // INCLUDE fitzroySedanCabin
 // INCLUDE fitzroySedanNose
 // INCLUDE fitzroySedanDeck
 // INCLUDE fitzroySedanWheels
 seed=save
}
