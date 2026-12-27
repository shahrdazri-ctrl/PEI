// Street View source: Gabled hall (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=S6IwPFGIbs2PrCUTnpzXqw&heading=155&pitch=0&fov=100
// Offset front gable and fenced waste court on the west side of Maloney.
const hall=home(127.819,-13.651,-1,-.021)
{
 const p=hall,w=17.319,d=30.113,y=6.885,c=0xe7e4d8
 const base=group(0,0,-.954,0,p)
 walls(base,w,d,y,c,1.45)
 gable(base,w,d,y,5.93,c,0x765b4e)
 const high=group(3.642,0,.426,0,p),l=-4.737,r1=4.979
 // Outer wall of the projecting bay, including a recessed central panel.
 box(high,-4.552,y*.5,-.889,.428,y,1.778,c,'side')
 box(high,3.925,y*.5,-.889,2.126,y,1.778,c,'side')
 box(high,-.649,y-.083,-.776,7.443,.478,1.551,c,'side')
 box(high,-.726,3.961,-.992,7.513,5.47,1.729,c,'side')
 gable(high,9.875,3.275,y,6.165,c,0x8d7067,[[l,0],[l,5.483],[-3.803,6.153],[r1,0]])
 for(let i of [l,r1])box(high,i,y*.5,-.009,.127,y,.129,white)
 for(let a of [-4.366,2.917])box(high,a,3.967,-.023,.097,5.446,.116,white)
 box(high,-.683,6.584,.048,7.466,.131,.188,0xdddbd3)
 for(let z of [-.103,-1.18])box(high,l,5.967,z,.114,12.044,.151,white)
 let cheek=group(l,0,-.707,-pi/2,high)
 for(let y of [5.36,10.359])pane(cheek,0,y,.051,.829,.612,1,white)
 let entry=group(-1.801,0,-.771,0,p)
 door(entry,0,1.799,0,0x9a968b)
 let shelter=box(entry,0,4.252,.678,2.716,.139,2.006,0x534e48,'roof')
 shelter.rotation.x=.201
 box(entry,.037,4.055,1.631,2.819,.142,.082,0xd2cdbf)
 for(let a of [-1,1]){
  box(entry,1.167*a,2.922,1.48,.086,2.262,.086,white)
  beam(entry,[a*1.16,3.051,1.393],[a*1.16,3.858,1.69],.039,0xa99e87)
 }
 box(entry,-.023,1.677,1.123,2.529,.227,2.184,wood,'wood')
 for(let k=0;k<8;k++){
  const z=2.336+k*.287,y=1.721-k*.197
  box(entry,0,y-.072,z,1.927,.107,.293,k%2?0x726454:0x817365,'wood')
  box(entry,0,y-.206,z-.129,1.862,.175,.054,0x534737)
 }
 for(let a of [-1,1]){
  for(let z of [.156,1.341,2.168]){
   post(entry,a*.969,1.338,z,.041,2.712,iron)
   for(let h of [1.885,2.64])beam(entry,[a*.97,h,.061],[a*.97,h,2.148],.027,iron)
  }
  for(let i of [0,4,8])post(entry,a*.97,2.146-i*.193,2.176+i*.282,.031,1.096,iron)
  for(let h of [1.863,2.686])beam(entry,[a*.968,h,2.116],[a*.968,h-1.689,4.603],.028,iron)
 }
 for(let a of [-1,1]){
  let side=group(a*w*.5,0,-d*.5-.978,a*pi/2,p)
  for(let x=-11.35;x<13.52;x+=3.441){
   for(let y of [2.681,5.305])pane(side,x,y,.034,1.185,1.339,2,white)
  }
  for(let x of [-14.88,-6,6.7,14.56])drain(side,x,6.875)
 }
 for(let x of [-6.211,-3.187,-1.84,4.031,6.874]){
  let z=x<0?-.917:.517
  box(p,x,6.879,z,.123,.221,.09,0x494941)
 }
 for(let y of [2.254,3.157,4.909])box(high,3.627,y,.044,.157,.165,.102,iron)
 powerMeter(high,4.378,3.578,3.971)
 lightFixture(high,-4.337,4.914)
 luminaire(high,-4.369,4.887,.356,false)
 // Wing beyond the path and the short connecting section.
 let deep=home(154.529,-36.834,-1,-.033)
 house(deep,15.432,24.743,7.59,5.389,c,false,0x705347,.697)
 box(deep,0,4.097,.041,1.51,6.709,.099,0xdcd5c6)
 for(let y of [3.561,6.229]){
   pane(deep,-4.239,y,.053,1.804,1.524,2)
   pane(deep,3.77,y,.053,1.369,1.326,2)
   door(deep,0,y-1.17,.101,0xdfdfd7,true)
 }
 box(deep,0,11.54,.097,.576,.613,.21,iron)
 let link=group(0,0,0,0,root)
 box(link,-42,2.56,-142.086,8.74,5.119,12.561,c,'side')
 box(link,-42,5.327,-142.086,9.1,.673,12.942,0x614735,'roof')
 for(let x of [-34.79,-33.94])box(root,x,1.721,-141.426,.178,.621,.059,iron)
 post(root,-34.258,2.446,-141.425,.977,2.282,0xe0ded0).rotation.z=pi/2
 post(root,-34.12,3.541,-141.435,.134,.345,0xb9b7ae)
 // Rolling lawn and access path, stopping at the visible outbuilding.
 function hill(x,s){
  let rise=softstep(.843,-14.036,x)
  let down=softstep(113.41,115.167,s)*softstep(134.643,131.091,s)*softstep(-13.284,-10.933,x)
  let portion=softstep(-1.433,-5.66,x)*softstep(105.34,116.123,s)*softstep(170.36,153.707,s)
  let lot=softstep(133.77,136.773,s)*softstep(-6.101-(s-140)*.158,-4.238-(s-140)*.158,x)
  return .006+rise*(1.661+.174*Math.sin(.117*s)-.085*Math.cos(.58*x))*(1-.978*down)*(1-lot)*portion
 }
 stripYard(root,-20,-138,83,122,(u,o)=>{
  const s=105.625+64.791*o,edge=Math.min(-.14,path(s)-.5*path(s,2))
  const x=edge-u*(edge+44.425)
  let y=hill(x,s)
  const light=softstep(111.159,116.07,s)*softstep(165.1,147.111,s)
  return [x,y,-s,0,0,light]
 })
 // The thin marker beside the path stands on a raised cast-iron
 // cover. The smaller cover toward Queen is flush with the lawn.
 const coverX=-4.384,coverS=133.018
 const cover=group(coverX,hill(coverX,coverS),-coverS,.199)
 const ring=new T.CylinderGeometry(1,1,1,28)
 function disc(x,y,z,r,h,col){return part(cover,ring,x,y,z,r,h,r,col)}
 disc(0,-.066,0,.365,.236,0x855e42)
 disc(0,.081,0,.314,.143,0x714934)
 disc(0,.157,0,.323,.028,0x967052)
 disc(0,.174,0,.301,.013,0x563c32)
 disc(0,.181,0,.289,.018,0x845d45)
 for(let k=-1;k<2;k++)for(let s of [-1,1]){
  box(cover,k*.077,.191,.139*s,.039,.004,.012,0x603c30)
  box(cover,s*.193,.192,k*.052,.029,.004,.009,0x6a4433)
 }
 for(let s of [-1,1])disc(.273*s,.195,0,.014,.017,0x5d4036)
 disc(0,.207,0,.041,.039,0x966a41)
 beam(cover,[0,.207,0],[.029,.917,-.01],.023,0xdcb345)
 beam(cover,[.029,.917,-.01],[.015,1.843,-.016],.022,0xf3cb56)
 const flush=group(-3.789,hill(-3.789,131.498)+.039,-131.498,.034)
 flush.rotation.z=-.089
 part(flush,ring,0,-.031,0,.302,.111,.302,0x885b48)
 for(let x of [-.145,.143])post(flush,x,.026,.019,.016,.003,0x442e25)
 const corners=[[-5.084,130.188],[-5.447,132.418],[-5.773,134.689],[-6.501,136.424],[-10.646,140.385],[-13.524,143.589],[-17.932,146.621],[-24.107,149.304],[-30.345,151.623],[-36.454,154.281]]
 const normal=corners.slice(1).map(([x,s],k)=>{
  const dx=x-corners[k][0],ds=s-corners[k][1],len=Math.hypot(dx,ds)
  return [ds/len,-dx/len]
 })
 // Share one pair of corners at each bend. Averaging the two unit
 // normals alone would narrow the slabs where the path changes course.
 const edges=corners.map(([x,s],k)=>{
  const a=normal[Math.max(0,k-1)],b=normal[Math.min(k,normal.length-1)]
  const pad=.574/(1+a[0]*b[0]+a[1]*b[1])
  return [-1,1].map(side=>[x+side*pad*(a[0]+b[0]),s+side*pad*(a[1]+b[1])])
 })
 for(let k=1;k<corners.length;k++){
  const a=corners[k-1],b=corners[k],n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/.484)
  const cross=(i,j)=>{
   const f=i/n,r=edges[k-1][j],q=edges[k][j]
   const x=(1-f)*r[0]+f*q[0],s=(1-f)*r[1]+f*q[1]
   return [x,hill(x,s)+.047,-s]
  }
  for(let i=0;i<n;i++){
   const A=cross(i,0),B=cross(i,1),C=cross(i+1,1),D=cross(i+1,0)
   face(root,[A,B,C,D],0xbdad99,'cement')
   const down=([x,y,z])=>[x,y-.079,z]
   face(root,[A,D,down(D),down(A)],0x938779,'cement')
   face(root,[B,C,down(C),down(B)],0x938779,'cement')
   if(i===0)beam(root,A,B,.006,0x95877b)
  }
 }
 // Paved court, concrete wheel blocks and retaining sleepers.
 face(root,[[1.48,.046,-114.863],[1.34,.046,-132.193],[-10.628,.31,-129.769],[-10.706,.31,-115.201]],0xc3ae99,'lane')
 for(let x of [-9.782,-8.41,-7.036,-5.641]){
   box(root,x,.304,-129.81-(x+10.628)*.196,1.382,.224,.239,0xa6a299,'cement').rotation.y=.193
 }
 for(let s of [117.616,120.395,123.234,128.104,130.192]){
  for(let j=0;j<4;j++)box(root,-10.346,.41+.215*j,-s,.317,.209,s===128.104?2.132:2.729,0x917e6a,'wood')
 }
 for(let a=0;a<2;a++){
  let g=home(116.194+2.589*a,-9.271,-1,.112)
  const color=a?0x807e77:0x3d4140
  box(g,0,.898,0,2.424,1.276,1.562,color)
  for(let j of [-1,1]){
   box(g,j*.618,1.633,.394,1.216,.119,.995,0x4f5151).rotation.x=.383
   box(g,j*.618,1.632,-.394,1.216,.119,.995,0x4c5150).rotation.x=-.383
  }
  for(let x of [-1.159,1.159])box(g,x,1.023,.809,.062,1.185,.083,0x555754)
  if(!a)box(g,0,.894,.809,1.781,.542,.046,white)
 }
}
