// Street View source: Steps on the Euston lawn (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=I7N59XNx1bIwkrx6F2YpKg&heading=358&pitch=-7&fov=99.71
// The grass bank rises away from the concrete panels. The upper extent
// is estimated between the Euston threshold and the basement lights.
{
 const save=seed
 seed=322939
 const limit=u=>Math.max(0,Math.min(1,u))
 function level(x,z){
  const road=(x+445.95)*.949929-(z-544.9)*.312476
  const apron=limit((road-4.675)/5.296)
  const gable=limit((z-610.229+.047*(x+416))/6.126)
  const side=limit((-x-396.816)/11.296)
  return .009+.917*apron*gable*side*limit((630.766-z)/3.141)
 }
 gardenSurface(root,-421.213,-396.653,606.354,630.847,(x,z)=>[level(x,z),0,0,0],.299)
 const a=[-415.119,622.695],b=[-407.343,620.828]
 const height=(x,z)=>Math.max(.104,level(x,z)+.047)
 // Shallow risers are visible between the downhill end of the
 // handrail and the landing. Keep the grass under the walk.
 const steps=group(a[0],0,a[1],.236)
 for(let j=0;j<13;j++){
  const x=.307+j*.615
  const y=height(a[0]+(x+.214)*.972,a[1]-(x+.214)*.233)
  box(steps,x,y*.5,0,.609,y,.916,0xb4a795,'cement')
  box(steps,x-.284,y-.025,0,.046,.05,.919,0x9c907c,'cement')
 }
 const rail=(t,y)=>{
  const x=a[0]+(b[0]-a[0])*t+.131,z=a[1]+(b[1]-a[1])*t+.48
  return [x,height(x,z)+y,z]
 }
 for(let t of [.128,.464,.823])beam(root,rail(t,-.132),rail(t,.918),.022,0x5a554a)
 for(const [u,v] of [[.105,.464],[.464,.858]])beam(root,rail(u,.931),rail(v,.931),.037,0x494438)
 tree(-412.359,-621.039,14.623,5.86,0x536828,31,1.358)
 for(const [x,z] of [[-411.762,620.471],[-412.512,620.841],[-408.849,622.796],[-408.352,617.087]]){
  clippedShrub(root,x,level(x,z),z,.497,.743,.559,0x486227)
 }
 gardenFringe(root,a,b,.493,.063,141,[0x627333,0x7f863b,0x6c8329],level)
 powerRun(root,[[-423.09,596.71,9.896,null],[-411.801,631.104,10.37]],[6.856,7.115,7.446],.613)
 box(root,-411.439,1.672,631.104,.376,1.622,.517,0x5f4e42)
 box(root,-411.439,2.524,631.104,.436,.117,.592,0x463c33)
 post(root,-411.632,4.109,631.302,.031,3.367,0x656659)
 seed=save
}
