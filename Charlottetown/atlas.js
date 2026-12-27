const routeMap=(()=>{
 const makeXY=(x,z)=>[-x*.422618+z*.906308,-x*.906308-z*.422618]
 const geo=paths.flatMap(road=>road.points.map(([x,z])=>makeXY(x,z)))
 const bounds=[0,1].map(i=>[Math.min(...geo.map(a=>a[i])),Math.max(...geo.map(a=>a[i]))])
 const north=makeXY(x||0,z||0)
 const mid=bounds.map(([a,b])=>(a+b)*.5),extents=bounds.map(([a,b])=>b-a)
 const grid=parcels.map(({x,z,a,b,ca,sa})=>[[-1,-1],[-1,1],[1,1],[1,-1]].map(([u,w])=>makeXY(x+u*a*ca+w*b*sa,z-u*a*sa+w*b*ca)))
 const roads=paths.map(st=>({pts:st.points.map(([x,z])=>makeXY(x,z)),name:st.name,width:st.half*2}))
 const names=presets.map(([name,pid],i)=>pid?[name,...makeXY(...stops[i].slice(0,2)),i]:null).filter(Boolean)
 const map=$('map'),list=$('list'),atlas=$('atlas'),radar=$('radar')
 let zoom=1,hover=-1,zoomBase=1,ox=0,oy=0,midX=mid[0],midY=mid[1],cursor=null,entries=[],prev=[],over=[]
 function redraw(small=false){
  const panel=small?radar:atlas,rect=panel.getBoundingClientRect(),{width:w,height:h}=rect
  if(w<1||h<1)return
  const dpr=Math.min(2,devicePixelRatio)
  const [hereX,hereY]=makeXY(x,z)
  const fit=Math.min((w-85)/(extents[0]+65),(h-73)/(extents[1]+68))
  const scale=small?w/(driving?141:104):fit*zoom
  const cx=w*.5-scale*(small?hereX:midX),cy=h*.5-scale*(small?hereY:midY)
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
  if(!small)for(let [x,z] of refs){
   let pt=makeXY(x,z);g.fillStyle='#35574c';g.beginPath();g.arc(...pt,1.44/scale,0,tau);g.fill()
  }
  g.restore()
  if(!small){
   for(let {pts,name,width} of roads){
    let [x1,y1]=pts[0],[x2,y2]=pts[pts.length-1],a=Math.atan2(y2-y1,x2-x1)
    if(Math.abs(a)>pi/2)a+=pi
    const u=(x1+x2)/2*scale+cx,v=(y1+y2)/2*scale+cy
    g.save();g.translate(u,v);g.rotate(a)
    let size=Math.min(14,Math.max(11,Math.hypot(x2-x1,y2-y1)*scale/name.length*1.35))
    g.font='600 '+size+'px Arial';g.textAlign='center';g.textBaseline='middle'
    g.fillStyle='#f8fbf3'
    g.lineWidth=3;g.strokeStyle='#172927'
    let offset=-13-width*scale*.5
    g.strokeText(name,0,offset);g.fillText(name,0,offset)
    g.restore()
   }
   for(let [name,X,Y,i] of names){
    let u=cx+scale*X,v=cy+scale*Y,active=hover===i||selected===i&&hover<0
    g.beginPath();g.arc(u,v,active?6.7:4.22,0,tau)
    g.fillStyle=active?'#fff':'#e3f58f';g.fill()
    g.strokeStyle='#15221e';g.lineWidth=1.66;g.stroke()
    over.push({i,u,v})
   }
   g.fillStyle='#b6c7c3';g.textAlign='center';g.font='bold 12px Arial'
   g.fillText('N',28,25)
   stroke([[28,33],[33,51],[28,49],[23,51]],'#e3f58f',0,true)
   let unit=scale>.95?25:50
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
 function go(i){map.close();jump(i)}
 function placeList(){
  list.replaceChildren();entries=[]
  const search=$('find').value.trim().toLowerCase()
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
  if(!entries.length){let line=document.createElement('p');line.textContent='No matching places.';list.append(line)}
 }
 function open(){
  pause();keys={};hover=-1;zoom=1;midX=mid[0];midY=mid[1]
  $('find').value='';placeList();map.showModal();redraw()
  list.querySelector('.active')?.scrollIntoView({block:'center'})
  if(!matchMedia('(pointer:coarse)').matches)$('find').focus()
 }
 function adjust(d){
  let next=clamp(zoom*d,1,7)
  if(next===1){midX=mid[0];midY=mid[1]}
  zoom=next;redraw()
 }
 function point(e){
  let r=atlas.getBoundingClientRect(),u=e.clientX-r.left,v=e.clientY-r.top,idx=-1,best=13
  for(let {i,u:x,v:y} of over){
   let len=Math.hypot(x-u,y-v)
   if(len<best){best=len;idx=i}
  }
  return [u,v,idx]
 }
 atlas.onwheel=e=>{e.preventDefault();adjust(e.deltaY<0?1.2:.83)}
 atlas.onpointerdown=e=>{
  let [x,y]=point(e);cursor={x,y,mx:midX,my:midY};atlas.setPointerCapture(e.pointerId)
 }
 atlas.onpointermove=e=>{
  let [u,v,index]=point(e)
  if(cursor){
   midX=cursor.mx+(cursor.x-u)/zoomBase;midY=cursor.my+(cursor.y-v)/zoomBase
   hover=-1;redraw()
  }else if(hover!==index){
   hover=index;redraw();entries.forEach(b=>b.classList.toggle('hover',+b.dataset.s===hover))
  }
 }
 atlas.onpointerup=e=>{
  if(!cursor)return
  const [u,v,index]=point(e),moved=Math.hypot(u-cursor.x,v-cursor.y)>7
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
 atlas.onpointercancel=()=>{cursor=null}
 $('find').oninput=placeList
 $('find').onkeydown=e=>{if(e.key==='Enter'&&entries.length)entries[0].click()}
 $('mapMore').onclick=()=>adjust(1.38);$('mapLess').onclick=()=>adjust(1/1.38)
 $('openMap').onclick=$('identity').onclick=$('mini').onclick=open
 $('pointCount').textContent=refs.length
 addEventListener('resize',()=>{if(map.open)redraw()})
 return {open,redraw}
})()
