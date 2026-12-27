const queenViews=[
[-229.46,31.22,"6Xp9FWBA6HpmSpI93NwxtA"],[-237.32,31.67,"CFDe_yjTaOhWF6ps_j8vxQ"],[-247.34,32.69,"7PO87FjUyN-MTw-vR5myCA"],
[-154.27,24.97,"PiF5i2yv4s7XHTC9bH2QGg"],[-144.35,24.12,"vfibuqN5V8fkXRq2MggDXA"],[-134.61,23.33,"MwGT0jekvQLvtsz6FEku6A"],[-124.92,22.39,"neMdsgs_w0jUDTxbfQIXog"],[-164.2,25.7,"IG1Jc8uw6v51JH_oeOzlRQ"],[-174.39,26.88,"_SnKRDucNXUbt_VQ-x4wEw"],[-184.58,27.79,"1DtsoQtXBNpbkDn0UR8JQg"],[-194.78,28.67,"Y3aV_Wp9nAc0iN4Zb-u9MA"],[-205.29,29.47,"cOsZcNsD7w2_eoL6MMmWcQ"],[-221.17,30.38,"sRHRVFLuPbSyQJoIP38-Ng"],
[-65.71,18.59,'nMWFl121X11eGQ8WVo3zDw'],[-79.32,18.87,'qCdocmRGz5nUjrcmVmLtgw'],[-89.23,19.5,'y6fGYFhboT9SqVlJ7r7dcQ'],[-98.21,16.19,'XxoDDCT4d1HSjNYDAqI6Qw'],[-105.45,19.85,'G1mBrJesPB-qCLj36vYVag'],[-115.19,21.01,'CmD_Am6lh48WIVMbeYB4ZA'],
[91.29,3.48,'gJpySCPtNSKmudrJPJHwNw'],[101.31,2.45,'QIJ8BfUeqqwOTdhEV20e6w'],[111.44,1.43,'YD3c62q7hIV4V-E7rGe7AA'],[121.55,.68,'lgF838f8Mlw4eiS6FPN83A'],[131.59,-.05,'sFU5OgCpH2L7qUlyQVIw2Q'],[141.18,-.87,'5vI4A4qkNVy48uhmQFvLIw'],[154.23,-.15,'ywA6pZciuctD5kF7clwRNQ'],
 [1.89,11.34,'GAtxRZ9XkEkmnGZToYUPmg'],[11.59,10.21,'ueeq4TL8RxoLq0GrbElfxQ'],[21.52,9.35,'2VCSVrrJLLXXPerbI6LulQ'],[31.75,8.78,'aIwocmOQqplQnD-kfdFsQg'],[41.38,7.58,'hK0_aUoS3scJpO7M6Nns3g'],[51.17,6.68,'9l5qTJpuaeuMhWx8XTE-Qg'],[61.02,5.84,'E2yg0ep4Hi7D6PacjvtPHQ'],[71.11,5.35,'d8zS03zuTMgcsPQX7VkhMg'],[80.84,4.12,'--DsjCF7jQ5dA2o25NJ13g'],
 [-8.4,12.27,'0KWVJFC3v4XsnK9wgbZQvw'],[-18.65,13.31,'yGVDXfJdBEwMVaSkt7UhMw'],[-29.26,13.98,'AoyzmMLj5pr9K7bqlp-24g'],[-39.63,15.15,'rbUwgPF3Xun4_1FzV25OtQ'],[-50.82,17.05,'gslbmDfNv_pAJyyiJexZCg']]
