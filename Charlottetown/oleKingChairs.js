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
 const paving=group(77.647,.011,210.064,.235,p)
 for(let j=0;j<10;j++)for(let i=(j>=6?-2:j>=3?-1:0);i<11;i++){
  if(j>=3&&i>=(j>=6?1:2))continue
  const x=-1.985+i*.394,z=-.382+j*.385
  box(paving,x,.016,z,.381,.031,.368,pick([0xb3a78f,0xb7ab93,0xc2b69c,0xb9b298]),'cement')
  if(i%2===0)gardenFringe(paving,[x-.182,z+.182],[x+.136,z+.183],.022,.109,7,[0x82934e,0x8f984f,0x546b27],()=>.025)
 }
 seat(79.57,209.572,-pi*.5+.131)
 seat(75.823,210.583,pi*.5+.201)
 seat(75.835,213.329,pi*1.046)
 seat(72.224,223.753,pi-.761,.012)
 seat(69.529,222.556,-pi+.371,.012)
 // The dark stone has one clipped corner and stands just off the path.
 const stoneBlock=group(79.12,.011,212.445,.213,p)
 box(stoneBlock,0,.228,0,.814,.456,.295,0x625a52,'cement')
 box(stoneBlock,-.054,.489,0,.706,.071,.291,0x6b6357,'cement')
 box(stoneBlock,.339,.487,0,.102,.038,.291,0x6c635b,'cement').rotation.z=-.565
 function parkLight(x,z,scale=1){
 const lamp=group(x,0,z,0,p)
 lamp.scale.y=scale
 for(let [y,r,h] of [[.183,.117,.364],[.406,.086,.301],[1.41,.054,2.713],[2.768,.106,.169],[3.249,.213,.088],[3.327,.117,.08],[3.401,.043,.116]])post(lamp,0,y,0,r,h,0x303234)
 const glass=new T.CylinderGeometry(.172,.104,.353,6)
 part(lamp,glass,0,3.028,0,1,1,1,0xdddecf,'lamp')
 part(lamp,new T.ConeGeometry(.211,.236,6),0,3.389,0,1,1,1,anthracite)
 for(let i=0;i<6;i++){
  let a=i*pi/3
  beam(lamp,[.105*Math.cos(a),2.842,.105*Math.sin(a)],[.194*Math.cos(a),3.247,.194*Math.sin(a)],.013,anthracite)
 }
 luminaire(p,x,3.043*scale,z)
 }
 parkLight(73.651,215.048,1.087)
 parkLight(106.814,210.528,1.061)
 parkLight(106.634,224.117,1.034)
 parkLight(112.013,220.368,1.03)
 // The diagonal paths cross, then diverge again toward the eastern
 // lamps. Separate the crossing surfaces by a few millimetres.
 for(const [elevation,path] of [
  [.023,[[73.425,214.18],[75.234,214.514],[78.641,215.368],[83.456,216.57],[89.722,218.122],[97.344,220.128],[103.544,221.839],[107.869,222.922]]],
  [.0276,[[54.431,219.87],[59.865,218.593],[67.712,216.191],[73.425,214.18],[76.173,213.936],[79.198,213.593],[83.456,212.776]]]
 ])
 for(let j=1;j<path.length;j++){
  let [a,b]=path[j-1],[x,z]=path[j]
  pathSlope(p,a,b,x,z,1.537,elevation,'road',0xb5a9a1,2)
  walkStrips.push([axis(p,a,b),axis(p,x,z),1.537])
 }
 for(let [a,b,x,z] of [[75.784,210.49,79.571,209.572],[75.779,210.495,75.788,213.566]])walkStrips.push([axis(p,a,b),axis(p,x,z),.893])
 const bed=group(70.707,.032,224.44,-.215,p)
 for(let j=0;j<28;j++){
  const at=i=>[1.918*Math.cos(i*tau/28),.01,1.093*Math.sin(i*tau/28)]
  face(bed,[[0,.013,0],at(j),at(j+1)],0x5a473a,'mulch')
 }
 for(let j=-2;j<3;j++){
  let w=1.629-.139*j*j
  floweringBorder(bed,[[-w,j*.352],[w,j*.352]],.018,.318,0x5d6b35,[0xcc7233,0xe68e77,0xa94753,0x88313d])
 }
 for(let [x,z,h,r,c] of [[75.61,227.334,4.493,1.53,0x869533],[83.367,208.484,3.643,.986,0x709134]]){
  onSite(p,x,z,(x,s)=>tree(x,s,h,r,c,14,.634,.053))
  for(let i=0;i<3;i++){
   const u=x+.535*Math.cos(i*tau/3),b=z+.548*Math.sin(i*tau/3)
   post(p,u,.616,b,.023,1.231,0x9a856a)
   beam(p,[u,1.014,b],[x,1.106,z],.014,0x354234)
  }
 }
 onSite(p,82.171,216.499,(x,s)=>bush(x,s,.831,1.441,0x586328))
 onSite(p,73.192,219.637,(x,s)=>tree(x,s,9.341,1.94,0x62762c,24,1.366,.173))
 onSite(p,103.706,227.553,(x,s)=>tree(x,s,8.61,3.061,0x54642a,23,1.523,.266))
 onSite(p,108.181,202.368,(x,s)=>tree(x,s,8.213,3.339,0x53612d,23,1.718,.209))
 seed=save
}
