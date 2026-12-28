// Street View source: Elbow in the utility lines (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=FqtGltFY7wkHcWAJyMhNOQ&heading=275&pitch=21&fov=32.11
// The pair of thick cables changes direction in mid-air. The pole
// opposite the grocery supports thinner wires to either side of them.
{
 const keep=seed
 seed=253221
 const metal=0x736f67,black=0x2d2c2c,charcoal=0x373636
 const east=y=>[317.318-.0386*y,y,115.811+.0173*y]
 const west=y=>[283.383-.039*y,y,115.707+.1514*y]
 const at=(left,right,t)=>left.map((x,i)=>x+t*(right[i]-x))
 function timber(axis,bottom,height,bands,tone){
  const [x,y,z]=axis(0)
  const r=t=>.149-.045*t/height
  const segment=(a,b,tone)=>{
   const start=v(...axis(a)),end=v(...axis(b)),d=end.clone().sub(start)
   const trunk=new T.CylinderGeometry(r(b),r(a),d.length(),16)
   const mesh=part(p,trunk,...start.lerp(end,.5).toArray(),1,1,1,tone,'barkpole')
   mesh.quaternion.setFromUnitVectors(v(0,1,0),d.normalize())
  }
  segment(bottom,1.01,0x706153)
  segment(1.01,height,tone)
  for(let [j,y] of bands.entries()){
   const [u,,t]=axis(y)
   post(p,u,y,t,r(y)+.011,.038,metal)
   box(p,u-.017,y,t+.122,.07,.064,.056,0x54504a)
   box(p,u+.116,y,t,.053,.081,.041,0x959083)
   const body=group(u,y,t,j%2===1?pi*.326:pi*.608,p)
   post(body,0,0,.178,.039,.108,black).rotation.x=pi/2
   post(body,0,0,.225,.046,.021,0x665f57).rotation.x=pi/2
  }
  recordParcel(p,x,z,.316,.315,false,1)
 }
 timber(east,.029,7.549,[6.683,6.796,7.082,7.309],0xc0b7aa)
 timber(west,.011,7.728,[6.252,6.667,6.966,7.301],0xa7a09b)
 // Two straps left by a past notice and a faded patch in the bark.
 const pale=group(283.306,1.855,115.996,.166,p)
 pale.rotation.x=.151
 for(let i=0;i<32;i++){
  const x=range(-.086,.093)
  box(pale,x,range(-.098,.108),Math.sqrt(.139**2-x*x),.031,range(.016,.052),.005,pick([0xbbbab6,0xbbbcb8,0xd4d6d2]))
 }
 // Separate stays stop at two pins, one with a bright guard.
 for(let [x,h,z,y] of [[321.233,.314,115.903,7.309],[320.708,.359,115.842,6.707]]){
  const foot=[x,h-.038,z],end=east(y),a=at(foot,end,.063)
  beam(p,foot,a,.017,metal)
  beam(p,a,end,.007,0x72716a)
  beam(p,[a[0]-.045,a[1],a[2]],at(foot,end,.121),.008,metal)
  const hoop=new T.TorusGeometry(.024,.009,5,12)
  part(p,hoop,...a,1,1,1,metal).rotation.z=.56
  if(x>321){
   beam(p,[321.034,.68,115.895],[319.879,2.505,115.885],.033,0xffcf47)
   beam(p,a,[321.034,.68,115.895],.012,0x443e34)
   beam(p,[319.879,2.505,115.885],end,.009,0x8b8375)
  }
 }
 beam(p,[317.201,7.309,115.897],[321.24,.343,115.939],.005,0x999188)
 const top=[313.594,6.561,115.948],bend=[313.855,5.975,116.054]
 const lower=at(bend,[313.905,5.879,116.092],.85)
 function join(a,b,size=.014,sag=.197,c=black){serviceLine(p,a,b,sag,size,c)}
 // Circular black closures, two broad ribs at each end, small lugs
 // and thinner carrier line attached above the barrel.
 function capsule(x,y,z,a,slope,len,d){
  const q=group(x,y,z,a,p)
  q.rotation.order='YXZ';q.rotation.z=slope
  post(q,0,0,0,d,len,0x242429).rotation.z=pi*.5
  for(let s of [-1,1]){
   for(let n of [.474,.411])post(q,len*s*n,0,0,d*1.085,.023,charcoal).rotation.z=pi*.5
   post(q,len*s*.503,0,0,d*.731,.056,black).rotation.z=pi*.5
   box(q,len*s*.311,d*.993,0,.038,d*.867,.03,0x626162)
   beam(q,[len*s*.5,0,0],[len*s*.908,d*1.39,0],.012,black)
  }
  beam(q,[-len*.987,d*1.37,0],[len*.987,d*1.37,0],.008,metal)
 }
 capsule(303.259,5.488,116.159,.019,.057,.643,.061)
 capsule(284.512,5.912,116.72,.036,-.026,.706,.087)
 capsule(281.527,5.976,116.752,-.047,.071,.612,.076)
 capsule(313.936,5.95,114.947,pi*.5,-.068,.663,.063)
 // Carry the incoming wires all the way from the driveway pole to
 // the slanting rack, including the splice barrel at the low point.
 const rack=[[281.173,5.97,116.757],west(6.171),west(6.667),west(6.966),west(7.301)]
 const levels=[6.277,6.417,7.05,7.226,8.519]
 for(let i=0;i<5;i++)join([251.318,levels[i],115.806],rack[i],i===0?.027:.014,.375+i*.034)
 join([281.173,5.97,116.757],west(6.252),.027,.064)
 join(west(6.252),[284.512,5.912,116.72],.019,.065)
 join(west(6.252),bend,.028,.636)
 join(west(6.171),lower,.021,.625)
 join(west(6.667),top,.022,.572)
 join(west(6.966),east(7.103),.011,.533)
 join(west(7.301),east(7.413),.012,.461)
 join(west(7.301),[284.652,7.551,116.835],.017,.066)
 join([284.652,7.551,116.835],east(7.394),.006,.824)
 // Turn around the support cable above the west edge of the crosswalk.
 const across=[314.72,7.46,136.836]
 for(let [a,k,r] of [[bend,-.109,.028],[lower,-.206,.019],[top,.021,.021]]){
  const mid=[a[0]+.134,a[1]+.029,a[2]+.206]
  join(a,mid,r,.023)
  join(mid,[across[0],across[1]+k,across[2]],r,.739)
 }
 join(east(6.683),[316.74,6.191,116.207],.017,.061)
 join([316.74,6.191,116.207],[316.53,6.185,116.344],.017,.04)
 join([316.53,6.185,116.344],top,.018,-.159)
 join(east(7.317),[316.329,7.197,115.964],.006,.011)
 join([316.329,7.197,115.964],[315.411,7.082,115.991],.011,-.147)
 join([315.411,7.082,115.991],top,.012,.139)
 box(p,316.329,7.197,115.964,.103,.048,.062,metal)
 post(p,316.33,7.245,115.966,.017,.102,0x65635c)
 for(let y of [6.661,6.827,7.088])join(east(y),[313.82,y-.461,116.043],.007,.057)
 join([313.82,6.2,116.043],bend,.008,.047)
 join([313.82,6.366,116.043],top,.006,.023)
 join([313.82,6.627,116.043],top,.006,.024)
 join(bend,[313.936,5.95,114.947],.021,.034)
 // Small service loops below the leaning pole's cable rack.
 for(let [x,h,z,w] of [[283.691,6.513,116.819,.158],[283.362,7.331,116.862,.129],[283.03,7.509,116.904,.114],[316.934,7.344,115.926,.102]]){
  part(p,new T.TorusGeometry(w,.008,4,22),x,h,z,1,1.332,1,black).rotation.y=.278
  join([x,h+w,z],x<300?west(h):east(h),.006,.074)
 }
 seed=keep
}
