// Street View source: Steps up to West Wing from Grafton (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=-mZX8kIMJeE_uNlG-UCkrg&heading=315&pitch=13&fov=80.73
// Grafton Street, glazed doors to the west wing. The opening is set
// back behind a panelled reveal. The upper rail returns at both ends.
{
 const p=group(203.098,1.2,346.273,0,euston)
 const cream=0xe8e1d2,al=0xd8d5cc,steel=0x47423d,stone=0xc9baa5
 const base=4.658
 box(p,0,6.153,-.828,2.155,3.256,.277,0x3d342d)
 recordParcel(p,0,-.674,2.126,.147)
 for(let s of [-1,1]){
  const x=.397*s
  recordParcel(p,s*.925,-.231,.266,.704,false,2)
  part(p,plane,x,5.749,-.654,.795,2.191,1,0x151b23,'glass')
  box(p,x,5.674,-.603,.793,.194,.095,al)
  for(let y of [4.709,6.754])box(p,x,y,-.602,.803,.092,.099,cream)
  for(let u of [.029,.786])box(p,s*u,5.739,-.609,.059,2.169,.095,cream)
  box(p,s*.088,5.659,-.491,.041,.201,.133,iron)
  for(let y of [4.994,5.71,6.523])post(p,s*.764,y,-.536,.017,.114,0x8b8379)
  box(p,s*.935,6.145,-.274,.256,3.05,.765,cream)
  box(p,s*1.019,6.121,.088,.068,3.062,.091,al)
  for(let [low,high] of [[4.801,5.37],[5.477,6.705],[6.844,7.297]]){
   const u=s*.797
   box(p,u,(low+high)/2,-.241,.028,high-low,.528,0xd9cfbc)
   for(let y of [low,high])box(p,s*.773,y,-.241,.046,.043,.543,cream)
   for(let d of [-.497,.015])box(p,s*.772,(low+high)/2,d,.042,high-low,.047,cream)
  }
 }
 sign(p,.403,6.613,-.541,.686,.133,'#c5baa5',(g,t)=>t('WEST WING',.343,.071,.101,.642,'#443e37','bold'))
 // Small notice at the left. The fine print cannot be resolved.
 sign(p,-.449,5.884,-.549,.258,.284,'#ddd4c2',g=>{
  g.fillStyle='#8c372c'
  g.fillRect(0,0,.258,.159)
  g.fillStyle='#dbc9a9'
  g.fillRect(.047,.061,.169,.029)
 })
 part(p,plane,0,7.092,-.643,1.609,.483,1,0x1b1c23,'glass')
 box(p,0,6.845,-.589,1.679,.089,.129,cream)
 box(p,0,7.483,-.259,2.122,.252,.826,cream)
 for(let y of [7.337,7.61])box(p,0,y,-.173,2.169,.046,.688,0xdcd3c4)
 for(let j=0;j<32;j++){
  const pt=k=>[.219*Math.cos(pi*k/16),7.096+.207*Math.sin(pi*k/16),-.558]
  beam(p,pt(j),pt(j+1),.015,cream)
 }
 for(let s of [-1,1])for(let d of [-1,1]){
  for(let j=0;j<9;j++){
   const pt=t=>[s*(.111+.693*t),7.098+d*(.21-.424*t*t),-.558]
   beam(p,pt(j/9),pt((j+1)/9),.012,cream)
  }
 }
 box(p,0,7.283,-.045,.253,.097,.214,iron)
 box(p,0,7.237,-.046,.215,.036,.189,0xffedd0,'lamp')
 // Fan of tapered brick voussoirs around the long keystone.
 for(let s of [-1,1]){
  for(let j=0;j<9;j++){
   const a=.224+j*.089,b=.313+j*.111
   face(p,[[s*a,7.651,.006],[s*(a+.08),7.651,.006],[s*(b+.101),8.734,.006],[s*b,8.734,.006]],j%3?0x874230:0x934c36)
  }
 }
 face(p,[[-.212,7.644,.053],[.212,7.644,.053],[.303,8.757,.053],[-.303,8.757,.053]],0xbcaa93,'cement')
 face(p,[[-.094,7.654,.063],[.094,7.654,.063],[.163,8.746,.063],[-.163,8.746,.063]],0x8f7b69,'cement')
 // From the sill down to the footpath on the terrace, across the
 // lawn and down the two flights. Keep the step edges in one table
 // for both the visual surface and the walking camera.
 const stair=[]
 function tread(end,y,w){
  const z=stair.length?stair[stair.length-1][0]:-.699
  stair.push([end,y,w])
  const mid=(z+end)/2
  box(p,0,(y+.8)*.5-.04,mid,w,y-.88,end-z,0xab9783,'cement')
  box(p,0,y-.041,mid+.009,w+.009,.082,end-z+.016,stone,'cement')
  box(p,0,y-.015,end-.037,w-.012,.029,.051,0xd8c7b1,'cement')
 }
 tread(.556,base,2.824)
 tread(.891,4.496,2.824)
 tread(1.215,4.334,2.824)
 for(let j=1;j<=4;j++)tread(1.215+1.118*j,4.172,2.78)
 const start=5.687,lip=7.177,mid=8.071,foot=10.799
 for(let j=1;j<=4;j++)tread(start+(lip-start)*j/4,4.172-.187*j,2.749)
 tread(mid,3.424,2.749)
 for(let j=1;j<=9;j++)tread(mid+(foot-mid)*j/10,3.424-.184*j,2.749)
 tread(foot,1.584,2.749)
 const floor=z=>stair.find(row=>z<=row[0])[1]
 for(let s of [-1,1]){
  const x=s*1.274
  for(let d of [.062,.765,1.289]){
   post(p,x,4.807,d,.023,1.301,iron)
   box(p,x,4.251,d,.097,.057,.098,steel)
  }
  for(let y of [5.448,5.047])beam(p,[x,y,.058],[x,y,1.295],.023,iron)
  recordParcel(p,x,.68,.057,1.297,false,2)
  // Concrete cheeks with sloped tops, including the short level run.
  for(const [z,y,k,h] of [[5.41,4.371,start,4.371],[start,4.371,lip,3.611],[lip,3.611,mid,3.611],[mid,3.611,foot,1.911]]){
   const a=x*1.062,b=x*1.169
   for(let u of [a,b])face(p,[[u,1.147,z],[u,1.147,k],[u,h,k],[u,y,z]],0xb3a18a,'cement')
   face(p,[[a,y,z],[a,h,k],[b,h,k],[b,y,z]],stone,'cement')
   if(k===foot)face(p,[[a,1.448,k],[a,h,k],[b,h,k],[b,1.448,k]],0xa58f78,'cement')
  }
 }
 // Narrow apron between the bottom step and the back of the sidewalk.
 box(p,0,1.526,11.407,2.956,.063,1.235,0xbcae97,'cement')
 for(let s of [-1,0,1]){
  const x=s*1.342
  const profile=[[5.477,5.017],[start,5.017],[lip,4.251],[mid,4.251],[foot,2.715],[11.061,2.531]]
  for(let i=1;i<profile.length;i++){
   const [a,y]=profile[i-1],[b,h]=profile[i]
   for(let d of [0,.303])beam(p,[x,y-d,a],[x,h-d,b],.022,steel)
   if(i===1||i===5){
    const [z,v]=i===1?[a,y]:[b,h]
    beam(p,[x,v,z],[x,v-.303,z],.022,steel)
   }
   const n=i===4?3:1
   for(let j=0;j<=n;j++){
    if(!j||i===5)continue
    const z=a+(b-a)*j/n,top=y+(h-y)*j/n
    const v=floor(z-.015)-.076
    post(p,x,(v+top)/2,z,.024,top-v,steel)
    post(p,x,v+.09,z,.053,.044,iron)
   }
  }
  recordParcel(p,x,8.269,.054,5.594,false,2)
 }
 const [X,Z]=axis(p,0,0),m=p.matrixWorld.elements
 const datum=terrain.floor('simmonsGrafton.js')+1.2
 banks.push({X,Z,ca:m[0],sa:-m[2],x1:-1.376,x2:1.376,z1:-.681,z2:foot,
  sample:(x,z)=>[floor(z)+datum-terrain.at(...axis(p,x,z))]})
 walkLot(euston,160.489,231.9,335.304,358.906)
}
