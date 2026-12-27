// The geometry and paint vary by car. Keep one shader program and pass
// the wheel pivot and cabin dimensions as per-material uniforms.
function fleetMaterial(kind){
 const [,,radius,,sill,roof,,,rear,hood]=designs[kind]
 const material=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 material.onBeforeCompile=s=>{
  brighten(s)
  s.uniforms.wheelRadius={value:radius}
  s.uniforms.cabinDims={value:new T.Vector4(sill,roof,hood-.361,rear+.246)}
  const head='uniform float wheelRadius;varying vec3 cabinP;varying vec3 eyeLocal;attribute float braking;varying float brake;attribute vec2 finish;attribute float roll;varying float surface; varying vec3 pWorld;\n'
  const spin='float spin=step(.01,abs(finish.y))*roll;mat2 wheelRot=mat2(cos(spin),sin(spin),-sin(spin),cos(spin));\n'
  s.vertexShader=head+s.vertexShader.replace('#include <color_vertex>',`
    surface=finish.x; brake=braking*(1.-step(.25,abs(finish.x-4.)))*step(0.,-position.z);
    vColor=color;
    if(abs(surface-1.)<.1)vColor*=instanceColor;
  `).replace('#include <beginnormal_vertex>',spin+'\n#include <beginnormal_vertex>\nobjectNormal.yz=wheelRot*objectNormal.yz;')
  .replace('#include <begin_vertex>',`#include <begin_vertex>
    vec2 pivot=vec2(wheelRadius,finish.y);
    transformed.yz=wheelRot*(transformed.yz-pivot)+pivot;
    pWorld=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
    cabinP=transformed;eyeLocal=(cameraPosition-pWorld)*mat3(modelMatrix*instanceMatrix);
  `)
  s.fragmentShader=`
    uniform vec4 cabinDims;
    varying vec3 cabinP;
    varying vec3 eyeLocal;
    varying float brake;
    varying float surface;
    varying vec3 pWorld;
    float shape3D(vec3 o,vec3 ray,vec3 center,vec3 radii){
      vec3 p=(o-center)/radii,d=normalize(ray/radii);
      float t=max(0.,-dot(p,d));
      return 1.-smoothstep(.883,1.046,length(p+t*d));
    }
    vec3 upholstery(vec3 p,vec3 dir){
      float sill=cabinDims.x,top=cabinDims.y,depth=top-sill;
      float setback=cabinDims.z;
      vec3 direction=normalize(dir);
      float silhouette=0.;
      for(int i=0;i<2;i++){
       float a=float(i)*2.-1.;
       vec3 seat=vec3(.411*a,sill-.037,setback);
       silhouette=max(silhouette,shape3D(p,direction,seat,vec3(.288,.273,.117)));
       seat+=vec3(0.,depth*.426,-.046);
       silhouette=max(silhouette,shape3D(p,direction,seat,vec3(.161,.118,.071)));
       seat.z=cabinDims.w;
       silhouette=max(silhouette,shape3D(p,direction,seat,vec3(.144,.115,.081)));
      }
      float low=smoothstep(sill-.127,sill+.213,p.y+.773*direction.y);
      float shade=1.-.593*smoothstep(top-.257,top-.048,p.y);
      float light=.38*low*shade+.02;
      return mix(vec3(.133,.155,.167)*light,vec3(.011,.012,.013),silhouette);
    }
   `+s.fragmentShader.replace('#include <opaque_fragment>',`
   vec3 V=normalize(cameraPosition-pWorld),N=inverseTransformDirection(normal,viewMatrix);
   vec3 R=reflect(-V,N),L=skySun;
   float fresnel=pow(1.-max(0.,dot(V,N)),4.);
   float sharp=pow(max(dot(L,R),0.),97.);
   float skyLevel=smoothstep(-.18,.89,R.y);
   vec3 reflected=surrounding(pWorld,R,vec2(0.),374.);
   float low=smoothstep(.012,.95,pWorld.y-roadDatum(pWorld.xz));
   outgoingLight*=mix(.55,1.,low);
   if(surface>.4){
    float metal=surface>2.4?.42:.118;
    if(surface>3.5)metal=surface>4.5?.051:.18;
    bool glass=surface>1.5&&surface<2.5;
    if(glass)metal=.223;
    float f=(metal+.46*fresnel)*(.49+.51*low);
    if(surface<1.5){
     // A soft reflection from the sky follows the shoulder and bonnet.
     vec3 skyTint=mix(vec3(.128,.158,.181),vec3(.459,.564,.689),skyLevel);
     reflected=mix(reflected,skyTint*illumination,.176*smoothstep(.045,.81,R.y));
    }
    outgoingLight=mix(outgoingLight,reflected,f)+sharp*vec3(1.,.97,.84)*(.33+metal)*illumination*(1.-overcast);
    if(glass){
     vec3 inside=upholstery(cabinP,-eyeLocal)*illumination;
     float rear=1.-smoothstep(cabinDims.z-.417,cabinDims.z-.299,cabinP.z);
     float shade=(1.-smoothstep(.51,1.15,N.y)*.219)*(1.-.38*rear);
     inside*=1.-rear*.83;
     vec3 neutral=mix(reflected,vec3(dot(reflected,vec3(.322,.564,.114))),.353);
     outgoingLight=mix(inside,neutral,clamp(f,.104,.827))*shade+vec3(.002,.006,.009)*illumination;
     outgoingLight+=.32*vec3(.912,.917,.847)*sharp*illumination*(1.-overcast);
    }
   }
   if(surface>3.5&&surface<4.5)outgoingLight+=(1.-skyDay)*diffuseColor.rgb*1.26+brake*vec3(1.592,.08,.037);
   #include <opaque_fragment>`)
 }
 material.customProgramCacheKey=()=>'vehicle'
 return material
}
function carPool(kind,detail){
 const key=kind*2+Number(detail)
 if(autoBatches.has(key))return autoBatches.get(key)
 const max=cars.filter(c=>c.kind===kind).length+3
 const geo=modelCar(kind,detail),mat=fleetMaterial(kind)
 geo.setAttribute('braking',new T.InstancedBufferAttribute(new Float32Array(max),1).setUsage(T.DynamicDrawUsage))
 geo.setAttribute('roll',new T.InstancedBufferAttribute(new Float32Array(max),1).setUsage(T.DynamicDrawUsage))
 const mesh=new T.InstancedMesh(geo,mat,max)
 mesh.name='Vehicle '+kind+(detail?' close':' far')
 mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
 mesh.count=0
 // Instance slots are reassigned when cars change distance or leave the view.
 mesh.userData.instanceFiles=new Array(max).fill(null)
 mesh.userData.instanceSubjects=new Array(max).fill(null)
 mesh.castShadow=false;mesh.receiveShadow=true
 mesh.frustumCulled=false
 scene.add(mesh);autoBatches.set(key,mesh);return mesh
}
const autoSphere=new T.Sphere(v(),3.74)
// INCLUDE parkedShadows
function renderCars(eye,overview){
 updateParkShadows(overview)
 const detailDistance=(movingDetail?19:39)*T.MathUtils.clamp(59/camera.fov,1,2.63)
 for(const pool of autoBatches.values())pool.count=0
 for(let o of cars){
  if(o.hidden||overview&&!o.moving)continue
  if(o.moving){
   o.q.updateWorldMatrix(true,false)
   o.matrix.copy(o.q.matrixWorld)
  }
  const pos=autoSphere.center.setFromMatrixPosition(o.matrix)
  let d=(eye.x-pos.x)**2+(eye.z-pos.z)**2
  // A fixed panorama and its online reference share a camera over the road.
  // Keep passing cars from occluding that camera while motion is paused.
  if(o.moving&&o!==pilot&&!overview&&!driving&&d<(!live&&!playing?28.09:2.89))continue
  if(overview&&d>300**2&&o.moving)continue
  if(!overview&&(d>(movingDetail?119:174)**2||(d>7**2&&!viewVolume.intersectsSphere(autoSphere))))continue
  const pool=carPool(o.kind,!overview&&d<detailDistance**2&&viewVolume.intersectsSphere(autoSphere)),k=pool.count++
  pool.userData.instanceFiles[k]=o.modelFile
  pool.userData.instanceSubjects[k]=o.subject??null
  pool.setMatrixAt(k,o.matrix);pool.setColorAt(k,o.color)
  pool.geometry.attributes.roll.setX(k,o.spin)
  pool.geometry.attributes.braking.setX(k,o.brake?1:0)
 }
 for(const pool of autoBatches.values()){
  pool.visible=pool.count>0
  if(!pool.visible)continue
  pool.instanceColor.needsUpdate=pool.instanceMatrix.needsUpdate=true
  pool.geometry.attributes.roll.needsUpdate=pool.geometry.attributes.braking.needsUpdate=true
 }
}
