// Street View source: 154 Cumberland Street (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=DbO-0ywbB0arpTbadzer5Q&heading=49&pitch=5&fov=82.3
// 154 Cumberland beside the maple drive. The end balconies cut
// through the front corners. Only the upper storeys reach the eave.
{
 const save=seed
 seed=154010
 const p=group(327.111,0,170.235,-pi/2,euston)
 const olive=0xaba368,trim=0xeeeadd,shingle=0x685f53,d=11.854,w=18.322,top=11.18
 const south=group(w/2,0,-d/2,pi/2,p)
 const front=group(0,0,.579,0,p)
 recordParcel(p,0,.304,6.162,.577,false,2)
 // Foundations follow the low corner at the north fence.
 for(let [q,width,depth,z] of [[p,14.561,2.853,-1.427],[front,6.167,.591,-.297],[p,w,d-2.853,-(d+2.853)/2]]){
  box(q,0,1.431,z,width,3.357,depth,0xbab4a2,'block')
  box(q,0,7.097,z,width,8.167,depth,olive,'side')
  box(q,0,3.137,z,width+.052,.206,depth+.054,trim)
 }
 cumberlandRoof(p,w,d,top,3.489,olive,shingle,-3.28,3.28)
 face(front,[[-3.084,top,0],[3.084,top,0],[0,14.007,0]],olive,'side')
 const rise=2.902
 for(let s of [-1,1]){
  // Each roof plane ends on its corresponding valley.
  const a=[0,top+rise,.438],b=[s*3.281,top,.438]
  const c=[s*3.281,top,-.574],f=[0,top+rise,-.579-d*.5*rise/3.489]
  face(front,s>0?[a,b,c,f]:[a,f,c,b],shingle,'roof')
  const rake=group(s*1.64,top+rise*.5,.438,0,front)
  rake.rotation.z=-s*Math.atan2(rise,3.28)
  box(rake,0,0,0,4.421,.184,.106,trim)
  box(rake,0,-.077,-.253,4.331,.061,.543,trim,'sheet')
  box(front,s*3.071,7.135,.047,.146,8.254,.094,trim)
  box(p,s*7.217,7.125,.032,.126,8.173,.079,trim)
  post(p,s*7.289,7.11,.119,.049,8.213,trim)
  box(p,s*9.129,7.116,-d+.044,.088,8.157,.127,trim)
 }
 // Paired sashes. The centre rail of each pane is slightly above
 // the middle. Drawn shades differ across the two sides of the porch.
 function pair(q,x,sill,w,h,shade){
  const pane=(w-.209)/2,y=sill+h/2
  box(q,x,y,.048,w,h,.087,trim)
  box(q,x,y,.096,w-.116,h-.137,.034,0x716958)
  for(let j of [-1,1]){
   const u=x+j*(pane+.066)*.5
   box(q,u,y,.125,pane,h-.201,.029,0x232929)
   const n=shade[j===1?1:0]
   if(n){
    const l=(h-.229)*n
    box(q,u,sill+h-.115-l/2,.152,pane-.014,l,.022,0xdad9c7)
    for(let k=0;k<l;k+=.061)box(q,u,sill+h-.109-k,.164,pane-.009,.008,.009,0xa49c8d)
   }
   part(q,plane,u,y,.177,pane,h-.202,1,n?0x798080:0x43576c,'displayGlass')
   box(q,u,y+.021,.199,pane,.043,.057,trim)
  }
  box(q,x,y,.17,.056,h-.17,.092,trim)
  box(q,x,sill+.013,.121,w+.057,.063,.228,trim)
  box(q,x,sill+h,.084,w+.072,.084,.176,trim)
 }
 for(let s of [-1,1])for(let i=0;i<3;i++){
  pair(p,s<0?-5.074:5.254,[3.618,6.503,9.329][i],1.965,1.527,
   (s<0?[[.12,.22],[.98,.54],[0,0]]:[[.898,.451],[.371,.517],[.744,.77]])[i])
 }
 pair(front,0,9.327,1.905,1.559,[0,0])
 box(p,6.611,8.237,.074,.196,.283,.162,iron)
 box(p,6.611,8.23,.174,.136,.151,.064,white,'lamp')
 // Five separate lights and a small fixture on the end over the drive.
 // Sunlit return over the lane has paler clapboard and staggered openings.
 face(south,[[-3.074,3.222,.013],[5.927,3.222,.013],[5.927,top,.013],[0,top+3.489,.013],[-3.074,top+1.679,.013]],0xddd9c4,"side")
 for(let [x,y,blind] of [[1.062,4.434,2],[.936,7.394,1],[1.717,10.126,2]])
  cumberlandLight(south,x,y,.89,1.329,blind)
 for(let y of [4.667,10.434]){
  box(south,-.978,y,.042,1.062,1.179,.088,trim)
  box(south,-.978,y,.097,.878,1.002,.02,0x222422)
  part(south,plane,-.978,y,.117,.878,1.002,1,0x22292c,'displayGlass')
 }
 box(south,.156,8.462,.064,.144,.211,.159,iron)
 box(south,.156,8.431,.151,.143,.118,.066,white,'lamp')
 seed=save
}
