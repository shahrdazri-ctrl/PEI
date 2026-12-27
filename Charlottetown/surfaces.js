const photos={},loader=new T.TextureLoader()
let pending=0
for(let [name,url] of Object.entries({grass,bark:maple,road:asphalt,roof:tiles,brick:bricks,cement,lot})){
 pending++
 const t=photos[name]=loader.load(url,()=>{pending--;dirty=true},undefined,()=>{pending--;console.warn("Could not load",name)})
 t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=textureSamples(8)
}
const signImages=new WeakMap()
function paintSign(label){
 const map=label.material.map
 const paint=signImages.get(map)
 if(!paint)return
 map.image=paint()
 map.needsUpdate=true
 signImages.delete(map)
}
function sign(p,x,y,z,w,h,bg,draw,angle=0){
 const px=Math.min(256,1280/Math.max(w,h))
 const width=Math.max(96,Math.ceil(px*w)),height=Math.max(48,Math.ceil(px*h))
 const paint=signCanvas(width,height,g=>{
  g.fillStyle=bg;g.fillRect(0,0,width,height)
  g.scale(width/w,height/h)
  function txt(str,a,b,size,max=w*.93,col='#fff',face='bold'){
   g.font=face+' '+size+'px Arial';g.fillStyle=col;g.textAlign='center';g.textBaseline='middle';g.fillText(str,a,b,max)
  }
  // Decorative scratches use the same random helpers as geometry. The
  // light baker skips labels, so never advance the geometry seed here.
  const before=seed
  try{draw(g,txt)}finally{seed=before}
 })
 const map=new T.Texture()
 signImages.set(map,paint)
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=textureSamples(8,true)
 const mesh=new T.Mesh(plane,new T.MeshBasicMaterial({map,side:T.DoubleSide,alphaTest:bg==='rgba(0,0,0,0)'?.443:0}))
 mesh.position.set(x,y,z);mesh.scale.set(w,h,1);mesh.rotation.y=angle;p.add(mesh);mesh.userData.modelFile=modelFile;labels.push(mesh);return mesh
}
function decal(p,x,y,z,w,h,words,bg='#1c3530',col='#fff',a=0){
 return sign(p,x,y,z,w,h,bg,(g,txt)=>txt(words,w/2,h*.52,h*.68,w*.91,col),a)
}
