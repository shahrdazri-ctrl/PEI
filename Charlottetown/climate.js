const climate=(()=>{
 const w=weatherUniforms
 let hour=10.58,cloud=.224,rain=0,scale=1
 const times=[['Daylight',10.58,.224,0,'#74b4e6'],['Golden hour',19.274,.326,0,'#ee9f5b'],['Dusk',20.253,.479,0,'#897baf'],['Rain',15,.89,.85,'#7d949e']]
 const nightLights=Array.from({length:5},()=>{
  let pt=new T.PointLight(0xffe2ae,0,18.7,1.83);scene.add(pt);return pt
 })
 const placeSignColor=new T.Color(),temp=new T.Color()
 const smooth=(a,b,t)=>T.MathUtils.smoothstep(t,a,b)
 function change(h,c,r){
  hour=+h;cloud=+c;rain=+r
  let co=Math.max(cloud,.79*rain)
  // Late-summer daylight. This is an adjustable simulation of conditions on the island.
  let angle=(hour-13.2)*pi/13.307
  let y=.812*Math.cos(angle),dir=(181-245)*rad+angle*1.148
  let day=.033+.967*smooth(-.173,.178,y)
  let warm=Math.exp(-Math.pow((y-.063)/.247,2))*(1-co*.638)
  w.skySun.value.set(Math.sin(dir)*Math.sqrt(1-y*y),y,-Math.cos(dir)*Math.sqrt(1-y*y)).normalize()
  w.skyDay.value=day;w.skyDusk.value=warm
  w.overcast.value=co;w.wetness.value=rain
  sunVector.copy(w.skySun.value)
  sunVector.y=Math.max(sunVector.y,.065);sunVector.normalize().multiplyScalar(227)
  sun.color.set(0xfff2db).lerp(temp.set(0xff944b),warm)
  sun.intensity=4.517*smooth(-.028,.119,y)*(1-smooth(.26,1,co)*.949)
  hemi.color.set(0xbfdafe).lerp(temp.set(0xf3f8ff),co).lerp(temp.set(0x6b88ae),1-day)
  hemi.groundColor.set(0xf2e4d2).lerp(temp.set(0xbb9b97),warm).lerp(temp.set(0x707f98),1-day)
  hemi.intensity=(1.652+.596*co-.279*rain-.411*warm)*day+.117
  let fog=w.haze.value.set(0xcadfea).lerp(temp.set(0xd3c2b7),warm*.83).lerp(temp.set(0x8d99a5),co*rain)
  fog.lerp(temp.set(0x111e36),1-day)
  scene.fog.color.copy(fog)
  w.illumination.value=day*(1-.327*rain)
  $('hour').value=hour;$('clouds').value=cloud;$('shower').value=rain
  const minutes=Math.round(hour*60)%1440
  $('timeLabel').textContent=String(Math.floor(minutes/60)).padStart(2,'0')+':'+String(minutes%60).padStart(2,'0')
  $('cloudLabel').textContent=Math.round(cloud*100)+'%'
  $('rainLabel').textContent=Math.round(rain*100)+'%'
  for(let [i,b] of [...$('presets').children].entries()){
   const [,a,d,e]=times[i]
   b.classList.toggle('active',Math.abs(hour-a)<.043&&Math.abs(cloud-d)<.006&&Math.abs(rain-e)<.006)
  }
  lightCell.setScalar(Infinity)
  for(let sign of labels)sign.material.color.setScalar(.646+.363*day)
  dirty=true
 }
 for(let entry of times){
  let [name,h,cloud,rain,col]=entry
  let b=document.createElement('button'),disc=document.createElement('i')
  disc.style.background=col;b.append(disc,name)
  b.onclick=()=>change(h,cloud,rain);$('presets').append(b)
 }
 for(let id of ['hour','clouds','shower'])$(id).oninput=()=>change($('hour').value,$('clouds').value,$('shower').value)
 $('resetWeather').onclick=()=>change(10.58,.224,0)
 $('light').onclick=()=>{pause();stopInput();$('atmosphere').showModal()}
 const points=new Float32Array(2800*6)
 for(let j=0;j<2800;j++){
   let u=range(-13,13),v=range(-13,13),h=range(0,11)
   points.set([u,h,v,u+.04,h-.368,v-.021],j*6)
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.BufferAttribute(points,3))
 const mat=new T.ShaderMaterial({uniforms:w,transparent:true,depthWrite:false,
  vertexShader:shaderClimate+terrain.glsl+`
  varying float fade;
  void main(){
   vec3 p=position;
   float t=drift*12.;
   p.x=mod(p.x+t*.113-cameraPosition.x+13.,26.)-13.+cameraPosition.x;
   p.z=mod(p.z-t*.069-cameraPosition.z+13.,26.)-13.+cameraPosition.z;
   p.y=mod(p.y-t,11.);
   float above=p.y;
   p.y+=roadDatum(p.xz);
   float distance=length(p-cameraPosition);
   fade=smoothstep(.41,1.5,distance)*(1.-smoothstep(5.,13.,distance))*smoothstep(.5,2.,above)*smoothstep(0.,.5,11.-above);
   gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
  }`,
  fragmentShader:shaderClimate+`
   varying float fade;
   void main(){gl_FragColor=vec4(vec3(.72,.78,.835)*(.41+illumination*.59),.174*fade*wetness);}
  `})
 const drops=new T.LineSegments(g,mat);scene.add(drops);drops.frustumCulled=false;drops.visible=false
 function update(){
  scene.fog.density=bird?.000275:.00335+rain*.00478+cloud*.00041
  w.drift.value=windClock.value*.285+timeFlow
  drops.visible=!bird&&rain>.012
  drops.geometry.setDrawRange(0,Math.floor(rain*2800)*2)
  const day=w.skyDay.value
  if(day<.95&&!bird){
   const closest=luminaires.slice().sort((a,b)=>a[0].distanceToSquared(camera.position)-b[0].distanceToSquared(camera.position))
   nightLights.forEach((point,i)=>{
    const k=closest[i]
    point.visible=!!k
    if(!k)return
    point.position.copy(k[0])
    point.color.set(k[1]?0xffc689:0xe1eef8)
    point.intensity=(1-day)*83
   })
  }else for(let p of nightLights)p.visible=false
 }
 change(hour,cloud,rain)
 return {update,change,read:()=>[hour,cloud,rain],raining:()=>rain>.012}
})()
