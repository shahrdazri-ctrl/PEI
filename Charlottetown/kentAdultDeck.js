// Street View source: Timber landing off Kent (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=HsTeyYINNzsSEiT6ysx9gQ&heading=304&pitch=-4&fov=36.88
// The eastern side has an open timber platform over lattice, a short
// wooden stair and a separate concrete flight with a continuous rail.
{
 const p=group(0,1.2,0,0,euston),rail=0x393833,wood=0xb19975
 const stone=0xb2a28c,top=.934
 const left=392.052,right=394.432,back=227.283,front=232.82
 const centre=(left+right)/2,mid=(back+front)/2
 const [X,Z]=axis(euston,0,0),m=euston.matrixWorld.elements
 function rise(x1,x2,z1,z2,h,k){
  banks.push({X,Z,ca:m[0],sa:-m[2],x1,x2,z1,z2,sample:(x,z)=>[h+(k-h)*(z-z1)/(z2-z1)]})
 }
 function bar(x,z,u,v,h,y,n,second=false){
  const line=(i,b)=>[x+(u-x)*i/n,h+(y-h)*i/n+b,z+(v-z)*i/n]
  for(let j=0;j<=n;j++){
   const [a,b,c]=line(j,0)
   post(p,a,b+.428,c,.019,.997,rail)
   box(p,a,b,c,.092,.029,.086,rail)
  }
  for(let b of second?[.47,.926]:[.926])beam(p,line(0,b),line(n,b),.024,rail)
  const q=group(x,0,z,Math.atan2(z-v,u-x),p),length=Math.hypot(v-z,u-x)
  recordParcel(q,length/2,0,length,.053,false,2)
 }
 for(let i=0;i<38;i++){
  const z=back+(i+.5)*(front-back)/38
  box(p,centre,top-.031,z,right-left,.062,.144,i%4===1?0xc7af8e:wood,'wood')
 }
 for(let x of [392.13,393.117,394.344]){
  box(p,x,top-.142,mid,.112,.174,5.53,wood,'wood')
  for(let j=0;j<5;j++){
   const z=back+.09+j*1.338
   box(p,x,.41,z,.102,.859,.117,wood,'wood')
  }
 }
 for(let h of [.096,.795])box(p,right-.06,h,mid,.089,.077,5.49,wood,'wood')
 for(let j=0;j<24;j++)box(p,right-.077,.419,back+.138+j*.229,.053,.739,.046,wood,'wood')
 box(p,centre,.827,front-.029,right-left,.158,.066,0x97765c,'wood')
 for(let j=0;j<7;j++)for(let s of [-1,1]){
  const x=393.209+j*.178
  beam(p,[x,.744,front+.011],[x+s*.163,.914,front+.011],.014,0xe2d4b9)
 }
 rise(left,right,back,front,.539,.914)
 bar(right-.016,back,right-.016,front,top,top,4,true)
 bar(393.103,front,right-.016,front,top,top,1,true)
 bar(392.087,back,right-.016,back,top,top,2,true)
 const x=392.583
 for(let j=0;j<3;j++){
  const y=top-.168*(j+1),z=front+.287*j
  box(p,x,y-.033,z+.139,1.041,.066,.29,wood,'wood')
  rise(392.042,393.151,z,z+.287,y-.018,y+.015)
 }
 for(let s of [-1,1]){
  const u=x+.526*s
  beam(p,[u,.864,232.773],[u,.174,233.781],.06,wood)
  bar(u,233.706,u,236.154,.304,.304,2)
  bar(u,236.154,u,238.794,.304,-.391,3)
 }
 bar(393.106,front,393.106,233.706,top,.304,1)
 box(p,x,-.015,234.916,1.282,.638,2.55,stone,'cement')
 rise(391.91,393.254,233.681,236.172,.36,.618)
 for(let j=0;j<5;j++){
  const z=236.172+.511*j,y=.163-.138*j
  box(p,x,y-.318,z+.254,1.282,.636,.511,stone,'cement')
  box(p,x,y-.015,z+.508,1.309,.046,.044,0x958a79)
  rise(391.91,393.254,z,z+.511,.446-.087*j,.485-.087*j)
 }
 walkLot(euston,391.92,398.483,212.57,240.32)
}
