// Street View source: Chair backs, lantern and stone (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=htoOxSD3mlGxFm2gyeYpfQ&heading=157&pitch=-4&fov=31.13
// Metal chair installation in the square. The three nearest chairs
// sit at different angles on a paver strip with a return to the path.
// A second pair flanks the bed around the next trunk behind the lamp.
{
 const p=euston,save=seed
 seed=4672294
 const anthracite=0x292d32
 const seat=(x,z,yaw,y=.043)=>{
  const q=group(x,y,z,yaw,p)
  const tube=(a,b)=>beam(q,a,b,.018,anthracite)
  box(q,0,.431,0,.441,.063,.444,anthracite)
  for(let s of [-1,1]){
   const u=s*.187
   tube([u,.418,.164],[u+s*.018,.012,.219])
   tube([u,.412,-.173],[u,.201,-.177])
   tube([u,.201,-.177],[u+s*.023,.014,-.223])
   tube([u,.374,-.173],[s*.152,.638,-.211])
   tube([s*.152,.638,-.211],[s*.195,.802,-.26])
   tube([s*.195,.802,-.26],[s*.184,.85,-.274])
   tube([s*.184,.85,-.274],[s*.129,.876,-.28])
   for(let v of [-1,1])post(q,u+s*.019,.014,v*.217,.027,.026,0x181918)
  }
  tube([-.143,.877,-.277],[.143,.877,-.277])
  tube([-.158,.651,-.219],[-.072,.638,-.221])
  tube([.158,.651,-.219],[.072,.638,-.221])
  tube([-.072,.638,-.221],[0,.676,-.222])
  tube([.072,.638,-.221],[0,.676,-.222])
 }
 const paving=group(77.604,.008,207.459,.033,p)
 for(let j=0;j<7;j++)for(let i=0;i<11;i++){
  if(j>=2&&i>=3)continue
  const x=-1.985+i*.394,z=-.194+j*.385
  box(paving,x,.016,z,.387,.035,.379,pick([0xb3a78f,0xb7ab93,0xc2b69c,0xb9b298]),'cement')
  if(i%2===0)gardenFringe(paving,[x-.182,z+.182],[x+.136,z+.183],.022,.109,7,[0x82934e,0x8f984f,0x546b27],()=>.025)
 }
 seat(79.433,207.393,-pi*.5+.081)
 seat(75.962,207.588,pi*.5+.037)
 seat(76.054,209.449,pi*.971)
 seat(72.998,221.316,pi-.32,.012)
 seat(70.338,221.289,-pi+.496,.012)
 // The dark stone has one clipped corner and stands just off the path.
 const stoneBlock=group(78.808,.011,209.351,.153,p)
 box(stoneBlock,0,.228,0,.814,.456,.295,0x625a52,'cement')
 box(stoneBlock,-.054,.489,0,.706,.071,.291,0x6b6357,'cement')
 box(stoneBlock,.339,.487,0,.102,.038,.291,0x6c635b,'cement').rotation.z=-.565
 const lamp=group(74.52,0,209.118,0,p)
 for(let [y,r,h] of [[.183,.117,.364],[.406,.086,.301],[1.41,.054,2.713],[2.768,.106,.169],[3.249,.213,.088],[3.327,.117,.08],[3.401,.043,.116]])post(lamp,0,y,0,r,h,0x303234)
 const glass=new T.CylinderGeometry(.172,.104,.353,6)
 part(lamp,glass,0,3.028,0,1,1,1,0xdddecf,'lamp')
 part(lamp,new T.ConeGeometry(.211,.236,6),0,3.389,0,1,1,1,anthracite)
 for(let i=0;i<6;i++){
  let a=i*pi/3
  beam(lamp,[.105*Math.cos(a),2.842,.105*Math.sin(a)],[.194*Math.cos(a),3.247,.194*Math.sin(a)],.013,anthracite)
 }
 luminaire(p,74.521,3.043,209.117)
 const path=[[73.425,209.377],[75.234,210.39],[78.641,210.901],[83.456,210.769]]
 for(let j=1;j<path.length;j++){
  let [a,b]=path[j-1],[x,z]=path[j]
  pathSlope(p,a,b,x,z,1.537,.023,'road',0xb5a9a1,2)
  walkStrips.push([axis(p,a,b),axis(p,x,z),1.537])
 }
 for(let [a,b,x,z] of [[76.018,207.446,79.437,207.405],[76.034,207.423,76.023,210.463]])walkStrips.push([axis(p,a,b),axis(p,x,z),.893])
 const bed=group(71.649,.032,220.974,.035,p)
 for(let j=0;j<28;j++){
  const at=i=>[1.918*Math.cos(i*tau/28),.01,1.093*Math.sin(i*tau/28)]
  face(bed,[[0,.013,0],at(j),at(j+1)],0x5a473a,'lot')
 }
 for(let j=-2;j<3;j++){
  let w=1.629-.139*j*j
  floweringBorder(bed,[[-w,j*.352],[w,j*.352]],.018,.318,0x5d6b35,[0xcc7233,0xe68e77,0xa94753,0x88313d])
 }
 for(let [x,z,h,r,c] of [[74.876,211.627,5.234,1.713,0x869533],[83.333,205.908,3.126,.924,0x709134]]){
  onSite(p,x,z,(x,s)=>tree(x,s,h,r,c,14,.634,.053))
  for(let i=0;i<3;i++){
   const u=x+.535*Math.cos(i*tau/3),b=z+.548*Math.sin(i*tau/3)
   post(p,u,.616,b,.023,1.231,0x9a856a)
   beam(p,[u,1.014,b],[x,1.106,z],.014,0x354234)
  }
 }
 onSite(p,81.183,211.931,(x,s)=>bush(x,s,.791,1.218,0x586328))
 seed=save
}
