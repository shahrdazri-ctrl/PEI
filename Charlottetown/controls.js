function stopInput(){
 keys={};ptr.clear();stickX=0;stickZ=0
 $('pad').firstElementChild.style.transform=''
}
function goWalk(){
 if(bird)jump(2)
 pause();unseat(true);enableBob=true;select(-1);dirty=true
}
function zoomBy(d){
 if(bird)flyZoom=clamp(flyZoom*Math.exp(-d*.039),.79,4.6)
 else fov=clamp(fov+d,18,95)
 dirty=true
}
function takePhoto(){
 document.body.classList.toggle('clean')
 $('hint').hidden=true;dirty=true
}
function nearestPhoto(){
 if(bird)jump(2)
 pause();stopInput()
 const [u,w,id]=near(),lat=46.2412989+(w*.4226+u*.9063)/111160,lon=-63.1356028+(w*.9063-u*.4226)/77120
 let az=((245+heading)%360+360)%360
 let zoom=clamp(.4+Math.log2(Math.tan(41.31*rad)/Math.tan(fov*.5*rad)),.39,4.31)
 $('viewer').src='https://www.google.com/maps/embed?pb=!4v1798321550260!6m8!1m7!1s'+id+'!2m2!1d'+lat+'!2d'+lon+'!3f'+az+'!4f'+pitch+'!5f'+zoom
 $('viewer').hidden=$('back').hidden=false;mainUI.classList.add('compare')
}
$('back').onclick=()=>{
 $('viewer').hidden=$('back').hidden=true
 matchPlaza(near()[3])
 $('viewer').src='about:blank';mainUI.classList.remove('compare');dirty=true
}
$('compare').onclick=nearestPhoto
$('info').onclick=()=>{pause();stopInput();$('about').showModal()}
$('close').onclick=()=>$('about').close()
$('extent').textContent='A partial model based on '+refs.length+' Google Street View camera positions along '+new Set(paths.map(road=>road.name)).size+' streets. The map shows the current extent.'
for(let d of dialogs){
 for(let b of d.querySelectorAll('.close'))b.onclick=()=>d.close()
 d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}})
 d.addEventListener('close',()=>{stopInput();dirty=true})
}
$('play').onclick=play
$('walk').onclick=goWalk
$('drive').onclick=e=>driveAt(e.shiftKey)
$('home').onclick=()=>jump(2)
$('bird').onclick=()=>jump(bird?2:4)
$('plus').onclick=()=>zoomBy(-6)
$('minus').onclick=()=>zoomBy(6)
$('photo').onclick=takePhoto
$('live').onclick=()=>{
 live=!live;$('live').classList.toggle('active',live)
 $('live').setAttribute('aria-pressed',String(live))
 if(!live&&(driving||playing))notifyUser('Traffic stays active during driving and tours.')
 dirty=true
}
$('dial').onclick=()=>{
 if(driving){driverState.turn=driverState.viewPitch=0;dirty=true;return}
 if(bird){jump(2);return}
 pause()
 let s=nearestSegment(x,z),delta=Math.cos((heading-s.angle)*rad)
 heading=s.angle+(delta<0?180:0)
 pitch=0;dirty=true
}
function overviewTap(e){
 let q=new T.Vector3(2*e.clientX/innerWidth-1,1-2*e.clientY/innerHeight,.36).unproject(camera)
 q.sub(camera.position).normalize()
 q.multiplyScalar(-camera.position.y/q.y).add(camera.position)
 const seg=nearestSegment(q.x,q.z)
 if(seg.distance>48){notifyUser('Choose a modeled street.');return}
 x=seg.x;z=seg.z;heading=seg.angle;pitch=-1;fov=65
 bird=false;enableBob=false;select(-1);dirty=true
}
let dragStart=[0,0],moved=false,pickStart=null
canvas.onpointerdown=e=>{
 if(bird){overviewTap(e);return}
 pause()
 pickStart=ptr.size||e.button!==0?null:{id:e.pointerId,time:e.timeStamp,shift:e.shiftKey}
 ptr.set(e.pointerId,[e.clientX,e.clientY]);dragStart=[e.clientX,e.clientY];moved=false
 canvas.setPointerCapture(e.pointerId)
}
canvas.onpointermove=e=>{
 if(!ptr.has(e.pointerId))return
 const [a,b]=ptr.get(e.pointerId),dx=e.clientX-a,dy=e.clientY-b
 ptr.set(e.pointerId,[e.clientX,e.clientY])
 if(Math.hypot(e.clientX-dragStart[0],e.clientY-dragStart[1])>4)moved=true
 if(ptr.size>1){move(-dy*.037,0);return}
 let rate=clamp(fov/Math.max(288,innerHeight),.041,.251)*1.39
 if(driving){
  let s=driverState
  s.turn-=dx*rate;s.viewPitch=clamp(s.viewPitch+dy*rate,-23,s.view?38:17)
  s.drag=performance.now()
 }else{
  heading-=dx*rate;pitch=clamp(pitch+dy*rate,-85,84)
 }
 dirty=true
}
canvas.onpointerup=e=>{
 const press=pickStart
 pickStart=null
 const single=!moved&&ptr.size===1&&press?.id===e.pointerId&&Math.hypot(e.clientX-dragStart[0],e.clientY-dragStart[1])<=4
 ptr.delete(e.pointerId)
 if(mainUI.classList.contains('clean')){if(!moved)takePhoto();return}
 if(single&&(press.shift||e.timeStamp-press.time>=520)){
  const rect=canvas.getBoundingClientRect()
  routeMap.inspect({x:(e.clientX-rect.left)*2/rect.width-1,y:1-(e.clientY-rect.top)*2/rect.height})
 }
}
canvas.onlostpointercapture=canvas.onpointercancel=e=>ptr.delete(e.pointerId)
canvas.onwheel=e=>{
 e.preventDefault()
 const delta=e.deltaY*(e.deltaMode===1?16:1)
 if(e.ctrlKey||e.shiftKey||bird||driving)zoomBy(delta*.063)
 else move(clamp(delta*.0136,-3.67,3.67),0)
}
function stickMove(e){
 let rect=$('pad').getBoundingClientRect()
 let u=(e.clientX-rect.left-rect.width*.5)/35,v=(e.clientY-rect.top-rect.height*.5)/35
 let s=Math.max(Math.hypot(u,v),1);u/=s;v/=s
 stickX=Math.abs(u)<.087?0:u
 stickZ=driving?0:Math.abs(v)<.087?0:-v
 $('pad').firstChild.style.transform='translate('+u*32+'px,'+(driving?0:v*32)+'px)'
}
$('pad').onpointerdown=e=>{$('pad').setPointerCapture(e.pointerId);stickMove(e)}
$('pad').onpointermove=e=>{if($('pad').hasPointerCapture(e.pointerId))stickMove(e)}
$('pad').onlostpointercapture=()=>{stickX=stickZ=0;$('pad').firstChild.style.transform=''}
for(let [id,key] of [['accelerate','w'],['brake','s']]){
 let b=$(id)
 b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);keys[key]=true}
 b.onlostpointercapture=()=>keys[key]=false
}
onkeydown=e=>{
 if(e.ctrlKey||e.metaKey||e.altKey||dialogs.some(d=>d.open))return
 let key=e.key.toLowerCase()
 if(!$('viewer').hidden){if(key==='escape')$('back').click();return}
 if(e.repeat&&'mfphcbvti'.includes(key))return
 if(key==='escape'&&mainUI.classList.contains('clean'))takePhoto()
 if(key==='p')takePhoto()
 if(key==='c')driveAt(e.shiftKey)
 if(key==='f')goWalk()
 if(key==='h')jump(2)
 if(key==='i'){
  e.preventDefault()
  if(mainUI.classList.contains('clean'))takePhoto()
  routeMap.inspect({x:0,y:0})
  return
 }
 if(key==='m'){e.preventDefault();routeMap.open();return}
 if(key==='b')jump(bird?2:4)
 if(key==='v')swapView()
 if(key==='t')$('live').click()
 if(key==='+'||key==='='||key==='-')zoomBy(key==='-'?5:-5)
 if('wasd'.includes(key)||key.startsWith('arrow')||key===' '||key==='shift'){
  e.preventDefault();keys[key]=true
 }
}
onkeyup=e=>keys[e.key.toLowerCase()]=false
onblur=stopInput
document.addEventListener('visibilitychange',stopInput)
