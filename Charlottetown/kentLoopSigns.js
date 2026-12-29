// Street View source: Kent three-way stop (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=w6boS6XZhi4bjk7k9bBu8A&heading=174&pitch=-6&fov=93.0
// Eastbound traffic sees paired stops on Kent. The red discs are on the
// reverse of the same panels. The arrows and street blades are offset.
{
 const p=euston,black=0x343031
 function arrow(q,y,dir){
  box(q,0,y,0,.987,.308,.038,black)
  sign(q,0,y,.026,.948,.267,'#232329',(g,t)=>{
   g.fillStyle='#ebe9e0'
   g.beginPath()
   for(let [x,h] of [[.039,.043],[.656,.043],[.656,.009],[.918,.134],[.656,.26],[.656,.224],[.039,.224]])
    g.lineTo(dir?x:.948-x,h)
   g.fill()
   t('ONE WAY',dir?.37:.582,.134,.109,.554,'#232329')
  })
 }
 function blade(q,x,y,a,s){
  const b=group(0,y,0,a,q)
  box(b,x,0,0,1.096,.206,.043,black)
  for(let r of [0,pi])decal(b,x,0,.027*Math.cos(r),1.061,.181,s,'#342d2e','#f3ede0',r)
 }
 // On the southeast post there are two name blades above the arrow.
 // RUE and ST flank the name. Both faces have the crest near the post.
 function streetBlade(q,rot,name,width){
  const b=group(0,3.283,0,rot,q)
  const edge=t=>.049+.061*(1-t)**2+.013*Math.cos(2*pi*t)
  const x=t=>.037+(width-.037)*t
  const backing=0x2a2527
  box(b,x(.5),-.02,0,width-.037,.124,.027,backing)
  for(let j=0;j<9;j++){
   const u=x(j/9),w=x((j+1)/9),h=edge(j/9),k=edge((j+1)/9)
   for(let z of [-.013,.013]){
    const a=[[u,.036,z],[w,.036,z],[w,k,z],[u,h,z]]
    face(b,z>0?a:a.reverse(),backing)
   }
   const band=box(b,(u+w)*.5,(h+k)*.5,0,Math.hypot(w-u,k-h)+.002,.021,.036,0x9d343a)
   band.rotation.z=Math.atan2(k-h,w-u)
  }
  box(b,.225,-.091,0,.401,.019,.035,iron)
  post(b,.166,.043,0,.104,.049,backing).rotation.x=pi/2
  for(let side of [-1,1]){
   const rot=side===1?0:pi
   sign(b,.166,.043,side*.026,.198,.198,'rgba(0,0,0,0)',g=>{
    g.strokeStyle='#e4dfd5';g.lineWidth=.005
    for(let r of [.093,.071]){
     g.beginPath();g.arc(.099,.099,r,0,2*pi);g.stroke()
    }
    g.fillStyle='#e7e7dc'
    for(let j=0;j<3;j++)g.fillRect(.073+.016*j,.067+j*.007,.013,.042-.008*j)
    g.beginPath();g.moveTo(.045,.119);g.quadraticCurveTo(.081,.146,.149,.105);g.stroke()
   },rot)
   const w=width-.295
   sign(b,.274+w/2,-.021,side*.014,w,.113,'#2a2527',(g,t)=>{
    const text=(s,u,h,max)=>{
     g.fillStyle='#f4eadb';g.font='bold '+h+'px Georgia, serif'
     g.textAlign='center';g.textBaseline='alphabetic'
     g.fillText(s,u,.093,max)
    }
    text('RUE',.043,.041,.084)
    text(name,w*.514,.094,w-.165)
    text('ST',w-.027,.04,.055)
   },rot)
  }
 }
 function southeast(q){
  const lower=group(0,2.358,.047,0,q)
  for(const [radius,z,c] of [[.371,-.008,0xaeada6],[.366,.003,white],[.352,.012,0xbe201d]])
   part(lower,new T.CylinderGeometry(radius,radius,.009,8,1,false,pi/8),0,0,z,1,1,1,c).rotation.x=pi/2
  sign(lower,0,0,.019,.569,.281,'#be201d',g=>{
   g.fillStyle='#f9f6ef';g.font='bold .312px Arial'
   g.textAlign='center';g.textBaseline='middle';g.fillText('STOP',.284,.152,.529)
  })
  for(let y of [-.293,.293])post(lower,0,y,.021,.009,.011,0xaaa9a7).rotation.x=pi/2
  box(q,0,1.893,.038,.33,.319,.019,0x888683)
  sign(q,0,1.893,.049,.329,.316,'#e4dfd5',(g,t)=>{
   t('ALL WAYS',.165,.084,.062,.269,'#9b3739')
   g.fillStyle='#a3403e';g.fillRect(.043,.151,.243,.007)
   t('TOUS SENS',.165,.229,.059,.266,'#9b3739')
  })
  for(let h of [1.753,2.032])post(q,0,h,.05,.009,.012,0x74716e).rotation.x=pi/2
  box(q,0,2.839,0,.963,.346,.076,0x999997)
  for(let side of [-1,1]){
   sign(q,0,2.839,.04*side,.97,.351,'#e6e5dd',(g,t)=>{
    g.fillStyle='#1c1c20';g.beginPath();g.roundRect(.009,.01,.952,.331,.028);g.fill()
    g.fillStyle='#f9f9f3'
    g.beginPath()
    for(let [x,y] of [[.078,.09],[.691,.09],[.691,.036],[.899,.176],[.691,.315],[.691,.255],[.078,.255]])
     g.lineTo(side>0?x:.97-x,y)
    g.closePath();g.fill()
   },side===1?0:pi)
   for(let h of [2.694,2.98])post(q,0,h,.042*side,.009,.014,0x8d8d88).rotation.x=pi/2
  }
  streetBlade(q,pi/2,'WEYMOUTH',.835)
  streetBlade(q,-.034,'KENT',.826)
  for(let y of [.853,.946,2.617,3.104,3.306,3.443])post(q,0,y,0,.039,.026,y<1?0xa59881:0x2b2a2c)
 }

 for(let [x,z,h,rot,disc] of [[149.44,237.02,2.617,pi,false],[144.412,240.261,2.238,-pi/2,true],
 [144.87,252.046,2.575,-pi/2,true],[160.831,259.892,2.358,0,false]]){
  const q=group(x,0,z,rot,p)
  const tall=z>257
  const top=h+(tall?1.093:.255)
  post(q,0,top*.5,0,.033,top,black)
  if(tall){
   southeast(q)
   recordParcel(q,0,0,.075,.075,false,2)
   continue
  }
  cornerStop(group(0,h-2.03,.06,0,q),0,0,0,true)
  box(q,0,h-.573,.04,.342,.386,.024,0x827e75)
  sign(q,0,h-.573,.059,.326,.37,'#eee8df',(g,t)=>{
   for(let [i,s] of ['3','WAY','STOP'].entries())t(s,.163,.074+i*.114,.098,.291,'#9d2724')
  })
  if(disc){
   box(q,0,h,-.043,.786,.788,.038,iron)
   box(q,0,h,-.067,.756,.761,.022,white)
   post(q,0,h,-.09,.359,.026,0xb82726).rotation.x=pi/2
   box(q,0,h,-.112,.644,.103,.018,white)
  }
  recordParcel(q,0,0,.075,.075,false,2)
 }
 const blades=group(144.604,0,239.698,0,p)
 post(blades,0,1.68,0,.029,3.357,black)
 arrow(blades,2.673,true)
 arrow(group(0,0,-.044,pi,blades),2.673,false)
 blade(blades,-.486,3.242,0,'KENT')
 blade(blades,-.498,3.444,pi/2,'WEYMOUTH')
 recordParcel(blades,0,0,.074,.074,false,2)
 const save=seed
 seed=156271
 // The corner post leans in two directions. The notice and steel
 // guards follow the taper. A single long cylinder also registered
 // an automatic collision halfway along the lean, over the gutter.
 const foot=[161.081,.019,258.92],crown=[160.951,6.863,258.108]
 function at(y,u=0,v=0){
  const f=y/crown[1]
  return [foot[0]+(crown[0]-foot[0])*f+u,y,foot[2]+(crown[2]-foot[2])*f+v]
 }
 for(const [l,h,c] of [[.012,.87,0x6f6056],[.87,3.04,0x806e5d],[3.04,4.68,0x817568],[4.68,6.863,0x918276]]){
  const a=v(...at(l)),b=v(...at(h)),d=b.clone().sub(a)
  const shaft=part(p,new T.CylinderGeometry(.148-.006*h,.148-.006*l,d.length()+.012,16,3),...a.lerp(b,.5).toArray(),1,1,1,c,'barkpole')
  shaft.quaternion.setFromUnitVectors(v(0,1,0),d.normalize())
 }
 recordParcel(p,161.066,258.828,.309,.389,false,2)
 recordParcel(p,161.066,258.828,.216,.453,false,2)
 for(let j=0;j<8;j++){
  const k=pi*(j/4+.203),r=j<3?.015:.022
  beam(p,at(.036,.148*Math.cos(k),.145*Math.sin(k)),at(j<3?2.617:5.123,.122*Math.cos(k),.12*Math.sin(k)),r,j<4?0x695744:0x4e4946)
 }
 for(let j=0;j<3;j++){
  const x=.129+j*.018,z=(j-1)*.066
  beam(p,at(.169,x,z),at(3.711,x-.026,z),.031,0x999990)
  beam(p,at(3.711,x-.026,z),at(4.837,x-.042,z-.031),.03,0x6a6157)
 }
 for(let h of [.513,1.312,2.518,3.071,4.342])post(p,...at(h),.172,.033,h>3?0x575350:0x8a8981)
 const doc=group(...at(1.71,-.15,-.067),-1.816,p)
 doc.rotation.x=.078
 box(doc,0,0,0,.216,.444,.015,0xd6d4c7)
 // Printing is unreadable from the road. Keep the pale blue fields.
 box(doc,0,.134,.009,.187,.119,.003,0x9faeb3)
 for(let j=0;j<5;j++)box(doc,-.011,.034-j*.032,.009,.158,.011,.003,0x8f9999)
 box(doc,.029,-.169,.009,.105,.032,.003,0x879ca3)

 box(doc,.069,.138,.011,.039,.08,.002,0x306294)
 box(doc,.063,-.129,.012,.062,.04,.002,0x43669e)
 // The loose second sheet folds out from the left staple.
 const fold=group(-.051,-.216,.008,.14,doc)
 face(fold,[[0,0,0],[.03,-.152,.047],[.067,-.158,.066],[.027,-.018,.008]],0xd0d1d8)
 face(fold,[[.03,-.152,.047],[.088,-.292,.045],[.156,-.242,.057],[.067,-.158,.066]],0xbba545)
 face(fold,[[.088,-.292,.045],[.061,-.436,.039],[.171,-.338,.073],[.156,-.242,.057]],0xd5d6d3)
 for(let j of [-1,1])post(doc,.079*j,-.203,.011,.006,.009,0x757878).rotation.x=pi/2
 for(let j=0;j<3;j++)box(fold,.094+.019*j,-.359+.019*j,.048+.008*j,.019,.018,.005,0x343439)
 beam(p,at(2.735,-.057,-.135),at(2.72,-.042,-.261),.008,iron)
 beam(p,at(3.613,-.034,-.136),at(3.609,-.028,-.257),.009,iron)
 for(let [x,z,h] of [[161.187,231.674,9.284],[180.48,241.173,9.911],[135.142,238.556,9.464]]){
  utility(p,x,z,h)
  if(x<140)continue
  const q=group(x,0,z,x<170?-pi/2:0,p)
  post(q,0,.504,0,.227,1.008,0xb5aaa0,'cement')
  box(q,0,2.118,.161,.287,.494,.047,0xbeb9b0)
  decal(q,0,2.118,.191,.275,.471,'Ⓟ','#ebe6dd','#a32926')
  beam(q,[-.071,2.186,.2],[.071,2.046,.2],.013,0xb32b28)
  post(q,-.45,.063,.152,.181,.099,black)
  for(let j=0;j<6;j++)post(q,-.45,.152+j*.113,.152,.097-.01*j,.114,j%2?0xeee4db:0xe5451c)
 }
 for(let h of [5.392,5.69,6.141,6.419]){
  serviceLine(p,[161.02,h,258.245],[161.187,h+.371,231.674],.353)
  serviceLine(p,[161.02,h,258.245],[183.389,h+.162,253.629],.261)
  serviceLine(p,[161.187,h+.371,231.674],[135.142,h+.192,238.556],.432)
  serviceLine(p,[161.187,h+.371,231.674],[180.48,h+.321,241.173],.252)
  serviceLine(p,[180.48,h+.321,241.173],[192.83,h+.626,238.7],.172)
 }
 for(let [x,z,h,r,c,g] of [[164.476,237.132,13.11,5.889,0x5e6a35,1.82],[178.148,237.732,6.742,2.14,0x586729,.741],
  [175.606,258.813,14.119,6.091,0x84762b,1.87],[147.331,230.365,8.323,2.117,0x88702f,.742]]){
  onSite(p,x,z,(a,b)=>tree(a,b,h,r,c,25,g,.419))
  recordParcel(p,x,z,h*.037*g,h*.037*g,false,2)
 }
 hydrant(p,172.29,253.301)
 recordParcel(p,172.29,253.301,.381,.332,false,2)
 for(let [x,z] of [[171.214,252.35],[172.204,252.831]]){
  post(p,x,.382,z,.071,.763,0xae3428)
  post(p,x,.772,z,.075,.147,0x3c5740)
  recordParcel(p,x,z,.145,.145,false,2)
 }
 seed=save
}
