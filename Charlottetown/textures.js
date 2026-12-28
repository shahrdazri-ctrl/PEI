function texture(size,draw){
 const c=document.createElement('canvas');c.width=c.height=size;draw(c.getContext('2d'),size)
 const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.colorSpace=T.SRGBColorSpace;t.anisotropy=textureSamples(8);return t
}

const maps={...photos,
 paving:texture(1024,(g,n)=>{
   const s=seed;seed=7974521
   g.fillStyle='#756b5c';g.fillRect(0,0,n,n)
   for(let i=-1;i<=20;i++)for(let j=-1;j<=20;j++){
    let u=i*n/20,v=j*n/20+(i%2)*n/40,w=n/20
    let tone=range(126,188)
    g.fillStyle='rgb('+[tone,tone*.814,tone*.756].join(',')+')'
    g.beginPath()
    for(let [x,y] of [[.17,.031],[.823,.031],[.823,.152],[.973,.152],[.973,.821],[.823,.821],[.823,.968],[.17,.968],[.17,.821],[.025,.821],[.025,.152],[.17,.152]])g.lineTo(u+w*x,v+w*y)
    g.closePath();g.fill();g.strokeStyle='rgba(225,209,185,.31)';g.lineWidth=1.66;g.stroke()
   }
   let pix=g.getImageData(0,0,n,n)
   for(let i=0;i<pix.data.length;i+=4){
    let f=range(-18,16)
    for(let j=0;j<3;j++)pix.data[i+j]+=f
   }
   g.putImageData(pix,0,0);seed=s
 }),washed:photos.lot,block:photos.brick,redBlock:photos.brick,
 paintedBlock:photos.cement,paintedBrick:photos.cement,faceBrick:photos.cement,
 tin:texture(512,(g,n)=>{for(let i=0;i<n;i++){let a=i%32;let t=239+6*(r()-.5)-(a<4?38*Math.cos(a*.383):0)+(a>27?13:0);g.fillStyle='rgb('+t+','+t+','+t+')';g.fillRect(i,0,1,n)}}),
 side:texture(512,(g,n)=>{
 const px=g.createImageData(n,n)
 for(let i=0;i<n*n;i++){
 let x=i%n,y=i>>9,p=y%32
 let c=244+9*(r()-.5)-Math.sin(x*.098+y*.01)*1.25
 c*=.79+.21*Math.sqrt(p/32)-.29*Math.exp(-p*.96)
 if(p>30)c=245
 px.data.set([c,c,c,255],i*4)
 }
 g.putImageData(px,0,0)
 }),
 shade:texture(128,(g,n)=>{const a=g.createRadialGradient(64,64,0,64,64,64);a.addColorStop(0,'#191812b0');a.addColorStop(.55,'#19181260');a.addColorStop(1,'#19181200');g.fillStyle=a;g.fillRect(0,0,n,n)})}
function label(p,x,y,z,w,h,str,bg,fg){
 const map=texture(256,(g,n)=>{g.fillStyle=bg;g.fillRect(0,0,n,n);g.fillStyle=fg;g.font='bold 150px Arial';g.textAlign='center';g.fillText(str,128,182,235)})
 const mesh=new T.Mesh(plane,new T.MeshBasicMaterial({map}));mesh.position.set(x,y,z);mesh.scale.set(w,h,1);p.add(mesh);mesh.userData.modelFile=modelFile;labels.push(mesh);return mesh
}
const labels=[]
