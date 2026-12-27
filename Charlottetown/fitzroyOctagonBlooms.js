// Street View source: Garden in bloom (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=ab5YCdIfTj5fdgIRdaAy9Q&heading=132&pitch=-4&fov=33.06
// Several trunks carry loose clusters of late pink flowers, with
// two small objects on wire hooks below. Thin canes support the
// plant at the meter. The bed opposite it has pale leaf margins.
{
 const greens=[0x395126,0x445f2d,0x53652d,0x526e39,0x47602b,0x385727]
 const blush=[0x914056,0x984e68,0xb15c6e,0xbb7682,0x9d495c,0xb25172,0xc79385,0x9f7461]
 const twigs=[0x554635,0x69533e,0x71644e,0x5c5442]
 const foliage=group(280.566,0,134.979,0,p)
 const verts=[],colors=[],indices=[],tint=new T.Color()
 function vertex(pos,color,light){
  verts.push(...pos)
  tint.set(color)
  colors.push(tint.r*light,tint.g*light,tint.b*light)
 }
 function leaf(at,angle,w,rise,length,tone,margin=false){
  const [x,y,z]=at,s=Math.sin(angle),c=Math.cos(angle)
  const up=.384*rise+.022,idx=verts.length/3
  const base=range(.677,1.144)
  vertex(at,tone,base*.476)
  vertex([x+c*length*.484+s*w,y+up,z+s*length*.484-c*w],margin?0xbac578:tone,base)
  vertex([x+c*length*.48,y+up+.013,z+s*length*.48],tone,base*1.22)
  vertex([x+c*length*.467-s*w,y+up+.006,z+s*length*.467+c*w],margin?0xd2cd83:tone,base*.868)
  vertex([x+c*length,y+rise,z+s*length],margin?0xabc380:tone,base*1.397)
  for(let i=0;i<2;i++)indices.push(idx,idx+i+1,idx+i+2,idx+i+2,idx+i+1,idx+4)
 }
 function flower(x,y,z,radius){
  const tone=pick(blush)
  for(let j=0;j<25;j++){
   const a=2.4*j,up=j*.077-.895
   const r=radius*Math.sqrt(1-up*up)*range(.746,1.019)
   const u=x+r*Math.cos(a),v=y+radius*up,w=z+r*Math.sin(a)
   const k=verts.length/3,t=range(.016,.046),col=r<.028?pick(blush):tone
   vertex([u-t,v,w+.011],col,.742)
   vertex([u+.009,v+t,w-.007],col,1.43)
   vertex([u+t,v,w-.013],col,1.191)
   vertex([u-.002,v-t*.91,w],col,.833)
   indices.push(k,k+1,k+2,k,k+2,k+3)
  }
 }
 function tip(a,b,leaves=9,pale=false){
  const col=pick(greens)
  for(let j=0;j<leaves;j++){
   const t=(j+1)/leaves
   const pos=a.map((x,k)=>x+(b[k]-x)*t)
   leaf(pos,t*leaves*2.4+b[1],range(.022,.058),range(-.086,.075),
    range(.074,.185),j%4?col:pick(greens),pale&&r()<.691)
  }
 }
 const base=h(280.566,134.979)
 const stems=[[-.178,1.426,.004],[-.052,1.71,-.087],[.187,1.744,-.081],[.259,1.551,.212]]
 for(let [i,stem] of stems.entries()){
  const foot=[(i-1.5)*.068,base-.018,stem[2]*.74]
  const bend=[stem[0]*.598,1.081,stem[2]*.684]
  beam(foliage,foot,bend,.037,pick(twigs))
  beam(foliage,bend,stem,.027,pick(twigs))
 }
 for(let [i,[x,y,z,spread,count]] of [
  [-.994,1.855,.056,.326,6],[-.621,2.129,.114,.392,8],[-.21,2.188,-.291,.341,9],
  [.047,2.607,-.269,.389,10],[.346,2.756,.018,.379,12],[.65,2.547,.083,.382,12],
  [1.01,2.243,-.016,.342,9],[.571,2.132,.454,.317,7],[.587,1.441,-.126,.228,5],
  [.214,2.096,.035,.474,11],[-.339,2.488,.115,.405,9],[.476,1.963,-.153,.373,9],
  [-.324,1.739,.324,.289,7],[.137,1.474,-.013,.247,6]
 ].entries()){
  const trunk=stems[i<2?0:i<4?1:i===7?3:2]
  const elbow=[x*.634+trunk[0]*.366,y-.317,z*.752]
  beam(foliage,trunk,elbow,.016,pick(twigs))
  beam(foliage,elbow,[x,y,z],.012,pick(twigs))
  for(let j=0;j<count;j++){
   const a=j*2.399+i*.545,R=spread*Math.sqrt((j+.53)/count)
   const end=[x+Math.cos(a)*R,y+spread*range(-.34,1)-R*.312,z+Math.sin(a)*R]
   const mid=[x*.521+end[0]*.479,end[1]-.193,z*.516+end[2]*.484]
   beam(foliage,[x,y-.101,z],mid,.008,pick(twigs))
   beam(foliage,mid,end,.005,0x5a5730)
   tip(mid,end,22)
   tip([x,y-.102,z],mid,9)
   if(r()<(i<9?.619:.236))flower(...end,range(.057,.098))
  }
 }
 const loop=group(-.054,1.718,-.493,0,foliage)
 post(loop,0,-.419,0,.009,1.561,shadow)
 for(let s of [-1,1]){
  const height=s===1?.281:.361
  const at=j=>[s*(.071-.071*Math.cos(j*pi/12)),height+.071*Math.sin(j*pi/12),.02]
  for(let j=0;j<14;j++)beam(loop,at(j),at(j+1),.006,grey)
  post(loop,.139*s,height-.097,.019,.004,.146,steel)
  part(loop,new T.IcosahedronGeometry(1,1),.141*s,height-.211,.014,.058,.083,.055,0x8d763f,'wood')
 }
 serviceLine(foliage,[-.211,1.966,-.476],[.562,1.896,-.424],.107,.006,0x948363)
 // Climber under the meter, held up by narrow pale canes.
 for(let s of [-1,1]){
  const a=[-2.514+s*.268,.431,.183]
  const b=[-2.507-s*.046,2.024+s*.028,.392]
  beam(foliage,a,b,.012,0xaf935e)
  for(let j=0;j<32;j++){
   const t=range(.154,.964),stem=a.map((x,k)=>x+(b[k]-x)*t)
   const end=[stem[0]+range(-.294,.217),stem[1]+range(-.042,.207),stem[2]+range(-.188,.214)]
   beam(foliage,stem,end,.007,0x524e34)
   tip(stem,end,13)
  }
 }
 const pot=group(277.228,.647,135.354,0,p)
 part(pot,new T.CylinderGeometry(.113,.087,.136,13),0,.051,0,1,1,1,frost)
 post(pot,0,.118,0,.12,.022,white)
 post(pot,0,.131,0,.106,.008,0x4a4334)
 for(let s of [-1,1])beam(pot,[s*.111,.119,0],[0,.389,-.02],.004,zinc)
 for(let j=0;j<14;j++)tip([-3.316,.765,.377],[-3.321+range(-.068,.064),range(.739,.827),.352],3)
 for(let i=0;i<129;i++){
  const X=range(273.121,276.098),Z=range(134.925,135.534)
  const a=[X-280.566,h(X,Z),Z-134.979]
  const b=[a[0]+range(-.161,.128),a[1]+range(.152,.293),a[2]+range(-.145,.126)]
  tip(a,b,10,true)
 }
 for(let i=0;i<17;i++){
  const x=range(-7.981,-7.631)
  const b=[x,.661,.141],end=[x+range(-.224,.186),range(.821,1.149),.179]
  beam(foliage,b,end,.008,pick(twigs))
  tip(b,end,8)
  if(i%5===0)flower(...end,.045)
 }
 const mesh=new T.BufferGeometry()
 mesh.setAttribute('position',new T.Float32BufferAttribute(verts,3))
 mesh.setAttribute('fields',new T.Float32BufferAttribute(colors,3))
 mesh.setIndex(indices)
 mesh.computeVertexNormals()
 part(foliage,mesh,0,0,0,1,1,1,0xffffff,'tuft')
}
