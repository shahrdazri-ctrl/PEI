// Street View source: Planter beside 249 (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=MyGhnbGPXUgig7nyU27Vlg&heading=324.5&pitch=-19&fov=36.94
// Two short timber courses around bare soil. Small, windblown leafy
// clumps sit on the ends of individual canes with a few flowers.
{
 const keep=seed
 seed=249404
 const bed=group(289.712,0,115.766,.012,euston)
 for(let s of [-1,1]){
  for(let j=0;j<2;j++){
   const y=.402+j*.073
   box(bed,0,y,s*.29,.767,.071,.024,j?0xb09d87:0x948371,'wood')
   box(bed,s*.37,y+.008,0,.025,.072,.559,0x9c8d7e,'wood')
   for(let x of [-.331,-.109,.324])post(bed,x,y,.303*s,.006,.005,0x5b4c3e).rotation.x=pi/2
  }
  for(let z of [-.241,.24])box(bed,s*.334,.346,z,.047,.28,.048,0x8a6846,'wood')
 }
 box(bed,0,.365,0,.714,.166,.548,0x594636,'lot')
 for(let j=0;j<68;j++){
  const x=range(-.347,.347),z=range(-.26,.269)
  patch(bed,x,z,range(.017,.059),range(.012,.039),pick([0x6a5140,0x4d4331,0x8a7658]),'lot',.449+range(.001,.007)).rotateZ(range(-2,2))
 }
 const greens=[0x677b25,0x5d8028,0x476522,0x597129,0x63752a]
 for(let [x,z,h] of [[-.271,.153,.891],[-.288,.013,1.157],[-.231,.053,.982],[-.218,-.123,1.041],[-.163,-.22,1.303],[.139,-.173,1.127],[.237,-.058,1.043],[.144,.066,.685],[.181,.148,.591],[.13,.136,.736]]){
  const p=[x*.517,.441,z*.441],stem=[x*.84,h*.762,z*.857]
  beam(bed,p,stem,.014,0x755542)
  beam(bed,stem,[x,h,z],.01,0x867462)
  for(let j=0;j<12;j++){
   const t=[x+range(-.095,.095),h+range(-.103,.054),z+range(-.093,.093)]
   beam(bed,[x,h-.044,z],t,.003,0x786250)
   const k=bed.localToWorld(v(...t))
   spray(k.x,k.y,k.z,.091,.073,.087,pick(greens))
   if(j===5&&h>1.21)part(bed,new T.DodecahedronGeometry(.018),...t,1,.8,1,0xbd556d)
  }
 }
 recordParcel(bed,0,0,.768,.596,false,1)
 seed=keep
}
