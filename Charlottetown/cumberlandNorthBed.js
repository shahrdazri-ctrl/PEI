// Street View source: Hashem’s Grocery garden (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=u9Aa9FcwwDzDigtRnHisQg&heading=257.5&pitch=7.5&fov=95.78
// Two courses of new lumber retain a sloping bed under the Hashem's
// Grocery sign. The sparse fork next to the ramp and the low dense
// canopy beside the lane have different branch structures.
{
 const hold=seed
 seed=43118
 const top=z=>.614+.159*softstep(109.494,98.46,z)
 const line=[109.492,107.79,106.19,104.54,102.917,101.27,99.743,98.452]
 const a=z=>westWall(z)-.023
 function boards(x,z,u,t,start,end){
  const len=Math.hypot(x-u,z-t)
  const edge=group((x+u)*.5,(start+end)*.5,(t+z)*.5,Math.atan2(z-t,u-x),p)
  edge.rotation.order='YXZ'
  edge.rotation.z=Math.atan2(end-start,len)
  box(edge,0,-.43,-.003,len+.006,.111,.034,0x785a41,'wood')
  for(let j=0;j<2;j++){
   const h=-.096-.195*j
   box(edge,0,h,0,len+.003,.191,.049,pick([0xc0a586,0xccab88,0xc4a689,0xd5b794]))
   for(let s of [-1,1]){
    post(edge,s*(len/2-.029),h,.025,.006,.004,0x58493b).rotation.x=pi*.5
    for(let n=0;n<2;n++){
     box(edge,range(-.338,.338)*len,h+range(-.071,.07),.025,range(.118,.393),.003,.001,0xb0967e)
    }
    const knot=post(edge,range(-.424,.424)*len,h+range(-.051,.052),.026,.011,.003,0x98704e)
    knot.scale.z*=.543
    knot.rotation.x=pi*.5
   }
  }
 }
 for(let i=1;i<line.length;i++){
  const z=line[i-1],t=line[i],h=top(z),k=top(t)
  boards(a(z),z,a(t),t,h,k)
  box(p,a(t)-.068,k-.159,t,.076,.409,.086,0x987557)
  face(p,[[301.766,h-.038,z],[a(z),h-.017,z],[a(t),k-.018,t],[301.766,k-.035,t]],i===1?0x576e26:0xb29783,i===1?'grass':'lot')
  for(let j=0;j<42;j++){
   const s=range(t,z),x=range(301.87,a(s)-.063)
   patch(p,x,s,range(.023,.117),range(.016,.057),pick([0xc29971,0x987454,0xb38660,0x9e8068]),'lot',top(s)-.014).rotateZ(range(-1.87,1.98))
  }
 }
 boards(301.77,109.49,a(109.49)+.019,109.49,.654,.614)
 boards(a(98.452),98.452,301.766,98.452,.772,.758)
 // Close the back of the retained soil where it meets the house.
 face(p,[[301.77,.062,109.494],[301.77,.65,109.494],[301.77,.746,98.451],[301.77,.062,98.451]],0x68513f,'lot')
 // The low galvanized strip is seen edge-on below the overhanging
 // greenery. Perforations follow the entire visible length.
 const strip=group(303.674,.669,103.332,2.117,p)
 strip.rotation.x=.054
 strip.rotation.z=.006
 box(strip,0,1.831,.028,.303,.433,.018,0xbec3bb)
 sign(strip,0,1.831,.039,.294,.424,'#e3e1cf',(g,t)=>{
  g.lineWidth=.017
  g.strokeStyle='#2e6747'
  g.beginPath();g.arc(.147,.121,.092,0,2*pi);g.stroke()
  t('P',.147,.123,.18,.126,'#1b5a3c')
  t('15 min',.146,.293,.063,.238,'#252728')
  g.fillStyle='#363535'
  g.fillRect(.089,.368,.117,.01)
  for(let i=0;i<6;i++)g.fillRect(.074+i*.008,.37-i*.004,.008,.006+i*.009)
 })
 for(let y of [1.638,2.018])post(strip,0,y,.046,.008,.012,0x807e75).rotation.x=pi/2
 box(strip,0,1.142,0,.046,2.381,.019,0xb0aea5)
 for(let s of [-1,1])box(strip,s*.022,1.14,-.02,.009,2.37,.028,0x8c8c89)
 for(let j=0;j<49;j++)box(strip,0,.012+j*.047,.011,.014,.019,.002,0x686767)
 const palette=[0x34501d,0x516c31,0x5c7837,0x3f622c,0x28401d,0x344323]
 // INCLUDE cumberlandDrain
 // INCLUDE cumberlandRoses
 gardenFringe(p,[301.814,109.138],[303.4,109.167],.389,.19,238,palette,(x,z)=>top(z)-.027)
 for(let i=0;i<14;i++)hostaClump(p,range(302.231,303.123),.572,range(108.174,109.352),.173,.157,0x557326,0x7d8e35)
 const pt=(x,y,z)=>p.localToWorld(v(x,y,z))
 const mark=pt(302.082,.594,108.894)
 const wood=trunk(mark.x,mark.z)
 const stems=[
  [[302.082,.508,108.894],[302.128,1.461,109.027],[301.967,2.223,109.095],[301.986,2.922,109.16],[302.124,3.798,109.089]],
  [[302.128,1.461,109.027],[302.244,1.971,109.405],[302.272,2.649,109.612],[302.28,2.948,109.994],[302.234,3.492,110.056]],
  [[303.007,.616,101.948],[303.094,1.527,102.013],[303.112,2.462,102.172],[302.999,3.486,101.766],[302.875,4.907,101.631]],
  [[302.212,.643,98.6],[302.104,1.768,98.71],[302.358,2.948,98.837],[302.189,3.249,98.934],[302.276,3.879,98.771]]
 ]
 for(let [i,chain] of stems.entries()){
  const bare=i<2,wide=i===2
  const core=chain.map(u=>pt(...u))
  wood.woodPath(core,[.114,.085,.062,.043,.021].map(r=>r*(i===1?.581:1)),8)
  const count=wide?19:9
  for(let j=0;j<count;j++){
   const k=j/count,o=1+Math.floor(k*3),angle=2.39996*j+i*2.44
   const base=core[o].clone().lerp(core[o+1],(k*3)%1)
   const extend=(b,a,d,h)=>b.clone().add(v(Math.sin(a)*d,h,Math.cos(a)*d))
   const size=wide?1.823:bare?1.212:1.246
   const branch=extend(base,angle,size*range(.221,.59),range(.308,.682))
   const head=extend(branch,angle+.35,size*(.709-.421*k),range(.274,.746)-(wide?.228:0))
   wood.woodPath([base,branch,head],[.039*(1-.53*k),.019,.002],5)
   for(let l=0;l<(bare?4:8);l++){
    const start=branch.clone().lerp(head,range(.013,.978))
    const turn=angle+range(-1.439,1.232)
    const drop=wide&&j%4===1
    const tip=extend(start,turn,range(.189,.691),drop?range(-.497,.041):range(.088,.655))
    wood.woodPath([start,tip],[.011,.001],4)
    const c=pick(palette)
    const radius=wide?.541:.396
    if(!bare&&tip.y<2.914)tip.y+=(2.984-tip.y)*.879
    const w=bare?.138:tip.y<3.464?radius*.594:radius
    if(!bare||r()>.431)spray(tip.x,tip.y,tip.z,w,w*.758,w,c)
    if(!bare)pushFrond(tip,extend(tip,turn+.269,.214,drop?-.312:-.21),w*.871,c,1.061,2,turn)
   }
  }
 }
 // The pale blue garden tie wraps both stems above the ramp.
 for(let j=0;j<3;j++){
  const wrap=part(p,new T.TorusGeometry(.117,.005,5,21),302.113,1.369+j*.034,109.017,1,1,.91,0x4a909a)
  wrap.rotation.x=1.46+j*.174
 }
 beam(p,[302.19,1.386,109.091],[302.291,1.314,109.146],.007,0x78a7b5)
 // The arcing branches meet directly above the parking post.
 for(let i=0;i<29;i++){
  const point=pt(303.08+range(-.691,.891),range(3.624,5.294),range(99.43,102.12))
  const w=range(.502,.756)
  spray(point.x,point.y,point.z,w,w*.905,w,pick(palette))
 }
 wood.place()
 recordParcel(p,302.683,103.968,1.801,11.061,false,1)
 seed=hold
}
