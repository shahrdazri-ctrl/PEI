// Optional measurement notebook. Only the explicit photo request sets
// the Google iframe URL. Everything else reads the local draft survey.
const el = name => document.getElementById(name)
const groups = {
 F:'Next on Fitzroy', Y:'The loading yard', W:'Weymouth to Longworth',
 C:'Office comparison', R:'Distant rooflines', T:'Tree crowns'
}
const make = (tag, text) => {
 const node = document.createElement(tag)
 if (text !== undefined) node.textContent = text
 return node
}
const read = async path => {
 const response = await fetch(path)
 if (!response.ok) throw Error(path+' unavailable')
 return response.json()
}
const frameKey = (i,h,p,z) => [i,h,p,z].join()
const pressed = (node,value) => node.setAttribute('aria-pressed',String(value))
let frames, selected, picks = [], loaded = false
const size = () => {
 el('viewport').style.transform = 'scale(' + (el('viewport').parentElement.clientWidth / 820) + ')'
}
new ResizeObserver(size).observe(el('viewport').parentElement)

function loadPhoto(){
 const {X:x,Z:z,pano,heading,pitch,zoom} = selected
 const lat = 46.2412989 + (z*.4226+x*.9063)/111160
 const lon = -63.1356028 + (z*.9063-x*.4226)/77120
 el('pano').src = 'https://www.google.com/maps/embed?pb=!4v1798321550260!6m8!1m7!1s'+
  encodeURIComponent(pano)+'!2m2!1d'+lat+'!2d'+lon+'!3f'+heading+'!4f'+pitch+'!5f'+zoom
 el('pano').hidden=false
 el('grid').hidden=true
 el('reset').disabled=false
 el('load').textContent='Close Street View'
 loaded=true
 el('hint').textContent='Confirm the photo before picking. After moving or zooming in Google, reset the photo to restore the saved pose.'
}

function closePhoto(){
 el('pano').src='about:blank'
 el('pano').hidden=true
 el('grid').hidden=false
 el('reset').disabled=true
 el('load').textContent='Load Street View'
 el('hint').textContent='Picks use the original comparison frame. Google loads only when you request the photo.'
 loaded=false
}

function setMark(x,y){
 const view=el('measure')
 view.style.setProperty('--x', (x-10)+'px')
 view.style.setProperty('--y', (y-10)+'px')
}

function setPoint(x,y,source){
 const {station,heading,zoom,pitch}=selected
 el('row').textContent=JSON.stringify([station,heading,x,y,zoom,pitch])
 el('copy').disabled=false
 el('status').textContent=source
 setMark(x,y)
}

function toggleMeasure(on){
 pressed(el('pick'),on)
 el('measure').hidden=!on
 el('pick').textContent=on?'Stop measuring':'Measure a point'
 if (on){
  if (loaded) loadPhoto()
  setMark(410,242)
  el('status').textContent='Click the fixed frame to read a measurement. Copy the row before leaving this view.'
 }
}

function selectPoint(index){
 Array.from(el('marks').children).forEach((n,i)=>n.classList.toggle('active',i===index))
 Array.from(el('list').querySelectorAll('button')).forEach((n,i)=>pressed(n,i===index))
 if(index<0) return
 const entry=picks[index]
 setPoint(entry.x,entry.y,entry.path+' · '+entry.name)
}

