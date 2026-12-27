// The sun map is cached until the lighting or cell changes. Parked cars can
// use it even when outside the view frustum. Moving traffic casts separately.
function parkedShell(kind){
 const [L,B,R,W,S,H,back,bow,rear,hood]=designs[kind]
 const coords=[],faces=[]
 function bridge(n,m){
  const base=coords.length/3-m*n
  for(let j=0;j<m-1;j++)for(let i=0;i<n;i++){
   const a=base+j*n+i,b=base+j*n+(i+1)%n
   faces.push(a,b,a+n,b,b+n,a+n)
  }
  for(let i=1;i<n-1;i++){
   const t=base+n*(m-1)
   faces.push(base,base+i,base+i+1,t,t+i+1,t+i)
  }
 }
 // Chamfered sill, belt line and a tapered cabin stay just below the
 // reflecting panels so the proxy cannot throw patterns onto the paint.
 function outline(w,y,z0,z1,r){
  coords.push(-w+r,y,z0,w-r,y,z0,w,y,z0+r,w,y,z1-r,w-r,y,z1,-w+r,y,z1,-w,y,z1-r,-w,y,z0+r)
 }
 const d=L/2
 outline(B-.101,R*.773,-d+.042,d-.044,.216)
 outline(B-.076,S*.645,-d,d,.224)
 outline(B-.111,S-.166,-d+.058,d-.058,.177)
 bridge(8,3)
 outline(B-.144,S-.24,back+.032,bow-.021,.091)
 outline(B*.789,H-.118,rear+.045,hood-.051,.097)
 outline(B*.591,H-.057,rear+.154,hood-.13,.069)
 bridge(8,3)
 for(const side of [-1,1])for(const axle of [-1,1]){
  for(const x of [B-.211,B-.041])for(let i=0;i<10;i++){
   const a=i*tau/10
   coords.push(x*side,R-R*.989*Math.cos(a),axle*W*.5+R*.981*Math.sin(a))
  }
  bridge(10,2)
 }
 const shell=new T.BufferGeometry()
 shell.setAttribute('position',new T.Float32BufferAttribute(coords,3))
 shell.setIndex(faces)
 return shell
}
const parkingBatches=new Map()
function updateParkShadows(overview){
 const refresh=renderer.shadowMap.needsUpdate&&!overview
 for(const batch of parkingBatches.values()){
  batch.visible=false
  batch.count=0
 }
 if(!refresh)return
 const frustum=sun.shadow.getFrustum()
 for(const o of cars){
  if(o.moving||o.hidden)continue
  autoSphere.center.setFromMatrixPosition(o.matrix)
  if(!frustum.intersectsSphere(autoSphere))continue
  let batch=parkingBatches.get(o.kind)
  if(!batch){
   // The depth pass substitutes Three's depth material. Collapse all vertices
   // outside the viewport during the colour pass to avoid an invisible fill.
   const empty=new T.ShaderMaterial({
    colorWrite:false,depthWrite:false,side:T.DoubleSide,
    vertexShader:'void main(){ gl_Position=vec4(2.,2.,2.,1.); }',
    fragmentShader:'void main(){ gl_FragColor=vec4(0.); }'
   })
   const count=cars.filter(c=>!c.moving&&c.kind===o.kind).length
   batch=new T.InstancedMesh(parkedShell(o.kind),empty,count)
   batch.castShadow=true
   batch.frustumCulled=false
   batch.name='Parked car shadows '+o.kind
   batch.count=0
   parkingBatches.set(o.kind,batch)
   scene.add(batch)
  }
  batch.setMatrixAt(batch.count++,o.matrix)
 }
 for(const batch of parkingBatches.values()){
  batch.visible=batch.count>0
  if(batch.visible)batch.instanceMatrix.needsUpdate=true
 }
}
