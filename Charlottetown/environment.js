// Offline angular radiance strips ray-traced from the reconstructed meshes.
pending++
const localLight=loader.load(angles,()=>{pending--;dirty=true},undefined,()=>{pending--})
localLight.flipY=false;localLight.generateMipmaps=false
localLight.minFilter=T.LinearFilter;localLight.magFilter=T.LinearFilter
localLight.colorSpace=T.SRGBColorSpace
const radiance=(()=>{
 let [columns,rows,width,height]=probeSpecs.grid
 const positions=probeSpecs.positions,step=3.2
 let xs=positions.map(x=>x[0]),zs=positions.map(x=>x[1])
 const x0=Math.min(...xs)-83,z0=Math.min(...zs)-83
 const W=Math.ceil((Math.max(...xs)+83-x0)/step),H=Math.ceil((Math.max(...zs)+83-z0)/step)
 const values=new Float32Array(W*H*4)
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){
  let x=x0+(i+.5)*step,z=z0+(j+.5)*step
  let best=1e8,k=0
  for(let a=0;a<positions.length;a++){
   let d=(x-xs[a])**2+(z-zs[a])**2
   if(d<best){best=d;k=a}
  }
  values.set([xs[k],zs[k],k%columns,Math.floor(k/columns)],(i+j*W)*4)
 }
 let t=new T.DataTexture(values,W,H,T.RGBAFormat,T.FloatType)
 t.minFilter=T.NearestFilter;t.magFilter=T.NearestFilter;t.needsUpdate=true
 return {reflectionCenters:{value:t},lookupBounds:{value:new T.Vector4(x0,z0,W*step,H*step)},
 localLight:{value:localLight},angularSize:{value:new T.Vector4(columns,rows,width,height)},skyPattern:{value:field}}
})()
const ambientRadiance=shaderClimate+terrain.glsl+`
 uniform sampler2D reflectionCenters;
 uniform sampler2D localLight;
 uniform vec4 lookupBounds;
 uniform vec4 angularSize;
 uniform sampler2D skyPattern;
 vec4 surfaceSample(vec2 tile,vec3 ray){
  float u=atan(ray.x,-ray.z)*.159154943+.5;
  float v=(asin(clamp(ray.y,-1.,1.))+.543)*.61162080;
  vec2 uv=clamp(vec2(u,v),vec2(.002,.005),vec2(.998,.995));
  return texture2D(localLight,(tile+uv)/angularSize.xy);
 }
 vec3 surrounding(vec3 P,vec3 dir,vec2 offset,float sharp){
  vec4 center=texture2D(reflectionCenters,(P.xz-lookupBounds.xy+offset)/lookupBounds.zw);
  vec3 rel=P-vec3(center.x,1.93+roadDatum(P.xz),center.y);
  vec3 ray=normalize(dir*max(23.,length(rel)*1.8)+rel);
  vec4 local=surfaceSample(center.zw,ray);
  float distance=exp2(max(0.,local.a*255.-17.)/28.)-1.;
  // Avoid large parallax shifts for partially covered rays.
  // A single wire otherwise produces a row of flickering points.
  float confidence=smoothstep(.175,.39,local.a);
  if(confidence>0.){
   vec3 corrected=normalize(dir*max(6.,distance+.069)+rel);
   local=mix(local,surfaceSample(center.zw,normalize(mix(ray,corrected,.46))),.44*confidence);
  }
  float edge=smoothstep(.044,.362,local.a)*(1.-smoothstep(.746,.875,dir.y));
  vec2 coord=dir.xz/(max(.065,dir.y)+.026)*vec2(.131,.12)+vec2(.392+drift*.00022,.41);
  float cloud=texture2D(skyPattern,coord).r;
  float cover=smoothstep(.834-overcast*.78,1.04-overcast*.78,cloud);
  float sunward=max(0.,dot(dir,skySun));
  vec3 above=mix(haze,vec3(.049,.237,.563)*skyDay,pow(max(0.,dir.y),.4));
  above=mix(above,vec3(.77,.82,.87)*skyDay,cover);
  above=mix(above,haze,smoothstep(.57,1.,overcast)*.742);
  above+=pow(sunward,36.)*vec3(.97,.897,.8)*(1.-overcast)*skyDay;
  vec3 sky=mix(vec3(.067,.061,.049)*illumination,above,smoothstep(-.13,.073,dir.y));
  vec3 radiance=local.rgb*illumination;
  vec3 col=mix(sky,radiance,edge);
  return col+vec3(1.,.939,.794)*pow(sunward,sharp)*smoothstep(-.05,.22,skySun.y)*(1.-overcast)*(1.-edge);
 }
`
function brighten(shader){
 Object.assign(shader.uniforms,weatherUniforms,radiance)
 shader.fragmentShader=ambientRadiance+shader.fragmentShader
}
