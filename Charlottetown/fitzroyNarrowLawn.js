// Street View source: Cottage path and stoop (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=u02XmDigVDjAihl4_MDQAQ&heading=139&pitch=-7&fov=43.02
// Four small concrete slabs follow the larger broken pads by the
// shop. The faint second path runs between the two houses, with
// grass showing through several of the joints.
{
 const p=euston,edge=265.721,end=272.036
 const greens=[0x3f571e,0x314d28,0x4d642a,0x4c6326,0x69733a]
 const dry=[0x595e33,0x696940,0x626228,0x737340]
 function height(x,z){
  const ramp=shopGrade(x,z)
  const close=softstep(130.025,135.683,z)
  const t=.132+.287*close+.095*softstep(135.737,145.233,z)
  const rough=.013*Math.sin(x*4.26+z*1.388)*Math.sin(z*4.584)
  const grade=t+rough*close+.045*softstep(130.22,131.226,z)*(1-close)
  const foot=grade-.431*Math.max(0,130.076-z)
  return ramp+(foot-ramp)*softstep(edge,266.923,x)
 }
 const line=z=>271.508-.027*(z-133)
 const path=(x,z)=>{
  const joint=softstep(.471,.231,Math.abs(x-line(z)+.03*Math.sin(3.873*z)))
  const front=softstep(266.771,266.342,x)*softstep(134.7,133.161,z)
  return [height(x,z),.082+joint*.476+front*.178,.095+joint*.288,.881+joint*.235]
 }
 gardenSurface(p,edge,end,129.884,151.846,path,.148)
 gardenSurface(p,270.174,end,151.846,155.443,path,.21)
 const tuft=(a,b,r,h,n,c=greens)=>gardenFringe(p,a,b,r,h,n,c,(x,z)=>height(x,z)+.004)
 function slab(x,z,w,d,tone,lift=.015,yaw=0){
  const stone=group(x,height(x,z)+lift-.071,z,yaw,p)
  stone.rotation.order='YXZ'
  stone.rotation.x=-Math.atan2(height(x,z+d*.49)-height(x,z-d*.49),.98*d)
  stone.rotation.z=Math.atan2(height(x+w*.49,z)-height(x-w*.49,z),.98*w)
  box(stone,0,0,0,w,.142,d,tone,'cement')
  for(let s of [-1,1])tuft([x-w*.491,z+s*d*.5],[x+w*.489,z+s*d*.5],.041,.063,39,dry)
 }
 for(let [x,z,w,d,yaw] of [[266.171,130.51,.704,.731,.009],[266.205,131.429,.653,.728,-.031],
  [266.216,132.24,.599,.66,.026],[266.238,133.071,.609,.712,-.077],
  [265.16,130.902,1.161,1.57,-.023],[265.127,132.855,1.171,1.462,.017],
  [265.105,134.019,1.184,.491,-.036]]){
  slab(x,z,w,d,pick([0x999894,0x8c8b86,0x989997,0x8b8680]),.026,yaw)
 }
 for(let i=0;i<19;i++){
  const z=130.341+i*.534
  slab(line(z)+range(-.039,.045),z,.487,.467,pick([0x625f54,0x7f7667,0x71695b]),.012,range(-.047,.048))
 }
 // Long tufts in front of the foundation, shorter growth at the path.
 for(let [x,z,w,h] of [[266.998,134.011,.503,.209],[267.317,134.316,.838,.337],
  [267.563,135.123,1.236,.189],[269.811,135.178,1.024,.252],
  [270.243,135.042,.618,.294],[270.601,134.325,.397,.146]]){
  tuft([x-w*.45,z-.032],[x+w*.531,z+.041],.224,h,Math.round(625*w))
  tuft([x-w*.351,z-.082],[x+w*.312,z+.138],.173,h*.69,Math.round(166*w),dry)
 }
 for(let i=0;i<52;i++){
  const x=range(266.774,271.079),z=range(130.35,134.761)
  tuft([x-.147,z-.052],[x+.102,z+.032],.109,range(.043,.117),25)
 }
 for(let i=0;i<55;i++){
  const x=range(266.77,271.088),z=range(130.32,134.719)
  tuft([x-.15,z-.069],[x+.174,z+.038],.173,range(.062,.123),75)
 }
 for(let s of [-1,1]){
  tuft([271.852+s*.469,130.23],[271.463+s*.45,144.41],.155,.109,787)
  tuft([266.203+s*.392,130.206],[266.199+s*.367,133.73],.094,.128,271)
 }
 tuft([266.717,130.144],[271.118,130.13],.093,.091,826)
 // Short boards across the strip by the wall on the left of the path.
 const timber=group(271.798,.456,136.651,.095,p)
 for(let z of [-.181,.171])box(timber,0,0,z,.562,.036,.074,0x82735c,'wood')
 for(let x of [-.211,.213])box(timber,x,.018,0,.061,.052,.466,0x83765b,'wood')
}
