// Street View source: Steel rail beside the staff lot (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=59NQFZG2xJ5vxw5N-veIdg&heading=333.5&pitch=-1&fov=28.72
// W-shaped galvanized barrier on the high side of the fence. Surveyed
// posts at 92.68 and 90.87 give the local pitch. Past the trucks the
// end is partly hidden, so the last bay is shortened to the visible return.
{
 const postZ=i=>92.668-1.804*i
 const x=z=>line(z)-.328
 const height=z=>shelf(z)+.505+.037*softstep(76,57,z)
 const fold=[[0,.169],[-.068,.145],[-.089,.087],[-.021,0],[-.087,-.086],[-.067,-.138],[0,-.163]]
 for(let i=0;i<21;i++){
  const z=postZ(i),u=x(z),y=shelf(z),lean=range(-.094,.072),h=range(.867,.963)
  const foot=group(u,y,z,range(-.051,.051),p)
  foot.rotation.order='YXZ';foot.rotation.x=lean
  for(let k of [-1,1])box(foot,0,h*.5,.049*k,.109,h,.014,pick([0x927356,0x776457,0x8a7758,0xae8770]),'sheet')
  box(foot,0,h*.5,0,.018,h,.092,0x78573f)
  box(foot,0,.016,0,.195,.039,.169,0x614733)
  if(i<8)for(let side of [-1,1])post(foot,.072*side,.045,.047,.014,.042,0x4d483d)
  const start=i?z+.031:z+.568,end=i===20?z-.308:postZ(i+1)
  function panel(at,j){
   const [f,v]=fold[j],tip=softstep(92.849,93.236,at)
   return [x(at)-.073+f-.057*tip,height(at)+v-.038*tip,at]
  }
  for(let j=1;j<fold.length;j++){
   const shade=j%3===0?0x85888a:pick([0x999d9f,0xa3a7a8,0x979da0])
   face(p,[panel(start,j),panel(start,j-1),panel(end,j-1),panel(end,j)],shade,'sheet')
  }
  post(p,u-.105,height(z),z,.024,.042,0x5c564f).rotation.z=pi/2
  if(i===0||i===20){
   const t=i===0?start:end
   for(let j=1;j<fold.length;j++){
    const a=panel(t,j),b=panel(t,j-1)
    beam(p,a,b,.009,0x6d6d69)
   }
  }
  recordParcel(p,u-.102,z,.255,1.803,false,1)
 }
}
