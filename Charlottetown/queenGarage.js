// Street View source: White garage and chain link (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=wG5smubyn6lLMXm-lqr62g&heading=329&pitch=-2&fov=83.48
// The plane of the doors comes from four directions on Queen and
// three stations on Pond. X on pondHomes runs toward Queen, local
// positive Z looks across the road at the opposite properties.
const pondHomes=group(0,0,0,-pi*.5)
function fifteenBank(x,z){
 const depth=-z
 const run=softstep(91.941,105.968,depth)*softstep(119.551,113.193,depth)
 const tilt=.919+.253*softstep(-25.116,-14.837,x)
 const edge=softstep(-38.131,-33.46,x)*softstep(-6.291-.084*(depth-93),-12.298,x)
 return .019+edge*(.09*softstep(91.136,93.146,depth)+tilt*run)
}
{
 const save=seed
 seed=4561
 const p=pondHomes
 const bank=(x,z)=>[fifteenBank(x,z),.057+.06*Math.cos(4*z)*Math.cos(2.5*x),0,.21]
 gardenSurface(p,-38.131,-6.291,-119.551,-91.118,bank,.343)
 const q=group(-15.889,1.217,-106.871,.014,p)
 box(q,0,-.647,-3.707,6.294,1.326,7.41,0x9c9990,'cement')
 house(q,6.307,7.425,2.542,1.253,0xf1f1eb,false,0x898b8d,.042)
 box(q,0,2.541,-3.743,6.81,.155,7.973,0xeae5d7)
 for(let s of [-1,1]){
  box(q,3.245*s,2.559,-3.708,.165,.129,8.002,white)
  post(q,3.194*s,1.21,-7.367,.05,2.486,white)
  beam(q,[s*3.194,.056,-7.367],[s*3.199,-.066,-7.804],.054,white)
 }
 const doorFace=group(-.739,.012,.051,0,q)
 box(doorFace,0,1.083,.018,2.884,2.21,.091,0x655f57)
 for(let i=0;i<4;i++){
  box(doorFace,0,.276+.536*i,.075,2.749,.529,.077,0xe3e0d9)
  for(let j=-1;j<=1;j++){
   const x=j*.861,y=.271+i*.536
   box(doorFace,x,y,.12,.769,.43,.027,white)
   box(doorFace,x,y,.137,.693,.34,.018,i===3?0x21262a:0xeae9e3,'plain')
  }
 }
 for(let s of [-1,1])box(doorFace,s*1.437,1.115,.114,.132,2.276,.212,white)
 box(doorFace,0,2.214,.11,2.991,.112,.221,white)
 box(doorFace,0,1.051,.184,.144,.04,.026,iron)
 pane(q,1.837,1.578,.015,.643,1.103)
 const side=group(-3.168,0,-4.134,-pi/2,q)
 door(side,0,.097,.011,0xeae8e1)
 // Full-width sloping asphalt apron, down to the separate sidewalk.
 const point=(i,s)=>{
  const t=i/29,x=-16.751+.192*t+s*(2.986+.221*(1-t)),z=-92.963-14.075*t
  return [x,fifteenBank(x,z)+.028,z]
 }
 for(let i=0;i<29;i++)face(p,[point(i,-1),point(i,1),point(i+1,1),point(i+1,-1)],0xe1dbd0,'washed')
 for(let [x,z,a,c] of [[.363,.762,-.074,0x393939],[1.134,.707,.076,0x47603d]]){
  const bin=group(x,.009,z,a,q)
  box(bin,0,.527,0,.559,.883,.673,c)
  box(bin,0,1.007,0,.635,.092,.714,c)
  box(bin,0,1.066,-.03,.502,.043,.476,c)
  box(bin,0,.951,.375,.558,.076,.08,iron)
  for(let s of [-1,1]){
   post(bin,s*.298,.144,-.238,.13,.084,iron).rotation.z=pi/2
   box(bin,s*.242,.62,.347,.034,.581,.028,c)
  }
 }
 const carPad=group(-17.852,fifteenBank(-17.852,-102.724)-.023,-102.724,0,p)
 carPad.rotation.x=.09
 car(0,0,pi-.051,0xf3f3f1,0,carPad).userData.vehicle.subject='Sedan facing three garage windows'
 // Posts follow the rise along Queen, including the short return
 // between the garage and the navy bungalow.
 function chain(x,z,u,t){
  const n=Math.ceil(Math.hypot(u-x,t-z)/2.494)
  let prev
  for(let i=0;i<=n;i++){
   const a=x+(u-x)*i/n,b=z+(t-z)*i/n,lo=fifteenBank(a,b)
   post(p,a,lo+.599,b,.029,1.193,0x818583)
   post(p,a,lo+1.187,b,.043,.048,0x959692)
   if(prev){
    const [v,y,w]=prev
    beam(p,[v,y+1.139,w],[a,lo+1.139,b],.025,0x959590)
    beam(p,[v,y+.072,w],[a,lo+.072,b],.012,0x83868a)
    face(p,[[v,y+.076,w],[v,y+1.138,w],[a,lo+1.138,b],[a,lo+.076,b]],0x868989,'chain')
   }
   prev=[a,lo,b]
  }
 }
 chain(-6.697,-94.416,-8.489,-116.839)
 chain(-8.489,-116.839,-22.36,-116.776)
 seed=save
}
