// Street View source: Recessed sashes above the shelter (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=ioEcLOhlShb86gQw48_P3Q&heading=334.47&pitch=6.4&fov=25.5
// The pale dressing reads much lighter than the adjacent brick.
// Keep the cement grain and outdoor lighting on the trim and belts.
function vocationalStone(c){
 return new T.Color(c).multiplyScalar(1.51)
}
// Between the small end lights the two inner posts are doubled.
// The white sash sits back from a pale lining. Use a separate
// transom in each light so that the returns show at an angle.
function vocationalSash(p,edges,low,high,bar,shades,options={}){
 const {width=.12,depth=.117,side=false,cellar=false,top=false,blind=0xd5d8c7,
  colours=[],obscured=[],sill=.121}=options
 const white=0xfffefa,trim=0xededeb,edge=0x9ca09a,slate=0x777f7e
 const a=edges[0],b=edges.at(-1),h=high-low,y=(high+low)/2,w=b-a,c=(a+b)/2
 const t=top?.087:.077,back=cellar?1.692:.317
 const rim=cellar?.042:top?.079:.066,outer=cellar?.084:top?-.013:.013
 const stone=vocationalStone(side?0xb6a994:0xc6b39b)
 const lip=side?.062:cellar?.119:top?.019:.058
 // Sill with a pitched top, a drip and an inset bottom arris.
 box(p,c,low-sill/2-.009,lip-.136,w+.169,sill-.018,.272,cellar?vocationalStone(trim):stone,'cement')
 box(p,c,low-.009,lip-.129,w+.17,.028,.263,vocationalStone(cellar?white:0xc8bcaa),'cement').rotation.x=.067
 box(p,c,low-sill+.002,lip-.03,w+.15,.011,.012,cellar?edge:0x887c6d)
 for(const d of [-1,1]){
  const u=c+(w-rim)*d/2
  box(p,u,y,(outer-depth)/2,rim,h,depth+outer,white)
  box(p,u+d*(rim-.018)/2,y,outer,.018,h,.019,trim)
  box(p,u-d*(rim-.013)/2,y,-depth+.019,.015,h,.031,edge)
  box(p,c,y+d*(h-rim)/2,(outer-depth)/2,w-2*rim,rim,depth+outer,white)
 }
 box(p,c,high-rim-.003,outer-.009,w-.061,.014,.017,slate)
 box(p,c,y,-back,w,h,.029,cellar?0x1a2023:0x242a32)
 const inset=depth+.026,gap=.009
 for(const d of [-1,1]){
  const middle=-(inset+back)/2
  box(p,c+d*(w-.014)/2,y,middle,.028,h,back-inset,0x625c51)
  box(p,c,y+d*(h-.015)/2,middle,w,.03,back-inset,0x55514d)
 }
 for(let i=1;i<edges.length-1;i++){
  const x=edges[i],heavy=edges.length===6&&(i===2||i===3)
  const m=heavy?width:width*.826
  box(p,x,y,-depth+.021,m,h-rim,.109,white)
  box(p,x,y,-depth+.081,m-.022,h-rim,.017,white)
  if(heavy){
   box(p,x,y,-depth+.098,.03,h-rim,.028,trim)
   box(p,x+(i===2?1:-1)*.023,y,-depth+.089,.007,h-rim,.009,edge)
  }
 }
 for(let i=0;i<edges.length-1;i++){
  const factor=j=>j===0||j===edges.length-1?rim:width*(j===2||j===3?.5:.413)
  const l=edges[i]+factor(i),r=edges[i+1]-factor(i+1)
  const u=(l+r)/2,size=r-l
  const tint=obscured.includes(i)?0x657071:side?0x243043:0x263443
  box(p,u,bar,-depth+.019,size+.015,t,.092,white)
  box(p,u,bar-t/2,-depth+.009,size+.006,.013,.048,edge)
  // Divided upper panes above a single uninterrupted lower one.
  for(const [lo,hi,upper] of [[low+rim,bar-t/2,false],[bar+t/2,high-rim,true]]){
   const y=(lo+hi)/2,h=hi-lo
   part(p,plane,u,y,-inset,size+.006,h+.004,1,upper?0x809396:tint,'displayGlass')
   for(const d of [-1,1]){
    box(p,u+d*(size/2-.011),y,-depth,.025,h,.048,trim)
    box(p,u,y+d*(h/2-.012),-depth,size,.023,.041,trim)
    box(p,u+d*(size/2-.025),y,-inset+gap,.007,h-.032,.009,slate)
   }
   if(!upper)continue
   const cols=size>.948?4:top?3:2
   const rod=side?.014:.017
   for(let j=1;j<cols;j++)box(p,l+.018+(size-.036)*j/cols,y,-inset+.011,rod,h-.034,.017,trim)
   for(let j=1;j<3;j++)box(p,u,lo+.016+(h-.032)*j/3,-inset+.014,size-.034,rod,.017,trim)
  }
  const stop=shades[i],q=high-rim-.023
  if(stop&&stop<q){
   const ht=q-stop,z=-(inset+(top?.068:.046))
   const fabric=size-(cellar||side||top?.04:.124)
   // With only four corner samples, the recess darkens the entire
   // cloth as much as its edges. Sample the exposed centre too.
   const tone=new T.Color(colours[i]??blind).multiplyScalar(side?1.05:cellar?1.72:1.36)
   const shape=new T.BoxGeometry(1,1,1,Math.ceil(fabric/.18),Math.ceil(ht/.187),1)
   part(p,shape,u,(stop+q)/2,z,fabric,ht,.016,tone)
   box(p,u,stop,z+.009,fabric,.019,.023,top?0xb1b3aa:0xb8bda9)
   if(top){
    for(let v=stop+.032;v<q;v+=.036)
     box(p,u,v,z+.011,size-.044,.006,.008,0xb7b9af)
    for(const d of [-1,1])beam(p,[u+d*.325,stop,z+.015],[u+d*.325,q,z+.015],.0032,0x9c998b)
   }else{
    const n=Math.max(5,Math.round(fabric/.107))
    for(let k=1;k<n;k++){
     const e=u-fabric*.5+fabric*k/n
     box(p,e,(stop+q)/2,z+.009,.005,ht,.005,0xb1baa5)
     box(p,e+.005,(stop+q)/2,z+.009,.006,ht,.009,0xe6e7d8)
    }
   }
  }
  if(obscured.includes(i)){
   const head=bar-.04,foot=low+.031
   box(p,u,(foot+head)/2,-inset-.098,size,head-foot,.016,cellar?0x838589:0x777770)
   box(p,u,foot+.073,-inset-.067,size,.098,.049,cellar?0xbdb3a0:0xa8a596)
  }
 }
}
// Each end brick leans toward the opening. The bed joint stays
// horizontal and the narrow upper heads have a pale centre key.
function vocationalHead(p,a,b,h,top=false){
 const c=(a+b)/2,w=b-a,delta=top?.326:.342,outer=.093
 const l=top?.074:0,r=top?.1:0
 const n=Math.max(1,Math.round((w/2-l)/.075))
 const palette=[0x8d4936,0x9e5944,0x90503f,0x844133,0xa16249,0x945541,0x964a38]
 const piece=(s,t,u,v,z,col,H=delta,y=h)=>
  face(p,[[s,y,z],[t,y,z],[v,y+H,z],[u,y+H,z]],col)
 piece(a,b,a-outer,b+outer,.003,0xb69883)
 for(const d of [-1,1]){
  for(let j=0;j<n;j++){
   let u=c+d*(l+(w/2-l)*j/n),v=u+d*(w/2-l)/n
   let s=c+d*(r+(w/2+outer-r)*j/n),t=s+d*(w/2+outer-r)/n
   if(d<0){[u,v]=[v,u];[s,t]=[t,s]}
   piece(u+.004,v-.004,s+.004,t-.004,.009,palette[(j*3+(d<0?4:2))%palette.length],delta-.01,h+.004)
  }
 }
 if(top){
  const crown=h+.404
  piece(c-l,c+l,c-r,c+r,.031,0xf1dec7,.398,h+.006)
  for(const d of [-1,1]){
   const a=c+l*d,b=c+r*d
   face(p,[[a,h+.006,0],[a,h+.006,.031],[b,crown,.031],[b,crown,0]],0xb09b80)
  }
  box(p,c,crown-.012,.022,.214,.027,.064,vocationalStone(0xd0b89b),'cement')
  box(p,c,h+.015,.019,.145,.019,.038,0xb3a086)
 }
}
// Folded metal edge. The lower reveal, rounded hem and upright
// joint all stay visible along the roof when viewed from the lawn.
function vocationalCoping(p,a,b,joints,bottom=12.425,top=12.645,front=.043){
 const w=b-a,x=(a+b)/2
 box(p,x,bottom-.012,front-.173,w,.034,.337,0x514b45)
 box(p,x,(top+bottom)/2,front-.159,w,top-bottom,.318,0xd2d2cd,'paint')
 box(p,x,bottom+.013,front+.005,w,.024,.02,0xb8b9b6)
 box(p,x,top-.009,front-.13,w,.024,.286,0xe6e4de)
 for(const u of joints)box(p,u,(top+bottom)/2,front+.009,.026,top-bottom+.012,.029,0xc1c2bf)
}
{
 const x=253.782,z=346.917,a=335.68
 const p=group(x,1.2,0,-pi/2,euston),tone=0x945443
 const brick=(u,t,y,h)=>box(p,(u+t)/2,(y+h)/2,-.146,t-u,h-y,.292,tone,'faceBrick')
 brick(a,z,3.91,4.018)
 brick(a,z,6.674,8.142)
 brick(a,z,10.829,12.412)
 const lights=[
  [337.072,337.852,338.551],
  [339.414,340.185,340.891,342.237,342.892,343.602],
  [344.137,344.786,345.568]]
 // Only pieces of the row over the tree are exposed. Carry the
 // lower row up where the canopy masks a jamb. Two bearings from
 // the west pick up the low pair and the head of the central bank.
 const drops=[[5.126,5.109],[5.089,5.094,4.136,5.118,5.115],[5.112,5.103],
  [9.19,9.237],[9.215,9.234,8.278,9.202,9.194],[9.185,9.212]]
 for(let k=0;k<2;k++){
  const [low,high,rail]=k?[8.142,10.829,9.186]:[4.018,6.674,5.093]
  let from=a
  for(const [i,edges] of lights.entries()){
   brick(from,edges[0],low,high)
   from=edges.at(-1)
   vocationalSash(p,edges,low,high,rail,drops[i+3*k],
    {side:true,depth:.142,width:.097,blind:0xa9ad9e,colours:[,,0xf4eee5]})
   vocationalHead(p,edges[0],from,high)
  }
  brick(from,z,low,high)
 }
 simmonsBand(p,a,z+.048,7.151,.269,.068)
 vocationalCoping(p,a-.042,z+.041,[338.89,342.778,346.446])
 // A broken pale deposit follows successive mortar joints diagonally
 // towards the high corner. Leave islands of untouched red between.
 const old=seed
 seed=345791
 for(const [u,h,n] of [[345.39,10.941,2],[345.487,11.015,3],[345.71,11.089,2],
  [345.818,11.163,2],[345.901,11.237,2],[346.019,11.311,2],[346.055,11.385,3],
  [346.123,11.459,2],[346.274,11.533,1],[346.406,11.607,1]]){
  for(let i=0;i<n;i++){
   const l=u+.213*i,s=range(.112,.205)
   box(p,l+s/2,h,.002,s,.061,.006,pick([0xb88068,0xbb8b74,0xa76f5a,0x9f6650]))
   box(p,l+s*.54,h+.034,.002,s*1.16,.011,.007,0xb89c86)
  }
 }
 seed=old
}