function update(id){
 const f = selected = frames.find(r=>r.id===id) ?? frames.find(r=>r.id==='F02')
 if(location.hash!=='#'+f.id) history.replaceState(null,'','#'+f.id)
 toggleMeasure(false)
 closePhoto()
 const idx=frames.indexOf(f)
 el('frame').value=f.id
 el('prev').disabled=idx===0
 el('next').disabled=idx===frames.length-1
 el('key').textContent=f.id
 el('count').textContent=(idx+1)+' / '+frames.length
 el('title').textContent=groups[f.id[0]]
 el('location').textContent=f.street
 el('coverage').textContent=f.registered?'Registered camera':'Survey only'
 el('note').textContent=f.note
 el('settings').replaceChildren()
 for (const [k,v] of [
  ['Camera ID',f.pano],['Station',f.station],['World X, Z',f.X+', '+f.Z],
  ['Heading, pitch',f.heading+'°, '+f.pitch+'°'],['Zoom',f.zoom],
  ['Vertical FOV',f.vfov+'°']
 ]) el('settings').append(make('dt',k),make('dd',v))
 el('maps').href=f.url
 el('model').hidden=!f.registered
 if(f.registered) el('model').href='../Charlottetown.html'+f.model
 else el('model').removeAttribute('href')
 picks=f.picks
 el('n').textContent=picks.length
 el('marks').replaceChildren()
 el('list').replaceChildren()
 for (const [j,p] of picks.entries()){
  const dot=make('span',j+1)
  dot.className='dot'
  dot.style.left=(p.x-10)+'px'
  dot.style.top=(p.y-10)+'px'
  el('marks').append(dot)
  const btn=make('button')
  btn.className='line'
  btn.append(make('span',String(j+1).padStart(2,'0')),make('span',p.name))
  btn.addEventListener('click',()=>{
   toggleMeasure(false)
   el('marks').hidden=false
   pressed(el('mode'),true)
   el('mode').textContent='Hide picks'
   selectPoint(j)
  })
  el('list').append(btn)
 }
 el('list').scrollTop=0
 el('copy').disabled=true
 el('row').textContent='No observation selected'
 el('status').textContent=f.registered?'Choose a point in the frame.':'No matching in-model camera yet. Verify this station before registration.'
 if(!picks.length)el('list').append(make('p','Visual check only. Use Measure a point to start a new observation.'))
 selectPoint(picks.length?0:-1)
}
async function init(){
 const [data,cameras]=await Promise.all([read('frames.json'),read('../cameras.json')])
 const stations=new Map()
 for(const [street,rows] of Object.entries(cameras)) for(const [,,pano] of rows) stations.set(pano,street)
 frames=data.frames
 const lookup=new Map()
 const sections={}
 for (const f of frames){
  const {station:i,pano,heading:h,pitch:p,zoom:z}=f
  const focal=264.63*2**(z-.4)
  const vfov=360/Math.PI*Math.atan(232.5/focal)
  const hfov=360/Math.PI*Math.atan(400/focal)
  f.vfov=Number(vfov.toFixed(3))
  f.url='https://www.google.com/maps/@?api=1&map_action=pano&pano='+encodeURIComponent(pano)+
   '&heading='+h+'&pitch='+p+'&fov='+Number(Math.max(10,Math.min(100,hfov)).toFixed(2))
  f.street=stations.get(pano)??(f.id==='W42'?'Longworth Avenue':'Weymouth Street')
  f.registered=stations.has(pano)
  f.model='#sv='+[pano,h,p,f.vfov].join()
  f.picks=[]
  lookup.set(frameKey(i,h,p,z),f)
  const letter=f.id[0]
  if(!sections[letter]){
   const group=sections[letter]=make('optgroup')
   group.label=groups[letter]
   el('frame').append(group)
  }
  const opt=make('option',f.id+' · '+f.street+' · '+h+'°')
  opt.value=f.id
  sections[letter].append(opt)
 }
 const all=await Promise.all(data.sources.map(name=>read(name)))
 for(const [j,batch] of all.entries()){
  for(const [name,points] of Object.entries(batch.points)){
   for(const [i,h,x,y,z,p] of points){
    const f=lookup.get(frameKey(i,h,p,z))
    if(!f||f.pano!==batch.stations[i][2])throw Error('Unregistered angle in '+name)
    f.picks.push({name,x,y,path:data.sources[j]})
   }
  }
 }
 for(const row of data.checks){
  const f=frames.find(item=>item.id===row.frame)
  f.picks.push({name:row.feature+' (one ray)',x:row.pixel[0],y:row.pixel[1],path:'frames.json'})
 }
 el('frame').onchange=e=>update(e.target.value)
 el('prev').onclick=()=>update(frames[frames.indexOf(selected)-1].id)
 el('next').onclick=()=>update(frames[frames.indexOf(selected)+1].id)
 el('load').onclick=()=>{toggleMeasure(false);loaded?closePhoto():loadPhoto()}
 el('reset').onclick=()=>{toggleMeasure(false);loadPhoto()}
 el('mode').onclick=()=>{
  el('marks').hidden=!el('marks').hidden
  pressed(el('mode'),!el('marks').hidden)
  el('mode').textContent=el('marks').hidden?'Show picks':'Hide picks'
 }
 el('pick').onclick=()=>toggleMeasure(el('measure').hidden)
 el('copy').onclick=async()=>{
  const row=el('row').textContent
  try{
   await navigator.clipboard.writeText(row)
   el('status').textContent='Observation copied. Add it to the matching station list.'
  }catch{
   const range=document.createRange()
   range.selectNodeContents(el('row'))
   const selection=window.getSelection()
   selection.removeAllRanges()
   selection.addRange(range)
   el('status').textContent='Copy the selected row with your keyboard.'
  }
 }
 function pixel(e){
  const r=el('measure').getBoundingClientRect()
  return [10+Math.round(800*(e.clientX-r.left)/r.width),10+Math.round(465*(e.clientY-r.top)/r.height)]
 }
 el('measure').onpointermove=e=>setMark(...pixel(e))
 el('measure').onpointerup=e=>{
  if(!e.isPrimary||e.button!==0)return
  selectPoint(-1)
  setPoint(...pixel(e),'Unsaved pick. Copy the row and verify the same feature from a different panorama.')
 }
 window.onhashchange=()=>update(location.hash.slice(1))
 update(location.hash.slice(1))
 size()
}
init().catch(error=>{
 el('error').textContent='Could not read the survey. Run npm run dev from Charlottetown and open /continuation/ on the local server. '+error.message
 el('error').hidden=false
})
