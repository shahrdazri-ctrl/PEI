// Street View source: PaleGreenEnd (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=ef614Yz-tFFwgs68eCt6uA&heading=110&pitch=0&fov=100
// At the south-east corner this house presents its short end to Summer.
// The side fence runs to the clipped hedge. The upper light is a fanlight.
{
 const c=0xa6b7ac,sh=0x4f6959,tile=0xad826e,w=7.721,d=14.341,h=6.747
 const q=frontage(p,124.82,4.89,w,d,h,2.546,c,false,tile,.207)
 for(let s of [-1,1])box(q,s*3.703,6.788,.029,.698,.199,.501,0xe4e3da)
 for(let [u,y,a,b,n,gr] of [[-1.663,5.331,.899,1.189,1,false],[1.637,5.274,.961,1.193,1,false],[-1.651,3.069,2.234,.933,2,true],[2.34,2.838,.907,1.185,1,true]]){
  pane(q,u,y,.049,a,b,n,white,gr)
  shutterPair(q,u,y,.086,a,b,sh)
 }
 let arch=[[-.599,7.241,.086]]
 for(let j=1;j<=14;j++)arch.push([-.599*Math.cos(pi*j/14),7.241+.591*Math.sin(pi*j/14),.086])
 face(q,arch,0x7b8c8c,'glass')
 for(let [k,pt] of arch.entries()){
  beam(q,pt,arch[(k+1)%arch.length],.052,white)
  if(k%3===1)beam(q,pt,[0,7.253,.102],.016,white)
 }
 pane(q,-1.238,.278,.057,1.123,.377,2,0x98958a)
 box(q,-1.238,.078,.409,1.517,.062,.871,0x473f39)
 for(let u of [-.498,-1.98])box(q,u,.152,.367,.076,.214,.817,0x9e9d94)
 const front=group(-3.894,0,-7.198,-pi/2,q),back=group(3.892,0,-7.159,pi/2,q)
 for(let f of [front,back]){
  box(f,0,3.599,.037,d,6.273,.064,c,'side')
  for(let u of [-4.769,0,4.726])for(let y of [2.872,5.384]){
   if(y<4&&u===0)continue
   let a=u===0?1.248:2.136
   pane(f,u,y,.097,a,1.109,2,white,y<4)
   shutterPair(f,u,y,.151,a,1.124,sh)
  }
  entryGlass(f,0,.989,.154,white)
  for(let k of [-1,1]){
   post(f,k*1.337,2.271,1.443,.081,2.629,white)
   drain(f,k*7.061,6.796)
  }
  box(f,.018,.508,.756,2.981,1.01,1.604,0xbeb1a2,'cement')
  steps(f,0,1.487,1.062,1.689,5,.31,iron)
 }
 pediment(front,.029,3.663,1.792,3.503,.834,2.03,c,white,tile,'cedar')
 box(front,-.019,3.588,.801,3.57,.132,1.973,white)
 box(back,.021,3.539,.781,3.676,.198,1.841,0xb4b3a6,'roof')
 box(back,.021,3.523,1.747,3.691,.173,.169,white)
 const dorm=group(.124,0,-.336,0,front)
 box(dorm,0,7.499,-1.093,2.678,1.7,2.314,c,'cedar')
 hip(dorm,2.669,2.739,8.349,.376,tile)
 pane(dorm,0,7.543,.094,1.946,1.151,2,white,true)
 for(let i of [-1,1])pane(group(i*1.362,0,-.589,i*pi/2,dorm),0,7.566,.023,.763,.972)
 for(let u of [-1.201,1.366])chimneypot(q,u,9.744,u<0?-12.893:-3.097,.497,2.284,0x985a47)
 meterRail(back,-6.239,1.896,2,6.434)
 for(let k of [-1,1])post(q,k*4.418,.205,.399,.053,1.411,white).rotation.z=pi*.454
 // Narrow pointed pickets, new wood beside the white-green siding.
 const f=group(128.664,0,5.094,0,p)
 for(let u of [.353,.779])box(f,6.546,u,0,13.09,.082,.067,0xcc9c65,'wood')
 for(let k=0;k<76;k++){
  let u=k*.174,h=1.11+.013*Math.sin(k)
  box(f,u,h*.512,-.047,.108,h-.128,.034,0xedc187,'wood')
  box(f,u,h-.065,-.048,.078,.078,.032,0xdca971).rotation.z=pi*.25
 }
 for(let j=0;j<=8;j++)box(f,1.627*j,.573,.059,.085,1.156,.092,0xca9f6f,'wood')
 privacyPanels(p,114.567,4.938,-.011,6.464,1.832,0xc09d74)
 privacyPanels(p,114.57,5.004,-1.58,13.856,1.815,0xc3a06c)
 for(let s of [0,1]){
  let u=114.599+s*5.984
  for(let j=0;j<7;j++)plant(p,u+range(-.329,.353),range(3.918,4.376),.267,range(.227,.547),0x717632)
 }
 for(let j=0;j<10;j++)plant(p,132.21+range(-1.157,1.863),6.151+range(-.559,.497),1.337,range(2.51,3.239),0x2e4b27)
 for(let j=0;j<15;j++)plant(p,130.275+range(-.131,1.176),9.356+j*.435,.594,range(.462,1.364),pick([0x536721,0x394f25,0x586729]))
 borderPath(p,131.178,12.169,143.82,12.328,.907,0xcebbab)
 borderPath(p,133.762,12.214,133.839,21.912,.774,0xc5b39f)
 const shed=frontage(p,118.413,21.93,4.938,5.641,2.861,.785,0xb99c79,true,0x605444,.18)
 door(shed,.292,.07,.11,0x87765d)
 grove(p,[[112.883,26.955,12.423,4.663,0x42522b],[118.056,27.29,8.445,3.371,0x34471f]])
}
