// Street View source: Canes and low flowers at the ramp (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=u9Aa9FcwwDzDigtRnHisQg&heading=244.5&pitch=-9.5&fov=48.11
// Four groups of arching canes, with a small cluster of red buds
// visible beside the white downspout. Keep daylight between stems.
// The bed, the two tree forks and the parking post are separate.
{
 const previous=seed
 seed=7765738
 const bed=group(303,0,106,0,p)
 const tint=new T.Color(),positions=[],colours=[],indices=[]
 const leafColours=[0x365325,0x445d2d,0x476b30,0x5e7741,0x577138,0x394d22,0x68823e,0x41603f,0x5d7532]
 const caneColours=[0x593c2b,0x614937,0x3d3a23,0x665135,0x595936]
 const vertex=(v,c,l)=>{
  tint.set(c).multiplyScalar(l)
  colours.push(tint.r,tint.g,tint.b)
  positions.push(...v)
 }
 const interpolate=(a,b,t)=>a.map((v,k)=>v+(b[k]-v)*t)
 const offset=(base,a,run,rise)=>[base[0]+Math.cos(a)*run,base[1]+rise,base[2]+Math.sin(a)*run]
 function leaf(base,a,w,span,y,shade,tone){
  const j=positions.length/3,C=offset(base,a,.454*span,y*.45+.017)
  const u=offset(C,a-pi/2,w*.92,-.01),v=offset(C,a+pi/2,w,.002)
  const tip=offset(base,a,span,y)
  vertex(base,tone,shade*.561)
  vertex(u,tone,shade*.805)
  vertex(C,tone,shade*1.48)
  vertex(v,tone,shade*.986)
  vertex(tip,tone,shade*1.19)
  indices.push(j,j+1,j+2,j,j+2,j+3,j+1,j+4,j+2,j+2,j+4,j+3)
 }
 function stem(from,to,rad,c,light=1){
  const dir=v(...to).sub(v(...from)).normalize()
  const side=dir.clone().cross(v(1,.13,.045)).normalize()
  const q=dir.clone().cross(side).normalize()
  const r=positions.length/3
  for(let i=0;i<4;i++){
   const arm=i%2?side:q
   const sign=i<2?1:-1
   vertex(v(...from).addScaledVector(arm,rad*sign).toArray(),c,.743*light)
   vertex(v(...to).addScaledVector(arm,rad*.65*sign).toArray(),c,light)
   const a=r+i*2,b=r+((i+1)%4)*2
   indices.push(a,b,a+1,a+1,b,b+1)
  }
 }
 const shoot=(a,b,count,scale=1)=>{
  stem(a,b,.0047*scale,pick(caneColours))
  const turn=range(0,6.28)
  for(let i=0;i<count;i++){
   const h=(i+1)/count,u=interpolate(a,b,h)
   const angle=i*2.39996+turn,c=pick(leafColours)
   const d=range(.082,.131)*scale*(1.076-.299*h)
   const end=offset(u,angle,d,range(-.064,.044))
   const illum=(.851+.522*h+.248*(u[1]-.7))*range(.772,1.242)
   stem(u,end,.0016,0x606735)
   for(let s of [-1,1])leaf(interpolate(u,end,range(.21,.51)),
     angle+s*range(.67,1.721),d*.281,d*.788,range(-.048,.054),illum,c)
   leaf(end,angle,d*.323,d*.91,range(-.061,.014),illum,c)
  }
 }
 const bud=(tip,r,red=true)=>{
  const axis=range(-1,1)
  for(let j=0;j<13;j++){
   const k=positions.length/3
   const c=red?pick([0xdb2e32,0xf14a41,0xab1d2b,0xb62d24,0xd82438]):pick([0xfad569,0xcb9e41,0xe1b95d])
   const angle=j*2.39996+axis,wide=r*(1-j*.053)
   const foot=offset(tip,angle,wide*.5,-r*.48)
   const high=offset(tip,angle,wide,r*(.28+j*.048))
   vertex(foot,c,.647)
   vertex(offset(high,angle+1.574,r*.57,-r*.28),c,1.198)
   vertex(high,c,1.596)
   vertex(offset(high,angle-1.571,r*.57,-r*.19),c,1.078)
   indices.push(k,k+1,k+2,k,k+2,k+3)
  }
 }
 const crown=(root,end,count,density=1)=>{
  const u=Math.atan2(end[2]-root[2],end[0]-root[0])
  const base=interpolate(root,end,.333)
  const shoulder=offset(base,u+1.62,range(-.083,.085),.082)
  const elbow=offset(interpolate(shoulder,end,.539),u-.768,.068,.054)
  stem(root,shoulder,.016,pick(caneColours))
  stem(shoulder,elbow,.011,pick(caneColours))
  shoot(elbow,end,6)
  for(let j=0;j<count;j++){
   const start=j%2?interpolate(shoulder,elbow,range(.1,1)):interpolate(elbow,end,range(.036,.916))
   const tip=offset(start,u+j*2.39996,range(.074,.266),range(.058,.306))
   shoot(start,tip,6,density)
  }
 }
 // The first plant bends over the low ground cover at the ramp.
 const roots=[[-.239,.576,1.207],[-.116,.586,.719],[-.122,.613,-1.036],[.129,.661,-3.471]]
 const tips=[
  [[-.41,1.693,2.674],[-.62,1.962,2.025],[.112,1.412,1.757],[.128,1.434,1.215],[-.578,1.083,1.144],[-.247,1.892,1.736]],
  [[-.007,1.988,.774],[-.216,1.793,1.168],[.196,1.824,.563],[.28,1.269,.237],[-.481,1.316,.805],[-.362,1.639,.403]],
  [[.07,2.126,-.761],[-.14,2.211,-1.097],[-.118,1.762,-1.737],[.336,1.249,-1.289],[.117,1.231,-.559],[-.517,1.317,-1.122],[.148,1.77,-1.56]],
  [[.517,1.976,-3.296],[.241,1.289,-3.185],[-.131,1.354,-3.582],[.439,1.433,-3.857],[-.196,1.335,-4.026]]
 ]
 for(let j=0;j<tips.length;j++){
  for(let [i,end] of tips[j].entries()){
   crown(roots[j],end,j===3?6:10,j===3?.874:1)
   if(j===2&&i<3)bud(end,i===2?.039:.022,i===2)
   if(j===3&&i===0)bud(end,.031)
  }
  for(let i=0;i<26;i++){
   const x=offset(roots[j],i*2.39996,range(.01,.214),range(.039,.224))
   shoot(x,offset(x,i,range(.059,.33),range(.076,.369)),6,.834)
  }
 }
 // Low red flower beside the last board and loose greenery across
 // the first metre, including the strip behind the forked tree.
 const low=[-.204,.743,3.376]
 stem([-.232,.575,3.297],low,.007,0x68842b)
 bud(low,.041)
 for(let i=0;i<694;i++){
  const z=range(1.562,3.423),x=range(-1.081,.491),a=range(0,6.28)
  const b=[x,.564+range(.003,.063),z]
  const tip=offset(b,a,.044,range(.01,.126))
  const tone=pick([0x79a038,0x8eb54c,0x486827,0x76a137,0xb7b949,0x537529])
  for(let j=0;j<4;j++)leaf(interpolate(b,tip,.22*j),a+j*2.4,.022,.058,.019,range(.86,1.319),tone)
 }
 // Short hanging shoots over the time limit plate, with separated
 // leaves against the siding in the side view.
 for(let i=0;i<31;i++){
  const a=range(.156,1.057),z=range(-3.532,-2.016)
  const start=[a,range(3.537,4.186),z],low=range(2.337,3.139)
  const elbow=[a+.151,(low+start[1])*.5,z+.133]
  shoot(start,elbow,9,.92)
  shoot(elbow,[a+.158,low,z+.257],11,.93)
 }
 // Bark chips and low seedlings break up the dark exposed soil.
 for(let i=0;i<981;i++){
  const x=range(-1.115,.523),z=range(-7.388,1.744)
  const y=top(z+106)-.012+range(.002,.012)
  const chip=pick([0x956643,0xa8744b,0x574232,0x9c7959,0x755246])
  const t=range(-pi,pi)
  leaf([x,y,z],t,range(.005,.027),range(.024,.097),.01,range(.66,1.23),chip)
  if(i%15===4)for(let j=0;j<5;j++)leaf([x,y,z],t+2.4*j,.019,.068,range(.024,.093),1.5,pick(leafColours))
 }
 const mesh=new T.BufferGeometry()
 mesh.setAttribute('position',new T.Float32BufferAttribute(positions,3))
 mesh.setAttribute('fields',new T.Float32BufferAttribute(colours,3))
 mesh.setIndex(indices)
 mesh.computeVertexNormals()
 part(bed,mesh,0,0,0,1,1,1,0xffffff,'tuft')
 seed=previous
}
