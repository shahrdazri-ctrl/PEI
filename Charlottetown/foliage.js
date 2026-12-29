// Branch geometry is built in world space. The light baker uses the same geometry,
// with small porous octahedra inside the leafy parts for indirect sky obstruction.
const sprays=[],twigs=[],windClock={value:0}
const greens=[0x506930,0x838c36,0x5a7335,0x778c34,0x39542b]
function pushFrond(origin,target,width,col,lum,kind=0,lean=0){
 const D=target.clone().sub(origin)
 if(D.lengthSq()<.00001)return
 twigs.push([origin,D,width,col,lum,kind,lean])
}
function rosette(x,y,z,w,h,d,c,count=7,kind=0){
 const start=v(x,y-h*.63,z),angle=r()*tau
 for(let j=0;j<count;j++){
  let a=angle+j*2.39996,cy=range(.02,1.33)
  let origin=start.clone().add(v(Math.sin(a)*w*.1,range(-.15,.35)*h,Math.cos(a)*d*.1))
  let end=v(x+w*Math.sin(a)*range(.56,1.16),y+h*cy,z+d*Math.cos(a)*range(.57,1.14))
  pushFrond(origin,end,(w+d)*range(.56,.83),c,range(.73,1.58)+cy*.32,kind,range(-1.35,1.35))
 }
}
function spray(x,y,z,w,h,d,c){
 sprays.push([x,y,z,w,h,d,c])
 const save=seed
 rosette(x,y,z,w,h,d,c,w>.27?8:4,w<.22?2:0)
 seed=save
}
function treeSeed(x,z){
 const s=seed
 seed=(Math.imul(91291,Math.floor(x*67.2))^Math.imul(22561,Math.floor(z*83.7))^0x97bda21)>>>0
 return s
}
function trunk(x,z){
 const verts=[],tex=[],ix=[]
 const position=v(x,0,z)
 function woodPath(points,radii,n=6){
  let u0=range(0,3),v0=range(0,3),side=v(.02,0,.97)
  const seam=r()*tau
  for(let i=0;i<points.length;i++){
   const p=points[i],base=verts.length/3
   let u=points[Math.min(points.length-1,i+1)].clone().sub(points[Math.max(0,i-1)]).normalize()
   if(Math.abs(u.dot(side))>.96)side.set(1,0,0)
   let e=v().crossVectors(u,side).normalize()
   side=v().crossVectors(e,u).normalize()
   if(i)v0+=p.distanceTo(points[i-1])*.49
   for(let j=0;j<=n;j++){
    let a=j/n*tau
    let rad=radii[i]*(1+.14*Math.cos(a*5+seam)*Math.max(.2,1-.2*i)+.035*Math.cos(a*3+.39*i))
    let q=p.clone().addScaledVector(e,rad*Math.cos(a)).addScaledVector(side,rad*Math.sin(a)).sub(position)
    verts.push(q.x,q.y,q.z)
    tex.push(u0+j/n*Math.max(.2,radii[0]*2.54),v0)
    if(j<n&&i){
     let c=base+j,t=c-n-1
     ix.push(t,c,t+1,t+1,c,c+1)
    }
   }
  }
 }
 function place(){
  let geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(verts,3))
  geo.setAttribute('uv',new T.Float32BufferAttribute(tex,2))
  geo.setIndex(ix)
  geo.computeVertexNormals()
  return part(root,geo,x,0,z,1,1,1,0xe5f1e9,'bark')
 }
 return {woodPath,place}
}
function tree(x,s,height,w,c=pick(greens),n=24,girth=1,hang=0){
 const z=-s
 if(w<height*.155)return fir(x,s,w,height,c)
 const old=treeSeed(x,z)
 const {woodPath,place}=trunk(x,z)
 const crown=w*range(.89,1.07),phase=r()*tau,rad=girth*Math.max(.081,Math.min(w*.121,height*.02)*range(.8,1.12))
 const leanX=range(-.108,.109)*w,leanZ=range(-.12,.128)*w
 const point=t=>v(x+(leanX+.048*w*Math.sin(7*t+phase))*t,height*t,z+(leanZ+.041*w*Math.cos(9*t+phase))*t)
 const bend=(p,a,d,y)=>p.clone().add(v(Math.sin(a)*d,y,Math.cos(a)*d))
 const ground=point(.014)
 const length=n<11?6:10
 const butt=rad*1.51
 woodPath([point(-.019),point(.014),point(.075),point(.163),point(.249),point(.336),point(.48),point(.63),point(.805),point(.929)],
 [butt*1.38,butt,rad,rad*.974,rad*.927,rad*.84,rad*.63,rad*.447,rad*.22,rad*.028],n<11?7:11)
 if(n>=11)for(let i=0;i<6;i++){
  let a=phase+i*1.04,d=range(2.4,4.7)*rad
  woodPath([point(.064),bend(ground,a,.91*rad,.021),v(x+Math.sin(a)*d,-.092,z+Math.cos(a)*d)],[rad*.41,rad*.62,rad*.125],5)
 }
 shade(root,x,z,rad*13.1,rad*12.88)
 for(let i=0;i<length;i++){
  const a=i*2.39996+phase+range(-.23,.24)
  const t=(i+.3)/length
  const p0=point(.225+t*.456+range(-.02,.033)-hang*.052*(1-t))
  const reach=crown*range(.57,.87)*Math.sqrt(1-.83*t*t)
  const h=height*(.462+.423*t+range(-.037,.063)-hang*.156*(1-t))
  const dy=h-p0.y
  let p1=bend(p0,a+.14,reach*.273,dy*.391)
  let p2=bend(p0,a+.03,reach*.583,dy*.614)
  let p3=bend(p0,a,reach*.806,dy*.705)
  let p4=bend(p0,a+.044,reach,dy)
  const rw=rad*range(.341,.58)*(1-t*.41)
  woodPath([p0,p1,p2,p3,p4],[rw,rw*.81,rw*.5,rw*.29,.011],n<11?4:6)
  for(let j=0;j<(n<11?3:5);j++){
   const orig=[p1,p2,p2,p3,p3][j]
   let th=a+[-.85,.56,-.52,1.44,-1.46][j]+range(-.16,.16)
   let run=crown*range(.21,.52)
   let tip=bend(orig,th,run,height*range(.045,.234))
   if(j===4)tip=p4
   const mid=bend(orig,th+.19,run*.61,(tip.y-orig.y)*.39)
   if(j!==4)woodPath([orig,mid,tip],[rw*.42,rw*.25,.006],4)
   const size=Math.min(w*.35,height*.125)*range(.88,1.18)
   sprays.push([tip.x,tip.y,tip.z,size*.86,size*.92,size*.86,c])
   let fraction=tip.y/height
   const brightness=.47+fraction*.94+range(-.16,.13)
   const heads=n<11?6:10
   for(let k=0;k<heads;k++){
    let ang=phase+k*2.39996+range(-.22,.22),rise=range(-.43,1.17)
    const endpoint=bend(tip,ang,size*range(.59,1.14),size*rise)
    let origin=tip.clone().lerp(j===4?p3:mid,k%3===0?.54:range(.02,.21))
    if(k%3===0)endpoint.y-=size*.32
    pushFrond(origin,endpoint,size*range(1.09,1.71),c,brightness*range(.67,1.71)+rise*.21,0,range(-1.61,1.61))
   }
  }
 }
 const top=point(.904)
 rosette(top.x,top.y,top.z,w*.31,w*.29,w*.31,c,18)
 place()
 seed=old
}
function fir(x,s,w,h,c){
 const z=-s,old=treeSeed(x,z),{woodPath,place}=trunk(x,z)
 woodPath([v(x,-.05,z),v(x,.17*h,z),v(x+.026*w,h,z)],[.061*w,.048*w,.012],7)
 const layers=h>5?17:10
 for(let j=0;j<layers;j++){
  let t=j/layers,y=h*(.145+.795*t)
  let width=w*(1-.912*t)*(.97+.082*Math.sin(j*8))
  sprays.push([x,y,z,width,h/layers*.75,width,c])
  for(let i=0;i<9;i++){
   let a=i*.69813+j*2.3999,l=width*range(.78,1.21)
   let start=v(x,y,z),end=v(x+Math.sin(a)*l,y+range(-.05,.02)*h,z+Math.cos(a)*l)
   pushFrond(start,end,width*range(.83,1.38),c,range(.73,1.56)+t*.26,1,range(-.5,.5))
   pushFrond(start,end.clone().add(v(.08*w,.095*h,.045*w)),width*.79,c,range(1.08,1.53),1,1.35)
  }
 }
 shade(root,x,z,2.89*w,2.69*w)
 place();seed=old
}
function bush(x,s,w,h,c=pick(greens),baseY=0){
 const z=-s,save=treeSeed(x,z)
 shade(root,x,z,2.65*w,2.62*w)
 sprays.push([x,baseY+h*.512,z,w*.89,h*.54,w*.89,c])
 let count=w>1?63:34
 for(let j=0;j<count;j++){
  const a=j*2.3999+range(-.29,.31)
  const d=Math.sqrt(r())*.92
  const f=Math.sqrt(1-d*d)
  let start=v(x+Math.sin(a)*d*w*.31,baseY+h*range(.01,.17),z+Math.cos(a)*d*w*.34)
  let tip=v(x+Math.sin(a)*d*w*range(.66,1.13),baseY+h*range(.79,1.2)*f,z+Math.cos(a)*d*w*range(.68,1.1))
  pushFrond(start,tip,range(.56,.98)*w,c,range(.74,1.71)+f*.31,2,range(-1.61,1.61))
 }
 seed=save
}

