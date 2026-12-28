// Street View source: Door and brackets at 47 Edward (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=By7F3nJthWUqyarzn8YB0Q&heading=201&pitch=5&fov=52.17
// White storm surrounds, double-glazed lights and brackets over
// separate landings. The door on Kent has panels below the glass.
{
 const p=cedarFront,cream=0xede0c5,light=0xfff5dd
 function entry(q,x,y,number,side){
  const b=group(x,y,.044,0,q)
  const rear=!number,h=rear?2.006:2.141
  box(b,0,h/2,.024,1.132,h+.081,.091,cream)
  box(b,0,h/2,.081,.933,h,.052,rear?0xa98561:0x503323,'wood')
  box(b,0,h-.606,.112,.66,.997,.042,light)
  part(b,plane,0,h-.606,.138,.564,.879,1,number===47?0x414149:0x2c2119,'glass')
  if(number===47){
   for(let i=0;i<19;i++){
    const a=(i-9)*.029
    box(b,a,h-.395,.14,.029,.46,.006,i%2?0xada4a4:0xc2bcb7)
   }
  }
  box(b,0,h-.601,.148,.61,.031,.029,light)
  for(let dy of [.872,.978])post(b,.398*side,dy,.161,.034,.082,0x907558).rotation.x=pi/2
  if(rear){
   for(let s of [-1,1]){
    box(b,.196*s,.423,.112,.332,.663,.017,0x967452)
    box(b,.196*s,.423,.124,.274,.601,.017,0xab845d)
   }
   lightFixture(b,0,2.211,0)
   return
  }
  box(b,0,h+.081,.058,1.187,.152,.151,cream)
  decal(b,0,h+.114,.141,.331,.243,String(number),'rgba(0,0,0,0)','#221d19')
  const u=.847*side
  box(b,u,1.437,.142,.348,.233,.221,number===47?0x806548:0x493636)
  box(b,u,1.565,.136,.38,.061,.236,number===47?0xb59a78:0x533f3b).rotation.x=.274
  for(let s of [-1,1]){
   beam(b,[u+s*.111,1.338,.16],[u+s*.111,1.224,.159],.009,iron)
   beam(b,[u+s*.111,1.224,.159],[u+s*.111,1.246,.221],.009,iron)
  }
  lightFixture(b,.76*side,1.966,0)
  face(b,[[-.946,2.841,0],[.946,2.841,0],[.946,2.389,.828],[-.946,2.389,.828]],0xa3937b,'roof')
  box(b,0,2.315,.787,1.873,.136,.088,cream)
  box(b,0,2.338,.421,1.82,.051,.793,cream)
  for(let s of [-1,1]){
   const z=s*.891
   box(b,z,2.541,.415,.081,.112,.948,light).rotation.x=.501
   face(b,[[z,2.307,0],[z,2.792,0],[z,2.337,.801]],cream)
   box(b,.608*s,2.083,.062,.062,.469,.092,cream)
   for(let j=0;j<8;j++){
    const t=j/7
    box(b,s*.606,1.91+.336*Math.sin(t*pi/2),.093+.461*t*t,.056,.094,.129,cream)
   }
   for(let [v,y] of [[.132,2.076],[.395,2.244]]){
    post(b,s*.606,y,v,.043,.069,cream).rotation.z=pi/2
   }
  }
 }
 entry(p,-5.134,-.676,47,-1)
 entry(p,5.11,-.696,49,1)
 entry(cedarEntry,.013,-.516,0,1)
}
