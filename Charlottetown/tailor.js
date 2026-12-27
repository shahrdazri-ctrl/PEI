// Build a fully articulated street figure in a neutral pose, facing +Z.
// Continuous cloth profiles blend across the knees, hips, shoulders and elbows.
// A single indexed skin per person keeps the silhouette intact at all distances.
const clothing=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
const contactMaterial=new T.MeshBasicMaterial({map:maps.shade,depthWrite:false,transparent:true,opacity:.915})
function dress(spec){
 const {coat,trousers,sneakers,complexion,hair,style,pack,hat,seed:local}=spec
 const oldSeed=seed
 seed=local||918142
 let xyz=[],indices=[[],[],[]],weights=[],bones=[],rest=[],joints=[],colours=[],tint=new T.Color()
 const joint=(name,xyz,parent)=>{
   const k=joints.length,b=new T.Bone()
   b.name=name;b.position.set(...xyz)
   if(parent!==undefined){
     b.position.sub(rest[parent]);joints[parent].add(b)
   }
   rest.push(v(...xyz));joints.push(b)
   return k
 }
 const hips=joint('pelvis',[0,.929,0])
 const waist=joint('lumbar',[0,1.039,0],hips)
 const chest=joint('thorax',[0,1.242,.012],waist)
 const neck=joint('neck',[0,1.462,.024],chest)
 const head=joint('head',[0,1.552,.046],neck)
 const limbs=[]
 function colour(c,f){return new T.Color(c).multiplyScalar(f).getHex()}
 const puffer=style===0,parka=style===1,jumper=style===2
 const wide=parka?.91:jumper?1.03:1
 function skin(x,y,z,b,c,g){
   xyz.push(x,y,z)
   if(Array.isArray(b)){
    bones.push(b[0],b[1],0,0);weights.push(1-b[2],b[2],0,0)
   }else{bones.push(b,0,0,0);weights.push(1,0,0,0)}
   tint.set(c).multiplyScalar(g)
   colours.push(tint.r,tint.g,tint.b)
 }
 // An elevation, two radii, offsets and joint weights describe each section.
 function loft(b,c,rows,n=12,fine=0,contour=null){
   const ix=indices[fine]
   let prev=-1
   for(let j=0;j<rows.length;j++){
    const [y,w,d,cx=0,cz=0,id=b,bright=1]=rows[j],start=xyz.length/3
    for(let i=0;i<n;i++){
      const a=i*tau/n,u=Math.sin(a),q=Math.cos(a)
      let x=cx+w*u,z=cz+d*q,k=bright
      if(contour)[x,z,k]=contour(x,z,y,u,q,k,a)
      skin(x,y,z,id,c,k)
      if(prev>=0){
       let t=(i+1)%n
       ix.push(prev+i,prev+t,start+i,start+i,prev+t,start+t)
      }
    }
    prev=start
   }
 }
 function form(b,c,x,y,z,w,h,d,fine=1,n=10){
   loft(b,c,[[-1,.019,.58],[-.74,.677,.76],[-.268,.963,.947],[.382,.925,1.024],[.804,.59,1.113],[1,.016,1.043]]
     .map(([u,s,l])=>[y+u*h,w*s,d*s,x,z,b,l]),n,fine)
 }
 function cord(b,c,points,width=.006,fine=1,n=5){
   const ix=indices[fine]
   let normal=v(.214,.047,.982)
   for(let j=0;j<points.length;j++){
    let [x,y,z,m=width,w=b]=points[j],start=xyz.length/3
    const axis=v(...points[Math.min(points.length-1,j+1)]).sub(v(...points[Math.max(0,j-1)])).normalize()
    if(Math.abs(axis.dot(normal))>.981)normal.set(.864,.412,.31)
    const a=v().crossVectors(axis,normal).normalize()
    normal=v().crossVectors(a,axis).normalize()
    for(let i=0;i<n;i++){
     let p=Math.sin(i*tau/n)*m,q=Math.cos(i*tau/n)*m
     skin(x+a.x*p+normal.x*q,y+a.y*p+normal.y*q,z+a.z*p+normal.z*q,w,c,.925+.11*Math.cos(i*tau/n))
     const k=(i+1)%n
     if(j)ix.push(start+i-n,start+k-n,start+i,start+i,start+k-n,start+k)
    }
   }
 }
 // Waistband and a taper at the hip. The lower jacket overlaps the trousers.
 loft(hips,trousers,[
  [.841,.084,.077,0,-.015,hips,.49],[.874,.143,.112,0,-.021,hips,.71],
  [.922,parka?.154:.173,.114,0,-.016],[.979,.15,.114,0,-.012],[1.041,.161,.104,0,-.013]
 ],16)
 const robe=parka?.855:.924
 const waistline=[
   [robe,parka?.205:.145,parka?.18:.105,0,-.004,hips,.52],[robe+.014,parka?.223:.193,parka?.171:.142,0,-.006,hips,.67],
   [robe+.033,parka?.222:.193,parka?.17:.147,0,-.008,hips,.88],[robe+.042,parka?.219:.186,parka?.17:.139,0,-.008,hips,.784],
   [parka?.919:.986,parka?.218:.188,parka?.166:.149,0,-.007,[hips,waist,.35],.972],
   [1.024,parka?.207:.179,.137,0,-.002,[hips,waist,.721],.981],
   [1.086,.17,.128,0,.004,waist,.928],
   [1.173,.184,.136,0,.006,[waist,chest,.56]],
   [1.263,.203,.148,0,.01,chest,1.038],
   [1.34,.22,.14,0,.009,chest,1.061],[1.395,.232,.117,0,.008,chest,.987],
   [1.438,.209,.092,0,.011,chest,.948],[1.461,.142,.085,0,.014,chest,.887],
   [1.478,.103,.077,0,.017,chest,.842],[1.479,.045,.043,0,.017,chest,.706]
 ]
 const padded=(rows,min,max,step)=>{
  let out=[]
  for(let i=0;i<rows.length;i++){
   let cur=rows[i];out.push(cur)
   if(i===rows.length-1)break
   let next=rows[i+1]
   for(let y=min;y<=max;y+=step)for(let [offset,expand,value] of [[-.02,1.01,1],[-.003,.945,.62],[.006,.986,.93],[.018,1.014,1.08]]){
    let t=(y+offset-cur[0])/(next[0]-cur[0])
    if(t<.04||t>.96)continue
    let row=cur.slice(0,5).map((q,i)=>q+(next[i]-q)*t)
    row[1]*=expand;row[2]*=expand
    out.push([...row,t<.5?cur[5]:next[5],value])
   }
  }
  return out.sort((a,b)=>a[0]-b[0])
 }
 const shape=(x,z,y,u,q,k,a)=>{
   const bend=.0031*Math.cos(51*y+u*1.29)*Math.sin(a*6.28+y*18)
   return [x*wide+bend*u,z+bend*q,k*(.958+u*.042+.037*Math.sin(69*y+a*5))]
 }
 const hemStart=xyz.length/3
 loft(chest,coat,puffer?padded(waistline,.981,1.458,.083):waistline,20,0,shape)
 const hemEnd=xyz.length/3
 if(!jumper){
   cord(chest,0x262528,waistline.slice(2,-2).map(([y,w,d,x,z,b])=>[0,y,z+d+.002,.007,b]))
   cord(chest,0x797474,waistline.slice(2,-2).map(([y,w,d,x,z,b])=>[.001,y,z+d+.007,.003,b]),.003,2)
   form(chest,0xb8aa93,.003,1.398,.133,.008,.019,.005,2)
   for(let s of [-1,1])cord(waist,colour(coat,.368),[[.085*s,1.004,.121],[.14*s,1.115,.09]],.006)
 }
 if(spec.hiVis){
  // Tape conforms to the jacket. Chest and shoulder sections follow the
  // same bones as the fabric and extend across the shoulder to the back.
  for(let y of [1.058,1.169]){
   let joint=y<1.1?waist:[waist,chest,.54]
   let w=y<1.1?.198:.207
   loft(chest,0xe08129,[[y-.041,w,.155,0,.002,joint],[y+.04,w,.155,0,.002,joint]],20)
   loft(chest,0xe5ece1,[[y-.025,w+.002,.157,0,.002,joint],[y+.026,w+.002,.158,0,.002,joint]],20)
  }
  for(let s of [-1,1]){
   let guides=[[.103,1.153,.121],[.109,1.292,.148],[.126,1.381,.132],[.134,1.466,.065],[.127,1.469,-.057],[.139,1.412,-.11],[.123,1.307,-.152],[.114,1.173,-.124]]
   for(let u of [-.025,.025])cord(chest,0xe9812b,guides.map(([x,y,z])=>[s*(x+u),y,z]),.016)
   cord(chest,0xd4dedc,guides.map(([x,y,z])=>[s*x,y,z]),.024)
  }
 }
 // INCLUDE apparel
 // INCLUDE portrait
 // INCLUDE strides
 // Tie the lower parka hem to the advancing leg at each side.
 if(parka)for(let i=hemStart;i<hemEnd;i++){
   let y=xyz[3*i+1],x=xyz[3*i]
   if(y>=.929)continue
   let side=x>0?1:0
   let t=softstep(.916,.858,y)*softstep(.012,.08,Math.abs(x))*.751
   bones[i*4]=hips;bones[i*4+1]=joints.indexOf(limbs[side].hip)
   weights[i*4]=1-t;weights[i*4+1]=t
 }
 const geom=new T.BufferGeometry()
 let levels=[indices[0].length,indices[0].length+indices[1].length,indices[0].length+indices[1].length+indices[2].length]
 geom.setIndex(indices.flat())
 geom.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 geom.setAttribute('color',new T.Float32BufferAttribute(colours,3))
 geom.setAttribute('skinIndex',new T.Uint16BufferAttribute(bones,4))
 geom.setAttribute('skinWeight',new T.Float32BufferAttribute(weights,4))
 geom.computeVertexNormals()
 const mesh=new T.SkinnedMesh(geom,clothing)
 mesh.add(joints[hips])
 mesh.bind(new T.Skeleton(joints))
 mesh.boundingSphere=new T.Sphere(v(0,.934,.004),1.163)
 mesh.receiveShadow=true
 const footShadow=new T.Mesh(plane,contactMaterial)
 footShadow.rotation.x=-pi*.5
 footShadow.position.y=.012;footShadow.scale.set(1.041,1.366,1)
 mesh.add(footShadow)
 const rig={mesh,levels,limbs,joints,hips:joints[hips],chest:joints[chest],head:joints[head],waist:joints[waist],neck:joints[neck]}
 seed=oldSeed
 return rig
}
