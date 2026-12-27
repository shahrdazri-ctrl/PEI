// Split static surfaces into local batches. Size classes allow the smallest details
// (grilles, muntins, hardware) to leave the draw list sooner than walls and roofs.
const patches=[],boughs=[],palette=new Map()
const smoothUv=new Set(['shade','mark','fallen','bark'])
function classification(o){
 const {m,geo}=o.userData
 if(m==='tuft')return 3
 if(m==='shade'||m==='road'||m==='grass'||m==='lot'||m==='cement')return m==='shade'?1:0
 const t=o.matrixWorld.elements
 let a=Math.hypot(t[0],t[1],t[2]),b=Math.hypot(t[4],t[5],t[6]),d=Math.hypot(t[8],t[9],t[10])
 if(geo===cyl&&a<.025&&Math.hypot(t[4],t[6])>.57)return 0
 if(geo===cube){
  if(a*b*d<.00075&&Math.max(a,b,d)<2.55)return 2
  if(Math.max(a,b,d)<.44)return 2
 }else if(geo===tireGeo || geo===cyl&&a<.05&&b<2.8)return 2
 return 0
}
function finish(bake=false){
 const batches=new Map()
 root.updateMatrixWorld();lockVehicles()
 const pos=v(),normal=v(),nm=new T.Matrix3(),col=new T.Color()
 let vertexCount=0
 root.traverse(o=>{
  const {geo:g,m}=o.userData
  if(!g)return
  const e=o.matrixWorld.elements,lod=classification(o)
  const unit=lod===2?28:44
  const key=[Math.floor(e[12]/unit),Math.floor(e[14]/unit),m,lod].join('_')
  if(!batches.has(key))batches.set(key,{m,lod,points:0,indices:0,items:[]})
  const b=batches.get(key)
  b.items.push(o)
  b.points+=g.attributes.position.count
  b.indices+=g.index?g.index.count:g.attributes.position.count
  vertexCount+=g.attributes.position.count
 })
 const ao=(!bake&&window.__bakeData&&window.__bakeData.length===vertexCount)?window.__bakeData:null
 let offset=0
 for(let [key,b] of batches){
  const {m,lod,points:n,indices:k}=b
  const xyz=new Float32Array(n*3),norm=new Float32Array(n*3),uv=new Float32Array(n*2)
  const colors=new Float32Array(n*3),ix=n<65535?new Uint16Array(k):new Uint32Array(k)
  let p=0,j=0
  for(const o of b.items){
   const {geo:g,c}=o.userData
   const start=p
   nm.getNormalMatrix(o.matrixWorld);col.set(c)
   for(let i=0;i<g.attributes.position.count;i++,p++){
    pos.fromBufferAttribute(g.attributes.position,i).applyMatrix4(o.matrixWorld)
    normal.fromBufferAttribute(g.attributes.normal,i).applyNormalMatrix(nm)
    pos.toArray(xyz,p*3);normal.toArray(norm,p*3)
    let a=ao?.25+.75*ao[offset+p]/255:1
    if(!ao&&!['grass','road','cement','lot'].includes(m))a=.78+.22*Math.min(1,Math.max(0,pos.y)/1.4)
    colors[3*p]=col.r*a;colors[3*p+1]=col.g*a;colors[3*p+2]=col.b*a
    if(g.attributes.fields){for(let k=0;k<3;k++)colors[3*p+k]=g.attributes.fields.array[3*i+k]}
    let u=0,w=0
    if(smoothUv.has(m)){u=g.attributes.uv.getX(i);w=g.attributes.uv.getY(i)}
    else if(m==='barkpole'){u=(pos.x+pos.z)*.8;w=pos.y*.49}
    else if(m==='tin'){u=(pos.x+pos.z)/2.087;w=pos.y/4}
    else if((m==='brick'||m==='wood')&&Math.abs(normal.y)>.81){u=pos.x/2.245;w=pos.z/2.245}
    else if(m==='side'||m==='brick'||m==='wood'){
     u=(pos.x+pos.z)/(m==='side'?3:2.2)
     w=pos.y/(m==='side'?2.05:2.2)
    }
    else if(m==='roof'){
     let planar=Math.hypot(normal.x,normal.z)
     if(planar>.04){
      u=(pos.x*normal.z-pos.z*normal.x)/(planar*3.4)
      w=(pos.y*planar-(pos.x*normal.x+pos.z*normal.z)*normal.y/planar)/3.4
     }else{u=pos.x/3.4;w=pos.z/3.4}
    }
    else{let scale=m==='grass'?6:m==='road'||m==='lane'?7:4;u=pos.x/scale;w=pos.z/scale}
    uv[2*p]=u;uv[2*p+1]=w
   }
   if(g.index)for(let a of g.index.array)ix[j++]=a+start
   else for(let i=0;i<g.attributes.position.count;i++)ix[j++]=i+start
  }
  if(bake){bake({m,lod,xyz,norm,ix,offset,key,colors});offset+=n;continue}
  offset+=n

  if(!palette.has(m))palette.set(m,m==='carproxy'?new T.MeshBasicMaterial({depthWrite:false,colorWrite:false}):surfaceMaterial(m))
  const g=new T.BufferGeometry()
  for(let [key,arr,size] of [['position',xyz,3],['normal',norm,3],['color',colors,3],['uv',uv,2]])g.setAttribute(key,new T.BufferAttribute(arr,size))
  g.setIndex(new T.BufferAttribute(ix,1))
  g.computeBoundingSphere()
  const mesh=new T.Mesh(g,palette.get(m))
  mesh.receiveShadow=m!=='shade'
  mesh.castShadow=lod===0&&!['grass','road','cement','lot','shade','mark','yard','lane'].includes(m)
  mesh.matrixAutoUpdate=false
  mesh.name=key
  scene.add(mesh)
  patches.push([mesh,g.boundingSphere.center,g.boundingSphere.radius,lod===3?19:lod===2?43:lod===1?77:m==='bark'?125:m==='grass'?500:290])
 }
 if(!bake){
  labels.forEach(o=>scene.attach(o))
  if(typeof __STUDY__!=='undefined'&&__STUDY__)console.log('Static batches',batches.size,vertexCount,'baked',!!ao)
  if(ao)delete window.__bakeData
 }
 root.clear()
}
function localVisibility(eye,overview){
 for(let [center,radius,meshes] of boughs){
  const d=Math.hypot(eye.x-center.x,eye.z-center.z)
  const level=overview?2:d<radius+(movingDetail?7:30)?0:d<radius+(movingDetail?38:78)?1:d<radius+(movingDetail?165:260)?2:3
  for(let k=0;k<3;k++)meshes[k].visible=level===k
 }
 const visibleSignDistance=movingDetail?77:138
 for(let label of labels)label.visible=!overview&&label.position.distanceToSquared(eye)<visibleSignDistance*visibleSignDistance
 for(let [mesh,center,radius,limit] of patches){
  let d=(eye.x-center.x)**2+(eye.z-center.z)**2
  if(movingDetail&&limit<=150)limit*=.769
  mesh.visible=overview?limit>=250:d<(radius+limit)**2
 }
}

