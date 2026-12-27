const scene=new T.Scene(),camera=new T.PerspectiveCamera(62,1,.139,760),renderer=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'})
document.body.prepend(renderer.domElement)
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true
scene.fog=new T.FogExp2(0xdce6ec,.0037)
const hemi=new T.HemisphereLight(0xf2f6ff,0xdac9b1,1.75)
scene.add(hemi)
const sun=new T.DirectionalLight(0xfff2df,2.87)
const sunVector=v(-103,170,-83)
sun.position.copy(sunVector);sun.target.position.set(0,0,0);scene.add(sun,sun.target)
const gl=renderer.getContext(),dbg=gl.getExtension('WEBGL_debug_renderer_info')
const soft=dbg&&/swiftshader|llvmpipe/i.test(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL))
let movingDetail=false,stillRatio=1
sun.castShadow=true;sun.shadow.mapSize.setScalar(soft?1536:4096)
const lightCell=new T.Vector3(Infinity,0,Infinity)
function setShadows(eye,above){
 let x=above?0:32*Math.round(eye.x/32),z=above?0:32*Math.round(eye.z/32)
 let bound=above?374:94
 if(lightCell.x===x&&lightCell.z===z&&lightCell.y===bound)return
 lightCell.set(x,bound,z)
 sun.target.position.set(x,0,z)
 sun.position.copy(sun.target.position).addScaledVector(sunVector,above?2.7:1)
 Object.assign(sun.shadow.camera,{left:-bound,right:bound,top:bound,bottom:-bound,near:1,far:above?1260:438})
 sun.shadow.camera.updateProjectionMatrix()
 sun.shadow.normalBias=above?.132:soft?.064:.038;sun.shadow.bias=above?-.00026:soft?-.000142:-.000059
 renderer.shadowMap.needsUpdate=true
}
