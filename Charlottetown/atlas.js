const routeMap=(()=>{
 const makeXY=(x,z)=>[-x*.422618+z*.906308,-x*.906308-z*.422618]
 const geo=paths.flatMap(road=>road.points.map(([x,z])=>makeXY(x,z)))
 const bounds=[0,1].map(i=>[Math.min(...geo.map(a=>a[i])),Math.max(...geo.map(a=>a[i]))])
 const fingers=new Map()
 const mid=bounds.map(([a,b])=>(a+b)*.5),extents=bounds.map(([a,b])=>b-a)
 const grid=parcels.map(({x,z,a,b,ca,sa})=>[[-1,-1],[-1,1],[1,1],[1,-1]].map(([u,w])=>makeXY(x+u*a*ca+w*b*sa,z-u*a*sa+w*b*ca)))
 const roads=paths.map(st=>({pts:st.points.map(([x,z])=>makeXY(x,z)),name:st.name,width:st.half*2,oneWay:st.oneWay}))
 const names=presets.map(([name,pid],i)=>pid?[name,...makeXY(...stops[i].slice(0,2)),i]:null).filter(Boolean)
 const map=$('map'),list=$('list'),atlas=$('atlas'),radar=$('radar')
 const field=$('find'),switcher=$('sourceToggle'),placeHint=field.placeholder
 let sourceMode=false,sourceRows,currentSource=null,highlightedSource=null,inspection=null
 let pinch=null,zoom=1,hover=-1,zoomBase=1,ox=0,oy=0,midX=mid[0],midY=mid[1],cursor=null,entries=[],prev=[],over=[]
 // The same street can have several surveyed pieces. Place its name once
 // along a visible stretch, leaving space for turns, markers and controls.
 const roadLabels=roads.map(({pts,name,width})=>{
  const [x,y]=pts[0],[a,b]=pts.at(-1),dx=a-x,dy=b-y
  let angle=Math.atan2(dy,dx)
  if(Math.abs(angle)>pi/2)angle+=pi
  return {x,y,dx,dy,angle,name,width,length:Math.hypot(dx,dy)}
 }).sort((a,b)=>Number(b.name==='Maloney Drive')-Number(a.name==='Maloney Drive')||b.length-a.length)
 function lettering(g,cx,cy,scale,w,h,points){
  const busy=[],drawn=new Set()
  function box(x,y,a,b,theta=0){
   const c=Math.cos(theta),s=Math.sin(theta)
   return {x,y,a,b,c,s,hw:Math.abs(a*c)+Math.abs(b*s),hh:Math.abs(a*s)+Math.abs(b*c)}
  }
  function touches(u,v){
   const dx=u.x-v.x,dy=u.y-v.y
   if(Math.abs(dx)>u.hw+v.hw||Math.abs(dy)>u.hh+v.hh)return false
   const c=Math.abs(u.c*v.c+u.s*v.s),s=Math.abs(u.c*v.s-u.s*v.c)
   return Math.abs(dx*u.c+dy*u.s)<u.a+v.a*c+v.b*s&&Math.abs(dx*u.s-dy*u.c)<u.b+v.b*c+v.a*s&&
    Math.abs(dx*v.c+dy*v.s)<v.a+u.a*c+u.b*s&&Math.abs(dx*v.s-dy*v.c)<v.b+u.b*c+u.a*s
  }
  busy.push(box(27,45,29,49),box(w-27,30,29,32),box(w-31,h-52,32,53),box(111,h-18,119,19))
  const small=w<499||h<394,short=small||scale<.59
  const font=small?11.5:scale>.81?14:12.5
  g.font='600 '+font+'px Arial';g.textAlign='center';g.textBaseline='middle'
  g.fillStyle='#f2f6ec';g.lineWidth=3.6;g.lineJoin='round';g.strokeStyle='#172927'
  for(const p of points)busy.push(box(p.u,p.v,p.r*.83,p.r*.83))
  for(const road of roadLabels){
   const {x,y,dx,dy,width,angle,name}=road
   if(drawn.has(name))continue
   const label=short?name.replace(/^Upper /,'U. ').replace(/ Street$/,' St').replace(/ Avenue$/,' Ave').replace(/ Drive$/,' Dr'):name
   const a=g.measureText(label).width*.5+3,b=.49*font+1.4
   const length=scale*road.length,span=width*scale
   if(length<a*1.08)continue
   const ox=cx+x*scale,oy=cy+y*scale
   const centre=clamp(((w*.5-ox)*dx+(h*.5-oy)*dy)/(scale*road.length**2),.11,.89)
   const inset=Math.min(.296,a*.521/length)
   const step=Math.max(.027,Math.min(.09,6/length))
   const mid=length>w*.72||length>h*.72?clamp(centre,inset,1-inset):.5
   place: for(let k=0;k<37;k++){
    const t=mid+Math.ceil(k/2)*step*(k%2?1:-1)
    if(t<inset||t>1-inset)continue
    for(const offset of [-1,1,-1.29,1.29]){
     const yOffset=offset*(Math.max(2,span*.5)+font*.86+1.8)
     const u=ox+t*dx*scale-yOffset*Math.sin(angle),v=oy+t*dy*scale+yOffset*Math.cos(angle)
     const test=box(u,v,a,b,angle)
     if(u-test.hw<4||u+test.hw>w-4||v-test.hh<6||v+test.hh>h-6||busy.some(k=>touches(k,test)))continue
     g.save();g.translate(u,v);g.rotate(angle)
     g.strokeText(label,0,0);g.fillText(label,0,0)
     g.restore()
     busy.push(test);drawn.add(name)
     break place
    }
   }
  }
 }
 function redraw(small=false){
  const panel=small?radar:atlas,rect=panel.getBoundingClientRect(),{width:w,height:h}=rect
  if(w<1||h<1)return
  const dpr=Math.min(2,devicePixelRatio)
  const [hereX,hereY]=makeXY(x,z)
  const fit=Math.min((w-(w<500?73:67))/(extents[0]+32),(h-66)/(extents[1]+40))
  const scale=small?w/(driving?141:104):fit*zoom
  const cx=w*.5-scale*(small?hereX:midX)-(small?0:w<500?17:10),cy=h*.5-scale*(small?hereY:midY)
  if(small&&Math.abs(prev[0]-cx)<.15&&Math.abs(prev[1]-cy)<.15&&Math.abs(prev[2]-heading)<.6&&w===prev[3])return
  if(small)prev=[cx,cy,heading,w]
  if(!small){zoomBase=scale;ox=cx;oy=cy;over=[]}
  if(panel.width!==Math.round(w*dpr)||panel.height!==Math.round(h*dpr)){
   panel.width=Math.round(w*dpr);panel.height=Math.round(h*dpr)
  }
  const g=panel.getContext('2d')
  g.setTransform(dpr,0,0,dpr,0,0)
  g.fillStyle=small?'#182626':'#172927';g.fillRect(0,0,w,h)
  g.save()
  g.translate(cx,cy);g.scale(scale,scale)
  const stroke=(coords,color,size,closed=false)=>{
    g.beginPath()
    coords.forEach(([u,v],i)=>i?g.lineTo(u,v):g.moveTo(u,v))
    if(closed)g.closePath()
    if(!size){g.fillStyle=color;g.fill()}
    else{g.strokeStyle=color;g.lineWidth=size;g.stroke()}
  }
  if(!small){
   let m=scale>.9?25:100
   for(let k=0;k<2;k++){
    let off=k?cy:cx,length=k?h:w
    for(let a=Math.ceil(-off/scale/m)*m;a<(length-off)/scale;a+=m){
     stroke(k?[[(-cx)/scale,a],[(w-cx)/scale,a]]:[[a,-cy/scale],[a,(h-cy)/scale]],'#263835',.75/scale)
    }
   }
  }
  for(let poly of grid){
   if(Math.abs(cx+scale*poly[0][0]-w/2)>w/2+65*scale||Math.abs(cy+scale*poly[0][1]-h/2)>h/2+65*scale)continue
   stroke(poly,small?'#374643':'#344c46',0,true)
  }
  g.lineJoin='round';g.lineCap='round'
  for(let k=0;k<2;k++)for(let {pts,width} of roads){
   const px=Math.max(width,4/scale)
   stroke(pts,k===0?'#445755':small?'#aab6ae':'#9eb2a9',k===0?px+3/scale:px)
  }
  for(let {pts,oneWay} of roads)if(oneWay&&scale>.835){
   const first=pts[0],last=pts.at(-1)
   const dx=last[0]-first[0],dy=last[1]-first[1],len=Math.hypot(dx,dy)
   const ux=oneWay*dx/len,uy=oneWay*dy/len,size=2.591/scale
   const n=Math.max(2,Math.floor(len*scale/44))
   for(let k=0;k<n;k++){
    const x=first[0]+dx*(k+.5)/n,y=first[1]+dy*(k+.5)/n
    const at=(u,t)=>[x+(u*ux-t*uy)*size,y+(u*uy+t*ux)*size]
    stroke([at(-.7,-.81),at(.48,0),at(-.7,.81)],'#3f615b',1.277/scale)
   }
  }
  if(!small)for(let [x,z] of refs){
   let pt=makeXY(x,z);g.fillStyle='#35574c';g.beginPath();g.arc(...pt,(scale<.52?1:1.37)/scale,0,tau);g.fill()
  }
  g.restore()
  if(!small){
   const current=hover<0?selected:hover
   const radius=clamp(scale*3.41+1.27,2.48,4.37)
   const candidates=names.map(([,X,Y,i])=>({u:cx+scale*X,v:cy+scale*Y,i,r:i===current?5.45:radius}))
   const points=[]
   if(!bird)points.push({u:cx+hereX*scale,v:cy+hereY*scale,r:12})
   for(const p of candidates){
    const {i,u,v}=p
    if(u<0||v<0||u>w||v>h)continue
    // Keep even coincident stops selectable in the list and on zoom.
    over.push(p)
    if(i!==current&&points.some(q=>(q.u-u)**2+(q.v-v)**2<(q.r+radius+1.8)**2))continue
    points.push(p)
   }
   lettering(g,cx,cy,scale,w,h,points)
   for(const {i,u,v,r} of points){
    if(i===undefined)continue
    const active=i===current
    g.beginPath();g.arc(u,v,r,0,tau)
    g.fillStyle=active?'#fff':'#dced8d';g.fill()
    g.strokeStyle='#122623';g.lineWidth=active?2.5:1.17;g.stroke()
   }
   const unit=scale>3.7?10:scale>.95?25:50
   if(scale>.6){
    g.fillStyle='#172927c7';g.beginPath();g.roundRect(9,9,Math.max(42,scale*unit+21),86,11);g.fill()
   }
   g.fillStyle='#b6c7c3';g.textAlign='center';g.font='bold 12px Arial'
   g.fillText('N',28,25)
   stroke([[28,33],[33,51],[28,49],[23,51]],'#e3f58f',0,true)
   stroke([[19,66],[19,70],[19+unit*scale,70],[19+unit*scale,66]],'#c2cfca',1.4)
   g.textAlign='left';g.font='11px Arial';g.fillText(unit+' m',19,86)
  }
  if(!bird){
   const u=cx+hereX*scale,v=cy+hereY*scale
   g.save();g.translate(u,v);g.rotate((heading+245)*rad)
   let flare=g.createRadialGradient(0,0,0,0,0,46)
   flare.addColorStop(0,'#e3f58fc2');flare.addColorStop(1,'#e3f58f00')
   g.beginPath();g.moveTo(0,0);g.arc(0,0,46,-2.39,-.75);g.fillStyle=flare;g.fill()
   let arr=[[0,-11],[7,8],[0,5],[-7,8]]
   stroke(arr,'#17201d',3,true);stroke(arr,'#e4f596',0,true)
   g.restore()
  }
  if(!small&&highlightedSource){
   const [a,b]=makeXY(highlightedSource.x,highlightedSource.z)
   g.save();g.translate(cx+a*scale,cy+b*scale);g.rotate(highlightedSource.heading*rad)
   g.beginPath();g.arc(0,0,12,0,tau);g.fillStyle='#0b292c';g.fill()
   g.strokeStyle='#ffe5ac';g.lineWidth=1.8;g.stroke()
   stroke([[0,-9],[6,6],[0,3],[-6,6]],'#ffe4a1',0,true)
   g.restore()
  }
  if(!small&&hover!==-1){
   let point=over.find(k=>k.i===hover)
   if(!point)return
   let title=presets[hover][0]
   g.font='bold 13px Arial'
   let line=g.measureText(title).width+22,u=clamp(point.u,line*.5+4,w-line*.5-4),v=point.v>57?point.v-43:point.v+11
   g.fillStyle='#edfade';g.beginPath();g.roundRect(u-line/2,v,line,29,11);g.fill()
   g.textAlign='center';g.fillStyle='#172925';g.fillText(title,u,v+19)
  }
 }
 function go(i){currentSource=null;map.close();jump(i)}
 function useSources(on){
  sourceMode=on
  $('indexHeading').textContent=on?'Sources':'Places'
  switcher.setAttribute('aria-pressed',String(on))
  switcher.querySelector('span').textContent=on?'Places':'Sources'
  switcher.title=on?'Return to named places':'Browse Street View sources by file or subject'
  field.placeholder=on?'File, feature or street':placeHint
  field.setAttribute('aria-label',on?'Find a file, feature, street or panorama ID':'Find a place, street or Street View link')
 }
 function highlight(row){
  if(row===highlightedSource)return
  highlightedSource=row;hover=-1
  if(map.open)redraw()
 }
 function sourceList(value){
  sourceRows??=indexSources(observationData,lookup,comparisonHeights).map(row=>{
   row.eye+=terrain.at(row.x,row.z)
   return row
  })
  const matches=matchingSources(sourceRows,value,bird?null:near()[2])
  const requested=value.match(/(?:^|\/)([\w-]+\.js)(?:#L\d+.*)?$/i)?.[1]
  const file=requested&&matches[0]?.files.split(', ').find(f=>f.toLowerCase()===requested.toLowerCase())
  const sorted=file&&inspection?.file===file
  showSources(list,sorted?rankFrames(matches,inspection):matches,{file,sorted,active:currentSource,highlight,select:row=>{
   const ref=readReference(row.key,lookup,presets)
   if(ref){
    currentSource=row;map.close();visitReference(ref)
   }
  }})
 }
 switcher.onclick=()=>{
  const keep=!sourceMode
  if(!keep)field.value=''
  currentSource=inspection=null
  useSources(!sourceMode);placeList();field.focus()
 }
 map.addEventListener('close',()=>{highlightedSource=null})
 function placeList(){
  highlight(null);list.replaceChildren();entries=[];list.scrollTop=0
  const value=field.value.trim()
  if(!sourceMode&&/\.js(?:on)?(?:#L\d+.*)?$/i.test(value))useSources(true)
  if(sourceMode){sourceList(value);return}
  const ref=readReference(value,lookup,presets)
  if(ref){
   const label=document.createElement('div')
   label.className='groupLabel';label.textContent=ref.street
   const button=document.createElement('button')
   button.textContent=(ref.index>=0?presets[ref.index][0]:'Street View position')+' · '+ref.heading+'°'
   button.onclick=()=>{map.close();visitReference(ref)}
   list.append(label,button);entries.push(button)
   return
  }
  const search=value.toLowerCase()
  for(let [street,group] of Object.entries(stations)){
   let found=presets.map(([name,pid],i)=>({i,name,pid})).filter(o=>o.pid&&lookup.get(o.pid)[3]===street&&(o.name+' '+street).toLowerCase().includes(search))
   if(!found.length)continue
   let label=document.createElement('div');label.className='groupLabel';label.textContent=street;list.append(label)
   found.sort((a,b)=>group.findIndex(r=>r[2]===a.pid)-group.findIndex(r=>r[2]===b.pid))
   for(let {name,i} of found){
    let button=document.createElement('button')
    button.textContent=name;button.dataset.s=i
    if(selected===i)button.classList.add('active')
    button.onclick=()=>go(i)
    button.onpointerenter=()=>{hover=i;redraw()}
    button.onpointerleave=()=>{hover=-1;redraw()}
    list.append(button);entries.push(button)
   }
  }
  if(!entries.length){let line=document.createElement('p');line.textContent=/^https:|^#sv=/.test(search)?'No matching Street View camera. Paste a link from the project CSV.':'No matching places.';list.append(line)}
 }
 function open(){
  openDirectory(null)
 }
 function inspect(pointer){
  if(bird){notifyUser('Return to street level to inspect a building.');return}
  const hit=inspectSurface(camera,pointer,patches,labels,autoBatches.values())
  if(hit?.traffic){notifyUser('Moving traffic is simulated. Select a parked car for location photos.');return}
  if(!hit){notifyUser('Select a wall, window, parked car or other street detail.');return}
  currentSource=null
  openDirectory(hit)
 }
 function openDirectory(hit){
  pause();keys={};hover=-1;zoom=1;cursor=pinch=null;fingers.clear();midX=mid[0];midY=mid[1]
  if(hit){inspection=hit;field.value=hit.file;useSources(true)}
  else if(!currentSource){inspection=null;field.value='';useSources(false)}
  placeList();map.showModal();redraw()
  list.querySelector('.active')?.scrollIntoView({block:'center'})
  if(!matchMedia('(pointer:coarse)').matches)$('find').focus()
 }
 function adjust(d,focus=null){
  const next=zoom*d<1.000001?1:Math.min(10,zoom*d)
  if(next===1){
   midX=mid[0];midY=mid[1]
  }else if(focus){
   const [u,v]=focus
   midX+=((u-ox)/zoomBase-midX)*(1-zoom/next)
   midY+=((v-oy)/zoomBase-midY)*(1-zoom/next)
  }
  zoom=next;hover=-1;redraw()
 }
 function pinchState(){
  const [[u,v],[a,b]]=fingers.values()
  return {distance:Math.max(1,Math.hypot(a-u,b-v)),x:(u+a)/2,y:(v+b)/2}
 }
 function point(e){
  let r=atlas.getBoundingClientRect(),u=e.clientX-r.left,v=e.clientY-r.top,idx=-1,best=13
  for(let {i,u:x,v:y} of over){
   let len=Math.hypot(x-u,y-v)
   if(len<best){best=len;idx=i}
  }
  return [u,v,idx]
 }
 atlas.onwheel=e=>{e.preventDefault();adjust(Math.exp(clamp(-e.deltaY*.003,-.4,.4)),point(e))}
 atlas.onpointerdown=e=>{
  const [x,y]=point(e)
  fingers.set(e.pointerId,[x,y]);atlas.setPointerCapture(e.pointerId)
  if(fingers.size>1){pinch=pinchState();cursor=null}
  else cursor={x,y,mx:midX,my:midY}
 }
 atlas.onpointermove=e=>{
  const [u,v,index]=point(e)
  if(fingers.has(e.pointerId))fingers.set(e.pointerId,[u,v])
  if(pinch){
   if(fingers.size<2)return
   const next=pinchState()
   midX+=(pinch.x-next.x)/zoomBase;midY+=(pinch.y-next.y)/zoomBase
   adjust(next.distance/pinch.distance,[next.x,next.y])
   pinch=next
  }else if(cursor){
   if(!cursor.moved&&Math.hypot(cursor.x-u,cursor.y-v)<6)return
   cursor.moved=true
   midX=cursor.mx+(cursor.x-u)/zoomBase;midY=cursor.my+(cursor.y-v)/zoomBase
   hover=-1;redraw()
  }else if(hover!==index){
   hover=index;redraw();entries.forEach(b=>b.classList.toggle('hover',+b.dataset.s===hover))
  }
 }
 function lift(e){
  fingers.delete(e.pointerId)
  if(pinch){
   if(fingers.size===0)pinch=null
   else if(fingers.size>=2)pinch=pinchState()
   return true
  }
  return false
 }
 atlas.onpointerup=e=>{
  if(lift(e)||!cursor)return
  const [u,v,index]=point(e),moved=cursor.moved||Math.hypot(u-cursor.x,v-cursor.y)>7
  cursor=null
  if(moved)return
  if(index!==-1)return go(index)
  const X=(u-ox)/zoomBase,Y=(v-oy)/zoomBase
  const a=-.422618*X-.906308*Y,b=.906308*X-.422618*Y
  let seg=nearestSegment(a,b)
  if(seg.distance*zoomBase>25)return
  map.close();unseat();pause();select(-1);bird=false
  x=seg.x;z=seg.z;heading=seg.angle;pitch=-1;fov=69;dirty=true
 }
 atlas.onpointerleave=()=>{
  if(cursor||pinch||hover<0)return
  hover=-1;redraw();entries.forEach(b=>b.classList.remove('hover'))
 }
 atlas.onpointercancel=e=>{lift(e);cursor=null}
 field.oninput=()=>{currentSource=inspection=null;placeList()}
 $('find').onkeydown=e=>{
  if(inspection&&e.key==='Escape'&&!e.isComposing){
   e.preventDefault();e.stopPropagation();map.close();return
  }
  const first=sourceMode?list.querySelector('.sourceChoice'):entries[0]
  if(e.key==='Enter'&&first&&!e.isComposing){
   // Closing the dialog returns focus to Places before the key's default action.
   e.preventDefault();e.stopPropagation();first.click()
  }
 }
 $('mapMore').onclick=()=>adjust(1.38);$('mapLess').onclick=()=>adjust(1/1.38)
 $('openMap').onclick=$('identity').onclick=$('mini').onclick=open
 $('pointCount').textContent=refs.length
 addEventListener('resize',()=>{if(map.open)redraw()})
 return {open,inspect,redraw,state:()=>({zoom,midX,midY,scale:zoomBase,ox,oy,hover})}
})()