const refs=ids.map((id,i)=>[track[i][1],-track[i][0],id]).concat(queenViews)
const stops=[[-8.4,12.27,185,0,43],[11.59,10.21,90,0,77],[1.61,-120.9,70,-1,63],[0,0,0,-2,64],[-29,-54,0,-89,58],[101.31,2.45,104,0,69],[131.59,-.05,91,0,77],[-89.23,19.5,-87,0,62],[-164.2,25.7,-84,-1,69],[-221.17,30.38,-13,5,71]]
let selected=0,x,z,heading,pitch,fov,bird=false,playing=false,dirty=true,lastTime=0,keys={},tour=0
const clamp=T.MathUtils.clamp,rad=pi/180,canvas=renderer.domElement,ptr=new Map()
const buttons=[...document.querySelectorAll('[data-s]')],startIcon=$('play').innerHTML
function select(i){selected=i;buttons.forEach(b=>{const active=+b.dataset.s===i;b.classList.toggle('active',active);if(active)b.scrollIntoView({block:'nearest',inline:'nearest'})})}
function jump(i){pause();[x,z,heading,pitch,fov]=stops[i];bird=i===4;select(i);dirty=true}
buttons.forEach((b,i)=>b.onclick=()=>jump(+b.dataset.s))
function pause(){playing=false;$('play').innerHTML=startIcon;$('play').title='Start tour';$('play').setAttribute('aria-label','Start tour')}
function play(){if(playing){pause();return}
 jump(2);select(-1);playing=true;tour=0;$('play').title='Pause tour';$('play').setAttribute('aria-label','Pause tour')
 $('play').innerHTML='<svg viewBox="0 0 24 24"><path d="M7 4h3v16H7zm7 0h3v16h-3z" fill="currentColor"/></svg>'
}
$('play').onclick=play
function resize(){
 renderer.setPixelRatio(Math.min(soft?1:1.6,devicePixelRatio,Math.sqrt(2180000/(innerWidth*innerHeight))))
 renderer.setSize(innerWidth,innerHeight);camera.aspect=innerWidth/innerHeight;dirty=true
}
addEventListener('resize',resize);resize()
function near(){
 return refs.reduce((best,e)=>Math.hypot(e[0]-x,e[1]-z)<Math.hypot(best[0]-x,best[1]-z)?e:best)
}
function look(){
 const portrait=bird&&camera.aspect<.88
 scene.fog.density=bird?.00024:.0042
 camera.far=bird?2200:760
 sky.scale.setScalar(bird?5:1)
 camera.fov=bird?58:Math.min(95,fov*Math.max(1,1.5/camera.aspect)**.65);camera.updateProjectionMatrix()
 camera.position.set(x,bird?(portrait?Math.max(625,299/camera.aspect):Math.max(337,480/camera.aspect)):2.36,z)
 camera.rotation.set(pitch*rad,portrait?pi/2:-heading*rad,0,'YXZ');sky.position.copy(camera.position)
 $('dial').firstChild.style.transform='rotate('+(115-heading)+'deg)'
 $('distance').textContent=bird?'Area overview':(z<-.8&&Math.abs(x)<9?'Maloney Drive':'Queen Street')
 renderer.render(scene,camera);dirty=false
 if($('loading'))requestAnimationFrame(()=>$('loading')?.remove())
}
function move(a,b){
 if(bird)return
 if(playing)pause();select(-1)
 const k=heading*rad
 let X=x+a*Math.sin(k)+b*Math.cos(k),Z=z-a*Math.cos(k)+b*Math.sin(k)
 const roadZ=Z+.089*X-9.08
 const ok=(X,Z)=>Z>=-173&&Z<4.22&&Math.abs(X-path(-Z))<path(-Z,2)*.5+.14||
 X>=-248&&X<155&&roadZ>=-7.1&&roadZ<8.1
 if(ok(X,Z)){x=X;z=Z}
 else if(Z<2&&Z>-174&&Math.abs(X-path(-Z))<4){
 z=clamp(Z,-173,2);x=clamp(X,path(-z)-path(-z,2)*.5,path(-z)+path(-z,2)*.5)
 }else if(X>=-248&&X<155&&Math.abs(z+.089*x-9.08)<9){x=X;z=clamp(roadZ,-7.05,8)+9.08-.089*X}
 dirty=true
}
$('dial').onclick=()=>{if(bird)jump(3);pause();heading=0;pitch=0;dirty=true}
canvas.onpointerdown=e=>{if(bird)return;pause();canvas.setPointerCapture(e.pointerId);ptr.set(e.pointerId,[e.clientX,e.clientY])}
canvas.onpointermove=e=>{
 if(!ptr.has(e.pointerId))return
 const [a,b]=ptr.get(e.pointerId);ptr.set(e.pointerId,[e.clientX,e.clientY])
 if(ptr.size>1)move((b-e.clientY)*.054,0)
 else{heading-=(e.clientX-a)*.18;pitch=clamp(pitch+(e.clientY-b)*.16,-87,80)}dirty=true
}
canvas.onlostpointercapture=canvas.onpointercancel=canvas.onpointerup=e=>ptr.delete(e.pointerId)
canvas.onwheel=e=>{e.preventDefault();if(e.ctrlKey||e.shiftKey)fov=clamp(fov+.06*e.deltaY,19,90);else move(clamp(e.deltaY*.019,-3,3),0);dirty=true}
onkeydown=e=>{if(e.key==='Escape'&&!$('viewer').hidden)$('back').click()
 if($('about').open||!$('viewer').hidden)return
 if(e.key==='+'||e.key==='='||e.key==='-'){fov=clamp(fov+(e.key==='-'?5:-5),19,90);dirty=true}
 keys[e.key.toLowerCase()]=true}
