// Moving elements use local Queen Street metres. They are a simulation, not live traffic.
const traffic=[],people=[],lane=new T.Group()
lane.position.copy(street.position);lane.quaternion.copy(street.quaternion);scene.add(lane)
let lastMotion=0
const matCache=new Map()
function dynamic(col){
 if(!matCache.has(col))matCache.set(col,new T.MeshLambertMaterial({color:col,side:T.DoubleSide}))
 return matCache.get(col)
}
function driver(c,suv,dir,speed,offset){
 const model=car(0,0,dir*pi/2,c,suv,lane)
 model.position.z=dir*2.05
 const wheels=[]
 model.traverse(o=>{
 let {geo,c,m}=o.userData
 if(!geo)return
 let mat=m==='shade'?new T.MeshBasicMaterial({map:maps.shade,transparent:true,depthWrite:false}):dynamic(c)
 const obj=new T.Mesh(geo,mat);obj.receiveShadow=true;o.add(obj)
 if(geo===cube&&Math.abs(o.position.x)>1&&o.position.y===.36)wheels.push([o,o.rotation.x])
 })
 traffic.push({model,wheels,offset,speed,dir})
}
driver(0xe2e5e5,0,-1,10.5,77)
driver(0x61676f,0,-1,10.5,109)
driver(0x263b68,1,1,9.6,198)
driver(0x3c4146,1,1,9.6,352)
const ball=new T.SphereGeometry(1,12,9)
function walker(start,dir,jacket,jeans,scale){
 let body=group(start,.123,-6.11,dir*pi/2,lane)
 body.scale.setScalar(scale)
 const skin=0xb48162,shoe=0x262329
 function oval(p,x,y,z,w,h,d,c){
 const q=new T.Mesh(ball,dynamic(c));q.position.set(x,y,z);q.scale.set(w,h,d);p.add(q);return q
 }
 const hips=group(0,.91,0,0,body),shoulders=group(0,.39,0,0,hips)
 oval(hips,0,.19,0,.205,.344,.158,jacket)
 oval(hips,0,.37,0,.242,.173,.16,jacket);oval(hips,0,.0,0,.169,.135,.134,jeans)
 oval(hips,0,.31,-.16,.172,.249,.089,0x272a35)
 oval(shoulders,0,.146,0,.073,.12,.078,skin)
 oval(shoulders,0,.278,.017,.099,.14,.115,skin)
 oval(shoulders,0,.342,-.009,.112,.102,.129,0x302923)
 oval(shoulders,0,.268,.121,.025,.031,.023,skin)
 let joints=[]
 for(let i of [-1,1]){
 let hip=group(.093*i,0,0,0,hips),knee=group(0,-.428,0,0,hip)
 let arm=group(.224*i,0,0,0,shoulders),elbow=group(0,-.296,0,0,arm)
 oval(hip,0,-.189,0,.094,.262,.099,jeans);oval(knee,0,-.193,0,.073,.243,.074,jeans)
 oval(knee,0,-.413,.049,.074,.063,.144,shoe)
 oval(arm,0,-.136,0,.069,.199,.078,jacket)
 oval(elbow,0,-.127,0,.059,.168,.057,jacket);oval(elbow,0,-.291,.014,.047,.079,.052,skin)
 joints.push({hip,knee,arm,elbow,i})
 }
 let shadow=new T.Mesh(plane,new T.MeshBasicMaterial({map:maps.shade,transparent:true,depthWrite:false}))
 shadow.rotation.x=-pi/2;shadow.position.y=.026;shadow.scale.set(1,1.5,1);body.add(shadow)
 people.push({body,hips,joints,dir,start})
}
walker(134,-1,0x283140,0x1a233a,1.02)
walker(144,1,0x333b2f,0x393744,.92)
function updateMotion(time){
 for(let {model,wheels,offset,speed,dir} of traffic){
 let u=(offset+time*speed)%476;model.position.x=dir===1?u-265:211-u
 for(let [o,a] of wheels)o.rotation.x=a+time*speed/.36
 }
 for(let {body,hips,joints,dir,start} of people){
 let elapsed=((start-98)+time*dir*1.29+2000)%80
 body.position.x=98+elapsed
 let t=time*5.71+start
 hips.position.y=.908+.025*Math.cos(2*t)
 hips.rotation.y=.067*Math.sin(t)
 for(let {hip,knee,arm,elbow,i} of joints){
 let f=t+i*pi*.5
 hip.rotation.x=Math.sin(f)*.44-.081
 knee.rotation.x=Math.max(0,Math.cos(f))*.64+.04
 arm.rotation.x=-Math.sin(f)*.37+.12
 elbow.rotation.x=-.53+.12*Math.sin(f)
 }
 }
}
updateMotion(0)
