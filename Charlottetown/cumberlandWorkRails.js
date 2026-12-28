// Street View source: CITY barricades at Cumberland (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=u9Aa9FcwwDzDigtRnHisQg&heading=92&pitch=-11.5&fov=58.37
// White folding CITY horses have a removable timber across the two
// crowns. The support centres, heights, angles and spacing change.
// These are from the capture with the diamond in its upright stand.
{
 const start=seed
 seed=186659
 function barrier(x,z,u,t,level,other,height,style=0){
  const angle=Math.atan2(z-t,u-x),len=Math.hypot(u-x,t-z)
  const mid=(level+other)/2
  const q=group((x+u)/2,mid,(z+t)/2,angle,p)
  const rail=group(0,height,0,0,q)
  rail.rotation.z=Math.atan2(other-level,len)
  const span=len+range(.476,.629)
  const white=pick([0xded8ca,0xe4dfd4,0xece9dd,0xddd8cd]),ash=0xc7c2b5
  box(rail,0,0,0,span,.126,.041,white)
  box(rail,0,.066,0,span,.009,.044,0xece6d7)
  for(let s of [-1,1]){
   const side=group(0,0,s*.022,s===1?0:pi,rail)
   sign(side,0,.001,.002,.227,.092,'rgba(0,0,0,0)',(g,t)=>t('CITY',.112,.047,.072,.211,'#524943'))
   for(let f of [-1,1]){
    const r=group(.51*f,0,0,0,side)
    if(style===2){
     face(r,[[-.123,-.036,.001],[.013,-.036,.001],[.119,.041,.001],[-.019,.041,.001]],0xb5543e)
    }else{
     box(r,0,.004,0,.289,.058,.003,0xb93532)
     box(r,.224*f,.004,0,.136,.058,.003,0xf2eee4)
    }
    for(let j=0;j<12;j++){
     const x=range(-.393,.393)+f*.641
     box(side,x,range(-.048,.047),.003,range(.005,.042),range(.002,.007),.003,pick([0xbbae9d,0x999086,0xd0c5aa]))
    }
   }
  }
  for(let s of [-1,1]){
   const end=group(s*len*.5,(s===1?other:level)-mid,0,-s*pi*.5,q)
   const w=.215,postTop=height+.055
   for(let f of [-1,1]){
    const leg=group(f*(w+.035)*.5,postTop*.5,0,0,end)
    leg.rotation.z=Math.atan2(f*(w-.035),postTop)
    box(leg,0,0,0,.054,Math.hypot(postTop,w-.035),.075,white)
    box(leg,0,-postTop*.5,.001,.062,.033,.078,ash)
    post(end,.049*f,height-.023,-.042,.013,.096,0x8c8781).rotation.x=pi/2
    box(end,.055*f,height-.019,.001,.021,.161,.084,0xd1cdc5)
   }
   for(let y of style===1?[.181,.482]:[.238]){
    const w=y>.26?.204:.328
    box(end,0,y,.047,w,.098,.022,white)
    if(s===1&&style===0)continue
    sign(end,0,y,.061,.178,.087,'rgba(0,0,0,0)',(g,t)=>t('CITY',.089,.045,.067,.158,'#524b48'))
   }
   for(let l of [-1,1])patch(end,l*.205,0,.219,.189,0xffffff,'shade',.007)
   beam(end,[-.156,.261,-.038],[.156,.261,-.038],.009,0x95908c)
  }
  recordParcel(q,0,0,span,.427,false,1)
 }
 for(let [x,z,u,t,h,style] of [
  [313.657,116.579,313.586,114.917,.652,1],
  [313.529,113.056,313.484,111.506,.678,1],
  [313.259,108.879,313.169,107.184,.664,1],
  [313.38,104.687,313.246,103.08,.663,1],
  [313.086,100.728,313.194,99.139,.636,0]
 ])barrier(x,z,u,t,edgeLevel(x,z),edgeLevel(u,t),h,style)
 for(let [x,z,u,t] of [[316.582,104.772,316.56,103.224],[316.546,98.374,316.467,96.811]]){
  barrier(x,z,u,t,grassLevel(x,z),grassLevel(u,t),.634,2)
 }
 barrier(314.717,117.834,316.285,117.935,.038,.049,.634,1)
 barrier(317.415,117.675,317.615,115.958,.049,.185,.62,2)
 seed=start
}
