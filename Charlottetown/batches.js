// Split static surfaces into local batches. Size classes allow the smallest details
// (grilles, muntins, hardware) to leave the draw list sooner than walls and roofs.
// Some views of the mall show different tenants. Change only the observed
// storefront details when selecting a reference from one of those streets.
let mallView='University Avenue'
function frontageVersion(f,streetName){
 f.userData.mallView=streetName
 return f
}
const patches=[],boughs=[],palette=new Map()
// INCLUDE overhead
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
 if(!bake)for(const car of cars)if(!car.moving)terrain.onPlane(car.matrix)
 let vertexCount=0
 root.traverse(o=>{
  if(o.parent?.userData.mallView)o.userData.mallView=o.parent.userData.mallView
  const {geo:g,m,mallView}=o.userData
  if(!g)return
  const e=o.matrixWorld.elements,lod=classification(o)
  if(!bake)rememberFromAbove(o,lod)
  const unit=lod===2?28:44
  const key=[Math.floor(e[12]/unit),Math.floor(e[14]/unit),m,lod,mallView||''].join('_')
  if(!batches.has(key))batches.set(key,{m,lod,mallView,points:0,indices:0,items:[]})
  const b=batches.get(key)
  b.items.push(o)
  b.points+=g.attributes.position.count
  b.indices+=g.index?g.index.count:g.attributes.position.count
  vertexCount+=g.attributes.position.count
 })
 // Only edited or new cells need the unbaked material fallback. Rebuild
 // lighting after moving geometry, including edits that preserve counts.
 const baked=bake?null:indexLightCells(light)
 let offset=0,matched=0
 for(let [key,b] of batches){
  const {m,lod,points:n}=b
  b.key=key
  b.offset=offset
  offset+=n
  if(bake){compileBlock(b,bake);continue}
  const prior=baked?.(key,n)
  if(prior){
   b.ao=light.samples
   b.offset=prior.offset
   b.bounds=terrain.bounds(prior.cell)
   matched+=n
  }
  if(m==='carproxy')continue
  if(!palette.has(m))palette.set(m,surfaceMaterial(m))
  const limit=lod===3?19:lod===2?43:lod===1?77:m==='bark'?125:m==='grass'?500:290
  if(b.bounds){
   let [,,x,y,z,radius]=b.bounds
   const center=v(x,y,z)
   patches.push([{userData:{mallView:b.mallView},visible:false},center,radius,limit,b])
  }else{
   const mesh=compileBlock(b,false),sphere=mesh.geometry.boundingSphere
   patches.push([mesh,sphere.center,sphere.radius,limit,null])
  }
 }
 if(!bake){
  labels.forEach(o=>{
   scene.attach(o)
   const floor=terrain.floor(o.userData.modelFile)
   if(floor===undefined)terrain.place(o)
   else o.position.y+=terrain.offset(o.position.x,o.position.y,o.position.z,floor)
  })
  if(typeof __STUDY__!=='undefined'&&__STUDY__)console.log('Static batches',batches.size,vertexCount,'baked',matched===vertexCount,'samples',matched)
  // Keep the survey groups for motion coordinates, without letting them
  // retain every static primitive through parked vehicle parent links.
  function detach(block){
   let j=0
   for(let child of block.children){
    if(child instanceof DistrictPart)child.parent=null
    else{
     block.children[j++]=child
     if(child.children.length)detach(child)
    }
   }
   block.children.length=j
  }
  detach(root)
 }
 root.clear()
}
function compileBlock(b,bake){
  const {offset,key,ao}=b
  const pos=v(),normal=v(),nm=new T.Matrix3(),col=new T.Color()
  const {m,lod,points:n,indices:k}=b
  const xyz=new Float32Array(n*3),norm=new Float32Array(n*3)
  const colors=new Float32Array(n*3),ix=n<65535?new Uint16Array(k):new Uint32Array(k)
  const fallback=!ao&&!['grass','road','cement','lot','washed'].includes(m)
  const textured=smoothUv.has(m),omitUV=bake||m==='plain'||m==='tuft'||m==='glass'||m==='paint'||m==='lamp'||m==='displayGlass'||m==='sheet'||m==='clearcoat'||m==='autoGlass'
  const uv=omitUV?null:new Float32Array(n*2)
  // Three returns an index into the triangle stream when raycasting. A
  // range per change of file keeps that information without extra draws,
  // per-vertex attributes or a copy of the original scene hierarchy.
  const sourceRuns=[]
  let p=0,j=0
  for(const o of b.items){
   const {geo:g,c,modelFile:file}=o.userData
   if(!bake&&(!sourceRuns.length||sourceRuns.at(-1).file!==file)){
    sourceRuns.push({first:j/3,file:file||null})
   }
   const start=p,floor=bake?undefined:terrain.floor(file)
   nm.getNormalMatrix(o.matrixWorld);col.set(c)
   const vert=g.attributes.position.array,nor=g.attributes.normal.array
   const mat=o.matrixWorld.elements,r=nm.elements,fields=g.attributes.fields?.array
   for(let i=0;i<g.attributes.position.count;i++,p++){
    let j=3*i,k=3*p,X=vert[j],Y=vert[j+1],Z=vert[j+2]
    pos.x=xyz[k]=mat[0]*X+mat[4]*Y+mat[8]*Z+mat[12]
    pos.y=xyz[k+1]=mat[1]*X+mat[5]*Y+mat[9]*Z+mat[13]
    pos.z=xyz[k+2]=mat[2]*X+mat[6]*Y+mat[10]*Z+mat[14]
    // Preserve local coordinates for UV and pre-baked shading. The actual
    // mesh is graded, including the triangle used by source inspection.
    if(!bake)xyz[k+1]+=terrain.offset(pos.x,pos.y,pos.z,floor)
    X=nor[j];Y=nor[j+1];Z=nor[j+2]
    const nx=r[0]*X+r[3]*Y+r[6]*Z,ny=r[1]*X+r[4]*Y+r[7]*Z,nz=r[2]*X+r[5]*Y+r[8]*Z
    const inv=1/(Math.sqrt(nx*nx+ny*ny+nz*nz)||1)
    normal.x=norm[k]=nx*inv;normal.y=norm[k+1]=ny*inv;normal.z=norm[k+2]=nz*inv
    if(fields){
     colors[k]=fields[j];colors[k+1]=fields[j+1];colors[k+2]=fields[j+2]
    }else{
     const a=ao?.25+.75*ao[offset+p]/255:fallback?.78+.22*Math.min(1,Math.max(0,pos.y)/1.4):1
     colors[k]=col.r*a;colors[k+1]=col.g*a;colors[k+2]=col.b*a
    }
    if(omitUV)continue
    let u=0,w=0
    if(textured){u=g.attributes.uv.getX(i);w=g.attributes.uv.getY(i)}
    else if(m==='cement'&&g.userData.wrapHeight){
     // Stay on the local UVs over a stone ball. Switching to the
     // planar projection partway up leaves a ring at each latitude.
     u=g.attributes.uv.getX(i)*g.userData.wrapWidth/2.71
     w=g.attributes.uv.getY(i)*g.userData.wrapHeight/2.71
    }
    else if(m==='chain'){
     const axis=Math.abs(normal.z)>.66?pos.x:pos.z
     u=(axis+pos.y*.835)/.091;w=(axis-pos.y*.835)/.091
    }
    else if(m==='barkpole'){u=(pos.x+pos.z)*.8;w=pos.y*.49}
    else if(m==='wood'&&Math.abs(normal.y)<.2&&o.scale.y>o.scale.x*1.4&&o.scale.y>o.scale.z*1.4){u=pos.y/2.31;w=(pos.x+pos.z)/1.676}
    else if(m==='cedar'){u=(pos.x+pos.z)/2.774;w=pos.y/3.04}
    else if(m==='tin'){u=(pos.x+pos.z)/2.087;w=pos.y/4}
    else if(m==='paintedBlock'||m==='paintedBrick'||m==='faceBrick'){
     // Project along the wall. Using a fixed X+Z direction stretches
     // courses on diagonal buildings and flips the end walls.
     u=(Math.abs(normal.y)>.81?pos.x:pos.x*normal.z-pos.z*normal.x)/3.52
     w=(Math.abs(normal.y)>.81?pos.z:pos.y)/3.52
    }
    else if((m==='brick'||m==='block'||m==='redBlock'||m==='wood')&&Math.abs(normal.y)>.81){u=pos.x/2.245;w=pos.z/2.245}
    else if(m==='side'||m==='brick'||m==='block'||m==='redBlock'||m==='wood'){
     u=(pos.x+pos.z)/(m==='side'?3:2.2)
     w=pos.y/(m==='side'?2.05:2.2)
    }
    else if((m==='cement'||m==='road'||m==='lot'||m==='washed')&&Math.abs(normal.y)<.478){
     // A tangent projection of a round column grows with distance
     // from the city origin as its normal turns. For curved stone use
     // the distance around the drum, with the seam facing the wall.
     const width=m==='cement'&&g.userData.wrapWidth
     u=(width?g.attributes.uv.getX(i)*width:pos.x*normal.z-pos.z*normal.x)/2.71
     w=pos.y/2.71
    }
    else if(m==='tin'&&Math.abs(normal.y)<.3){
     u=(pos.x*normal.z-pos.z*normal.x)/2.817;w=pos.y/3.245
    }
    else if(m==='roof'||m==='tin'){
     let planar=Math.hypot(normal.x,normal.z)
     if(planar>.04){
      u=(pos.x*normal.z-pos.z*normal.x)/(planar*3.4)
      w=(pos.y*planar-(pos.x*normal.x+pos.z*normal.z)*normal.y/planar)/3.4
     }else{u=pos.x/3.4;w=pos.z/3.4}
    }
    else{let scale=m==='grass'?6:m==='road'||m==='lane'?7:4;u=pos.x/scale;w=pos.z/scale}
    uv[2*p]=u;uv[2*p+1]=w
   }
   if(g.index){const indices=g.index.array;for(let t=0;t<indices.length;t++)ix[j++]=indices[t]+start}
   else for(let i=0;i<g.attributes.position.count;i++)ix[j++]=i+start
  }
  if(bake){bake({m,lod,xyz,norm,ix,offset,key,colors});return}
  const g=new T.BufferGeometry()
  for(let [key,arr,size] of [['position',xyz,3],['normal',norm,3],['color',colors,3],['uv',uv,2]])if(arr)g.setAttribute(key,new T.BufferAttribute(arr,size))
  g.setIndex(new T.BufferAttribute(ix,1))
  if(b.bounds)g.boundingSphere=new T.Sphere(v(b.bounds[2],b.bounds[3],b.bounds[4]),b.bounds[5]+.00001)
  else g.computeBoundingSphere()
  const mesh=new T.Mesh(g,palette.get(m))
  mesh.receiveShadow=m!=='shade'
  mesh.castShadow=castsSun(m,lod)
  mesh.matrixAutoUpdate=false
  mesh.userData.mallView=b.mallView
  mesh.userData.sourceRuns=sourceRuns
  mesh.userData.surface=m
  mesh.name=key
  scene.add(mesh)
  return mesh
}
function castsSun(m,lod){
 return lod===0&&!['grass','road','cement','lot','washed','chain','displayGlass','shade','mark','yard','lane','paving'].includes(m)
}
// Do not allocate a street cell until the viewer or the shadow camera
// needs it. A roof behind the viewer can cast a shadow into the shot.
const viewVolume=new T.Frustum(),screenProjection=new T.Matrix4(),cellSphere=new T.Sphere()
function localVisibility(eye,overview){
 camera.updateMatrixWorld()
 viewVolume.setFromProjectionMatrix(screenProjection.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
 const sunVolume=sun.shadow.getFrustum()
 if(renderer.shadowMap.needsUpdate){
  sun.updateWorldMatrix(true,false)
  sun.target.updateWorldMatrix(true,false)
  sun.shadow.updateMatrices(sun)
 }
 for(let [center,radius,meshes,lowerDetail] of boughs){
  const d=Math.hypot(eye.x-center.x,eye.z-center.z)
  const level=overview?2:d<radius+(movingDetail?7:30)?0:d<radius+(movingDetail?38:78)?1:d<radius+(movingDetail?165:260)?2:3
  if(level<3){
   const mesh=meshes[level]??=lowerDetail(meshes[0],level)
   if(!mesh.parent){
    // Let opaque houses and walls write depth before leafy cutouts.
    mesh.renderOrder=20
    scene.add(mesh)
   }
  }
  for(let k=0;k<3;k++)if(meshes[k])meshes[k].visible=level===k
 }
 const zoomWeight=T.MathUtils.clamp(65/camera.fov,1,2.46)
 const visibleSignDistance=(movingDetail?77:143)*zoomWeight
 for(let label of labels){
  label.visible=!overview&&(!label.userData.mallView||label.userData.mallView===mallView)&&label.position.distanceToSquared(eye)<visibleSignDistance*visibleSignDistance
  // Lettering can cast a shadow before it enters the camera field.
  if(label.visible)paintSign(label)
 }
 birdDetail(overview)
 for(const cell of patches){
  let [mesh,center,radius,limit,block]=cell
  let d=(eye.x-center.x)**2+(eye.z-center.z)**2
  if(movingDetail&&limit<=150)limit*=.769
  let visible=(!mesh.userData.mallView||mesh.userData.mallView===mallView)&&!overview&&(d<(radius+limit*(limit<125?zoomWeight:1))**2)
  if(visible&&block){
   cellSphere.set(center,radius+.00001)
   if(!viewVolume.intersectsSphere(cellSphere)&&
     !(renderer.shadowMap.needsUpdate&&castsSun(block.m,block.lod)&&sunVolume.intersectsSphere(cellSphere)))continue
   cell[0]=mesh=compileBlock(block,false)
   cell[4]=null
  }
  mesh.visible=visible
 }
}

