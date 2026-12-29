// Street View source: Timber rails above the west fence (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=mmNFoqGwdv8XZFS6rl-cAw&heading=10.18&pitch=-1.58&fov=25.5
// Looking between the trees, the sun catches four pale boards on
// the long side. Follow the top beam past the end of the last post.
// The grey pitched roof visible over it belongs to the cabin farther in.
{
 const before=seed
 seed=340171
 const p=group(0,1.2,0,0,euston)
 const datum=terrain.floor('simmonsDeck.js')+1.2
 const ground=(x,z)=>terrain.at(...axis(p,x,z))-datum
 const light=[0xa18b71,0x998569,0xa79479,0xb09a7d,0x9b886d]
 const grey=[0x756757,0x7c6e5c,0x726554,0x6f634f,0x7c6e60]
 const dark=[0x5f5142,0x594c3d,0x605445,0x53483b,0x544938]
 const bolt=0x4a4744,zinc=0x817f73,cap=0x625646,plank=0x846f54
 // Post centres, middle of the top rail, soffit and upper beam edge.
 // Use both rows. Perspective makes two posts coincide from 292 Grafton.
 const yard=[
  [245.645,339.961,2.644,3.036,3.159],
  [245.565,341.666,2.64,3.061,3.149],
  [245.492,343.236,2.64,3.063,3.145],
  [245.384,344.604,2.636,3.052,3.152],
  [245.408,346.172,2.62,3.032,3.143]
 ]
 const far=[
  [247.072,340.108,2.67,3.039,3.16],
  [246.943,341.63,2.658,3.041,3.157],
  [246.875,344.46,2.632,3.029,3.143],
  [246.983,346.296,2.611,2.989,3.132]
 ]
 const top=1.686
 function member(a,b,h,d,c,extra=.006,offset=0){
  const [x,y,z]=a,[u,k,w]=b,len=Math.hypot(u-x,w-z)
  const q=group(x,0,z,Math.atan2(z-w,u-x),p)
  box(q,len/2,(y+k)/2,offset,Math.hypot(len,k-y)+extra,h,d,c,'wood').rotation.z=Math.atan2(k-y,len)
  return [q,len]
 }
 function screw(q,x,y,z,s=1,r=.009){
  post(q,x,y,z,r,.008,zinc).rotation.x=pi/2
  post(q,x,y,z+s*.005,.63*r,.006,bolt).rotation.x=pi/2
 }
 function upright([x,z,rail,soffit],s){
  const h=ground(x,z),bottom=h-.08
  const q=group(x,0,z,s*.051,p)
  box(q,0,(bottom+soffit+.009)/2,0,.132,soffit-bottom+.009,.129,s===1?pick(grey):pick(light),'wood')
  box(q,0,h+.031,0,.134,.182,.131,pick(dark),'wood')
  // Pencil marks, splits and shadow in the joint at the bearer.
  for(const k of [-1,1]){
   box(q,k*.0669,h+.315,range(-.047,.044),.003,.462,.004,cap)
   box(q,k*.067,top-.008,0,.002,.013,.13,0x453b2d)
   for(const y of [top-.076,rail,soffit-.063]){
    post(q,k*.068,y,0,.013,.006,zinc).rotation.z=pi/2
    post(q,k*.073,y,0,.008,.006,bolt).rotation.z=pi/2
   }
  }
 }
 function rails(a,b,offset,tone){
  const [x,z,t]=a,[u,w,k]=b
  const f=offset>0?1:-1
  for(const [start,end] of [[t,k],[2.236,2.232],[2.013,2.024],[1.811,1.819]]){
   const [q,len]=member([x,start,z],[u,end,w],.089,.036,pick(tone),-.004,offset)
   for(const v of [.038,len-.038]){
    const y=start+(end-start)*v/len
    screw(q,v,y,offset+f*.019,f)
    if(r()<.36)box(q,v,y-.016,offset+.018*f,.0035,.026,.0014,cap)
   }
  }
 }
 for(const [row,s] of [[yard,-1],[far,1]]){
  row.forEach(a=>upright(a,s))
  for(let i=1;i<row.length;i++){
   const a=row[i-1],b=row[i]
   const [x,z,,lo,hi]=a,[u,w,,l,h]=b
   const [q,len]=member([x,(lo+hi)/2,z],[u,(l+h)/2,w],(hi+h-l-lo)/2,.142,pick(dark),.008)
   // Silver bolt heads in pairs on the dark cap.
   for(const [t,y] of [[.048,(lo+hi)/2],[len-.048,(l+h)/2]])screw(q,t,y,-s*.073,-s,.012)
   member([x,top-.132,z],[u,top-.132,w],.18,.053,pick(grey),.008,-s*.081)
   if(row!==far||i<row.length-1)rails(a,b,s*.078,row===yard?light:grey)
  }
 }
 // The sloping board on the east is reached through the gap. The end
 // facing the street has three lower boards and a rail at normal height.
 rails(yard[4],far[3],-.079,grey)
 for(const [left,right] of [[yard[0],far[0]],[yard[1],far[1]],[yard[3],far[2]],[yard[4],far[3]]]){
  const [x,z,,l]=left,[u,w,,m]=right
  member([x,l+.041,z],[u,m+.041,w],.091,.113,pick(dark),.044)
  member([x,top-.113,z],[u,top-.113,w],.148,.099,pick(grey),.118)
 }
 // Sight the ends of the floor separately. Its slightly skewed end
 // appears from behind the tree as the camera passes the corner.
 const edge=(a,b,k)=>[a[0]+k*(b[0]-a[0]),a[1]+k*(b[1]-a[1])]
 const edges=[0,.27,.515,.745,1]
 function along(row,t){
  const j=t<=.27?1:t<=.515?2:t<=.745?3:4
  const k=(t-edges[j-1])/(edges[j]-edges[j-1])
  if(row===far&&j===4)return edge(row[2],row[3],k)
  if(row===far&&j>1)return edge(row[1],row[2],(t-.27)/.475)
  return edge(row[j-1],row[j],k)
 }
 // Cut each end to the two bearer lines. Equal-width rectangular
 // boards opened gaps at the splayed end when viewed from above.
 for(const [j,n] of [12,11,10,12].entries()){
  for(let i=0;i<n;i++){
   const model=new T.BoxGeometry(1,1,1,2,1,1),vertices=model.attributes.position
   function cut(shift,f){
    const t=edges[j]+(edges[j+1]-edges[j])*(i+.5+shift*.97)/n
    const [x,z]=along(yard,t),[u,w]=along(far,t)
    return [x+f*(u-x)+.164*(f-.5),z+f*(w-z)]
   }
   const [cx,cz]=cut(0,.5)
   for(let v=0;v<vertices.count;v++){
    const [x,z]=cut(vertices.getZ(v),vertices.getX(v)+.5)
    vertices.setXYZ(v,x-cx,vertices.getY(v)*.04,z-cz)
   }
   model.computeVertexNormals()
   part(p,model,cx,top-.02,cz,1,1,1,pick(grey),'wood')
   for(const f of [.06,.94]){
    const [x,z]=cut(.22,f)
    post(p,x,top,z,.005,.003,bolt)
   }
  }
 }
 for(const k of [.31,.693]){
  const [x,z]=edge(yard[0],far[0],k),[u,w]=edge(yard[4],far[3],k)
  member([x,top-.117,z],[u,top-.117,w],.154,.058,pick(dark))
 }
 // A long beam projects past the tree end. The pale spot over
 // the second span is visible against the cabin in the west view.
 member([246.421,3.098,338.703],[246.36,3.1,342.046],.114,.137,pick(dark))
 member([246.36,3.1,342.046],[246.164,3.059,346.259],.114,.137,pick(dark))
 box(p,246.289,3.105,342.047,.009,.04,.081,0xaf9764,'wood')
 for(const [x,z,y] of [[246.373,340.039,3.101],[246.367,341.654,3.099],[246.216,344.551,3.075],[246.168,346.226,3.056]])
  post(p,x,y+.058,z,.022,.007,zinc)
 // The line seen against the windows slopes just a little. The
 // concealed attachment and the short end below its knot are estimates.
 for(const [x,y,z,u,w] of [[246.109,3.002,340.551,246.205,340.442],[246.216,3.014,345.717,246.193,345.758]]){
  if(z<343)member([245.584,y+.036,z-.03],[247.045,y+.036,z+.068],.087,.074,pick(dark))
  const start=[x,y,z],last=[u,top+.008,w],tint=0x8e7751
  beam(p,start,last,.009,tint)
  for(const h of (z<343?[.044,.59,1.15]:[.044,.59,.774,1.15])){
   const k=h/(y-top)
   const a=x+(u-x)*k,b=z+(w-z)*k
   for(let j=0;j<3;j++)post(p,a+.004*j,y-h-j*.009,b,.016,.01,0x746144)
   if(h===.59)beam(p,[a,y-h,b],[a-.006,y-h-.039,b-.061],.006,tint)
  }
  post(p,u,top+.018,w,.026,.029,bolt)
 }
 // This play structure has just 1.35 m under the beam. The perimeter
 // fence is closed. Keep solid contacts inside the actual footprint.
 for(let i=0;i<4;i++){
  const [a,z]=yard[i],[b,w]=yard[i+1]
  const u=along(far,[0,.27,.515,.745][i])[0]
  recordParcel(p,(Math.min(a,b)+u)/2,(z+w)/2+.054,u-Math.min(a,b)+.197,w-z+.143,false,2)
 }
 seed=before
}