// Draw individual buds, veins and lobes on a twig texture. Multiple textures keep
// broad leaves, rounded shrub leaves and short conifer needles distinct.
function frondTexture(kind){
 // Keep branching stable when new buildings are inserted into the scene.
 const savedSeed=seed
 seed=701449+643*kind
 const tex=texture(512,(g,n)=>{
  g.lineCap='round'
  const tone=(c,t=1)=>'rgb('+Math.round(c*t)+','+Math.round(c)+','+Math.round(c*.89)+')'
  function leaf(x,y,a,w,h,c){
   g.save()
   g.translate(x,y);g.rotate(a);g.scale(w,h)
   g.fillStyle=tone(c,range(.94,1.08));g.beginPath();g.moveTo(0,0)
   if(kind===0){
    const border=[[-.43,-.09],[-.4,-.22],[-.72,-.415],[-.548,-.42],[-.562,-.62],[-.257,-.54],[-.315,-.81],[-.163,-.747],[0,-1.08],[.154,-.789],[.315,-.84],[.255,-.537],[.571,-.65],[.516,-.45],[.71,-.44],[.389,-.227],[.418,-.13]]
    for(let [u,v] of border)g.lineTo(u,v)
   }else{
    g.bezierCurveTo(-.43,-.14,-.72,-.58,0,-1)
    g.bezierCurveTo(.63,-.76,.61,-.21,0,0)
   }
   g.closePath();g.fill()
   g.fillStyle='#08140a30'
   g.beginPath();g.moveTo(0,0);g.lineTo(0,-.98);g.quadraticCurveTo(.76,-.42,0,0);g.fill()
   g.strokeStyle='#fffcce58';g.lineWidth=.026
   g.beginPath();g.moveTo(0,.045);g.lineTo(0,-.91);g.stroke()
   g.restore()
  }
  function branch(x,y,a,l,k,shade){
   const dx=Math.sin(a)*l,dy=-Math.cos(a)*l
   const offset=.065*l*Math.sin(x)
   g.beginPath();g.strokeStyle=kind===1?'#85785d':'#75695a'
   g.lineWidth=.8+.93*k;g.moveTo(x,y)
   g.quadraticCurveTo(x+dx*.58+offset,y+dy*.57,x+dx,y+dy);g.stroke()
   if(k>0){
    const children=k===3?8:k===2?5:4
    for(let i=0;i<children;i++){
     let f=.185+.79*i/(children-1)+range(-.038,.035)
     let side=i%2===0?1:-1
     let theta=side*range(.43,1.16)*(i===children-1?.19:1)
     const next=l*(k===3?.594:.517)*range(.62,1.256)
     branch(x+dx*f+offset*f*(1-f)*2,y+dy*f,a+theta,next,k-1,shade*range(.88,1.11))
    }
   }else{
    for(let j=0;j<(kind===1?19:6);j++){
     let f=r(),theta=(j%2===0?-1:1)*range(.23,1.516)
     let size=kind===1?range(11,31):kind===0?range(9,24):range(14,29)
     let c=Math.min(251,range(136,252)*shade*(.904+.192*f))
     leaf(x+dx*f,y+dy*f,a+theta,size*(kind===1?.093:kind===2?.61:.83),size,c)
    }
   }
  }
  branch(256,514,.012,259,3,1)
  branch(256,500,-.41,233,2,.93)
  branch(256,501,.43,245,2,1.02)
  // Keep thin leaf edges coloured in the lower mip levels. Fully
  // transparent black pixels otherwise give every twig a charcoal rim.
  g.globalCompositeOperation='destination-over'
  g.fillStyle='rgba(146,151,124,0.012)'
  g.fillRect(0,0,n,n)
 })
 seed=savedSeed
 tex.anisotropy=textureSamples(3);tex.wrapS=tex.wrapT=T.ClampToEdgeWrapping
 return tex
}
function foliageMat(kind){
 let mat=new T.MeshLambertMaterial({map:frondTexture(kind),alphaTest:kind===1?.241:.292,alphaToCoverage:true,side:T.DoubleSide})
 mat.onBeforeCompile=shader=>{
  shader.uniforms.windClock=windClock
  shader.uniforms.illumination=weatherUniforms.illumination
  shader.fragmentShader="varying vec3 sprig; uniform float illumination;\n"+shader.fragmentShader
  shader.vertexShader='varying vec3 sprig; uniform float windClock;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    vec3 world=instanceMatrix[3].xyz;
    float wave=sin(dot(world.xz,vec2(.51,.33))+windClock*1.77)+.36*sin(2.14*windClock+world.x*1.72);
    transformed.x+=wave*.026*uv.y*uv.y;
    // Extend the same colour variation across the finer and coarser
    // boughs. The bases are more shadowed than the growing tips.
    vec3 tip = (instanceMatrix * vec4(position,1.)).xyz;
    float broad = sin(dot(tip,vec3(.93,.63,1.36))) * cos(dot(tip,vec3(-.679,1.134,.314)));
    float fleck = sin(dot(tip,vec3(5.38,1.87,3.71))) * cos(dot(tip,vec3(-2.65,4.57,1.27)));
    sprig = vec3(broad, fleck, uv.y);
  `)
  shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
    float patchLight=clamp(.658+.477*sprig.z+.29*sprig.x+.228*sprig.y,.27,1.615);
    vec3 warm=vec3(1.03+.127*sprig.x,1.,.97-.13*sprig.x);
    vec3 fill=diffuseColor.rgb*vec3(.199,.264,.215)*illumination;
    outgoingLight=(outgoingLight*.803+fill)*warm*patchLight;
    #include <opaque_fragment>`)
 }
 return mat
}
function leaves(){
 const mats=[0,1,2].map(foliageMat)
 const geo=new T.PlaneGeometry(1,1,2,2)
 geo.translate(0,.5,0)
 const pos=geo.attributes.position
 for(let i=0;i<pos.count;i++){
  const y=pos.getY(i),x=pos.getX(i)
  pos.setXYZ(i,x*(.54+.49*y),y,.11*Math.sin(y*pi)-x*x*.32)
 }
 geo.computeVertexNormals()
 const clusters=new Map()
 for(let leaf of twigs){
  const [p,D,width,c,lum,kind]=leaf
  let key=kind+','+Math.floor(p.x/24)+','+Math.floor(p.z/24)
  if(!clusters.has(key))clusters.set(key,[])
  clusters.get(key).push(leaf)
 }
 const matrix=new T.Matrix4(),col=new T.Color()
 const n=v(),h=v(),k=v(),lean=v(.1,.92,.28)
 const mid=new T.PlaneGeometry(1,1,1,1).translate(0,.5,0)
 // Frond orientation is shared by every distance. Only the width, length
 // and sampling stride change. Build the other meshes on first use.
 function lowerDetail(near,level){
  const skip=level===1?2:5
  const mesh=new T.InstancedMesh(mid,near.material,Math.ceil(near.count/skip))
  const stretch=level===1?v(1.26,1.144,1):v(1.832,1.26,1)
  for(let i=0,j=0;i<near.count;i+=skip,j++){
   near.getMatrixAt(i,matrix)
   mesh.setMatrixAt(j,matrix.scale(stretch))
   near.getColorAt(i,col)
   mesh.setColorAt(j,col)
  }
  mesh.receiveShadow=mesh.castShadow=true
  mesh.matrixAutoUpdate=false
  mesh.computeBoundingSphere()
  return mesh
 }
 for(const list of clusters.values()){
  const near=new T.InstancedMesh(geo,mats[list[0][5]],list.length)
  for(let i=0;i<list.length;i++){
   const [p,D,width,c,lum,,roll]=list[i]
   const length=D.length()
   n.copy(D).divideScalar(length)
   h.crossVectors(n,lean).normalize().applyAxisAngle(n,roll)
   k.crossVectors(h,n)
   matrix.makeBasis(h.multiplyScalar(width),D,k.multiplyScalar(Math.min(length,width)))
   matrix.setPosition(p)
   matrix.elements[13]+=terrain.at(p.x,p.z)
   near.setMatrixAt(i,matrix)
   near.setColorAt(i,col.set(c).multiplyScalar(Math.max(.24,lum)*1.31))
  }
  near.receiveShadow=near.castShadow=true
  near.matrixAutoUpdate=false
  near.computeBoundingSphere()
  const {center,radius}=near.boundingSphere
  boughs.push([center,radius,[near,null,null],lowerDetail])
 }
 twigs.length=0
}


