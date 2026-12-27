// A tiled field of optical depth for two wind-sheared cloud layers.
const weatherUniforms={
 skySun:{value:sunVector.clone().normalize()},
 skyDay:{value:1},skyDusk:{value:0},drift:{value:0},overcast:{value:.26},wetness:{value:0},
 haze:{value:new T.Color(0xc4d8e5)},illumination:{value:1}
}
const field=(()=>{
 let N=768,n=new Float32Array(N*N),bytes=new Uint8Array(N*N)
 let state=374
 const random=()=>((state=Math.imul(1664525,state)+1013904223>>>0)/4294967296)
 for(let k=3;k<=384;k*=2){
  const u=Float32Array.from({length:k*k},random),amp=.39*(3/k)**.614
  for(let j=0;j<N;j++){
   let a=k*j/N,b=Math.floor(a),row=b*k,next=(b+1)%k*k,t=a-b;t=t*t*(3-2*t)
   for(let i=0;i<N;i++){
    let p=k*i/N,q=Math.floor(p),q2=(q+1)%k,f=p-q;f=f*f*(3-2*f)
    let l=u[row+q]*(1-f)+u[row+q2]*f,h=u[next+q]*(1-f)+u[next+q2]*f
    n[j*N+i]+=(l+(h-l)*t-.5)*amp
   }
  }
 }
 for(let i=0;i<n.length;i++)bytes[i]=Math.max(0,Math.min(255,Math.round(127+n[i]*514)))
 let t=new T.DataTexture(bytes,N,N,T.RedFormat)
 t.wrapS=t.wrapT=T.RepeatWrapping;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=true;t.needsUpdate=true
 return t
})()
const shaderClimate=`
 uniform vec3 skySun;
 uniform float skyDay;
 uniform float skyDusk;
 uniform float drift;
 uniform float overcast;
 uniform float wetness;
 uniform vec3 haze;
 uniform float illumination;
`
const sky=new T.Mesh(new T.SphereGeometry(350,48,32),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,
 uniforms:{...weatherUniforms,mist:{value:field}},
 vertexShader:'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:shaderClimate+`
 varying vec3 p;
 uniform sampler2D mist;
 float density(vec2 point){
   float c=texture2D(mist,point).r;
   float edge=texture2D(mist,point*2.83+vec2(.34,.31)).r;
   return .79*c+.21*edge+.09*(texture2D(mist,point*8.73).r-.5);
 }
 void main(){
  vec3 d=normalize(p);
  float elevation=max(.001,d.y),viewSun=clamp(dot(d,skySun),0.,1.);
  float horizon=pow(elevation,.39);
  float scatter=pow(viewSun,7.)*.24+pow(viewSun,33.)*.28+pow(viewSun,890.)*1.24;
  float blanket=smoothstep(.56,.999,overcast);
  vec3 zen=mix(vec3(.003,.008,.022),vec3(.032,.178,.522),skyDay);
  zen=mix(zen,vec3(.43,.499,.582)*(.03+.97*skyDay),blanket);
  vec3 blue=mix(haze,zen,clamp(1.17*horizon-.03,0.,1.));
  vec3 diskLight=mix(vec3(1.,.924,.802),vec3(1.05,.462,.128),skyDusk);
  blue+=diskLight*(scatter*(1.-blanket)*skyDay+skyDusk*pow(viewSun,2.)*.51*pow(1.-elevation,5.5));
  blue+=vec3(2.8,1.7,.74)*skyDay*(1.-blanket)*smoothstep(.99992,.999987,viewSun);
  vec2 path=d.xz/(elevation+.026);
  vec2 horizonCloud=path*vec2(.131,.12)+vec2(.392+drift*.00022,.41);
  float mean=density(horizonCloud);
  float light=density(horizonCloud+.034*skySun.xz+vec2(.016));
  float shadow=clamp((mean-light)*1.28+.38*mean,0.,1.);
  float cutoff=.91-overcast*.781;
  float c=smoothstep(cutoff-.087,cutoff+.115,mean)*smoothstep(.027,.23,elevation);
  float fibers=texture2D(mist,path*vec2(.081,.263)+drift*.000143).r;
  fibers*=texture2D(mist,path*vec2(.414,.819)+drift*.00014).r;
  vec3 cloud=mix(vec3(.966,.975,.998),vec3(.222,.307,.417),shadow);
  cloud=mix(cloud,vec3(.388,.435,.491),blanket*.788);
  cloud=mix(cloud,vec3(1.04,.487,.271),skyDusk*viewSun*.411);
  cloud*=mix(.027,1.,skyDay);
  vec3 rgb=mix(blue,cloud,clamp(c+smoothstep(.347,.994,fibers)*.365*smoothstep(.037,.45,elevation),0.,1.));
  rgb=mix(haze,rgb,smoothstep(-.08,.095,d.y));
  gl_FragColor=vec4(rgb,1.);
  #include <colorspace_fragment>
 }`}))
sky.frustumCulled=false;sky.renderOrder=1000
scene.add(sky)