onkeyup=e=>keys[e.key.toLowerCase()]=false
onblur=()=>keys={}
$('hints').innerHTML=matchMedia('(pointer:coarse)').matches?'Drag to look <i></i> Two fingers to walk':'Drag to look <i></i> WASD to walk <i></i> + / − to zoom'
$('info').onclick=()=>{pause();$('about').showModal()}
$('close').onclick=()=>$('about').close()
$('compare').onclick=()=>{
 pause()
 const [u,w,id]=near(),lat=46.2412989+(w*.4226+u*.9063)/111160,lon=-63.1356028+(w*.9063-u*.4226)/77120
 $('viewer').src='https://www.google.com/maps/embed?pb=!4v1798321550260!6m8!1m7!1s'+id+'!2m2!1d'+lat+'!2d'+lon+'!3f'+((245+heading)%360+360)%360+'!4f'+(bird?0:pitch)+'!5f'+(fov<40?1.4:.4)
 $('viewer').hidden=$('back').hidden=false;document.body.classList.add('compare')
}
$('back').onclick=()=>{$('viewer').hidden=$('back').hidden=true;$('viewer').src='about:blank';document.body.classList.remove('compare')}
const marks=[[0,1.61,-120.9,70,63],[5,2,-119,184,66],[31,0,0,180,68],[34,1.89,11.34,180,58],[37,-8.4,12.27,186,33],[41,-8.4,12.27,186,33],[45,1.89,11.34,89,66],[61,71.11,5.35,95,64],[66,80.84,4.12,119,62],[73,102,2.45,143,63],[78,111,1.4,95,66],[87,154,-.15,95,65]]
function animate(){
 let j=1;while(j<marks.length-1&&marks[j][0]<tour)j++
 let a=marks[j-1],b=marks[j],t=clamp((tour-a[0])/(b[0]-a[0]),0,1),q=t*t*(3-2*t)
 heading=T.MathUtils.lerp(a[3],b[3],q);fov=T.MathUtils.lerp(a[4],b[4],q)
 z=T.MathUtils.lerp(a[2],b[2],t);x=j===2?path(-z):T.MathUtils.lerp(a[1],b[1],t)
 dirty=true;if(tour>=87)pause()
}
function frame(now){
 if(pending){requestAnimationFrame(frame);return}
 let dt=Math.min(.25,(now-lastTime)*.001);lastTime=now
 let dz=Number(!!(keys.w||keys.arrowup))-Number(!!(keys.s||keys.arrowdown)),dx=Number(!!keys.d)-Number(!!keys.a)
 if(dz||dx)move(dt*dz*(keys.shift?10:3.8),dt*dx*3.6)
 if(keys.arrowright||keys.arrowleft){heading+=dt*(keys.arrowright?73:-73);dirty=true}
 if(playing){tour+=dt;animate()}
 if((playing||live)&&!bird&&Math.abs(z)<62&&now-lastMotion>33&&$('viewer').hidden&&!$('about').open){updateMotion(now/1000);lastMotion=now;dirty=true}
 if(dirty)look()
 requestAnimationFrame(frame)
}
let live=false
$('live').onclick=()=>{live=!live;$('live').classList.toggle('active',live);$('live').setAttribute('aria-pressed',live)}
jump(1);requestAnimationFrame(frame)
