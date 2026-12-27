// Street View source: Hillsborough • grey projecting bay (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=T-TPxo_xdYnH-sd0-iCPWg&heading=197&pitch=11&fov=96.97
// Separate oval address plates on the canopy ends identify the two doors.
// The lower sash projects beyond the main roof face. Both storeys follow
// the same three-sided plan with a narrow return on the driveway side.
{
 const p=hillsborough,save=seed
 seed=173175
 const grey=0x687582,trim=0x526071,slate=0x454e5a,flashing=0x89949e
 const w=7.694,d=11.809,x=-174.956,z=-15.692,h=7.032
 const home=group(x,0,z,0,p)
 box(home,0,.671,-.5*d,w,1.347,d,0x979185,'cement')
 box(home,0,4.174,-.5*d,w,5.74,d,grey,'side')
 const roofY=11.552
 const gableEnd=group(0,0,.539,0,home)
 face(gableEnd,[[-w*.5,h,0],[w*.5,h,0],[0,roofY,0]],grey,'side')
 face(home,[[w*.5,h,-d],[-w*.5,h,-d],[0,roofY,-d]],grey,'side')
 for(let s of [-1,1]){
  const rise=roofY-h
  const half=group(s*w*.25,h+rise*.5,-d*.5+.306,0,home)
  half.rotation.z=-s*Math.atan2(rise,w*.5)
  const len=Math.hypot(w*.5,rise)
  box(half,0,.094,0,len+.308,.163,d+.985,slate,'tin')
  for(let j=0;j<38;j++)box(half,0,.184,-6.344+.339*j,len+.35,.024,.024,0x68727a)
  box(half,0,.015,d*.5+.492,len+.32,.246,.095,trim)
  box(half,0,.131,d*.5+.513,len+.324,.051,.086,flashing)
  box(home,s*3.883,h-.035,-d*.5,.208,.211,d+.742,trim)
  box(home,s*3.841,4.03,.021,.104,5.88,.111,trim)
 }
 box(home,0,7.043,.317,w,.191,.695,trim)
 box(home,0,7.286,.458,5.942,.089,.269,trim)
 for(let x of [-.65,.74])pane(gableEnd,x,8.684,.072,.563,1.219,1,trim)
 for(let s of [-1,1]){
  box(gableEnd,s*.132,10.25,.029,.269,.436,.109,trim)
  box(gableEnd,s*.132,10.25,.089,.183,.35,.022,0x262d35)
  for(let j=-2;j<=2;j++)box(gableEnd,s*.132,10.25+j*.061,.107,.176,.016,.021,0x454c53)
 }
 box(home,1.735,9.604,-7.421,.568,2.077,.607,0x844636,'redBlock')
 box(home,1.735,10.664,-7.421,.647,.119,.683,0x73534a)
 function windowFrame(q,width,level,height,lace){
  const wc=width+.159
  box(q,0,level,.035,wc,height+.162,.098,trim)
  box(q,0,level,.091,width+.06,height+.044,.031,0x35393c)
  box(q,0,level,.117,width,height,.031,0x32404c,'glass')
  box(q,0,level+height*.236,.143,width-.044,height*.451,.023,0x555f63,'glass')
  if(lace)drape(q,0,level,width,height,.057,0xa69d91,.212)
  box(q,0,level,.175,width,.066,.03,0x6f7880)
  box(q,0,level-height*.5-.055,.069,wc+.094,.074,.188,trim)
 }
 function oriel(cx){
  const a=group(cx,0,-14.371,0,p)
  const plan=[[-1.285,-1.329],[-1.285,-.628],[-.659,0],[.659,0],[1.285,-.628],[1.285,-1.329]]
  box(a,0,.694,-.796,1.671,1.379,1.13,0x989285,'cement')
  for(let i=1;i<plan.length;i++){
   const [u,l]=plan[i-1],[v,t]=plan[i]
   const q=group((u+v)*.5,0,(l+t)*.5,-Math.atan2(t-l,v-u),a)
   const width=Math.hypot(v-u,t-l)
   box(q,0,4.193,-.061,width+.031,5.72,.133,grey,'side')
   for(let k of [1.352,4.35,5.016,6.996])box(q,0,k,.035,width+.069,.088,.116,trim)
   box(q,0,.933,-.189,width+.036,.778,.103,0x8d8a85,'cement')
   box(q,width*.5,4.158,.036,.112,5.673,.119,trim)
   if(i===1||i===5)continue
   windowFrame(q,i===3?.851:.484,3.066,1.707,true)
   windowFrame(q,i===3?.903:.479,6.006,1.467,false)
  }
  const roof=group(0,0,-.247,0,a)
  pediment(roof,0,7.029,.015,2.957,1.942,3.757,grey,trim,slate,'side',.141,'tin')
  box(roof,0,6.981,-.561,2.762,.121,1.423,trim)
  box(roof,0,7.084,-.023,2.835,.159,.254,trim)
  box(roof,0,7.224,-.004,2.713,.041,.217,flashing)
  for(let i=0;i<13;i++)box(roof,0,7.099+.122*i,.019,2.728-.185*i,.041,.055,0x5d6874)
 }
 oriel(-172.34)
 oriel(-177.286)
 // One inset door sits several steps behind each projecting bay. The
 // small triangular ends carry a white number in a dark cast-metal frame.
 function wing(side,n){
  const q=group(side===1?-170.51:-179.293,0,-14.915,0,p)
  const whitewash=0xb1b5ad
  box(q,0,1.351,-2.141,1.137,.233,4.389,0x80705d,'wood')
  box(q,0,.823,-2.151,1.066,.968,4.202,0x65615d,'wood')
  box(q,0,2.745,-3.789,1.116,2.791,.169,grey,'side')
  box(q,0,2.568,-3.689,.972,2.254,.122,0x5c6161)
  box(q,0,2.549,-3.608,.875,2.102,.071,whitewash)
  box(q,0,2.973,-3.549,.718,.834,.056,0x18242a,'glass')
  box(q,0,2.974,-3.516,.746,.043,.026,whitewash)
  box(q,0,2.974,-3.511,.031,.847,.025,whitewash)
  box(q,0,2.451,-3.532,.831,.081,.056,0x929990)
  post(q,side*.368,2.391,-3.539,.046,.145,0x6d614d).rotation.x=pi*.5
  for(let z of [-.156,-2.029,-3.574]){
   box(q,.47*side,1.967,z,.123,1.026,.124,trim)
   post(q,.47*side,3.131,z,.061,1.578,0x687178)
   for(let y of [2.399,2.546,3.706])post(q,.47*side,y,z,.081,.056,trim)
  }
  face(q,[[-side*.626,3.944,.036],[side*.62,3.944,.036],[-side*.626,4.81,.036]],trim,'side')
  const slope=group(0,4.404,-2.312,0,q)
  slope.rotation.z=-side*.586
  box(slope,0,0,0,1.553,.13,4.868,slate,'tin')
  box(slope,0,.023,2.449,1.598,.144,.073,trim)
  box(q,0,3.961,-2.243,1.216,.109,4.588,trim)
  const plate=group(side*-.221,4.205,.091,0,q)
  box(plate,0,0,0,.438,.113,.072,0x252b30)
  post(plate,0,0,.02,.177,.063,0x25282b).rotation.x=pi*.5
  sign(plate,0,0,.063,.311,.269,'rgba(0,0,0,0)',(g,t)=>{
   g.fillStyle='#d4d7d3';g.beginPath();g.ellipse(.156,.134,.15,.129,0,0,tau);g.fill()
   t(n,.157,.137,.112,.251,'#35404b','normal')
  })
  for(let j=0;j<4;j++){
   let top=1.31-.18*j
   box(q,0,.5*top,.212+j*.261,1.137,top,.254,0x716656,'wood')
   box(q,0,top,.21+j*.261,1.2,.063,.293,0x898676,'wood')
  }
  const sidewall=group(x+side*w*.5,0,z,side*pi*.5,p)
  for(let k of [2.611,5.197])pane(sidewall,k*side,5.613,.045,.619,1.396,1,trim)
  const edge=side===1?-.564:.737
  box(q,edge,3.079,-.067,.136,3.43,.228,trim)
  powerMeter(q,edge,2.568,4.58)
  const binX=side===1?-169.613:-180.289
  container(group(0,bank(binX,-18.937),0,0,p),binX,-18.937,side===1?0x34442d:0x3e4444)
 }
 const bank=(x,z)=>{
  const gradient=softstep(-180.982,-179.383,x)*(1-softstep(-170.436,-169.951,x))
  const crest=Math.min(1,Math.max(0,(-z-9.356)/4.512))
  return (.065+.758*gradient*crest)*softstep(-28.552,-26.335,z)
 }
 wing(-1,'173')
 wing(1,'175')
 gardenSurface(p,-180.981,-169.938,-28.552,-9.341,(x,z)=>{
  const stalks=softstep(-179.111,-177.912,x)*(1-softstep(-174.911,-173.58,x))
  const walk=softstep(-172.09,-171.666,x)
  return [bank(x,z),.161+.414*walk,.113+.39*stalks+.22*walk]
 })
 const scars=[0xc4b9a9,0xb5af9d,0xada696,0xbfb6a4]
 for(let k=0;k<2;k++){
  for(let i=0;i<7;i++){
   const at=(j,s)=>{
    let t=(i+j)/7
    const z=-9.195-4.777*t+range(-.024,.024)
    let u=-171.183+.529*t+.861*k*(1-.391*t)+(s?.345:-.383)*(1-.253*t)+range(-.028,.036)
    return [u,bank(u,z)+.041,z]
   }
   let a=at(.048,0),b=at(.092,1),c=at(.975,1),d=at(.934,0)
   face(p,[a,b,c,d],pick(scars),'cement')
   if(i%2===k)continue
   const pt=(a,b,t)=>a.map((v,j)=>v+(b[j]-v)*t+(j===1?.014:0))
   let prev=pt(a,d,.26)
   for(let j=1;j<7;j++){
    const next=pt(pt(a,b,j/6),pt(d,c,j/6),range(.298,.756))
    beam(p,prev,next,.011,0x635748)
    prev=next
   }
  }
 }
 for(let k=0;k<4;k++)pathSlope(p,-179.63+.225*k,-13.957,-179.921+.225*k,-9.324,.228,(x,z)=>bank(x,z)+.016,'lot',0xc3aa91,9)
 onSite(p,-176.553,-10.522,(x,s)=>tree(x,s,11.238,4.286,0x58682e,36,1.535,.713))
 for(let j=0;j<3;j++){
  const x=-176.553+[-2.46,1.841,.852][j],z=-10.522-.726*j
  const end=[x,4.942+.769*j,z]
  beam(p,[-176.553,2.988+j*.442,-10.522],end,.106,0x59432f)
  for(let k=0;k<9;k++){
   const b=[x+Math.sin(k*2.4)*1.046,end[1]+range(-.988,.727),z+Math.cos(k*2.4)*1.211]
   beam(p,end,b,.031,0x4c3929)
   onSite(p,b[0],b[2],(u,s)=>spray(u,b[1],-s,.889,1.028,.911,pick([0x516423,0x536927,0x727d31])))
  }
 }
 for(let j=0;j<3;j++){
  let c=[0x4d562e,0x636628,0x606626][j]
  gardenFringe(p,[-178.838,-10.712-j*.243],[-172.464,-10.378-j*.223],.273,.574,416,[0x9c954d,c,0x6c7234,0x777838],bank)
 }
 for(let j=0;j<12;j++){
  const x=-178.367+j*.471,z=range(-13.813,-12.559)
  plant(p,x,z,range(.343,.724),range(1.29,1.958),pick([0x456324,0x3b4f1a,0x445437]))
 }
 for(let [x,z,k,h] of [[-168.57,-25.795,1.941,9.456],[-170.533,-27.46,1.139,8.139]]){
  stackCones(p,x,z,k,h,0x294329)
 }
 plant(p,-169.526,-23.684,2.608,10.274,0x596b36)
 // The main span passes in front of both rooflines. Its far pole is at
 // the next drive. The individual service drops terminate at the insulators.
 for(let y of [6.482,6.749]){
  serviceLine(p,[-159.054,y,-7.818],[-171.073,y+.273,-15.128],.408)
  box(p,-171.082,y+.248,-15.105,.119,.143,.146,0xb29c75)
 }
 for(let j=0;j<3;j++)serviceLine(p,[-159.054,5.468+.172*j,-7.818],[-171.002,5.039+.198*j,-15.021],.399)
 seed=save
}
