// Street View source: Folded gate at the loading yard (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=u02XmDigVDjAihl4_MDQAQ&heading=258&pitch=-2.5&fov=32.57
// Wire divider by the dairy. Top and bottom levels were picked separately.
// The driveway leaf opens back along the west side of the permanent mesh.
{
 const p=euston,keep=seed
 seed=247439
 const zinc=0x929999,dark=0x575c61
 const shelf=z=>.459+.248*softstep(110.7,92.6,z)+.138*softstep(88,55,z)
 const line=z=>collegeLeft(z)+.098
 const stations=[111.597,109.47,107.683,105.805,104.034,102.257,100.463]
 for(let i=1;i<=32;i++)stations.push(100.463-(100.463-43.445)*i/32)
 function station(i){
  const z=stations[i],x=line(z)
  const base=collegeH(x,z),y=shelf(z)
  const h=i===0?2.559:i<8?2.565+.027*Math.sin(1.28*i):2.604+.073*softstep(94,51,z)+.019*Math.cos(i*1.214)
  return {z,x,base,y,h,u:x+(i?.059*Math.cos(.21*i-.09):-.064)}
 }
 for(let j=0;j<stations.length;j++){
  const {x,z,base,y,h,u}=station(j)
  const bottom=[x,base-.05,z],top=[u,h,z]
  if(j===0){
   const hinge=group(250.318,0,111.597,0,p)
   post(hinge,0,1.473,0,.085,2.146,0x9a9e9e,'sheet')
   post(hinge,0,2.531,0,.094,.066,0x878d90)
   post(hinge,0,2.574,0,.064,.042,0xaaaeb1)
   for(let cy of [.932,1.51,2.184]){
    post(hinge,0,cy,0,.091,.049,0x747879)
    for(let s of [-1,1]){
     box(hinge,s*.081,cy,-.008,.024,.057,.112,0x636869)
     for(let dz of [-.044,.018])post(hinge,s*.093,cy,dz,.013,.023,dark).rotation.z=pi/2
    }
    beam(hinge,[-.081,cy,-.02],[-.131,cy,-.172],.025,dark)
    post(hinge,-.131,cy,-.172,.037,.084,0x707475)
   }
  }else{
   beam(p,bottom,top,j===38?.041:.026,zinc)
   post(p,u,h-.019,z,.033,.058,0x868d8d)
  }
  if(!j)continue
  const last=station(j-1)
  beam(p,[last.u,last.h,last.z],top,.023,zinc)
  beam(p,[last.x,last.base+.096,last.z],[x,base+.096,z],.008,dark)
  face(p,[[last.u,last.h,last.z],top,[x,base+.088,z],[last.x,last.base+.088,last.z]],0x767c7c,'chain')
  const a=last.z,b=z
  // Rise from the parking spaces to the apron beyond the fence.
  const ledge=(q,k)=>[line(q)-.102-.073*k,k===0?collegeH(line(q),q)-.034:shelf(q),q]
  face(p,[ledge(a,0),ledge(b,0),ledge(b,1),ledge(a,1)],0x938579,'cement')
  face(p,[ledge(a,1),ledge(b,1),[line(b)-.731,y,b],[line(a)-.731,last.y,a]],0x96908e,'road')
  recordParcel(p,(x+last.x)*.5-.071,(a+b)*.5,.234,a-b+.013,false,1)
  if(j%4===1||j===6){
   const root=p.localToWorld(v(x+.042,base,z))
   for(let i=0;i<7;i++){
    const pt=root.clone().add(v(range(-.14,.158),-.014,range(-.057,.07)))
    pushFrond(pt,pt.clone().add(v(range(-.132,.13),range(.149,.34),range(-.12,.09))),.093,pick([0x416327,0x405628,0x56662f]),.94,2)
   }
  }
 }
 const front=[250.189,2.651,111.431],back=[250.174,2.586,105.372]
 const foot=[250.196,.829,111.431],outer=[250.178,.751,105.374]
 const centre=[250.196,1.736,111.431],end=[250.173,1.655,105.373]
 for(let [a,b] of [[front,back],[back,outer],[outer,foot],[foot,front],[centre,end],
  [[250.211,.79,108.411],[250.211,2.62,108.411]]])beam(p,a,b,.021,0x899192)
 beam(p,[250.152,2.619,111.411],[250.144,.778,105.413],.015,0x676f72)
 face(p,[foot,outer,back,front],0x686e6f,'chain')
 for(let z of [111.42,108.414,105.398])for(let y of [.845,1.703,2.596]){
  const x=z>108?250.198:250.174
  post(p,x,y+.014*(z-108.416)-.026,z,.028,.049,dark)
 }
 post(p,250.141,.751,105.344,.013,.572,0x60696c)
 recordParcel(p,250.199,108.396,.194,6.363,false,1)
 // INCLUDE hollandRail
 seed=keep
}
