// Street View source: Prince of Wales Campus pedestrian entrance (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=lhKy8q9p0mlKd9aFH4RgQQ&heading=137&pitch=0&fov=100
// Kent is one way past the college. The old continuation of Cumberland
// beyond the crossing is now pedestrian space with two black bollards.
const kentCuts=[[297.4,241.22,252.75],[301.6,241.68,254.11],[307.94,241.47,254],
 [314.43,241.39,253.94],[327.5,241.22,253.81],[347.1,240.96,253.41],[366.5,240.66,253.16],[380,240.51,253.02]]
{
 const save=seed,p=euston
 seed=301298
 const road=curvingRoad(p,kentCuts,0xa89e9a,.036,[false,false])
 road.walk(0,297.4,301.8,1.38,[[299,302]])
 road.walk(0,314.16,380,1.49,[[314,316]])
 road.walk(1,297.4,304,.161,[[303,304]])
 road.walk(1,311.98,380,1.69,[[311,312]])
 for(let x=302.11;x<379;x+=8.97)if(x<297||x>314)patch(p,x,(road.edge(x,1)+road.edge(x,2))/2,3.04,.101,0xe3dbcb,'mark',.045)
 for(let x of [300.77,303.26,312.35,314.79]){
  patch(p,x,247.71,.106,12.25,0xebe3d2,'mark',.045)
 }
 for(let [x,z] of [[303.86,241.111],[309.28,248.45]]){
  post(p,x,.031,z,.408,.027,0x665f59)
  post(p,x,.043,z,.373,.012,0x89847e)
  for(let j=-5;j<=5;j++)box(p,x+j*.055,.051,z,.032,.004,2*Math.sqrt(.103-j*j*.003025),0x393734)
 }
 for(let [x,side] of [[328,0],[354,1]]){
  const dir=side?-1:1,z=road.edge(x,side+1)+1.34*dir
  for(let u of [-1,1])patch(p,x+u*3.72,z,.075,2.67,0xb9c9d4,'mark',.043)
  patch(p,x,z+dir*1.32,7.49,.075,0x819db2,'mark',.043)
  patch(p,x,z,1.34,1.34,0x47648c,'mark',.044)
  for(let j=0;j<26;j++){
   const a=j*.19
   patch(p,x+.34*Math.cos(a),z+.12+.34*Math.sin(a),.095,.09,white,'mark',.046)
  }
  post(p,x+.025,.047,z-.416,.112,.006,white)
  for(let [u,v,w,d] of [[0,-.097,.083,.41],[.18,.019,.42,.085],[.4,.168,.087,.37]])patch(p,x+u,z+v,w,d,white,'mark',.048)
 }
 for(let j=0;j<6;j++)for(let i=0;i<5;i++)patch(p,304.85+i*1.48,254.72+j*1.52,1.469,1.508,0xd4c7b3,'cement',.098)
 for(let x of [306.601,309.741]){
  post(p,x,.814,259.05,.099,1.461,iron)
  post(p,x,1.549,259.05,.113,.068,0x242429)
  recordParcel(p,x,259.05,.25,.25,false,2)
 }
 for(let [x,z] of [[316.16,253.44]]){
  post(p,x,1.24,z,.042,2.42,0x9c958b)
  const q=group(x,2.16,z,pi/2,p)
  for(let [r,d,c] of [[.399,0,white],[.366,.02,0xc2292b]])post(q,0,0,d,r,.03,c).rotation.x=pi/2
  box(q,0,0,.041,.545,.113,.013,white)
 }
 car(337.85,-252.42,pi/2-.01,0x8f9596,0,p)
 car(370.396,-242.448,pi/2-.01,0x1c365d,0,p)
 seed=save
}
