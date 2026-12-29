// Weathered deck grain runs across the boards. Terrain carries distance
// fields (packed into the colour attribute) to keep the paths feathered.
maps.wood=texture(512,(g,n)=>{
 let p=g.createImageData(n,n)
 let random=9327
 for(let i=0;i<n*n;i++){
  const x=i%n,y=Math.floor(i/n)
  random=(Math.imul(1664525,random)+1013904223)>>>0
  const wave=y+2*Math.sin(x*.01227)*Math.cos(y*.093)+1.31*Math.cos(.02454*x+y*.02454)+.438*Math.sin(x*.0859)
  const bands=Math.pow(Math.abs(Math.sin(.301*wave+.38*Math.cos(y*.221))),10)
  const a=216+35*(random/4294967296-.5)+10*Math.sin(1.596*wave)-20*bands+14*Math.cos(wave*.145)
  const tint=14*Math.sin(.0385*y)
  p.data.set([a+tint*.52,a+tint*.31,a-tint,255],4*i)
 }
 g.putImageData(p,0,0)
})
maps.barkpole=maps.bark
maps.yard=maps.grass
maps.lane=maps.lot
pending++
const roadPattern=loader.load(distress,()=>{pending--;dirty=true},undefined,()=>pending--)
roadPattern.anisotropy=textureSamples(8)
roadPattern.wrapS=roadPattern.wrapT=T.RepeatWrapping
// Generate the same edge interpolation used by the mesh. Its missing chips and
// short grass are in metres, independent of the texture scale on adjacent lots.
function shoulderCode(){
 let body='vec2 centre=vec2(0.,5.5);\n'
 for(let j=1;j<track.length;j++){
  let [s0,x0,w0]=track[j-1], [s,x,w]=track[j]
  if(s0>139)break
  body+='centre+=vec2('+(x-x0).toFixed(4)+','+(w-w0).toFixed(4)+')*clamp((along-'+s0.toFixed(2)+')/'+(s-s0).toFixed(2)+',0.,1.);\n'
 }
 return body
}
function laneMaterial(shader){
 shader.uniforms.roadPatina={value:roadPattern}
 shader.uniforms.turfMap={value:photos.grass}
 shader.fragmentShader='uniform sampler2D roadPatina; uniform sampler2D turfMap;\n'+shader.fragmentShader
 return laneShader+shoulderCode()+edgeShader
}
const laneShader=`
 float strip=texture2D(skyPattern,vec2(worldP.x*.082,worldP.z*.04)).r;
 float asphalt=texture2D(map,vMapUv*.47+vec2(.56,-.09)).r;
 diffuseColor.rgb*=.772+strip*.28+.63*asphalt;
 vec2 metre=worldP.xz;
 float along=-metre.y;
 vec2 twist=mat2(.938,-.347,.347,.938)*metre;
 vec3 wear=texture2D(roadPatina,twist*.0839).rgb;
 vec3 secondary=texture2D(roadPatina,metre*.106).rgb;
 float stone=texture2D(map,metre*.744).r;
 float court=smoothstep(114.31,115.39,along)*(1.-smoothstep(130.91,132.63,along))*(1.-smoothstep(.01,1.373,metre.x));
 float carpark=smoothstep(137.,140.,along);
 float footfall=wear.b*.717+secondary.b*.519;
 diffuseColor.rgb=diffuseColor.rgb*vec3(.652,.657,.694)+vec3(.083,.081,.082);
 float fall=smoothstep(.29,.944,footfall);
 vec3 gravel=vec3(.921,.866,.832)*(.206+stone*.54+asphalt*.36);
 diffuseColor.rgb=mix(diffuseColor.rgb,gravel,court*(.455+.4*fall));
 float roughness=clamp(.551+footfall*.431,0.,1.);
 vec3 tint=mix(vec3(1.043,.993,.962),vec3(.983,1.008,1.037),carpark);
 diffuseColor.rgb*=tint*(.814+.302*footfall+court*(.462*fall-.246));
 float chips=abs(wear.r-.42);
 float broken=wear.r*court+secondary.r*mix(.17,.962,court);
 float cracks=(wear.g*.72+secondary.g*mix(.286,.823,court))*roughness+broken*.576;
 diffuseColor.rgb*=1.-clamp(cracks,.0,.812);
 float centreJoin=1.-smoothstep(.001,.029,abs(metre.x-1.176+.155*(along-138.)+.059*(wear.b-.5)+.053*sin(1.464*along)));
 diffuseColor.rgb*=1.-centreJoin*.334*(1.-smoothstep(155.,161.,along))*smoothstep(137.33,139.,along);
 float stain=length((metre-vec2(-3.652,-158.731))*vec2(.651,.463));
 diffuseColor.rgb*=1.-.36*smoothstep(.421,.579,fall)*(1.-smoothstep(.33,1.04,stain));
`
const edgeShader=`
 float dist=abs(metre.x-centre.x)-.5*centre.y;
 float fray=(.593*wear.b+.407*secondary.b-.5)*.21+.175*(stone-.17);
 vec3 ochre=vec3(.962,.679,.477)*(.14+1.03*stone+.092*fall);
 float rim=smoothstep(-.276,.051,dist+fray);
 vec3 turf=texture2D(turfMap,metre*.302).rgb*vec3(.58,.89,.35);
 rim*=1.-smoothstep(106.,114.,along);
 rim*=smoothstep(4.,8.,along);
 // The access lanes use the same asphalt as the centre of Maloney.
 // Fade out the grass at the road edge before the parking bays.
 rim*=1.-smoothstep(.032,.173,dist);
 vec3 ragged=mix(ochre,turf,smoothstep(-.056,.057,dist+fray*.923));
 diffuseColor.rgb=mix(diffuseColor.rgb,ragged,.761*rim);
`
function yardMaterial(shader){
 shader.fragmentShader=shader.fragmentShader.replace('#include <color_fragment>','')
 shader.uniforms.chips={value:maps.lot}
 shader.uniforms.mossStone={value:maps.road}
 shader.fragmentShader='uniform sampler2D chips; uniform sampler2D mossStone;\n'+shader.fragmentShader
 return `
    vec2 P=worldP.xz;
    vec3 turf=texture2D(map,P*.23).rgb;
    vec3 stones=texture2D(chips,P*.4).rgb;
    vec3 bits=texture2D(mossStone,P*.971).rgb;
    float low=texture2D(chips,P*.236).r;
    float big=texture2D(map,P*.0871).r;
    float prickle=clamp(.71*(stones.r-.124)+.416*(bits.r-.142)+.31*(turf.r-.16),-.25,.25);
    float gravel=vColor.x+prickle*.85;
    float tarmac=vColor.y+prickle*.71;
    float small=texture2D(map,P*.85).r;
    float mixTint=clamp((big+small*.47)*2.1,0.,1.);
    vec3 lawn=turf*mix(vec3(.361,.692,.246),vec3(.648,.991,.491),mixTint);
    lawn*=.767+1.7*min(.36,big)+.558*min(.28,small);
    float grit=clamp(.49+vColor.z*.55,.54,1.);
    vec3 sand=vec3(1.12,.896,.626)*((pow(stones,vec3(.972))*.799+bits*.65)*grit+.045);
    sand*=.862+low*1.41;
    vec3 slate=texture2D(mossStone,P*.384).rgb*vec3(.816,.701,.626);
    // A blue value above one selects cool, compacted gravel. Normal
    // lawns and the sandy paths keep their original colour range.
    float compact=smoothstep(1.01,1.5,vColor.z);
    vec3 flecks=vec3(.483,.454,.442)*(stones*.64+bits*.52+.029)*(.74+low*1.61);
    sand=mix(sand,flecks,compact);
    slate=mix(slate,slate*vec3(.643,.712,.808)+bits*.082,compact);
    // Weathered asphalt beyond the pavers. Reuse both stone textures,
    // with broader variation under the tyre arcs and small repairs.
    float bound=smoothstep(1.8,2.39,vColor.z);
    vec3 lotTone=(stones*.41+bits*.56+vec3(.014))*vec3(.327,.332,.358);
    lotTone*=.648+low*1.784+smoothstep(.15,.32,big)*.148;
    // Dark cuts and feathered bitumen repairs are encoded on the
    // same sloping ground mesh as the older aggregate.
    float repair=smoothstep(2.56,3.36,vColor.z);
    lotTone*=1.-repair*(.426+.3*min(1.,low*4.));
    slate=mix(slate,lotTone,bound);
    sand=mix(sand,lotTone,bound);
    // Negative terrain weights describe the red, eroded edge of
    // the Cumberland lawn. Keep isolated grass tufts on the lip.
    float soil=smoothstep(.0,.99,-vColor.z*(1.+prickle*.618));
    vec3 clay=(stones*.76+bits*.42+vec3(.063))*vec3(1.17,.461,.222);
    sand=mix(sand,clay,soil);
    float seam=smoothstep(111.702,114.983,-P.y)*(1.-smoothstep(136.524,139.5,-P.y))*(1.-smoothstep(26.128,29.502,P.x));
    vec3 adjacent=texture2D(map,P/6.).rgb*vec3(.52,.927,.36);
    lawn=mix(adjacent,lawn,max(seam,smoothstep(.12,.93,vColor.z)));
    diffuseColor.rgb=mix(lawn,sand,smoothstep(.301,.671,gravel));
    diffuseColor.rgb=mix(diffuseColor.rgb,mix(sand*vec3(1.,.91,.73),slate,smoothstep(.477,.665,tarmac)),smoothstep(.246,.58,tarmac));
    // Negative asphalt weights reserve the edge for plain turf.
    if(vColor.y<-.5){
     vec2 p=P/6.;
     vec3 tintRGB=texture2D(map,p).rgb*vec3(.552,.922,.423);
     ${grassFinish()}
     diffuseColor.rgb=mix(diffuseColor.rgb,tintRGB,smoothstep(.5,1.5,-vColor.y));
    }
 `
}
