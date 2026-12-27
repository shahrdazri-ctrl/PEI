// Street View source: Shoots over the lane (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=w1Th6tb4RvEt1AmVoE11vA&heading=230&pitch=-5&fov=41.81
// Build the shrub from a fan of woody stems, then send out new
// shoots in the gaps. Textured sprays carry the longer-distance
// silhouette. Creased blades and yellow tips show up near the path.
{
 const keep=seed,p=euston
 seed=165722
 const deep=[0x294525,0x334924,0x4c6b30,0x52712e,0x678040,0x576125]
 const lime=[0x5b702c,0x637832,0x445923,0x677b39,0x4e712c,0x879043]
 const tips=[0xc19532,0xbc602a,0xcc792d,0xa57329,0xc8683c,0xbb802e]
 const pt=(x,y,z)=>p.localToWorld(v(x,y,z))
 const along=(a,b,t)=>a.map((x,i)=>x+t*(b[i]-x))
 const advance=(a,b,d,y)=>[a[0]+Math.cos(b)*d,a[1]+y,a[2]+Math.sin(b)*d]
 function newGrowth(x,z,w,h,d,palette,n,size,blush=0){
  const y=cornerGrade(x,z)
  const pos=[],colors=[],ix=[],c=new T.Color()
  const vertex=(a,f)=>{
   pos.push(a[0]-x,a[1]-y,a[2]-z)
   colors.push(c.r*f,c.g*f,c.b*f)
  }
  function sprig(a,b,f,autumn){
   const dir=Math.atan2(b[2]-a[2],b[0]-a[0])
   const colour=pick(palette),mid=pt(...along(a,b,.58))
   const len=pt(...b).distanceTo(pt(...a))
   const steps=Math.max(1,Math.ceil(len/(.262*f)))
   // The same branch enters the visibility bake and wind shader.
   sprays.push([mid.x,mid.y,mid.z,.251*f,.178*f,.235*f,colour])
   for(let j=0;j<3*steps+1;j++){
    // Break long stems into short sprays to keep leaves the same size
    // near the trunk and on the taller leaders of the sapling.
    const t=(j+.421)/(3*steps+1)
    const base=pt(...along(a,b,Math.max(0,t-.41/steps)))
    const v=advance(along(a,b,Math.min(1,t+.542/steps)),dir+j*2.399,range(.071,.173)*f,range(-.114,.119)*f)
    pushFrond(base,pt(...v),range(.163,.293)*f,colour,range(1.051,1.958),2,range(-1.515,1.415))
   }
   for(let j=0;j<11;j++){
    const t=(j+.46)/11,u=along(a,b,t),heading=dir+j*2.4
    const length=range(.058,.122)*f,width=length*range(.198,.403)
    const end=advance(u,heading,length,range(-.071,.087)*f)
    const heart=along(u,end,.481),k=pos.length/3
    const light=range(1.437,2.973)*Math.max(.517,(u[1]-y)/h+.357)
    c.set(autumn&&t>.562?pick(tips):j%3?colour:pick(palette))
    vertex(u,.41*light)
    vertex(advance(heart,heading-pi/2,width,width*.122),light)
    vertex(advance(heart,heading,0,width*.566),1.24*light)
    vertex(advance(heart,heading+pi/2,width,width*.165),.865*light)
    vertex(end,1.361*light)
    ix.push(k,k+2,k+1,k+2,k+4,k+1,k,k+3,k+2,k+2,k+3,k+4)
   }
  }
  const foot=pt(x,y,z),wood=trunk(foot.x,foot.z)
  for(let j=0;j<n;j++){
   const a=j*2.39996+range(-.203,.206)
   const reach=Math.sqrt((j+.43)/n),rise=h*(1-.532*reach**2)*range(.788,1.023)
   const dr=reach*range(.367,.541),u=x+w*dr*Math.cos(a),v=z+d*dr*Math.sin(a)
   const root=[x+range(-.09,.09)*w,y-.041,z+range(-.08,.08)*d]
   const end=[u,y+rise,v]
   const elbow=advance(along(root,end,.358),a-.579,.043*size,.138*h)
   const joint=advance(along(elbow,end,.581),a+1.022,.066*size,.075*h)
   wood.woodPath([root,elbow,joint,end].map(v=>pt(...v)),[.023,.013,.008,.0021],4)
   for(let i=0;i<6;i++){
    const t=range(.073,.903)
    const origin=i===5?joint:along(elbow,end,t)
    const pin=advance(origin,a+i*2.4,range(.098,.264)*size,range(.025,.156)*h)
    const to=i===5?end:advance(pin,a+i*2.4+.701,range(.119,.269)*size,range(-.112,.123)*size)
    wood.woodPath([origin,pin,to].map(v=>pt(...v)),[.009,.0045,.001],4)
    sprig(origin,to,size,r()<blush)
   }
  }
  // Low arching canes and the lighter shoots reaching out from them.
  // The sapling keeps an open crown around its two leaders.
  const full=h<2,rows=full?Math.ceil((w+d)*6.3):9
  for(let j=0;j<rows;j++){
   const a=j*2.39996+range(-.18,.18),tip=range(.417,.602)
   const m=range(.31,.687)*h
   const start=[x+.163*w*Math.cos(a),y+.078,z+.172*d*Math.sin(a)]
   const hinge=[x+.304*w*Math.cos(a),y+m,z+.354*d*Math.sin(a)]
   const end=[x+tip*w*Math.cos(a),y+range(.038,.226)*size,z+tip*d*Math.sin(a)]
   const point=advance(end,a,range(.05,.181),range(-.064,.052))
   wood.woodPath([start,hinge,end,point].map(u=>pt(...u)),[.009,.007,.005,.002],4)
   const left=along(start,hinge,.46),mid=along(hinge,end,.41)
   sprig(left,mid,size*.81,false)
   sprig(hinge,end,size*.73,r()<blush)
   sprig(mid,point,size*.68,false)
   if(j%4===1){
    const t=advance(hinge,a+.12,size*range(.11,.312),h*range(.292,.686))
    wood.woodPath([hinge,t].map(u=>pt(...u)),[.006,.0011],4)
    sprig(hinge,t,size*.721,r()<blush*1.4)
   }
  }
  wood.place()
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  g.setAttribute('fields',new T.Float32BufferAttribute(colors,3))
  g.setIndex(ix)
  g.computeVertexNormals()
  part(p,g,x,y,z,1,1,1,0xffffff,'tuft')
  gardenFringe(p,[x-.243*w,z-.181*d],[x+.198*w,z+.189*d],.19,.154,121,deep,cornerGrade)
 }
 // Broad shrub between the stepping stones and the sedan.
 newGrowth(299.961,140.867,2.354,1.702,2.441,deep,28,1.113,.011)
 newGrowth(300.346,140.224,.955,1.44,1.032,deep,12,.961,.723)
 newGrowth(298.841,140.076,1.564,1.035,1.645,deep,15,.893)
 // Small tree by the meters with two upright, sparsely leafed tips.
 newGrowth(297.522,138.564,1.179,3.933,1.138,lime,12,.887)
 newGrowth(297.442,138.262,.674,1.766,.991,deep,12,.872)
 // A low untidy bed reaching out into the lane toward 161.
 newGrowth(298.286,149.323,1.542,1.063,1.631,lime,21,.982,.259)
 newGrowth(297.811,148.137,1.295,.812,1.527,deep,15,.956,.117)
 newGrowth(297.882,146.901,.967,.723,1.439,lime,13,.724,.093)
 for(let j=0;j<7;j++){
  const x=range(297.198,297.513),z=range(146.382,149.981)
  hostaClump(p,x,cornerGrade(x,z),z,range(.241,.492),range(.231,.486),0x395222,0x818c49)
 }
 seed=keep
}
