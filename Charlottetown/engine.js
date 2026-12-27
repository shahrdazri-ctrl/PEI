// Software WebGL spends most of its draw time filtering oblique
// ground and foliage textures. Keep normal mipmaps there, reserve
// extra samples for legible signs and preserve full filtering on GPUs.
const filterLimit=renderer.capabilities.getMaxAnisotropy()||1
const textureSamples=(limit,lettering=false)=>Math.min(filterLimit,soft?(lettering?4:1):limit)
let movingDetail=false,stillRatio=1
const lightCell=new T.Vector3(Infinity,0,Infinity)
function setShadows(eye,above){
 let x=above?(minX+maxX)*.5:27*Math.round(eye.x/27),z=above?(minZ+maxZ)*.5:27*Math.round(eye.z/27)
 let bound=above?Math.ceil(Math.hypot(maxX-minX,maxZ-minZ)*.54):84
 if(lightCell.x===x&&lightCell.z===z&&lightCell.y===bound)return
 lightCell.set(x,bound,z)
 sun.target.position.set(x,0,z)
 sun.position.copy(sun.target.position).addScaledVector(sunVector,above?(bound+130)/sunVector.length():1)
 Object.assign(sun.shadow.camera,{left:-bound,right:bound,top:bound,bottom:-bound,near:1,far:above?2*bound+251:398})
 sun.shadow.camera.updateProjectionMatrix()
 sun.shadow.normalBias=above?.15:soft?.049:.028;sun.shadow.bias=above?-.00026:soft?-.000142:-.000059
 renderer.shadowMap.needsUpdate=true
}
