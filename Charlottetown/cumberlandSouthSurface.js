// Street View source: Painted ends at the gravel apron (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=C0iPH-HJL9LmnEvwVtqcbg&heading=197.5&pitch=-32&fov=87.52
// Crushed white aggregate accumulates beside the two dropped sections.
// The paint has been clipped by the new infill, especially at the pole.
{
 const low=z=>304.504+.104*softstep(132,153,z)
 const high=z=>314.278-.25*softstep(130,139,z)
 const clay=[0x9e7552,0x88664f,0xa58463,0x916d51]
 function shoulder(at,s,sz){
  let prev
  for(let j=0;j<=220;j++){
   const z=129.17+28.159*j/220
   const x=at(z),b=x+s*range(.4,.61)*sz
   const snow=s===-1?softstep(140.2,145,z)*softstep(153.403,151.431,z):Math.max(softstep(142.771,139.965,z)*softstep(133.141,135.589,z),softstep(150.565,152.31,z))
   const tone=pick(snow>.62?[0xaaa099,0xbfb5a7,0xa79683]:[0x9d9286,0xa29689,0x958676])
   const edge=[b,.0369,z],inset=[x-s*.082,.038,z]
   if(prev)face(p,[prev[0],prev[1],edge,inset],tone,'lot')
   prev=[inset,edge]
   for(let i=0;i<9;i++){
    const u=x+s*range(.018,.69+.18*snow),v=z+range(-.117,.119)
    const w=range(.011,.069),colour=r()<snow*.791?pick([0xb7afa5,0xd8ccc0,0xe4ddd0]):pick(clay)
    patch(p,u,v,w,w*range(.35,1.11),colour,'lot',.039+range(.0001,.0033)).rotateZ(range(-pi,pi))
   }
  }
 }
 shoulder(low,1,1.265)
 shoulder(high,-1,.922)
 const gravel=(x,z,u,t)=>{
  patch(p,(x+u)/2,(z+t)/2,u-x,t-z,0x967962,'lot',.0327)
  for(let k=0;k<121;k++){
   const w=range(.015,.046)
   patch(p,range(x,u),range(z,t),w,w*.61,pick(clay),'lot',range(.035,.04)).rotateZ(range(0,pi))
  }
 }
 gravel(303.006,129.037,304.573,129.447)
 gravel(314.055,128.724,316.381,129.288)
 gravel(316.29,127.968,317.43,129.18)
 face(p,[[314.01,.0322,128.821],[314.01,.0322,129.452],[317.467,.0322,129.452],[317.467,.0322,127.765]],0x947e71,'lot')
 // The southwest driveway has a pair of L ends facing each other.
 for(const [a,b,z,s,d] of [[305.146,306.115,134.039,1,.386],[305.274,306.159,138.634,-1,.36],[305.094,306.325,150.838,1,.312],[305.124,306.07,156.784,-1,.338],[313.477,312.807,138.86,-1,.447],[313.303,312.49,151.92,1,.392]]){
  stripe(a,z,b,z,.094,straw)
  stripe(b,z-.043*s,b,z+d*s,.11,straw)
 }
 for(let z=148.514;z<157;z+=.613){
  const x=305.204+range(-.059,.043)
  stripe(x,z,x+.163,z-.024,.031,0xc9bead)
 }
 for(const [x,z,s]of [[305.55,136.473,1],[305.621,153.786,1],[313.177,136.473,-1],[312.939,155.376,-1]]){
  const ring=group(x,.011,z,s*pi/2,p)
  ring.scale.set(.741,.85,.741)
  noParkingRoundel(ring,0,0,0)
  for(let k=0;k<83;k++){
   const a=range(0,tau),d=range(0,.448)
   patch(p,x+Math.cos(a)*d,z+Math.sin(a)*d,range(.018,.085),range(.01,.044),pick([0xaca29c,0xb8a899,0xa2968a]),'road',.054+range(0,.001)).rotateZ(a)
  }
 }
 // Concentric broken rings with radial webs, visible from north and
 // south of the silver cover near the second driveway.
 const q=group(309.378,0,154.624,.307,p)
 const disk=new T.CylinderGeometry(1,1,1,44)
 part(q,disk,0,.035,0,.606,.006,.606,0x958d84,'road')
 part(q,disk,0,.042,0,.356,.014,.356,0x89847c)
 part(q,disk,0,.049,0,.319,.01,.319,0x4b4843)
 for(let j=0;j<6;j++){
  const hoop=new T.TorusGeometry(.083+j*.046,.009,5,40)
  part(q,hoop,0,.055,0,1,1,1,0xb0aca0).rotation.x=pi*.5
 }
 for(let j=0;j<3;j++){
  const t=j*pi/3
  box(q,0,.056,0,.628,.014,.018,0xa8a499).rotation.y=t
 }
 post(q,0,.054,0,.073,.014,0xa8a59c)
}
