// Street View source: Shingled front at 137 Upper Prince (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=y5ZZwgq9r75beLElvDTcPg&heading=252&pitch=6&fov=89.03
// The side wall steps back behind the downspout. The front roof
// and porch slope in different directions. Measurements are in
// the Upper Prince frame and the local origin is on the main facade.
{
 const p=upperPrince,save=seed
 seed=1378627
 const q=group(-159.437,0,-14.021,.031,p)
 const honey=0xdaba87,trim=0xf1e5c7,edge=0xe4cda4,tar=0x4f4845,black=0x282829
 const sash=0x272727,glass=0x445461,basement=0x96908b
 const siding=(g,x,z,w,d,h,base=.834,c=honey)=>{
  box(g,x,base*.5,z,w,base,d,basement,'cement')
  box(g,x,(base+h)*.5,z,w,h-base,d,c,'cedar')
 }
 siding(q,0,-3.733,10.007,7.466,6.295)
 siding(q,-.463,-9.371,9.074,3.833,6.299)
 for(let x of [-4.962,4.962]){
  box(q,x,3.539,.027,.118,5.494,.068,0xebd1a5,'wood')
  box(q,x,3.414,.113,.071,5.673,.057,edge)
  beam(q,[x,6.179,.107],[x,6.394,.486],.044,edge)
  beam(q,[x,.599,.109],[x,.486,.302],.039,edge)
 }
 shade(q,0,-5.834,13.59,15.001)
 for(let x of [-4.246,-1.914,.02,2.348,4.236])shade(q,x,-.069,4.309,2.611)
 // Four hips on the forward block, with a lower continuation over
 // the setback. The back roof junction is screened from the street.
 const rise=2.475,deck=6.412,ridge=deck+rise
 const a=[-1.409,ridge,-3.841],b=[1.508,ridge,-3.841]
 const corners=[[-5.595,deck,.618],[5.598,deck,.618],[5.598,deck,-7.811],[-5.595,deck,-7.811]]
 const tiles=0xb6ac9c
 function roofPanel(c0,c1,u,w){
  face(q,u===w?[c0,c1,u]:[c0,c1,u,w],tiles,'roof')
  beam(q,c1,u,.045,tar)
 }
 roofPanel(corners[0],corners[1],b,a)
 roofPanel(corners[1],corners[2],b,b)
 roofPanel(corners[2],corners[3],a,b)
 roofPanel(corners[3],corners[0],a,a)
 beam(q,a,b,.067,tar)
 const cover=group(-.463,0,-5.741,0,q)
 hip(cover,9.674,5.861,6.418,1.42,tiles)
 box(q,0,6.288,-3.596,11.169,.087,8.39,edge)
 for(let s of [-1,1]){
  const x=s*5.552
  box(q,x,6.341,-3.59,.099,.174,8.425,trim)
  box(q,x+s*.047,6.38,-3.58,.097,.103,8.443,0xdccca9)
  box(q,x,6.341,-3.594+s*4.176,.065,.061,.058,0xc9b791)
 }
 box(q,0,6.331,.569,11.189,.164,.116,edge)
 box(q,0,6.393,.619,11.208,.087,.111,trim)
 for(let x of [-5.42,-3.845,-2.255,-.636,.936,2.499,4.128,5.412]){
  box(q,x,6.303,.649,.029,.154,.042,0xc2ba9e)
 }
 const sky=group(.189,8.239,-2.466,-.001,q)
 sky.rotation.x=Math.atan2(rise,4.459)
 box(sky,0,.046,0,.974,.104,.723,0x524f4a)
 box(sky,0,.099,0,.828,.038,.585,0x677685,'glass')
 box(sky,0,.117,.273,.863,.022,.03,0x8f9290)
 for(let x of [-.441,.441])box(sky,x,.092,0,.031,.113,.66,0x383733)
 // Corbelled cap and the round cover on the flue.
 const stack=group(-5.286,0,-4.097,0,q)
 box(stack,0,5.035,0,.532,9.115,.681,0x995b46,'redBlock')
 box(stack,.055,6.389,-.47,.758,.166,.576,0xaa7259,'redBlock')
 box(stack,0,9.548,0,.597,.138,.776,0x905a46,'redBlock')
 box(stack,0,9.644,0,.636,.093,.81,0xd4c8b8,'cement')
 for(let z of [-.17,.176]){
  post(stack,0,9.769,z,.113,.168,0x535459)
  post(stack,0,9.887,z,.145,.079,0x454849)
 }
 box(q,2.52,6.317,.68,.279,.151,.119,0x797069)
 for(let s of [-1,1])post(q,2.528+s*.082,6.413,.746,.056,.136,black).rotation.x=1.978
 // Cream timber trim with narrow black stops. A divided upper
 // light sits above a larger single pane. Side windows have a
 // distinct sill profile. A few lower panes are drawn down.
 function windowGroup(g,x,y,w,h,widths,shadeLevel=0,grid=true){
  const win=group(x,y,.048,0,g)
  box(win,0,h*.5,.001,w,h,.096,trim)
  box(win,0,.026,.061,w+.041,.069,.128,trim)
  box(win,0,-.022,.011,w-.04,.04,.087,0xa68b67)
  const left=-(w-.13)*.5,span=w-.13,gap=.065
  let edge=left
  const inside=span-(widths.length-1)*gap
  for(let width of widths){
   const size=inside*width,u=edge+size*.5,bar=h*.581
   box(win,u,h*.5,.059,size,h-.124,.033,sash)
   box(win,u,h*.5,.087,size-.067,h-.213,.026,glass,'glass')
   for(let s of [-1,1])box(win,u+s*(size*.5-.027),h*.5,.099,.031,h-.18,.042,black)
   box(win,u,bar,.121,size,.049,.045,sash)
   box(win,u,bar-.036,.097,size,.019,.032,0x343333)
   if(shadeLevel>0){
    const bottom=bar-(bar-.111)*shadeLevel
    box(win,u,(bottom+bar)*.5,.102,size-.09,bar-bottom,.014,0x606365)
    box(win,u,bottom,.113,size-.09,.023,.021,0x4d5256)
   }
   if(grid){
    const n=Math.max(2,Math.round(size/.193))
    box(win,u,(h+bar-.115)*.5,.119,size-.045,.018,.019,0x242728)
    for(let j=1;j<n;j++)box(win,edge+j*size/n,(h+bar-.097)*.5,.119,.019,h-bar-.081,.018,0x272a2b)
   }
   edge+=size+gap
  }
 }
 for(let s of [-1,1]){
  windowGroup(q,s*3.071,1.837,2.036,1.634,[.226,.548,.226],s>0?.859:.948)
  windowGroup(q,s*3.071,4.697,1.703,1.535,[.5,.5])
  windowGroup(q,s*.589,4.849,.726,1.305,[1],.087,false)
 }
 const north=group(5.006,0,0,pi*.5,q)
 windowGroup(north,4.309,5.151,.673,1.111,[1],0,false)
 windowGroup(north,5.943,4.712,1.096,1.596,[1])
 windowGroup(north,5.943,1.988,.998,1.731,[1],.46,false)
 const back=group(4.077,0,0,pi*.5,q)
 windowGroup(back,9.943,5.244,.997,1.068,[1],0,false)
 wallLantern(back,9.314,3.36,.091)
 box(back,8.384,1.798,.018,.996,2.296,.116,trim)
 box(back,8.384,1.798,.079,.864,2.216,.066,0xa18c73)
 // Service loop, meter, conduits and the small square vent.
 box(north,4.512,3.532,.069,.209,.159,.107,0xacabaa)
 for(let j=0;j<4;j++)box(north,4.512,3.503+j*.024,.138,.144,.015,.044,0x777671)
 post(north,.871,4.209,.095,.023,4.396,0x705b4d)
 box(north,.946,2.215,.136,.239,.308,.147,0x808584)
 post(north,.945,2.212,.223,.112,.155,0x8b908f).rotation.x=pi*.5
 post(north,.945,2.212,.308,.09,.057,0xbfb8a3,'glass').rotation.x=pi*.5
 post(north,.872,1.211,.075,.019,1.852,0xb0a894)
 for(let h of [1.143,3.38,4.121,5.671,6.002])box(north,.864,h,.101,.088,.026,.061,iron)
 for(let [x,z] of [[7.416,.066],[7.582,-.773]]){
  post(north,x,3.408,z,.059,5.748,0xb1926f)
  beam(north,[x,6.21,z],[x+.19,6.414,z+.28],.055,0xb69b78)
 }
 const lead=q.localToWorld(v(5.169,5.927,-.883))
 const pole=p.localToWorld(v(-149.461,6.587,-5.496))
 for(let k=0;k<2;k++)serviceLine(root,[pole.x,pole.y+k*.234,pole.z],[lead.x,lead.y+k*.083,lead.z],.285,.009,0x353431)
 // The small extension has a flat deck behind a timber rail.
 // Only the street end of this deck is visible below the maple.
 const annex=group(-6.181,0,-.519,0,q)
 siding(annex,0,-2.459,2.407,4.92,4.039)
 box(annex,0,4.042,-2.316,2.757,.148,5.352,edge)
 box(annex,0,4.143,-2.291,2.815,.074,5.476,tar)
 for(let i=0;i<13;i++)box(annex,-1.303+i*.215,4.186,-2.209,.153,.105,5.143,0x8f7954,'wood')
 box(annex,0,4.273,-2.211,2.684,.082,5.134,0x968464,'wood')
 for(let x of [-1.268,.024,1.264]){
  box(annex,x,4.744,.29,.111,.879,.117,0x9a8666,'wood')
  box(annex,x,5.197,.289,.139,.057,.164,0xbba47c)
 }
 for(let y of [4.441,5.09])box(annex,0,y,.289,2.617,.087,.108,0xa58d60,'wood')
 for(let j=1;j<16;j++)box(annex,-1.266+j*.159,4.76,.277,.059,.632,.051,0xb99968,'wood')
 for(let y of [4.443,5.089])box(annex,-1.267,y,-2.245,.113,.083,5.087,0x9c845d,'wood')
 for(let j=1;j<=31;j++)box(annex,-1.249,4.767,.289-j*.159,.06,.636,.06,0xaf9364,'wood')
 box(annex,0,2.941,.026,2.172,1.632,.062,edge)
 box(annex,0,2.947,.062,2.054,1.513,.026,0x80909c,'glass')
 for(let x of [-1.018,-.352,.362,1.018])box(annex,x,2.948,.096,.024,1.515,.039,0x3b3e44)
 for(let y of [2.191,2.943,3.697])box(annex,0,y,.095,2.081,.026,.037,0x3b3e44)
 box(annex,0,2.109,.08,2.226,.065,.159,edge)
 // Recessed house door, storm sash and bell at the left jamb.
 const porch=group(0,0,.756,0,q)
 siding(porch,0,-.368,2.446,.747,3.756,1.262)
 box(porch,0,2.449,.041,1.088,2.307,.085,trim)
 box(porch,0,2.437,.093,.959,2.186,.067,black)
 box(porch,0,1.322,.12,1.073,.058,.154,0xbcb8b3)
 box(porch,0,2.593,.137,.808,1.559,.035,0x374047,'glass')
 box(porch,0,1.59,.134,.789,.377,.024,0x383433)
 for(let y of [1.827,2.613,3.376])box(porch,0,y,.16,.829,.053,.029,0x29262a)
 for(let s of [-1,1])box(porch,s*.419,2.58,.156,.032,1.651,.031,0x2f2c2d)
 box(porch,-.434,2.394,.184,.05,.141,.038,0x817767)
 beam(porch,[-.431,2.401,.205],[-.32,2.381,.204],.014,0xa39b85)
 box(porch,-.588,2.539,.027,.043,.102,.038,iron)
 sign(porch,-.842,2.978,.028,.344,.17,'rgba(0,0,0,0)',(g,t)=>t('137',.169,.086,.146,.31,'#372a23','italic bold'))
 box(porch,0,3.657,.166,.147,.063,.103,0x585041)
 post(porch,0,3.592,.166,.041,.109,0xe4cc9e,'lamp')
 box(porch,0,3.712,.128,2.572,.121,1.904,honey,'wood')
 for(let s of [-1,1]){
  box(porch,.989*s,2.461,.771,.126,2.409,.164,trim,'wood')
  box(porch,.989*s,1.296,.771,.174,.12,.203,0xdcc9a8)
  box(porch,.989*s,3.621,.771,.173,.099,.197,edge)
  const slope=group(.836*s,4.234,.131,0,porch)
  slope.rotation.z=-s*Math.atan2(.923,1.689)
  box(slope,0,0,0,1.94,.112,2.121,tiles,'roof')
  box(slope,0,-.08,1.057,1.944,.144,.091,trim)
  box(slope,0,-.023,1.103,1.959,.041,.031,0xf2e7d3)
  box(porch,s*1.668,3.717,.096,.068,.113,2.112,edge)
  box(porch,s*1.674,3.782,.096,.09,.068,2.119,0xb8b3a3)
  post(porch,s*1.232,2.327,-.199,.033,2.061,0xc9b186)
  beam(porch,[s*1.234,3.359,-.196],[s*1.653,3.744,-.176],.033,0xc9b186)
 }
 face(porch,[[-1.483,3.735,.933],[1.483,3.735,.933],[0,4.566,.933]],honey,'cedar')
 beam(porch,[0,4.86,-.744],[0,4.718,1.166],.036,0xb9ad9d)
 // Four risers and flared, mottled concrete nosings.
 box(q,0,.778,1.179,2.129,.983,.984,0x928475,'cement')
 box(q,0,1.265,1.169,2.16,.065,1.02,0xa99e8d,'cement')
 for(let j=0;j<4;j++){
  const z=1.807+j*.303,y=1.101-j*.176
  box(q,0,(y+.145)*.5,z,2.131,y-.153,.314,0xa39888,'cement')
  box(q,0,y-.011,z+.016,2.17,.051,.327,0xc8baaa,'cement')
 }
 recordParcel(q,0,1.443,2.153,2.843,false)
 // Bright cobalt bowls, trailing flowers and gourds at the steps.
 for(let s of [-1,1]){
  const bowl=group(.852*s,.769,2.396,0,q)
  part(bowl,new T.SphereGeometry(.176,12,7,0,tau,.354*pi,.496*pi),0,.139,0,1,.942,1,0x233995)
  post(bowl,0,.033,0,.107,.054,0x252c6f)
  post(bowl,0,.212,0,.17,.038,0x394fbd)
  post(bowl,0,.231,0,.156,.013,0x3d2e27)
  for(let i=0;i<22;i++){
   const a=2.4*i,r=range(.027,.206),x=Math.sin(a)*r,z=Math.cos(a)*r
   const y=range(.276,.601)-r*.52
   beam(bowl,[x*.28,.209,z*.32],[x,y,z],.005,0x52642a)
   part(bowl,new T.IcosahedronGeometry(1,0),x,y-.041,z,.045,.064,.034,pick([0x435425,0x6c7627,0x71863e])).rotation.z=a
   const c=pick(s<0?[0xda6787,0xd98e95,0xd97488,0xb24451]:[0xf7e6bd,0xffffe2,0xd86d85,0xddd88c])
   for(let j=0;j<5;j++){
    const u=j*tau/5,v=.029
    part(bowl,new T.IcosahedronGeometry(1,0),x+Math.cos(u)*v,y+Math.sin(u)*v,z,.028,.027,.022,c)
   }
   post(bowl,x,y,z+.012,.017,.038,0xc48537).rotation.x=pi*.5
  }
 }
 box(q,-.771,1.216,1.784,.532,.222,.304,0xb8945a,'wood')
 for(let j=0;j<46;j++){
  let x=range(-1.027,-.496),y=range(1.101,1.333),z=range(1.929,1.957)
  beam(q,[x-.018,y-.02,z],[x+.067,y+.033,z],.008,pick([0xc3a172,0x907047,0xe1be77]))
 }
 pumpkin(q,-.652,.944,2.101,.111)
 pumpkin(q,-.642,1.339,1.827,.084)
 part(q,new T.IcosahedronGeometry(1,1),-.48,1.024,2.121,.078,.072,.09,0xeedebb)
 post(q,-.899,1.437,1.781,.09,.207,0x8b9390)
 beam(q,[-.879,1.392,1.796],[-.619,1.557,1.812],.017,0x80878d)
 for(let i=0;i<9;i++){
  const at=j=>[-.976-.086*Math.sin(j*pi/9),1.448+.087*Math.cos(j*pi/9),1.788]
  beam(q,at(i),at(i+1),.009,0x858e90)
 }
 // Match the moving back edge of each sloping sidewalk slab.
 // A darker asphalt throat leads onto lighter porcelain grey paving.
 const lip=x=>-4.762-2.026*princeShift(x)
 const height=z=>.091+.159*softstep(6.767,10.095,-z)+.121*softstep(17.116,20.921,-z)
 const left=z=>-154.066+.168*softstep(6.817,10.167,-z)-.196*softstep(15.517,18.311,-z)
 const right=z=>-150.001-.423*softstep(6.817,11.443,-z)-.086*softstep(14.331,18.612,-z)
 const lawn=(x,z)=>{
  const u=softstep(-170.631,-167.167,x)*(1-softstep(-150.041,-148.81,x))
  const v=softstep(-25.398,-22.147,z)*softstep(.01,.32,lip(x)-z)
  const apron=height(z)-.025
  const edge=softstep(-.097,.691,Math.max(left(z)-x,x-right(z)))
  const garden=.139+.224*softstep(6.763,8.917,-z)+.133*softstep(9.918,13.421,-z)
  const h=garden+.018*Math.sin(2*x+.361*z)+.012*Math.cos(2.125*z)
  return u*v*(apron+(h-apron)*edge)
 }
 gardenSurface(p,-170.631,-148.81,-25.398,-6.431,(x,z)=>[lawn(x,z)],.148)
 const rows=[-6.707,-6.907,-7.129,-7.383,-7.582,-7.684,-8.039,-8.29,-8.634,-9.081,-9.472,-9.819,-10.095,-12.194,-15.598,-17.106,-17.554,-18.073,-18.571,-19.014,-19.333,-19.911,-20.423,-20.918,-21.467,-22.047]
 for(let j=1;j<rows.length;j++){
  const pt=(i,x)=>{
   const z=rows[i],u=x?right(z):left(z),v=i?z:lip(u)+.052
   return [u,height(v),v]
  }
  const a=pt(j-1,0),b=pt(j-1,1),c=pt(j,1),d=pt(j,0)
  face(p,[a,b,c,d],j<=5?0x706965:0xc6b8ac,'lot')
  for(let [u,v] of [[a,d],[b,c],...(j===rows.length-1?[[c,d]]:[])]){
   face(p,[u,v,[v[0],0,v[2]],[u[0],0,u[2]]],0x867c75,'cement')
  }
 }
 for(let [x,z,d,angle] of [[-152.19,-8.937,2.396,.14],[-152.776,-9.344,.988,-1.132],[-152.089,-10.11,.62,1.292],[-153.065,-8.773,1.613,.611]]){
  let u=x,v=z
  for(let t=0;t<d;t+=.163){
   const a=angle+range(-.43,.46)
   x+=.167*Math.sin(a);z+=.167*Math.cos(a)
   beam(p,[u,height(v)+.001,v],[x,height(z)+.001,z],range(.006,.014),0x645646)
   u=x;v=z
  }
 }
 gardenFringe(p,[-152.415,-9.329],[-152.458,-9.616],.137,.091,152,[0x887b49,0x756237,0x84863f],(x,z)=>height(z))
 patch(p,-152.316,-5.04,4.913,.619,0x706764,'lot',.0417).rotateZ(-.004)
 for(let x of [-154.178,-148.531]){
  // Follow the lip of the panel under each orange stroke.
  const edge=-3.551-1.804*princeShift(x)
  const a=-201.483,d=69.021/47
  const left=a+Math.floor((x-a)/d)*d
  const h=u=>.045+Math.min(1,Math.max(-154.066-u,0,u+150.001)/1.42)*.072
  const slope=(h(left+d-.013)-h(left))/(d-.013)
  const y=h(left)+(x-left)*slope
  const s=group(x,y+.007,edge-.077,0,p)
  s.rotation.z=Math.atan(slope)
  s.rotation.x=Math.atan((.063-y*.41)/1.432)
  for(let [a,b,w,angle] of [[0,0,.379,0],[.173,.04,.16,.486],[-.186,.022,.151,-.482],[-.317,.008,.164,.194],[.432,.017,.124,-.301]]){
   box(s,a,0,b,w,.004,.047,0xca7343).rotation.y=angle
  }
 }
 walkLot(p,-154.121,-149.941,-22.013,-6.263)
 walkLot(p,-166.906,-154.129,-13.482,-6.641)
 const sedan=park(p,-152.61,-12.782,pi+.095,0xf4f4ef,0)
 sedan.position.y=.251
 // Freestanding screen, pale planter and the two bins at the back.
 const screen=group(-154.174,.385,-18.573,pi*.5-.089,p)
 screen.rotation.x=-.176
 for(let x of [-.316,.316])box(screen,x,.793,0,.047,1.62,.031,iron)
 for(let y of [.018,.81,1.576])box(screen,0,y,0,.624,.044,.037,0x35343a)
 box(screen,0,.789,-.019,.581,1.519,.01,0x51534d,'chain')
 recordParcel(p,-154.212,-18.618,.27,.683,false)
 const planter=group(-153.858,.39,-19.56,0,p)
 part(planter,new T.CylinderGeometry(.297,.206,.845,14),0,.429,0,1,1,1,0xdeddd9)
 post(planter,0,.844,0,.311,.084,0xf1eee5)
 post(planter,0,.886,0,.279,.018,0x423a31)
 for(let j=0;j<22;j++){
  const x=Math.sin(j*2.4),z=Math.cos(j*2.4)
  const point=[x*range(.169,.36),range(.975,1.247),z*range(.166,.349)]
  beam(planter,[x*.104,.875,z*.109],point,.012,0x5b4135)
  part(planter,new T.IcosahedronGeometry(1,0),...point,.043,.089,.049,pick([0x57382f,0x635236,0x4c3d31])).rotation.z=-x
 }
 recordParcel(p,-153.865,-19.56,.53,.55,false)
 for(let [x,z,c] of [[-153.03,-20.75,0x3c5746],[-152.256,-20.639,0x2b3039]]){
  onSite(p,x,z,(u,s)=>bin(u,s,c,height(z)))
  recordParcel(p,x,z,.572,.659,false)
 }
 // Faded pavers are partly overtaken by the grass at both edges.
 for(let j=0;j<10;j++){
  const x=-159.302+.061*Math.sin(j*.728),z=-6.987-j*.443
  const a=range(-.076,.086)
  const pt=(u,d)=>{
   const xx=x+u+a*d,zz=z+d-a*u
   return [xx,lawn(xx,zz)+.019,zz]
  }
  let w=range(.273,.342),d=range(.161,.216)
  const poly=[pt(-w,d*.812),pt(-w+.096,d),pt(w-.063,d),pt(w,d*.69),pt(w,-d*.897),pt(w-.062,-d),pt(-w,-d)]
  const col=pick([0xbbb1a0,0xccb9ac,0xcabfb4,0xad9f97])
  for(let k=0;k<poly.length;k++){
   const a=poly[k],b=poly[(k+1)%poly.length]
   face(p,[pt(0,0),a,b],col,'cement')
   face(p,[a,b,[b[0],b[1]-.058,b[2]],[a[0],a[1]-.058,a[2]]],0xa69789,'cement')
  }
 }
 function clump(x,z,w,h,color){
  const y=lawn(x,z)
  onSite(p,x,z,(u,s)=>bush(u,s,w,h,color,y))
 }
 for(let [x,z,w,h,c] of [[-160.991,-12.382,.674,1.979,0x374c28],[-161.651,-12.781,.475,1.079,0x546126],
  [-158.062,-12.393,.493,1.463,0x52662e],[-157.962,-11.839,.394,1.159,0x465622],
  [-165.096,-12.244,.965,1.249,0x38532b],[-166.718,-12.105,.788,1.573,0x46672f],
  [-149.174,-19.824,.738,2.204,0x40582a],[-149.368,-18.64,.401,.744,0x566427]]){
  clump(x,z,w,h,c)
 }
 for(let [x,z,w] of [[-163.452,-12.069,.806],[-162.5,-11.916,.739],[-161.902,-11.744,.713],[-157.378,-11.395,.604],[-156.546,-11.641,.747],[-155.668,-11.863,.812],[-154.924,-12.17,.729]]){
  gardenHosta(p,x,z,w,0x485f21,lawn)
 }
 // Paired leaflets on the arching green and copper fronds.
 const warm=[0xa9793c,0x9c6833,0x9a8534,0xb9944f,0x7b8029]
 for(let [x,z] of [[-162.571,-12.363],[-156.904,-12.114],[-155.893,-12.412],[-155.238,-12.474]]){
  const y=lawn(x,z)
  for(let i=0;i<19;i++){
   const a=i*2.4,dx=Math.sin(a),dz=Math.cos(a),r=range(.268,1.066),h=range(.937,1.693)
   const c=x>-159.41?pick(warm):pick([0x4f6524,0x6a7935,0x536629,0x7b7e28])
   const point=(t,s=0,l=0)=>[x+dx*r*t+dz*s,y+h*(1.79*t-.938*t*t)-l,z+dz*r*t-dx*s]
   for(let k=2;k<13;k++){
    const t=k/13,w=.158*Math.sin(t*pi)
    beam(p,point(t),point(t+.079),.007,0x766339)
    for(let sign of [-1,1])face(p,[point(t),point(t+.09,w*sign,.036),point(t+.027,w*sign,.049)],c)
   }
   beam(p,point(0),point(.158),.013,0x766339)
  }
 }
 const twig=group(-155.67,lawn(-155.67,-8.44),-8.44,0,p)
 post(twig,0,.447,0,.019,1.042,0x88684d)
 for(let i=0;i<22;i++){
  const a=i*2.4,d=range(.086,.283),x=Math.sin(a)*d,z=Math.cos(a)*d,y=range(.264,1.03)
  beam(twig,[0,y-.163,0],[x,y,z],.009,0x785535)
  const k=twig.localToWorld(v(x,y,z))
  spray(k.x,k.y,k.z,.132,.176,.127,pick([0x3a612b,0x557129,0x628033]))
 }
 mapleLitter(p,leaf=>{
  for(let i=0;i<67;i++){
   const x=range(-160.273,-148.646),z=range(-5.291,-4.924)
   leaf(x,z,.047)
  }
 })
 // Two low forks beside the timber ramp hide the left return
 // from the southern approach. The leaves give a roughly 11 m
 // crown. Its moving shoots do not make good control points.
 {
  const tx=-169.487,tz=-10.421
  const [x,z]=axis(p,tx,tz),b=trunk(x,z)
  const at=(u,y,vz)=>p.localToWorld(v(tx+u,y,tz+vz))
  const wood=(pts,r,n=9)=>b.woodPath(pts.map(q=>at(...q)),r,n)
  wood([[.053,.079,.052],[.02,.788,.036],[-.026,1.291,.03],[-.054,1.644,-.063],[-.103,2.124,-.042],[-.122,3.524,.078],[-.177,5.653,-.182],[-.353,8.132,-.303],[-.563,9.154,-.613]],[.211,.141,.121,.117,.095,.072,.061,.044,.019],11)
  wood([[-.051,1.609,-.051],[.094,2.032,.181],[.243,2.351,.216],[.484,3.521,.378],[.812,5.475,.657]],[.084,.073,.059,.048,.017])
  wood([[-.083,1.958,-.024],[-.294,2.462,.019],[-.46,3.292,.035],[-.73,4.49,-.176],[-1.12,6.433,-.215]],[.078,.067,.062,.049,.033])
  function mass(u,y,d,width,depth,h,c){
   const q=at(u,y,d)
   for(let j=0;j<9;j++){
    const a=2.399*j,d=range(.18,.837)
    const tip=q.clone().add(v(Math.cos(a)*width*d,h*range(-.59,.593),Math.sin(a)*depth*d))
    const origin=q.clone().lerp(tip,.453)
    origin.y-=.203
    b.woodPath([q,origin,tip],[.024,.016,.007],5)
    spray(tip.x,tip.y,tip.z,.683*width,.776*h,.639*depth,c)
   }
  }
  for(let [i,[u,h,d,r]] of [[-1.12,3.462,1.51,1.057],[1.93,3.468,-1.249,1.163],[.914,3.226,1.184,1.012],
   [-2.041,4.791,-.452,1.298],[.366,5.551,-1.879,1.606],[2.146,5.127,.373,1.196],[.621,5.173,1.693,1.452],
   [-1.839,6.496,1.072,1.241],[1.435,6.572,1.041,1.378],[-.997,6.92,-1.757,1.311],
   [.252,7.049,.843,1.681],[1.264,7.598,-1.254,1.31],[-1.631,7.772,.618,1.317],
   [.325,8.417,-.441,1.276],[-.811,8.661,-.554,1.215],[-.421,3.823,.863,.877],[1.11,4.063,-1.835,.96]].entries()){
   const source=h<4?[u<0?-.46:.243,2.647,u<0?.032:.195]:[-.18,h-1.67,-.192]
   wood([source,[u*.427,h-1.094,d*.27],[u*.729,h-.382,d*.798],[u,h,d]],[.05,.037,.031,.019],7)
   mass(u,h,d,r,r*.942,r*.966,pick(i<6?[0x3e5a26,0x445b21,0x526725]:[0x476527,0x607c2e,0x4b6822]))
  }
  b.place()
  recordParcel(p,tx,tz,.31,.338,false,2)
  for(let [a,b,c,h] of [[-168.836,-11.674,.711,.924],[-167.989,-12.537,1.016,1.613],[-165.82,-13.45,.791,1.037]]){
   clump(a,b,c,h,0x364e27)
  }
  const bough=group(-165.348,lawn(-165.348,-10.713),-10.713,-.63,p)
  for(let j=0;j<7;j++){
   const angle=j*2.39,r=range(.34,.771)
   const tip=[Math.cos(angle)*r-.472,range(1.318,2.287),Math.sin(angle)*r]
   const bend=[tip[0]*.633,tip[1]*.47,tip[2]*.638]
   beam(bough,[0,0,0],bend,.018,0x8f795e)
   beam(bough,bend,tip,.011,0x594631)
   const pos=bough.localToWorld(v(...tip))
   spray(pos.x,pos.y,pos.z,.479,.563,.443,0x38572b)
  }
 }
 // Break up the straight edge of the leaf bed with the low, spreading
 // tips seen between the stone path and the car.
 for(let [a,b,c] of [[-163.751,-161.216,0x60732d],[-157.752,-154.56,0x677529]]){
  gardenFringe(p,[a,-12.621],[b,-12.297],.596,.596,393,[0x4c6024,0x5f7536,c],lawn)
  for(let j=0;j<13;j++){
   const x=range(a,b),z=range(-12.699,-11.86)
   const q=p.localToWorld(v(x,lawn(x,z)+range(.33,.791),z))
   spray(q.x,q.y,q.z,.33,.437,.358,x<-160?pick([0x667435,0x485c21]):pick([0x8f7c2c,0x766b33,0x758532]))
  }
 }
 for(let x of [-159.642,-158.962])gardenFringe(p,[x,-7.027],[x-.023,-11.182],.069,.072,222,[0x6b762d,0x948135,0x687c33],lawn)
 seed=save
}
