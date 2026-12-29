// Street View source: High windows of Florence Simmons Performance Hall (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=QfhxxFUvm0Rl4i1jdS0IFg&heading=35&pitch=5.23&fov=31.54
// The hall between the two low wings. Local X runs along the brick
// towards Grafton, Z points across the lawn to Weymouth. Keep the
// portal, landing and pediment on the same rigid building datum.
function simmonsCentre(){
 return group(194.037,1.2,307.212,-pi/2-.0144,euston)
}
{
 const p=simmonsCentre()
 const a=-10.085,b=10.133
 const top=15.404
 // Window pairs. The open lower lights look into a dark room. The
 // upper shades come down to different levels in the four openings.
 const pairs=[[-7.764,1.576,[[1.608,.776],[1.609,.785]],[0,0]],[-4.218,1.572,[0,.16],[1.646,1.661]],
  [4.281,1.598,[0,0],[1.638,1.623]],[7.887,1.572,[0,0],[1.617,1.592]]]
 for(const [lo,hi,offset] of [[a,-1.055,0],[1.055,b,2]]){
  const row=k=>pairs.slice(offset,offset+2).map(([x,w,low,high])=>[x,w,[1,1],k?high:low,true])
  simmonsWall(p,lo,hi,4.302,9.507,[[5.389,2.646,row(0)]])
  simmonsWall(p,offset?1.6025:lo,offset?hi:-1.6405,9.507,top,[[9.507,2.672,row(1),true]])
  const w=hi-lo,x=(lo+hi)/2
  box(p,x,2.068,-.147,w,4.468,.302,0x71625a,'cement')
  box(p,x,4.304,-.052,w,.085,.149,0x917766,'cement')
  recordParcel(p,x,-.177,w,.381)
 }
 // Recess behind the two columns. The large window above it has
 // a wide centre sash, thick mullions and a flat, splayed stone head.
 const x=-.019,y=9.507,w=3.243,h=2.68
 box(p,0,8.618,-.133,2.11,1.78,.266,simmonsBrick,'faceBrick')
 box(p,x,13.796,-.133,w,3.218,.266,simmonsBrick,'faceBrick')
 const q=group(x,y,0,0,p)
 box(q,0,-.06,-.033,w+.161,.121,.341,simmonsStone,'cement')
 box(q,0,h/2,-.186,w,h,.033,0x0d1014)
 for(let [u,width,n] of [[-1.211,.823,2],[0,1.603,4],[1.211,.823,2]]){
  part(q,plane,u,h/2,-.151,width-.027,h-.035,1,0x15222d,'displayGlass')
  const drop=u?1.536:h-.066
  box(q,u,h-drop*.5,-.14,width-.053,drop,.01,u?0x4c555a:0x59636b)
  for(let j=1;j<drop/.089;j++)
   box(q,u,h-j*.089,-.13,width-.061,.007,.006,0x4b555a)
  for(let j=1;j<n;j++)box(q,u+width*(j/n-.5),1.858,-.091,.022,1.601,.019,simmonsTrim)
  for(let j=1;j<4;j++)box(q,u,1.053+j*.397,-.093,width-.041,.021,.021,simmonsTrim)
 }
 for(let s of [-1,1]){
  const u=s*.799
  box(q,u,h/2,-.044,.259,h,.119,0xf3f0e8)
  for(let d of [-1,1])box(q,u+.12*d,h/2,.023,.021,h,.027,0xd2d1c8)
  box(q,s*(w/2-.049),h/2,-.066,.104,h,.163,simmonsTrim)
 }
 for(let a of [.047,1.046,h-.048])box(q,0,a,-.057,w,.093,.127,simmonsTrim)
 const lo=y+h,head=12.776
 const at=(s,f)=>[x+s*(1.664+f*.274),lo+f*(head-lo),.093]
 box(p,x,12.463,.027,3.407,.551,.102,0x69594d)
 for(let j=-6;j<=6;j++){
  const l=(j-.491)/6.5,r=(j+.491)/6.5
  face(p,[at(l,0),at(r,0),at(r,1),at(l,1)],j%2?0xb5a994:0xc0b29d,'cement')
  if(j)continue
  face(p,[[x-.146,lo,.119],[x+.146,lo,.119],[x+.212,head+.036,.122],[x-.212,head+.036,.122]],0xd0c2ae,'cement')
 }
 // Masonry panels between the storeys, including the short dark
 // drip behind each panel and the hairline at the jamb.
 for(const [u,width] of pairs){
  const d=width+.039
  box(p,u,9.067,.036,d,.665,.147,0xc5b7a5,'cement')
  box(p,u,8.759,.114,d*.661,.048,.016,0x786d63)
  box(p,u,9.409,.084,d+.038,.088,.128,0xc9b9a5,'cement')
  for(let s of [-1,1]){
   box(p,u+s*d*.477,9.059,.114,.011,.577,.004,0xab9e8c)
   box(p,u+s*width*.483,5.171,.014,.049,.182,.047,0x7e412e,'faceBrick')
  }
 }
 for(let [l,r] of [[a,-1.887],[1.887,b]])simmonsBand(p,l,r,8.569,.303)
 simmonsBand(p,a,b,12.901,.253,.117)
 // Six square piers with different stones above the belt. The
 // circular panels and cornice belong to simmonsPediment.
 for(const [i,u] of [-9.579,-5.986,-2.443,2.486,6.041,9.65].entries()){
  const width=i===0||i===5?.874:.861
  const heights=[4.207,5.413,6.546,7.739,8.387,8.752,9.956,11.326,12.717,13.069,14.038,14.341,15.462]
  for(let j=1;j<heights.length;j++){
   const lo=heights[j-1],hi=heights[j],lip=[5,9,11].includes(j)
   const depth=lip?.211:.164
   box(p,u,(lo+hi)/2,depth/2-.019,width+(lip?.066:0),hi-lo-.009,depth,
    [0xb8a991,0xc5b7a4,0xc8baa7,0xc1b5a6][(j+i*3)%4],'cement')
  }
  box(p,u,3.979,.065,width+.047,.671,.182,0x8c8076,'cement')
  recordParcel(p,u,.075,width,.156,false,2)
 }
 // Water marks at the lower corners interrupt the bedding above
 // the darker plinth. Follow the joints beside the pilasters.
 for(let [i,u] of [-9.579,-5.986,-2.443,2.486,6.041,9.65].entries()){
  for(let side of [-1,1]){
   const a=u+side*.428
   for(let j=0;j<3;j++){
    const b=a-side*(.03+.019*j),h=.357+.123*Math.sin(i*9+j*4+side)
    const d=.148+j*.001
    face(p,[[a,4.239,d],[b,4.239,d],[a-.012*side,4.31+h,d]],
     [0x897a69,0x978573,0x9c9083][j],'cement')
   }
  }
 }
 // The brick terminates at a flat cap behind the sloping pediment.
 // Set the roof below the coping as on the adjoining wings. There
 // is no sightline to the back or roof surface from these stations.
 const width=b-a,mid=(a+b)/2
 box(p,mid,15.474,-.055,width+.068,.182,.429,0xbcc1c3)
 for(let u of [-9.579,-5.986,-2.443,2.486,6.041,9.65])
  box(p,u,15.502,.012,.914,.191,.409,0xcdd1cf)
 box(p,mid,8.211,-5.532,width,12.671,8.788,simmonsBrick,'faceBrick')
 box(p,mid,1.414,-5.532,width,3.01,8.788,0x946f60,'cement')
 box(p,mid,14.592,-5.053,width,.099,9.717,0x766c65)
 recordParcel(p,mid,-5.531,width,8.79)
 for(let [l,r] of [[a,-1.059],[1.059,b]]){
  // Close the shell behind the darker glass. Turn the end bricks
  // down to the coping of each older wing.
  box(p,(l+r)/2,8.761,-.716,r-l,11.681,.869,simmonsBrick,'faceBrick')
  recordParcel(p,(l+r)/2,-.712,r-l,.89)
 }
 for(const u of [a+.082,b-.082])
  box(p,u,14.547,-4.959,.164,1.711,9.525,simmonsBrick,'faceBrick')
}
