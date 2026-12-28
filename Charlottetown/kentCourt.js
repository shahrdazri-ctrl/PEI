// Street View source: Holland College pedestrian mall (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=lhKy8q9p0mlKd9aFH4RgQQ&heading=94&pitch=5&fov=74.91
// Four groups above the brown door turn into a single tall bay on
// the lane. The front and side share the surveyed brick corner. Only
// the visible faces extend to the far end of the return.
{
 const p=group(312.154,1.2,298.428,-.029,euston)
 const brick=0x8d554b,stone=0xefe5d6,al=0xb8b5ad,seal=0x494446
 // Hold the measured mall corner. The Grafton sight lines fix the
 // other end of the side wall independently from the front windows.
 const wall=group(0,0,0,.0174,p)
 const side=group(0,0,0,-pi/2,wall),front=group(0,0,0,pi,p)
 const width=30.689,depth=51.123
 box(p,width/2,3.946,1.795,width,12.816,3.59,brick,'faceBrick')
 box(wall,.169,3.946,depth/2,.338,12.816,depth,brick,'faceBrick')
 recordParcel(wall,.169,depth/2,.338,depth)
 function belt(q,u,n){
  box(q,u,.015,-.029,n,3.672,.053,0x7b443d,'faceBrick')
  box(q,u,-1.615,-.029,n,2.064,.081,0x82493f,'faceBrick')
  for(let [y,h,d,col] of [[1.608,.327,.127,stone],[8.894,.202,.113,stone],
   [9.35,.742,.164,0xece2d5],[9.757,.117,.243,0xc1af9c],[9.926,.246,.364,stone],
   [10.136,.168,.453,0xbba994],[10.267,.134,.63,stone],[10.387,.121,.568,0x827e75]]){
   box(q,u,y,.003,n+d*.59,h,d,col,'cement')
  }
  const count=Math.ceil(n/1.49)
  for(let i=1;i<count;i++){
   const a=u+n*(i/count-.5)
   box(q,a,9.357,.088,.011,.712,.015,0xab9e90)
   box(q,a,1.608,.071,.009,.321,.013,0xb4a698)
  }
 }
 belt(front,-width/2,width)
 belt(side,depth/2,depth)
 function bay(q,x,w,n){
  const frame=group(x,0,0,0,q)
  // The upper light has a shallow divided transom. The lower
  // sashes reflect the plaza trees above the pale spandrels.
  for(let [base,top] of [[1.769,3.433],[5.232,6.949]]){
   const h=top-base,y=(top+base)/2
   box(frame,0,y,.019,w,h,.067,0xc5b7a4)
   for(let i=0;i<n;i++){
    const u=((i+.5)/n-.5)*w
    box(frame,u,y,.061,w/n-.068,h-.118,.046,0xe6dacc)
    box(frame,u,y,.086,w/n-.141,h-.202,.019,i===1?0xe4d7c6:0xeee2d3)
   }
   box(frame,0,top-.019,.071,w+.052,.072,.152,0xd2c4b1,'cement')
  }
  for(let [lo,hi] of [[3.444,5.239],[6.963,8.779]]){
   const h=hi-lo,y=(lo+hi)/2
   box(frame,0,y,.039,w,h,.081,seal)
   for(let i=0;i<n;i++){
    const u=((i+.5)/n-.5)*w
    part(frame,plane,u,y,.084,w/n-.025,h-.062,1,lo>6?0x445263:0x29343c,'glass')
    part(frame,plane,u,y,.093,w/n-.038,h-.064,1,lo>6?0x525863:0x46515c,'displayGlass')
    for(let j of [-1,1])box(frame,u+j*w/n/6,hi-.452,.102,.021,.836,.026,al)
    if(lo<6)box(frame,u,hi-.448,.109,.022,.823,.027,al)
   }
   for(let i=0;i<=n;i++)box(frame,(i/n-.5)*w,y,.117,.052,h,.062,al)
   for(let t of [lo+.017,hi-.898,hi-.017])box(frame,0,t,.118,w,.046,.057,al)
  }
 }
 for(let [x,w,n] of [[3.303,2.813,3],[11.084,1.894,2],[15.804,1.916,2],[22.424,2.715,3]])
  bay(front,-x,w,n)
 bay(side,3.102,2.831,3)
 const door=group(-2.298,0,.014,0,front)
 box(door,0,.282,.017,1.126,2.406,.138,0x512e25)
 box(door,0,.286,.097,.961,2.302,.05,0x69382e,'sheet')
 box(door,0,-.844,.14,1.145,.074,.259,0xb6ab9b,'cement')
 box(door,-.368,.118,.134,.106,.264,.043,0x514442)
 post(door,-.368,.142,.186,.045,.071,0xa59780).rotation.x=pi/2
 box(door,-.328,.078,.197,.186,.034,.048,al)
 for(let x of [-.566,.566])box(door,x,.286,.076,.059,2.459,.128,0x663429)
 box(front,-.873,4.081,.096,.125,.107,.169,al)
 for(let [q,x,y] of [[front,-7.33,4.67],[front,-18.875,4.588],[front,-26.071,4.52],
  [side,5.902,5.124],[side,17.606,5.081],[side,30.789,5.052],[side,44.75,5.023]]){
  box(q,x,y,.106,.25,.314,.188,0x665b52)
  box(q,x,y-.015,.218,.184,.219,.065,0xe4d8c1,'lamp')
  box(q,x,y+.134,.208,.277,.041,.16,0x847164)
  luminaire(q,x,y-.092,.336)
 }
 // The narrow dark openings on the lane are visible through the
 // branches. Their jambs are unresolved below the horizontal band.
 for(let x of [8.96,14.772]){
  box(side,x,.269,.026,1.307,2.385,.062,0x482e2c)
  box(side,x,.246,.061,1.143,2.31,.044,0x50352e,'sheet')
  box(side,x,-.875,.087,1.308,.072,.228,0xa18f7f,'cement')
 }
 box(side,2.023,1.002,.076,.819,.669,.143,0xd6c5af)
 for(let j of [-1,0,1])for(let k of [-1,1])
  box(side,2.023+.197*k,1.002+.185*j,.154,.338,.147,.045,0x433b35)
 box(side,3.569,.675,.136,.614,.996,.278,0xb7afa4,'sheet')
 for(let x of [11.52,22.03,31.63,39.7])box(side,x,.058,.045,.438,.622,.087,stone)
}