// Use the heights of individual forks in the caller's survey frame.
// Bark and leaf sprays receive the ground height later in the batcher.
// Compensate at each branch so the ground can fall away beneath it.
function surveyMaple(frame,x,z,datum,rad){
 const p=group(x,0,z,0,frame),[u,w]=axis(frame,x,z)
 const old=treeSeed(u,w),b=trunk(u,w)
 const soil=terrain.at(u,w)-datum
 const add=(a,x,y,z)=>[a[0]+x,a[1]+y,a[2]+z]
 const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t)
 function point(a){
  const q=frame.localToWorld(v(...a))
  const h=terrain.at(q.x,q.z)-datum
  q.y-=soil+(h-soil)*softstep(.035,.382,a[1]-soil)
  return q
 }
 function arm(path,radii,n=7){
  b.woodPath(path.map(point),radii,n)
  return path
 }
 function foot(path,radii,n=14){
  const stem=arm([[x,soil-.159,z],[x,soil+.053,z],...path],
   [1.483*rad,1.268*rad,...radii],n)
  for(let i=0;i<9;i++){
   const a=tau*i/9+range(-.17,.17),l=rad*range(1.83,3.34)
   const step=(t,h)=>[x+Math.cos(a+t*.136)*t*l,soil+h,z+Math.sin(a+t*.136)*t*l]
   arm([stem[2],step(.441,.121),step(.78,.046),step(1,-.087)],
    [.32*rad,.418*rad,.261*rad,.042*rad],6)
  }
  return path
 }
 function plume(from,to,width,c,count=8){
  const end=point(to),stem=point(from),phase=range(0,tau)
  sprays.push([end.x,end.y,end.z,width,.73*width,width,c])
  const light=.705+Math.min(.618,(to[1]-soil)*.046)
  for(let i=0;i<count;i++){
   const a=phase+2.39996*i,d=width*range(.67,1.15),h=range(-.614,.891)
   const edge=point(add(to,d*Math.cos(a),h*width,d*Math.sin(a)))
   const fork=end.clone().lerp(stem,i%3?range(.029,.181):range(.272,.527))
   pushFrond(fork,edge,width*range(1.22,1.86),c,light*range(.733,1.43)+.32*h,0,range(-1.54,1.54))
  }
 }
 // Each head grows from one of the hand-placed arms. Distribute the
 // smaller leaves along staggered forks, leaving windows between heads.
 function fan(from,to,width,c,n=6){
  const phase=range(0,tau),k=Math.min(.066,.012+.014*v(...from).distanceTo(v(...to)))
  const mid=add(mix(from,to,.539),range(-.16,.175),-.143*width,range(-.154,.169))
  arm([from,mid,to],[k,k*.644,.006],5)
  plume(mid,to,width*.596,c)
  for(let j=0;j<n;j++){
   const a=phase+j*2.39996,d=width*range(.447,.845)
   const tip=add(to,d*Math.cos(a),width*range(-.458,.426),d*Math.sin(a))
   const t=mix(mid,to,range(.017,.664))
   const elbow=add(mix(t,tip,.568),-.121*d*Math.sin(a),width*range(-.169,.107),.12*d*Math.cos(a))
   arm([t,elbow,tip],[k*.513,.01,.0038],4)
   plume(elbow,tip,width*range(.389,.565),c)
  }
 }
 function twig(from,to,n=7){
  const elbow=add(mix(from,to,.47),range(-.141,.165),-.11,range(-.151,.151))
  arm([from,elbow,to],[.021,.011,.0036],5)
  for(let i=0;i<n;i++){
   const a=i*2.4,t=mix(elbow,to,range(.032,.998)),d=range(.139,.502)
   arm([t,add(t,d*Math.cos(a),d*range(.19,.95),d*Math.sin(a))],[.007,.0019],4)
  }
 }
 function finish(spread,litterCount){
  const geo=b.place().userData.geo
  recordParcel(p,0,0,rad*2.222,rad*1.553,false,2)
  recordParcel(p,0,0,rad*1.594,rad*2.265,false,2)
  shade(p,0,0,rad*9.71,rad*9.29)
  mapleLitter(p,leaf=>{
   for(let j=0;j<litterCount;j++){
    const a=range(0,tau),d=range(1.359*rad,spread)
    leaf(d*Math.cos(a),d*Math.sin(a),.008)
   }
  })
  seed=old
  return geo
 }
 return {arm,foot,point,fan,plume,twig,finish,soil}
}
