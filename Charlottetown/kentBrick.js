// Street View source: Holland College east window range (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=yG2VggjknyelhDYKe-gRaw&heading=140&pitch=7&fov=100
// The low east range turns onto the pedestrian mall. Its upper storey
// aligns with the recessed west range, behind the glazed entrance tower.
// All local heights share the Montgomery datum. Rear depths are estimates.
{
 const clay=0x916052,cap=0xddd1bf,sill=0xbbae9c
 const p=group(290.26,1.2,264.84,pi-.014,euston)
 const w=group(261.84,1.2,272.19,pi-.013,euston)
 function wing(q,width,h,dep){
  box(q,width/2,(h-1.22)/2,-dep/2,width,h+1.22,dep,clay,'redBlock')
  box(q,width/2,h-.127,-dep*.5,width-.399,.153,dep-.462,0x756f69,'roof')
  box(q,width/2,h-.048,-dep*.5,width+.107,.096,dep+.111,0xc3b9ac)
  if(q===w)box(q,width/2,.631,-dep/2,width+.05,3.72,dep+.05,0xb4a99a,'cement')
  if(q!==w)box(q,width/2,-.578,-dep/2,width+.061,1.183,dep+.062,0xb0a395,'cement')
 }
 function belt(q,width,y,h){
  const n=Math.ceil(width/1.187)
  for(let i=0;i<n;i++)box(q,width*(i+.5)/n,y,.027,width/n-.012,h,.128,i%4?cap:0xd9cebd,'cement')
 }
 function sash(q,x,a,b,width,cols=1){
  const win=group(x,(a+b)/2,0,0,q),h=b-a
  box(win,0,0,.059,width+.108,h+.067,.063,0x362d2a)
  for(let i=0;i<cols;i++){
   const u=width*((i+.5)/cols-.5)
   part(win,plane,u,0,.103,width/cols-.035,h-.02,1,a>7?0x334058:0x242634,'glass')
   if(i>0)box(win,u-width/cols*.5,0,.134,.043,h,.048,cap)
  }
  const n=h>2?3:2
  for(let j=0;j<=n;j++)box(win,0,h*(j/n-.5),.134,width,.058,.061,j===0?sill:cap)
  for(let s of [-1,1])box(win,width*.5*s,0,.134,.049,h,.074,cap)
  box(win,0,-.5*h-.04,.111,width+.147,.077,.211,sill,'cement')
  box(win,0,h*.5+.109,.049,width+.142,.206,.084,0xa26a54,'redBlock')
 }
 wing(p,20.997,7.84,7.732)
 const high=group(0,0,-7.681,0,p)
 wing(high,20.77,12.412,13.04)
 wing(w,27.066,12.594,12.89)
 for(let [q,width] of [[p,20.997],[w,27.066],[high,20.77]]){
  belt(q,width,q===high?11.43:3.248,.416)
  if(q===w)belt(q,width,11.516,.396)
 }
 for(let x of [2.42,4.49,6.49,15.31,17.45,19.58])sash(p,x,3.762,6.493,1.039)
 for(let x of [2.385,4.471,6.516,8.714,15.382,17.48,19.602])sash(high,x,8.609,10.289,1.068)
 for(let x of [2.18,4.746,9.214,11.51,14.32])sash(p,x,.056,1.632,1.078)
 for(let x of [1.502,3.997,8.152,11.51,14.89,18.227,21.566]){
  sash(w,x,8.622,10.375,1.105)
  sash(w,x,3.826,6.578,x<5?1.115:2.247,x<5?1:2)
  if(x<5)sash(w,x,.643,2.339,1.111)
 }
 box(p,19.06,2.167,.076,.364,.245,.082,0x4c443d)
 for(let i=-2;i<=2;i++)box(p,19.06,2.167+i*.04,.122,.336,.017,.022,iron)
 // The return and the low link are visible together in the gap from Kent.
 const link=group(234.9,1.2,278.11,pi-.012,euston)
 wing(link,6.765,12.047,6.513)
 belt(link,6.765,11.253,.362)
 box(link,3.495,2.392,.087,1.198,2.4,.184,0x3d3333)
 // Local +X on this return runs toward the back wall.
 const end=group(27.066,0,0,pi*.5,w)
 belt(end,6.022,3.248,.416)
 belt(end,6.022,11.516,.396)
}
