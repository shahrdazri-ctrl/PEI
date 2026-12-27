import maple from './assets/maple.jpg'
import asphalt from './assets/asphalt_04.jpg'
import grass from './assets/grass_ground.jpg'
import tiles from './assets/grey_roof_01.jpg'
import bricks from './assets/brick_wall_001.jpg'
import cement from './assets/brushed_concrete.jpg'
import lot from './assets/asphalt_02.jpg'
const photos={},loader=new T.TextureLoader()
let pending=0
for(let [name,url] of Object.entries({grass,bark:maple,road:asphalt,roof:tiles,brick:bricks,cement,lot})){
 pending++
 const t=photos[name]=loader.load(url,()=>{pending--;dirty=true},undefined,()=>{pending--;console.warn("Could not load",name)})
 t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8
}
function sign(p,x,y,z,w,h,bg,draw,angle=0){
 const canvas=document.createElement('canvas')
 const px=Math.min(256,1280/Math.max(w,h));canvas.width=Math.max(96,Math.ceil(px*w));canvas.height=Math.max(48,Math.ceil(px*h))
 const g=canvas.getContext('2d')
 g.fillStyle=bg;g.fillRect(0,0,canvas.width,canvas.height)
 g.scale(canvas.width/w,canvas.height/h)
 function txt(str,a,b,size,max=w*.93,col='#fff',face='bold'){
 g.font=face+' '+size+'px Arial';g.fillStyle=col;g.textAlign='center';g.textBaseline='middle';g.fillText(str,a,b,max)
 }
 draw(g,txt)
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
 const mesh=new T.Mesh(plane,new T.MeshBasicMaterial({map,side:T.DoubleSide,alphaTest:bg==='rgba(0,0,0,0)'?.443:0}))
 mesh.position.set(x,y,z);mesh.scale.set(w,h,1);mesh.rotation.y=angle;p.add(mesh);labels.push(mesh);return mesh
}
function decal(p,x,y,z,w,h,words,bg='#1c3530',col='#fff',a=0){
 return sign(p,x,y,z,w,h,bg,(g,txt)=>txt(words,w/2,h*.52,h*.68,w*.91,col),a)
}
