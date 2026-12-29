// Street View source: Splayed brick lintel and diagonal below the meeting rail (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=FhUciymOJuDeyF9zhVIFGw&heading=306.29&pitch=5.59&fov=25.5
// The lower sashes are set into the concrete plinth. Only the upper
// half carries the small panes. The western pair is wider and shows
// an extra division. Widths here include the light jambs.
function simmonsCellar(p,l,r,y,top,rail,bar,n,shade=0){
 const w=r-l,x=(l+r)*.5,trim=simmonsTrim
 const left=l+.08,right=r-.08,opening=right-left
 box(p,x,(y+top)/2,-.245,w,top-y,.041,0x211e1b)
 for(const [a,b,z,c] of [[y,rail,-.171,0x181d22],[rail,top,-.163,0x131c1e]])
  part(p,plane,x,(a+b)/2,z,w-.087,b-a,1,c,'displayGlass')
 // The upper light of the east pair has a pale blind, a dark strip
 // at its head, and a clear lower row.
 if(shade){
  box(p,x,(bar+top-shade)/2,-.142,opening+.026,top-shade-bar,.023,0xc2bca6)
  for(let u=bar+.035;u<top-shade;u+=.037)box(p,x,u,-.126,opening,.008,.012,0xaca691)
 }
 for(const s of [-1,1]){
  box(p,x+s*(w/2-.039),(y+top)/2,-.076,.079,top-y,.166,trim)
  box(p,x+s*(w/2-.088),(y+top)/2,-.099,.019,top-y-.019,.052,0xbabdb6)
 }
 for(const [v,h] of [[y+.076,.062],[rail,.09],[top-.043,.083]])
  box(p,x,v,-.087,w-.085,h,.114,trim)
 for(let i=1;i<n;i++)box(p,left+opening*i/n,(rail+top)*.5,-.111,.023,top-rail,.035,trim)
 box(p,x,bar,-.111,opening,.024,.038,trim)
 box(p,x,y+.022,-.043,w+.055,.062,.327,simmonsStone,'cement')
 box(p,x,y-.016,.061,w+.024,.017,.049,0x857461)
}
{
 const pitch=.098,b=229.821
 // Fit a common plane to the banks, joining the copper at the high
 // exit. X in the observations is horizontal, not along the wall.
 const at=x=>b+(x-b)*Math.hypot(1,pitch)
 const a=at(212.714),m=(a+b)/2,w=b-a
 const p=group(-b,0,0,0,group(b,1.2,317.713,-Math.atan(pitch),euston))
 // The basement sills step down slightly in the middle pair.
 const cement=(l,r,y,k,c=0xab9a86)=>box(p,(l+r)/2,(y+k)/2,-.158,r-l,k-y,.316,c,'cement')
 let prev=a
 for(const [l,r,y,h,rail,bar,n,d] of [
  [213.713,215.018,2.535,3.909,3.175,3.493,4,0],
  [215.393,216.748,2.535,3.909,3.163,3.489,4,0],
  [219.422,220.403,2.506,3.892,3.132,3.447,3,0],
  [220.91,221.875,2.516,3.892,3.132,3.441,3,0],
  [225.86,226.674,2.571,3.822,3.118,3.417,3,.123],
  [227.243,228.02,2.578,3.822,3.111,3.416,3,.132]
 ]){
  const u=at(l),v=at(r)
  cement(prev,u,1.392,4.146)
  cement(u,v,1.392,y)
  cement(u,v,h,4.146)
  simmonsCellar(p,u,v,y,h,rail,bar,n,d)
  prev=v
 }
 cement(prev,b,1.392,4.146)
 for(const x of [216.823,223.614]){
  const u=at(x)
  box(p,u,3.239,.014,.061,1.574,.058,0x988a78)
  box(p,u,4.055,.101,.149,.136,.098,0xb7b4a9)
  box(p,u,4.08,.156,.077,.034,.022,0x9c9a93)
 }
 const tap=at(228.91)
 box(p,tap,3.297,.009,.106,.116,.031,0x726351)
 beam(p,[tap,3.302,.021],[tap,3.302,.136],.022,0x957651)
 beam(p,[tap,3.307,.135],[tap,3.251,.142],.019,0x705b40)
 post(p,tap,3.334,.084,.011,.067,0x9b8758)
 box(p,tap,3.367,.085,.076,.016,.027,0x645539)
 // The four lights in each group are joined in pairs on either
 // side of a wider centre post. Two stacked four-pane lights sit
 // above a single undivided lower light.
 prev=a
 for(const [i,[l,r,y,k,first,second,posts]] of [
  [213.78,216.767,5.325,9.491,6.787,8.128,[214.49,215.243,216.049]],
  [219.473,222.561,5.333,9.484,6.786,8.119,[220.227,220.991,221.799]],
  [225.293,228.124,5.213,9.386,6.719,8.062,[225.972,226.704,227.47]]
 ].entries()){
  const u=at(l),v=at(r),x=(u+v)*.5,width=v-u
  simmonsWall(p,prev,u,4.146,12.489,[])
  simmonsWall(p,u,v,4.146,y,[])
  simmonsWall(p,u,v,k,12.489,[])
  prev=v
  if(i===2){
   // Short panel of lighter replacement brick below the last group.
   box(p,x,4.686,.009,width+.03,.799,.024,0xb4745b,'faceBrick')
   for(const end of [u,v])box(p,end,4.686,.026,.019,.811,.013,0x734334)
  }
  box(p,x,y-.059,-.033,width+.093,.118,.284,simmonsStone,'cement')
  box(p,x,y-.124,.072,width+.053,.018,.059,0x806f5c)
  const bars=[u,...posts.map(at),v]
  box(p,x,(y+k)*.5,-.227,width,k-y,.064,0x261f1d)
  for(let j=0;j<4;j++){
   const left=bars[j],right=bars[j+1],centre=(left+right)*.5,d=right-left
   for(const [h,t] of [[y,first],[first,second],[second,k]]){
    part(p,plane,centre,(h+t)*.5,-.157,d-.031,t-h-.017,1,
     h===y?[0x10151e,0x111923,0x1f262a][i]:0x16202a,'displayGlass')
    if(h===y)continue
    const light=(left+right)*.5+(j===1?-.045:j===2?.043:0)
    box(p,light,(h+t)*.5,-.124,.031,t-h,.041,simmonsTrim)
    box(p,centre,(h+t)*.5,-.122,d,.036,.044,simmonsTrim)
   }
   if(i===2&&j%2===1){
    box(p,centre,5.966,-.145,d-.073,1.289,.009,0x696356)
    box(p,centre,5.314,-.139,d-.067,.019,.014,0x878375)
   }
  }
  for(const [j,t] of bars.entries()){
   const span=[.105,.113,.298,.121,.11][j]
   const pos=t+(j===0?span*.5:j===4?-span*.5:0)
   box(p,pos,(y+k)*.5,-.062,span,k-y,.162,simmonsTrim)
   if(j===2)for(const s of [-1,1])
    box(p,pos+s*.126,(y+k)*.5,.023,.026,k-y-.026,.022,0xcccac3)
  }
  for(const [h,d] of [[y+.058,.114],[first,.124],[second,.125],[k-.052,.104]]){
   box(p,x,h,-.078,width-.064,d,.129,simmonsTrim)
   box(p,x,h-d*.5,-.073,width-.114,.017,.093,0x9b9b92)
  }
  if(i===2){
   // Narrow, curved white streak visible in all three views of the
   // first pane. Its source inside the room cannot be distinguished.
   const pt=(u,y)=>[at(u),y,-.139]
   face(p,[pt(225.444,6.424),pt(225.595,6.09),pt(225.74,5.655),pt(225.678,6.045)],0xc7c5ab)
   face(p,[pt(225.448,6.385),pt(225.477,6.036),pt(225.519,5.994),pt(225.501,6.223)],0x9c9982)
  }
  // Flat brick arch fanning out above the frame.
  const corner=(t,f)=>[x+t*(width*.5+.018+f*.164),k+.038+f*.303,.021]
  const n=37
  box(p,x,k+.19,.007,width+.041,.298,.014,0xbe9a7c)
  for(let j=0;j<n;j++){
   const l=2*(j+.054)/n-1,r=2*(j+.946)/n-1
   face(p,[corner(l,0),corner(r,0),corner(r,1),corner(l,1)],j%3===0?0x934b38:0x9c5941)
  }
  box(p,x,k+.021,.011,width+.062,.031,.061,0x67503e)
 }
 simmonsWall(p,prev,b,4.146,12.489,[])
 simmonsBand(p,a,b,4.086,.314,.162)
 simmonsBand(p,a,b,10.289,.269,.138)
 box(p,m,12.517,-.093,w,.223,.402,0xd4d3c7)
 box(p,m,12.616,.106,w,.067,.077,0xeceae0)
 box(p,m,12.422,.051,w,.032,.154,0xaaa69b)
 // Continue the plane of the roof over the hall. The ridge and
 // the far slope are hidden from most of the street.
 simmonsRoof(p,a,b,true)
 // A short raised edge interrupts the skyline through the branches.
 // Only its profile is visible from Grafton. Assume it sits at the
 // ridge and follow the tilt of the shingles towards the eave.
 const cap=226.36
 for(const z of [-7.498,-7.236])face(p,[[cap-.557,14.606,z],[cap+.557,14.606,z],
  [cap+.499,14.824,z],[cap-.499,14.824,z]],0x77756a)
 for(const s of [-1,1])face(p,[[cap+s*.557,14.606,-7.498],[cap+s*.557,14.606,-7.236],
  [cap+s*.499,14.824,-7.236],[cap+s*.499,14.824,-7.498]],0x6b695f)
 box(p,cap,14.82,-7.367,1.013,.028,.275,0x827e72,'roof')
 box(p,m,8.761,-.611,w,7.018,.669,simmonsBrick,'faceBrick')
 recordParcel(p,m,-.176,w,.362)
 walkLot(p,a,b,0,5.64)
 walkLot(euston,212.714,229.96,317.692,335.311)
}
