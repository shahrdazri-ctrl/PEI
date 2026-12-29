pending++
const groundAO=loader.load(occlusion,()=>{pending--;dirty=true},undefined,()=>{pending--})
groundAO.flipY=false
// Ground illumination is monochrome. Keep a single GPU channel at full resolution.
groundAO.format=T.RedFormat
groundAO.anisotropy=textureSamples(4)
const aoRect=new T.Vector4(...occlusionBounds)
const receiveContact=new Set(['grass','road','cement','lot','washed','street','lawn','mark','yard','lane','tuft','paving'])
const insertVarying=shader=>{
 shader.vertexShader=terrain.glsl+'varying vec3 worldP; varying float localY;\n'+shader.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\n worldP=(modelMatrix*vec4(transformed,1.)).xyz; localY=worldP.y-roadDatum(worldP.xz);')
 shader.fragmentShader='varying vec3 worldP; varying float localY;\n'+shader.fragmentShader
}
// Share the grass finish where a graded yard feathers into the
// ground mesh. UVs on that mesh repeat every six world metres.
function grassFinish(){
 return `
    float wear=sin(4.12*p.x+sin(5.27*p.y))*cos(6.14*p.y+sin(p.x*6.14));
    vec3 detail=texture2D(map,mat2(.31,-.22,.22,.31)*p).rgb;
    tintRGB*=mix(vec3(.92,.91,.79),vec3(1.17,1.21,1.05),.5+.5*wear);
    tintRGB*=.821+2.15*min(detail,vec3(.23));
    float tint=texture2D(map,p*.365+vec2(.321,.77)).g;
    tintRGB*=mix(vec3(1.184,.912,.837),vec3(.845,1.164,.981),smoothstep(.031,.235,tint));
    tintRGB+=vec3(.009,.016,.006);
  `
}
function surfaceMaterial(m){
 const sh=m==='shade'
 if(sh)return new T.MeshBasicMaterial({map:maps.shade,transparent:true,depthWrite:false,opacity:light.samples ? .34 : 1})
 const mat=new T.MeshLambertMaterial({vertexColors:true,map:maps[m]||null,side:T.DoubleSide})
 const paved=m==='paving'||m==='road'||m==='lot'||m==='washed'||m==='cement'||m==='street'||m==='lane'
 const grass=m==='grass'||m==='lawn'
 const masonry=m==='paintedBlock'||m==='paintedBrick'||m==='faceBrick'
 const autoFinish=m==='autoGlass'||m==='clearcoat'
 const shine=m==='paint'||m==='glass'||m==='displayGlass'
 if(m==='displayGlass'){mat.transparent=true;mat.depthWrite=false;mat.opacity=.354;mat.side=T.FrontSide}
 const shadow=receiveContact.has(m)
 if(m==='chain'){mat.transparent=true;mat.depthWrite=false;mat.forceSinglePass=true}
 if(m==='balcony'){mat.transparent=true;mat.depthWrite=false;mat.opacity=.181;mat.side=T.FrontSide}
 if(m==='drape'){mat.transparent=true;mat.depthWrite=false;mat.opacity=.741}
 mat.onBeforeCompile=shader=>{
  if(paved||shine||autoFinish||m==='sheet')brighten(shader)
  if(m==='lamp'){shader.uniforms.skyDay=weatherUniforms.skyDay;shader.fragmentShader='uniform float skyDay;\n'+shader.fragmentShader}
  if(shadow||shine||autoFinish||masonry||m==='sheet'||m==='cedar'||m==='side'||m==='plain'||m==='block'||m==='redBlock'||m==='brick')insertVarying(shader)
  let effects=''
  if(paved)effects+=`
    vec2 p=vMapUv;
    vec3 base=texture2D(map,mat2(.24,-.18,.18,.24)*p+.2).rgb;
    diffuseColor.rgb *= clamp(.73+1.08*base,vec3(.73),vec3(1.14));
  `
  if(m==='washed')effects+='diffuseColor.rgb=diffuseColor.rgb*1.519+vec3(.053,.049,.046);'
  if(m==='chain')effects+=`
   vec2 edges=abs(fract(vChainUV)-.5);
   float edge=min(edges.x,edges.y);
   float aa=clamp(max(fwidth(vChainUV.x),fwidth(vChainUV.y)),.01,1.);
   float a=mix(1.-smoothstep(.012,.043+aa*.21,edge),.139,smoothstep(.4,1.,aa));
   diffuseColor.a*=a;
  `
  if(m==='chain'){
   shader.vertexShader='varying vec2 vChainUV;\n'+shader.vertexShader.replace('#include <uv_vertex>','#include <uv_vertex>\n vChainUV=uv;')
   shader.fragmentShader='varying vec2 vChainUV;\n'+shader.fragmentShader
  }
  if(m==='lane')effects+=laneMaterial(shader)
  if(m==='barkpole')effects+='diffuseColor.rgb*=vec3(3.28,4.93,5.88);'
  if(m==='cement')effects+='diffuseColor.rgb=pow(diffuseColor.rgb,vec3(.63,.59,.55))*vec3(1.94,1.97,2.04);'
  if(grass)effects+=`
    vec2 p=vMapUv;
    vec3 tintRGB=diffuseColor.rgb;
    ${grassFinish()}
    diffuseColor.rgb=tintRGB;
  `
  if(m==='yard')effects+=yardMaterial(shader)
  if(m==='tuft')shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>','outgoingLight=outgoingLight*.81+diffuseColor.rgb*.132;\n#include <opaque_fragment>')
  if(shadow){
    shader.uniforms.contactAO={value:groundAO}
    shader.uniforms.contactBounds={value:aoRect}
    shader.fragmentShader='uniform sampler2D contactAO; uniform vec4 contactBounds;\n'+shader.fragmentShader
    effects+=`
     vec2 coord=(worldP.xz-contactBounds.xy)/contactBounds.zw;
     float exposure=texture2D(contactAO,coord).r;
     diffuseColor.rgb*=vec3(exposure*exposure*.84+.16, exposure*.99+.01,exposure*.93+.07);
    `
  }
  if(m==="bark")effects+=`diffuseColor.rgb *= vec3(1.51,2.16,2.99);`
  if(m==='block'||m==='redBlock')effects+=`
   float blockLight=dot(texture2D(map,vMapUv).rgb,vec3(.38,.4,.22));
   // Three applies the vertex tint and baked occlusion in color_fragment.
   float mortar=smoothstep(.136,.32,blockLight);
   diffuseColor.rgb=vec3(clamp(.462+2.93*blockLight,.478,1.35))+mortar*vec3(-.087,.151,.237);
  `
  if(m==='roof')effects+='diffuseColor.rgb=diffuseColor.rgb*1.973+vec3(.044,.045,.052);'
  if(masonry)effects+=`
   // Painted masonry has faint mortar joints. Keep the colour of the
   // coating and let the shallow ridges catch raking light. Fade the
   // bond pattern as its period approaches a screen pixel.
   vec2 unit=${m==='paintedBlock'?'vec2(.402,.202)':'vec2(.218,.081)'};
   vec2 cell=vMapUv*3.52/unit;
   vec2 pixel=max(fwidth(cell)*unit,vec2(.0001));
   float tooth=texture2D(map,vMapUv).r;
   cell+=vec2(tooth-.23)*.009;
   cell.x+=mod(floor(cell.y),2.)*.5;
   vec2 dist=(.5-abs(fract(cell)-.5))*unit;
   vec2 extent=max(pixel*.56,vec2(.0003));
   vec2 joint=(1.-smoothstep(vec2(.0007),vec2(.0047)+extent,dist))*
     min(vec2(1.),vec2(.006)/(extent+.003));
   float seam=max(joint.x*.83,joint.y);
   float mottle=texture2D(map,vMapUv*3.19).g;
   float coating=.965+.126*tooth+.052*mottle;
   float shadow=1.-.185*(1.-smoothstep(.17,.98,localY));
   float relief=.00073*tooth-.00127*seam;
   diffuseColor.rgb=vec3(coating*shadow*(1.-.192*seam));
  `
  if(m==='faceBrick')effects+=`
   // The campus face brick has pale recessed mortar. Keep the joint
   // coverage filtered with the painted masonry code above.
   vec2 course=floor(cell);
   float firing=fract(52.982*fract(dot(course,vec2(.06711,.00584))));
   float amount=(firing-.5)*.221;
   vec3 clay=vec3(1.+amount,1.+1.29*amount,1.+1.48*amount);
   diffuseColor.rgb=coating*shadow*mix(clay,vec3(1.21,2.47,3.32),seam*.83);
  `
  if(m==='brick')effects+=`
    diffuseColor.rgb*=vec3(1.96,2.18,2.12);
  `
  if(m==='cedar'||m==='side'||m==='brick'||m==='plain'){
   effects+=`
    float contact=smoothstep(.01,.63,localY);
    diffuseColor.rgb*=mix(vec3(.76,.73,.69),vec3(1.),contact);
   `
  }
  shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n'+effects)
  // Geometric relief from the real-world texel scale. Differentiate the filtered
  // luminance so roughness fades into the distance as the mip level changes.
  if(masonry||['redBlock','block','brick','roof','side','cedar','wood','tin','road','washed','lot','cement','lane'].includes(m)){
   const depth=masonry?'1.0':({cedar:.016,side:.018,wood:.011,tin:.021,road:.043,washed:.047,lot:.059,cement:.007,lane:.036,roof:.055})[m]||.066
   shader.fragmentShader=shader.fragmentShader.replace('#include <normal_fragment_maps>',`
    #include <normal_fragment_maps>
    vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);
    vec3 row1=cross(dy,normal),row2=cross(normal,dx);
    float jac=dot(dx,row1);
    float roughSample=${masonry?'relief':'dot(texture2D(map,vMapUv).rgb,vec3(.261,.635,.104))'};
    vec2 delta=vec2(dFdx(roughSample),dFdy(roughSample));
    vec3 grad=(row1*delta.x+row2*delta.y)*(sign(jac)*${depth}/max(1.e-9,abs(jac)));
    normal=normalize(normal-grad/(1.+length(grad)*1.414));
   `)
  }
  if(shine)shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 normalW=inverseTransformDirection(normal,viewMatrix);
    vec3 dir=reflect(normalize(worldP-cameraPosition),normalW);
    float f=pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);
    vec3 reflection=surrounding(worldP,dir,normalW.xz*3.75,189.);
    float panel=sin(worldP.x*9.421+worldP.z*11.1);
    float gloss=clamp(f*.52+${m==='glass'?.205:m==='displayGlass'?.467:.13},0.,.734);
    outgoingLight=mix(outgoingLight,reflection,gloss);
    ${m==='glass'?`
    float lightVar=cos(worldP.x*.521+worldP.z*.435)+sin(floor((localY+.027)/3.331)*6.708)*.26;
    vec3 warm=vec3(.727,.391,.146)*(.87+.13*panel);
    outgoingLight+=warm*smoothstep(.11,.764,lightVar)*(1.-skyDay)*.64;
    `:''}
    #include <opaque_fragment>`)
  // Sculpted cars use the same local reflection atlas as the fleet.
  // Keep the clear coat separate from the architectural sheet metal
  // and let sky reflections show through overcast and night changes.
  if(autoFinish)shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 eye=normalize(cameraPosition-worldP);
    vec3 n=inverseTransformDirection(normal,viewMatrix);
    vec3 ray=reflect(-eye,n);
    float rim=pow(1.-clamp(abs(dot(eye,n)),0.,1.),4.);
    vec3 env=surrounding(worldP,ray,n.xz*1.06,386.);
    float hit=pow(max(0.,dot(skySun,ray)),143.);
    float exposed=smoothstep(-.119,.19,ray.y);
    float sparkle=illumination*(1.-overcast)*hit;
    ${m==='autoGlass'?`
    vec3 tint=mix(env,vec3(dot(env,vec3(.238,.62,.142))),.277);
    float glare=.105+.153*exposed+.447*rim;
    outgoingLight=mix(outgoingLight*.716,tint,glare)+vec3(.001,.003,.006)*illumination;
    outgoingLight+=vec3(.932,.93,.862)*sparkle*.401;
    `:`
    // The metallic base scatters more strongly toward a reflected
    // sky. Grazing rays pick up the less saturated, polished layer.
    float skyFacing=smoothstep(-.202,.352,ray.y);
    float intensity=mix(.407,1.054,skyFacing)+.11*max(0.,n.y);
    vec3 base=outgoingLight*intensity;
    vec3 colour=mix(vec3(1.),sqrt(max(diffuseColor.rgb,vec3(.01))),.42);
    float gloss=.083+.137*exposed+.368*rim;
    outgoingLight=mix(base,env*colour,gloss);
    outgoingLight+=vec3(.993,.963,.81)*sparkle*.567;
    `}
    #include <opaque_fragment>`)
  if(m==='sheet')shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 n=inverseTransformDirection(normal,viewMatrix);
    vec3 dir=reflect(normalize(worldP-cameraPosition),n);
    vec3 env=surrounding(worldP,dir,n.xz*2.9,132.);
    float metalF=.055+.174*pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);
    outgoingLight=outgoingLight*(1.-metalF)+env*metalF+vec3(.742,.674,.578)*pow(max(0.,dot(skySun,dir)),41.)*.34*illumination;
    #include <opaque_fragment>`)
  if(m==='lamp')shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
    outgoingLight+=vec3(3.6,2.78,1.89)*(1.-skyDay);
    #include <opaque_fragment>`)
  if(paved)shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
    vec2 patchCoord=worldP.xz;
    float k=texture2D(skyPattern,patchCoord*.042).r;
    float grit=texture2D(skyPattern,patchCoord*.521).r;
    float nearGround=1.-smoothstep(.119,.63,localY);
    outgoingLight*=1.012+.117*(k-.5)+.126*(grit-.5);
    vec3 view=normalize(cameraPosition-worldP);
    float grazing=pow(clamp(1.-view.y,0.,1.),4.);
    if(wetness>.01){
      float level=.734-wetness*.413;
      float layer=smoothstep(level-.117,level+.215,k+(grit-.5)*.342)*nearGround;
      float flow=texture2D(skyPattern,patchCoord*.31+drift*.069).r;
      vec3 normalW=normalize(vec3((grit-.5)*.092,1.,(flow-.5)*.093));
      vec3 reflection=surrounding(worldP,reflect(-view,normalW),vec2(0.),60.);
      outgoingLight=mix(outgoingLight*(1.-wetness*.436),reflection,(.045+.68*grazing)*(.33+.67*layer)*wetness);
    }else{
      float wetGlint=pow(max(0.,dot(skySun,reflect(-view,vec3(0.,1.,0.)))),15.);
      outgoingLight+=vec3(1.,.921,.809)*wetGlint*.075*(1.-overcast)*illumination;
    }
    #include <opaque_fragment>`)
  shader.fragmentShader=shader.fragmentShader.replace('#include <tonemapping_fragment>',`
   vec3 peak=max(gl_FragColor.rgb-vec3(.712),vec3(0.));
   gl_FragColor.rgb=gl_FragColor.rgb-peak+.288*(1.-exp(-peak*3.4722));
   #include <tonemapping_fragment>
  `)
 }
 mat.customProgramCacheKey=()=>'town-'+m
 return mat
}

