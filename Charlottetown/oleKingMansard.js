// Street View source: Three attic dormers (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=f-4HlPb45lC4fOjxPJuT0g&heading=351&pitch=21&fov=67.42
// The three dormers belong to the same steep roof. The centre one
// is hidden by glare in the frontal view. From the corners all three
// heads and the little return along the east side are visible.
{
 const p=euston,save=seed
 seed=386653
 const o=group(123.413,0,180.067,0,p),cream=0xdad1bc,trim=0xf6f3e9
 const w=11.439,d=12.928,trimShade=0xd4cbbd
 walls(o,w,d,8.284,cream,1.082)
 box(o,0,.673,.018,w,.771,.061,0x8e6e59,'redBlock')
 box(o,0,1.187,.067,w+.116,.228,.132,trim)
 box(o,0,1.302,.132,w+.141,.057,.161,0xd2cbc2)
 for(let s of [-1,1]){
  box(o,s*5.649,4.676,.053,.218,6.963,.15,trim)
  box(o,s*5.722,.693,-d*.5,.037,.774,d,0x866755,'redBlock')
  const side=group(s*5.717,0,-d*.5,s*pi*.5,o)
  box(side,0,1.156,.035,d,.154,.064,0xa49687)
  box(side,0,8.272,.061,d+.201,.221,.237,trim)
  drain(side,s<0?-6.241:6.22,8.354)
 }
 // A projecting cornice, scrolls and spaced dentils continue behind the porch.
 for(let [y,h,z,b,c] of [[7.988,.083,.129,.162,trim],[8.113,.083,.159,.22,trimShade],
  [8.246,.209,.164,.272,trim],[8.363,.081,.252,.266,0xe8e4dd],[8.417,.048,.361,.133,trim]]){
  box(o,0,y,z,w+.429,h,b,c)
 }
 for(let j=-14;j<15;j++){
  let x=.398*j
  box(o,x,8.104,.199,.111,.225,.221,trim)
  box(o,x,8.032,.18,.101,.103,.211,0xe4ddcb).rotation.x=-.527
 }
 const base=8.412,top=11.973,x0=5.977,x1=4.931,z0=.412,z1=-1.051,slate=0x908d87
 // The narrow strips on either side of each window stop at the cheeks.
 // No roof surface crosses the glass or its trim.
 const zAt=y=>z0+(z1-z0)*(y-base)/(top-base)
 const point=(x,y)=>[x,y,zAt(y)]
 const fill=(a,b,c,e,l=base,r=top)=>face(o,[point(a,l),point(b,l),point(e,r),point(c,r)],slate,'roof')
 const dormers=[[-3.582,1.328,11.532,10.729],[-.035,1.341,11.555,10.734],[3.543,1.328,11.481,10.708]]
 let west=-x0,cap=-x1
 for(let [x,width,tip,h] of dormers){
  const low=8.827,front=.295,a=x-width*.5,b=x+width*.5
  fill(west,a,cap,a)
  fill(a,b,a,b,base,low)
  fill(a,b,a,b,h,top)
  west=cap=b
  const f=group(x,0,front,0,o)
  const dim=width*.5
  box(f,0,(h+low)*.5,-.056,width,h-low,.112,trim)
  face(f,[[-dim,h,0],[dim,h,0],[0,tip,0]],0xd8d2c5,'side')
  for(let s of [-1,1]){
   let rake=group(s*dim*.5,(h+tip)*.5,0,0,f)
   rake.rotation.z=-s*Math.atan2(tip-h,dim)
   let depth=front-zAt(tip)+.22
   const length=Math.hypot(dim,tip-h)
   box(rake,0,0,.118-depth*.5,length+.223,.109,depth,slate,'roof')
   box(rake,0,-.013,.148,length+.249,.154,.14,trim)
   box(rake,0,.067,.183,length+.246,.034,.091,0xfbf8ef)
   box(f,s*dim,(h+low)*.5,.01,.104,h-low+.066,.137,trim)
   face(o,[[x+s*dim,low,front],[x+s*dim,low,zAt(low)],[x+s*dim,h,zAt(h)],[x+s*dim,h,front]],0xc9c3b4,'side')
  }
  box(f,0,9.739,.018,.984,1.661,.086,0xa6a9a3)
  box(f,0,9.74,.056,.891,1.528,.057,0x53626c,'glass')
  box(f,0,9.727,.101,.914,.057,.043,trim)
  box(f,0,8.915,.085,1.163,.092,.19,trim)
  box(f,0,10.57,.052,1.176,.083,.121,trim)
  for(let i=0;i<4;i++)box(f,0,10.756+i*.12,.031,1.051-.193*i,.032,.042,0xede8df)
 }
 fill(west,x0,cap,x1)
 for(let s of [-1,1]){
  face(o,[[s*x0,base,z0],[s*x0,base,-d-z0],[s*x1,top,-d-z1],[s*x1,top,z1]],slate,'roof')
  box(o,s*x1,top,-d*.5,.109,.212,d+2*z1,trimShade)
 }
 face(o,[[-x0,base,-d-z0],[x0,base,-d-z0],[x1,top,-d-z1],[-x1,top,-d-z1]],slate,'roof')
 box(o,0,top-.049,-d*.5,2*x1,.142,d+2*z1,0x8a8988,'roof')
 box(o,0,top,z1,2*x1+.127,.177,.162,trim)
 box(o,0,top+.108,z1,2*x1+.162,.067,.184,trimShade)
 function pair(x,y,w,h){
  const upper=y>5
  box(o,x,y,.069,w+.199,h+.218,.155,trim)
  box(o,x,y,.145,w+.027,h+.051,.043,0xbab8ac)
  for(let s of [-1,1]){
   const u=x+s*w*.25
   box(o,u,y,.172,w*.5-.049,h-.05,.026,upper?0x60717b:0x434849,'glass')
   box(o,u,y+h*.101,.191,w*.5-.037,.082,.042,trim)
   let n=upper?(s===1?4:6):(x<0?2:s===-1?7:1)
   for(let i=0;i<n;i++)box(o,u,y+h*.468-.046*i,.196,w*.5-.074,.043,.018,upper?0xb5b1a1:0xd4d3bf).rotation.x=-.273
   if(x<0&&s>0&&!upper)box(o,u,y-h*.436,.205,w*.5-.102,.137,.026,0xbab7a8)
  }
  box(o,x,y,.21,.116,h+.076,.069,trim)
  box(o,x,y+h*.5+.104,.133,w+.292,.094,.201,trim)
  box(o,x,y-h*.5-.092,.161,w+.237,.081,.224,trim)
  for(let s of [-1,1])box(o,x+s*w*.327,y-h*.5-.203,.118,.097,.169,.166,0xddd7ca)
 }
 pair(-3.675,6.477,1.779,1.974)
 pair(3.6,6.562,1.862,2.013)
 pair(-3.683,3.069,1.831,1.899)
 pair(3.578,3.079,1.865,1.907)
 seed=save
}
