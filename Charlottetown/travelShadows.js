// Shadows stay on the road as the moving body rolls. Project the sill and
// cabin towards the ground along the same sun as the full static shadow map.
const vehiclePads=new Map()
function drivingShadow(model,kind){
 const [length,width,R,base,,height,back,front]=designs[kind]
 if(!vehiclePads.has(kind)){
   let mat=new T.ShaderMaterial({
    transparent:true,depthTest:true,depthWrite:false,side:T.FrontSide,
    uniforms:{...weatherUniforms,boxDim:{value:new T.Vector4(width,length*.5,base*.5,height)},cab:{value:new T.Vector2(back,front)}},
    vertexShader:shaderClimate+`
    varying vec2 metres;
    varying vec2 skew;
    void main(){
      metres=position.xy*14.;
      vec3 delta=-skySun/max(.275,skySun.y);
      skew=vec2(dot(delta,normalize(modelMatrix[0].xyz)),dot(delta,normalize(modelMatrix[1].xyz)));
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,
    fragmentShader:shaderClimate+`
    varying vec2 metres;
    varying vec2 skew;
    uniform vec4 boxDim;
    uniform vec2 cab;
    float rounded(vec2 q,vec2 span,float r){
      vec2 d=abs(q)-span+r;
      return min(max(d.x,d.y),0.)+length(max(d,0.))-r;
    }
    void main(){
      vec2 p=metres;
      vec2 b=boxDim.xy;
      float t=boxDim.z;
      float tyre=rounded(vec2(abs(p.x)-b.x+.093,abs(p.y)-t),vec2(.116,.225),.083);
      float body=rounded(p,b*vec2(.967,.961),.459);
      float shade=.669*(1.-smoothstep(-.45,.28,body))+.116*(1.-smoothstep(-.29,.842,body));
      shade=max(shade,.946*(1.-smoothstep(-.02,.158,tyre)));
      if(skySun.y>.036){
        float low=rounded(p-.326*skew,b,.208),mid=rounded(p-.751*skew,b,.28);
        float high=rounded(p-boxDim.w*skew+vec2(0.,(cab.x+cab.y)*.5),vec2(b.x*.863,(cab.y-cab.x)*.5),.281);
        float core=rounded(p-skew*(.821+boxDim.w)*.5+vec2(0.,(cab.x+cab.y)*.5),vec2(b.x*.92,(cab.y-cab.x)*.5),.301);
        float projected=min(min(low,mid),min(high,core));
        float coverage=1.-smoothstep(-.081,.144,projected);
        shade=max(shade,coverage*.618*(1.-.874*overcast)*smoothstep(.071,.31,skySun.y));
      }
      if(shade<.009)discard;
      gl_FragColor=vec4(.014,.014,.016,shade);
      #include <colorspace_fragment>
    }`
   })
   vehiclePads.set(kind,mat)
 }
 const pad=new T.Mesh(plane,vehiclePads.get(kind))
 pad.rotation.x=-pi*.5
 pad.scale.set(14,14,1)
 pad.position.y=.073
 scene.add(pad)
 model.userData.shadow=pad
 return pad
}
function updatePads(eye,bird){
 for(let c of cars)if(c.moving){
   const q=c.q,pad=q.userData.shadow
   if(!pad)continue
   let z=q.position.z,x=q.position.x
   let d=(eye.x-x)**2+(eye.z-z)**2
   pad.visible=!bird&&!c.hidden&&d<84**2&&(c===pilot||driving||d>=(!live&&!playing?28.09:2.89))
   if(pad.visible){
    pad.position.set(x,.071,z)
    pad.rotation.order='YXZ'
    pad.rotation.y=q.rotation.y
    terrain.place(pad)
   }
 }
}
