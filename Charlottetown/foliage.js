// Cutout sprays drawn as progressively smaller branching twigs with paired leaves.
function leaves(){
 const map=texture(512,(g,n)=>{
 function leaf(x,y,a,l){
 g.save();g.translate(x,y);g.rotate(a);g.scale(l,l)
 let c=range(111,245)
 g.fillStyle='rgb('+c+','+c+','+c*.89+')';g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(-.58,-.68,0,-1);g.quadraticCurveTo(.65,-.5,0,0);g.fill()
 g.fillStyle='#fff3';g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(.65,-.5,0,-1);g.fill();g.restore()
 }
 function twig(x,y,a,l,n){
 let u=x+Math.sin(a)*l,v=y-Math.cos(a)*l
 g.strokeStyle='#695840';g.lineWidth=n*.52+.66;g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.stroke()
 if(n)for(let j=0;j<4;j++){let t=.39+.2*j;twig(x+(u-x)*t,y+(v-y)*t,a+range(.21,1.09)*(j%2?1:-1),l*range(.56,.74),n-1)}
 else for(let j=0;j<9;j++)leaf(x+(u-x)*r(),y+(v-y)*r(),a+range(-1.65,1.65),range(6,19))
 }
 for(let k=0;k<10;k++)twig(256,256,k*.628,range(76,111),3)
 })
 map.anisotropy=2;map.wrapS=map.wrapT=T.ClampToEdgeWrapping
 const mat=new T.MeshLambertMaterial({map,alphaTest:.34,side:T.DoubleSide})
 let pos=[],norm=[],uv=[],ix=[]
 for(let j=0;j<8;j++){
 let a=j*2.4,d=range(.16,.54),cv=v(d*Math.cos(a),range(-.39,.39),d*Math.sin(a))
 let n=cv.clone().normalize(),e=v(.23,1,.18).cross(n).normalize(),b=n.clone().cross(e)
 let start=pos.length/3
 for(let i=0;i<4;i++){
 let x=i%2,y=i>>1,q=cv.clone().addScaledVector(e,(x-.5)*1.79).addScaledVector(b,(y-.5)*1.59)
 pos.push(...q.toArray());norm.push(...q.normalize().toArray());uv.push(x,y)
 }
 ix.push(start,start+1,start+2,start+2,start+1,start+3)
 }
 let geo=new T.BufferGeometry()
 for(let [name,arr,num] of [['position',pos,3],['normal',norm,3],['uv',uv,2]])geo.setAttribute(name,new T.Float32BufferAttribute(arr,num))
 geo.setIndex(ix)
 const clusters=new Map()
 for(let a of sprays){
 let key=Math.floor(a[0]/22)+','+Math.floor(a[2]/22)
 if(!clusters.has(key))clusters.set(key,[])
 clusters.get(key).push(a)
 }
 for(let list of clusters.values()){
 const mesh=new T.InstancedMesh(geo,mat,list.length),dummy=new T.Object3D()
 list.forEach(([x,y,z,w,h,d,c],i)=>{
 dummy.position.set(x,y,z);dummy.rotation.y=r()*tau;dummy.scale.set(w,h,d)
 dummy.updateMatrix();mesh.setMatrixAt(i,dummy.matrix)
 mesh.setColorAt(i,new T.Color(c).multiplyScalar(range(1.15,2.34)))
 })
 mesh.castShadow=true;mesh.receiveShadow=true;scene.add(mesh)
 }
}
