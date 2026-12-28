// Street View source: Holland College bicycle rack (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=gaF74KWUsjM4V8kPWWZ1kw&heading=137&pitch=-23&fov=100
// Sills stay level with each other. The walks, flower beds and ramp
// posts follow the street profile. Leave the pedestrian opening clear.
{
 const p=euston,save=seed
 seed=209516
 const rail=0x302e31
 function path(x,z,w,len,n,m=1){
  for(let i=0;i<n;i++)for(let j=0;j<m;j++){
   patch(p,x+w*((j+.5)/m-.5),z+(i+.5)*len/n,w/m-.012,len/n-.012,
    pick([0xc1b2a2,0xccc1b2,0xcfbda9]),'cement',.091)
  }
 }
 path(266.786,258.598,4.833,8.85,6,2)
 path(204.032,258.189,2.724,10.103,7)
 path(209.67,258.246,1.147,4.541,4)
 path(210.531,262.779,3.84,2.12,2,2)
 for(let i=0;i<9;i++)patch(p,291.556+i*1.478,280.131,1.466,1.747,0xc7b5a7,'cement',.064)
 function railRun(x,z,u,t,h,n,low){
  const at=(i,y)=>{
   const xx=x+(u-x)*i/n
   const lift=xx>275&&xx<291&&z>263&&z<265?.449*Math.max(0,(xx-277)/13):0
   return [xx,y+lift*y/h,z+(t-z)*i/n]
  }
  for(let j=0;j<=n;j++){
   beam(p,at(j,.033),at(j,h),.027,rail)
   if(j===n)continue
   for(let y of [h,h*.53])beam(p,at(j,y),at(j+1,y),.026,rail)
   if(low)for(let k=1;k<9;k++)beam(p,at(j+k/9,.059),at(j+k/9,h-.019),.011,rail)
  }
 }
 for(let s of [-1,1]){
  railRun(204.036+1.147*s,261.32,204.036+1.147*s,268.063,.968,4,false)
  for(let [cx,w,z,len] of [[204.03,1.488,258.312,3.506],[266.78,2.57,258.624,6.12]]){
   const x=cx+s*(w+.422)
   patch(p,x,z+len/2,.818,len,0x584033,'plain',.034)
   gardenFringe(p,[x,z],[x,z+len],.364,.33,233,[0x818147,0x74713a,0x716332])
   for(let j=0;j<10;j++)clippedShrub(p,x+range(-.18,.18),.021,z+(j+.5)*len/10,.542,range(.138,.384),.476,pick([0x667b37,0x7b783f,0x748348]))
  }
 }
 for(let [x,z,u,n] of [[190.96,267.64,201.16,8],[206.63,267.87,220.87,11]])railRun(x,z,u,z+.121,.923,n,true)
 for(let [x,z,u,n] of [[275.736,263.752,290.07,7],[252,271.142,261.374,4]]){
  railRun(x,z,u,z+.212,1.114,n,false)
  railRun(x,z,x,z+1.013,1.114,1,false)
  railRun(u,z+.212,u,z+1.162,1.114,1,false)
  for(let i=0;i<n;i++)box(p,x+(i+.5)*(u-x)/n,.116,z+.212*(i+.5)/n,(u-x)/n+.016,.273,.162,0x9e9386,'cement')
 }
 railRun(291.022,264.61,291.022,270.862,1.104,4,false)
 // Continuous bent tubing and individual sloping wheel slots.
 const q=group(209.923,0,263.89,.042,p)
 const bent=t=>[0,.399+.33*Math.sin(t),.327+.33*Math.cos(t)]
 for(let s of [-1,1]){
  const at=t=>[s*.927,...bent(t).slice(1)]
  for(let i=0;i<15;i++)beam(q,at((i-7.5)*pi/15),at((i-6.5)*pi/15),.027,0x999894)
  beam(q,[s*.927,.069,-.532],at(-pi/2),.027,0x999894)
  beam(q,[s*.927,.954,-.339],at(pi/2),.027,0x999894)
 }
 for(let [y,z] of [[.954,-.339],[.729,.327]])beam(q,[-.927,y,z],[.927,y,z],.024,0x999894)
 for(let i=-5;i<=5;i++)beam(q,[i*.153,.954,-.339],[i*.153,.729,.327],.014,0x96979a)
 recordParcel(q,0,0,1.917,1.019,false,2)
 onSite(p,247.155,265.19,(x,s)=>tree(x,s,3.415,.786,0x607138,19,.471))
 post(p,245.937,.413,265.39,.028,.811,iron)
 box(p,245.937,.841,265.39,.514,.049,.373,0x554c45).rotation.x=-.437
 seed=save
}
