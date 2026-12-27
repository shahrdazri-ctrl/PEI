// Keep a three-dimensional overhead view without expanding every
// street-level cell. Large objects retain their exact world transforms,
// roof pitches, material coordinates and cast shadows. The parking view
// uses each parked car's two body volumes instead of drawing its interior.
const districtsFromAbove=new Map(),highView=[]
function rememberFromAbove(o,lod){
 if(lod)return
 let {geo,m,c,mallView}=o.userData
 if(geo===cyl||geo===tireGeo||m==='displayGlass'||m==='chain'||m==='glass'||m==='drape'||m==='bark'||m==='fallen'||m==='shade'||m==='balcony')return
 if(m==='carproxy'){
  const car=o.parent.userData.vehicle
  if(!car||o.scale.x<.5)return
  c=o.position.y>designs[car.kind][4]?car.color.clone().multiplyScalar(.733):car.color
  m='plain'
 }else if(geo.type==='BoxGeometry'){
  const a=o.scale.x,b=o.scale.y,d=o.scale.z
  if((a*d<.428||Math.min(a,d)<.21)&&a*b*d<.672&&m!=='roof'&&m!=='tin')return
  geo=cube
 }else if(geo===plane&&o.scale.x*o.scale.y<.24)return
 else if(geo.type==='BufferGeometry'&&m==='plain'&&geo.attributes.position.count<4)return
 const key='Above_'+m+'_'+(mallView||'')
 if(!districtsFromAbove.has(key))districtsFromAbove.set(key,{m,lod:0,offset:0,ao:null,key,mallView,items:[],points:0,indices:0})
 let batch=districtsFromAbove.get(key)
 batch.points+=geo.attributes.position.count
 batch.indices+=geo.index?geo.index.count:geo.attributes.position.count
 batch.items.push(geo===o.userData.geo&&m===o.userData.m?o:{userData:{geo,m,c},matrixWorld:o.matrixWorld,scale:o.scale})
}
function birdDetail(active){
 if(active&&districtsFromAbove.size){
  // Extend the same world-aligned terrain through the corners of wide
  // displays. The near plane maintains depth accuracy at flight height.
  const floor=new T.PlaneGeometry(12000,12000).rotateX(-pi*.5)
  const {position,uv}=floor.attributes,col=new T.Color(0xc4f6ae)
  let rgb=new Float32Array(position.count*3)
  for(let i=0;i<position.count;i++){
   uv.setXY(i,position.getX(i)/6,position.getZ(i)/6)
   col.toArray(rgb,i*3)
  }
  floor.setAttribute('color',new T.BufferAttribute(rgb,3))
  let lawn=new T.Mesh(floor,palette.get('grass'))
  lawn.receiveShadow=true;lawn.position.y=-.113
  scene.add(lawn);highView.push(lawn)
  for(let batch of districtsFromAbove.values()){
   if(!palette.has(batch.m))palette.set(batch.m,surfaceMaterial(batch.m))
   highView.push(compileBlock(batch,false))
  }
  districtsFromAbove.clear()
 }
 for(const o of highView)o.visible=active&&(!o.userData.mallView||o.userData.mallView===mallView)
}
