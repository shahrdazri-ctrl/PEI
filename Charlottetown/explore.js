const refs=Object.entries(stations).flatMap(([name,group])=>group.map(([x,z,id])=>[x,z,id,name]))
const lookup=new Map(refs.map(k=>[k[2],k]))
// Refine the eye for exact Street View comparison stations only. Walking,
// touring between stations and chase cameras keep their own ground level.
const captureHeights=new Map(Object.entries(comparisonHeights).map(([id,height])=>{
 const [x,z]=lookup.get(id)
 return [x+','+z,height]
}))
const clamp=T.MathUtils.clamp,rad=pi/180,canvas=renderer.domElement,ptr=new Map()
const startIcon=$('play').innerHTML,coarse=matchMedia('(pointer:coarse)').matches
const overviewBounds=(()=>{
 const xs=refs.map(r=>r[0]),zs=refs.map(r=>r[1])
 return [Math.min(...xs)-44,Math.max(...xs)+44,Math.min(...zs)-58,Math.max(...zs)+63]
})()
const [minX,maxX,minZ,maxZ]=overviewBounds
const stops=presets.map(([name,pid,compass,pitch,fov])=>pid?[...lookup.get(pid).slice(0,2),compass-245,pitch,fov]:[(minX+maxX)*.5,(minZ+maxZ)*.5,0,-89.98,58])
let selected=-1,x=0,z=0,heading=0,pitch=0,fov=62,bird=false,playing=false,lastTime=0,keys={},tour=0,live=false
let driving=false,enableBob=false,flyZoom=1,hintTimer,stickX=0,stickZ=0,trip=0,runTime=0,looking=false,fitHeight=0,menuOpen=false,timeFlow=0
const dialogs=[...document.querySelectorAll('dialog')]
const mainUI=document.body
function notifyUser(message,duration=3450){
 clearTimeout(hintTimer)
 $('hint').textContent=message;$('hint').hidden=false
 hintTimer=setTimeout(()=>$('hint').hidden=true,duration)
}
function matchPlaza(street){
 if(street==='Pond Street'||street==='University Avenue')mallView=street
}
function select(i){
 selected=i
 if(i>=0&&presets[i][1])matchPlaza(lookup.get(presets[i][1])[3])
}
function jump(i){
 unseat()
 pause()
 ;[x,z,heading,pitch,fov]=stops[i]
 bird=i===4;flyZoom=1;select(i);dirty=true
 enableBob=false;trip=0;fitHeight=0
 if(window.__study)window.__study.h=null
}
function visitReference(view){
 if(!view)return false
 if(view.index>=0)jump(view.index)
 else{
  unseat();pause();select(-1);stopInput()
  x=view.x;z=view.z;heading=view.heading-245;pitch=view.pitch;fov=view.fov
  matchPlaza(view.street)
  bird=false;enableBob=false;trip=0;fitHeight=0;dirty=true
  if(window.__study)window.__study.h=null
 }
 return true
}
function pause(){
 if(!playing)return
 playing=false;$('play').innerHTML=startIcon;$('play').title='Start tour';$('play').setAttribute('aria-label','Start tour')
}
function play(){
 if(playing){pause();return}
 jump(2);select(-1);playing=true;tour=0
 $('play').title='Pause tour';$('play').setAttribute('aria-label','Pause tour')
 $('play').innerHTML='<svg viewBox="0 0 24 24"><path d="M7 4h3v16H7zm7 0h3v16h-3z" fill="currentColor"/></svg>'
}
function near(){
 let best=Infinity,result=refs[0]
 for(let e of refs){
  let d=(e[0]-x)**2+(e[1]-z)**2
  if(d<best){result=e;best=d}
 }
 return result
}
function resize(){
 const ratio=soft?1:Math.min(devicePixelRatio,1.72,Math.sqrt(2490000/(innerWidth*innerHeight)))
 stillRatio=ratio;renderer.setPixelRatio(movingDetail?Math.min(.897,Math.sqrt(407000/(innerWidth*innerHeight))):ratio);renderer.setSize(innerWidth,innerHeight)
 camera.aspect=innerWidth/innerHeight;dirty=true
}
addEventListener('resize',resize)
resize()
function walkable(X,Z){
 let s=nearestSegment(X,Z,null,true)
 return (s.error<=(s.road===routes.m?.946:s.road===routes.u?3.8:2.34)||onPaving(X,Z)||canVisit(X,Z))&&!meets(X,Z)
}
function move(a,b){
 if(bird||driving)return
 pause();select(-1);enableBob=true
 const k=heading*rad,cos=Math.cos(k),sin=Math.sin(k)
 let n=Math.max(1,Math.ceil(Math.hypot(a,b)/.204)),dx=(a*sin+b*cos)/n,dz=(-a*cos+b*sin)/n
 for(let i=0;i<n;i++){
  const X=x+dx,Z=z+dz
  if(walkable(X,Z)){x=X;z=Z}
  else if(walkable(X,z)){x=X}
  else if(walkable(x,Z)){z=Z}
  else break
  trip+=Math.hypot(dx,dz)
 }
 dirty=true
}
// INCLUDE wheelman
// INCLUDE atlas
// INCLUDE climate
// INCLUDE controls
// INCLUDE tour
function updateChrome(){
 let seg=nearestSegment(x,z)
 let name=bird?'Charlottetown':selected>=0?lookup.get(presets[selected][1])?.[3]:seg.road.name
 $('distance').textContent=name||seg.road.name
 $('place').textContent=bird?'Modeled area':selected>=0&&presets[selected][0]!==name?presets[selected][0]:''
 $('dial').firstChild.style.transform='rotate('+(115-(bird?-camera.rotation.y/rad:heading))+'deg)'
 $('walk').classList.toggle('active',!driving&&!bird&&!playing)
 $('drive').classList.toggle('active',driving)
 $('bird').classList.toggle('active',bird)
 $('play').classList.toggle('active',playing)
 document.body.classList.toggle('bird',bird)
 let hint=driving?'W / S speed <i></i> A / D steer <i></i> V camera <i></i> Space brake':playing?'Street tour <i></i> Drag to take over':bird?'Select a street on the ground to return':'Drag to look <i></i> WASD to walk <i></i> Shift to run <i></i> I for sources'
 if($('hints').dataset.mode!==hint){$('hints').innerHTML=hint;$('hints').dataset.mode=hint}
 if(!bird&&!mainUI.classList.contains('clean'))routeMap.redraw(true)
}
function look(){
 const alongX=maxX-minX,alongZ=maxZ-minZ
 // Leave the end streets clear of the bottom control bar. Clean
 // photographs continue to use the full vertical field of view.
 const safe=bird&&!mainUI.classList.contains('clean')?1-Math.min(.39,172/innerHeight):1
 const upright=Math.max(alongZ/safe,alongX/camera.aspect),rotated=Math.max(alongX/safe,alongZ/camera.aspect)
 const turnMap=bird&&rotated<upright
 const frameHeight=bird?Math.min(upright,rotated)*1.022/flyZoom:0
 camera.near=bird?Math.max(2,frameHeight*.32):.139
 camera.far=bird?Math.max(2360,frameHeight*3.7):760
 sky.scale.setScalar(bird?camera.far/430:1)
 camera.fov=bird?58:Math.min(103,fov*Math.max(1,1.514/camera.aspect)**.55)
 camera.updateProjectionMatrix()
 if(driving)camera.position.set(...chaseView())
 else{
  let eye=enableBob?1.72+walkHeight()+.018*Math.sin(trip*7.65):captureHeights.get(x+','+z)??2.55
  if(window.__study?.h)eye=window.__study.h
  camera.position.set(x,bird?frameHeight:eye,z)
 }
 if(!bird)camera.position.y+=terrain.at(camera.position.x,camera.position.z)
 let viewPitch=pitch
 let viewYaw=turnMap?pi*.5:-heading*rad
 camera.rotation.set(viewPitch*rad,viewYaw,0,'YXZ')
 sky.position.copy(camera.position)
 updateChrome()
 climate.update()
 setShadows(camera.position,bird)
 localVisibility(camera.position,bird)
 updatePads(camera.position,bird)
 characterLOD(camera.position,bird)
 renderCars(camera.position,bird)
 if(typeof __STUDY__!=='undefined'&&__STUDY__&&window.__study?.debug)window.__study.debug(scene,patches,renderer,camera,boughs)
 renderer.render(scene,camera)
 dirty=false
 if($('loading'))requestAnimationFrame(()=>$('loading')?.remove())
}
let dragFinish=0,frameDebt=0
function renderBudget(now,dt){
 if(ptr.size||stickX||stickZ||Object.values(keys).some(Boolean))dragFinish=now+413
 let moving=!bird&&(now<dragFinish||playing||driving||live||climate.raining())
 if((driving||playing||live||climate.raining())&&dirty){
   frameDebt=clamp(frameDebt+(dt>.052?2:dt<.023?-.72:-.171),0,27)
 }else if(!moving)frameDebt=0
 let lower=!!moving&&(soft||frameDebt>14||(movingDetail&&frameDebt>5))
 if(movingDetail!==lower){
   movingDetail=lower
   const ratio=soft?Math.min(.854,Math.sqrt(314000/(innerWidth*innerHeight))):Math.min(1.292,Math.sqrt(1120000/(innerWidth*innerHeight)))
   renderer.setPixelRatio(lower?ratio:stillRatio)
   dirty=true
 }
}
function frame(now){
 if(pending){requestAnimationFrame(frame);return}
 const dt=Math.min(.1667,Math.max(0,(now-lastTime)*.001));lastTime=now
 const free=$('viewer').hidden&&!dialogs.some(o=>o.open)&&!document.hidden
 if(free){
  let dz=Number(!!(keys.w||keys.arrowup))-Number(!!(keys.s||keys.arrowdown))+stickZ
  let dx=Number(!!keys.d)-Number(!!keys.a)+stickX
  let turn=Number(!!keys.arrowright)-Number(!!keys.arrowleft)
  if(driving)updateDriver(dt,clamp(dz,-1,1),clamp(dx+turn,-1,1),!!keys[' '])
  else{
   let speed=(keys.shift?6.225:2.526)*dt/Math.max(1,Math.hypot(dz,dx))
   if(dz||dx)move(speed*dz,speed*dx)
   if(turn&&!bird){pause();heading+=turn*dt*78.3;dirty=true}
  }
  if(playing){tour+=dt;animateTour();dirty=true}
  if((live||playing||driving)&&!bird&&now-lastMotion>30){
   runTime+=Math.min(.2,(now-lastMotion)*.001)
   updateMotion(runTime)
   lastMotion=now;windClock.value=runTime;dirty=true
  }
  if(climate.raining()&&!bird){timeFlow+=dt;dirty=true}
 }
 renderBudget(now,dt)
 if(dirty)look()
 requestAnimationFrame(frame)
}
function visitHash(){
 return location.hash.startsWith('#sv=')&&visitReference(readReference(location.hash,lookup,presets))
}
if(!visitHash())jump(2)
addEventListener('hashchange',visitHash)
requestAnimationFrame(frame)
if(typeof __STUDY__!=='undefined'&&__STUDY__){
 window.__study={
  detail:()=>({software:!!soft,reduced:!!movingDetail,ratio:renderer.getPixelRatio(),stillRatio}),
  status:()=>({x,z,eye:camera.position.y,mallView,h:heading,pitch,fov,selected,driving,speed:driverState.v,meshes:renderer.info.memory.geometries,maps:renderer.info.memory.textures,calls:renderer.info.render.calls,tris:renderer.info.render.triangles}),
  repaint:()=>dirty=true,
  traffic:()=>traffic.map(c=>[c.x,c.z,c.yaw,c.speed,c.present,c.passes]),
  walkers:()=>people.map(p=>[p.x,p.z,p.yaw,p.speed,p.progress,p.wait,p.crossings]),
  advance:(dt)=>{runTime+=dt;updateMotion(runTime);dirty=true},
  goToName:title=>{let index=presets.findIndex(k=>k[0]===title);if(index<0)throw Error(title);jump(index)},
  jump,
  lookAt:(X,Z,compass,P=0,F=82.62,H=null)=>{
   unseat();pause();bird=false;select(-1)
   x=X;z=Z;matchPlaza(near()[3]);heading=compass-245;pitch=P;fov=F
   // Use the same camera reset as Places, even after a walking test.
   enableBob=false;trip=0;fitHeight=0;window.__study.h=H;dirty=true
  },
  place:i=>presets[i],count:presets.length,records:refs.length,
  parcelCount:()=>parcels.length,inspectRoads:()=>paths.map(route=>({name:route.name,distance:route.distance})),
  inspectView:(t)=>{tour=t;animateTour();dirty=true},
  checkMove:move,enterCar:driveAt,step:updateDriver,exitCar:()=>unseat(true),nearest:near,
  inspectMap:routeMap.state,
  inspectWeather:()=>climate.read(),visible:()=>patches.filter(a=>a[0].visible).length
 }
}
