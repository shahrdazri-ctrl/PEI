// Street View source: Red gables at 178 (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=m2pSOii-TCzMnsNtAqWMFA&heading=144&pitch=12&fov=91.88
// Corner office on Fitzroy. The two gables are offset along the ridge.
// The arches over the paired sashes are shallow segments, not half circles.
function segmentLight(p,x,y,z,w,h,edge,tone=0x465057,trim=.076,panes=3){
 const q=group(x,y,z,0,p)
 const f=t=>1-t*t
 const v=(a,t)=>[t*(w/2+a*trim),f(t)*h+a*trim,.031*a]
 for(let j=-12;j<12;j++){
  const t=j/12,u=(j+1)/12
  face(q,[v(0,t),v(0,u),[u*w/2,0,0],[t*w/2,0,0]],tone,'glass')
  face(q,[v(0,t),v(1,t),v(1,u),v(0,u)],edge)
  beam(q,v(1,t),v(1,u),trim*.318,edge)
 }
 for(let i=1;i<panes;i++){
  const t=-1+2*i/panes
  box(q,t*w/2,h*f(t)*.5,.024,.026,h*f(t),.023,edge)
 }
 box(q,0,-trim*.311,.023,w+2*trim,trim,.061,edge)
}
{
 const p=euston,save=seed
 seed=4567881
 const russet=0xaa514b,trim=0xe2d8b9,cream=0xeae6d7,iron=0x323031,slate=0x393a41,rose=0x873f3c
 const foundation=0x877b70,span=14.427,len=9.148
 const q=group(-24.604,0,134.091,pi,p)
 const e=group(-span*.5,0,-len*.5,-pi*.5,q)
 const g=group(-22.74,0,132.969,pi,p)
 function shell(a,w,d,h,foot=1.366){
  box(a,0,foot*.5,-d*.5,w,foot,d,foundation,'block')
  box(a,0,(h+foot)*.5,-d*.5,w,h-foot,d,russet,'side')
  box(a,0,foot,.02,w+.117,.14,.149,iron)
  for(let x of [-w*.5,w*.5])box(a,x,(h+foot)*.5,0,.157,h-foot,.139,trim)
 }
 function gableLace(a,w,y,rise,base){
  const breadth=w*(1-base/rise),n=Math.floor(breadth/.188)
  const peak=y+rise
  face(a,[[-breadth*.5,y+base,.107],[0,peak,.107],[breadth*.5,y+base,.107]],iron)
  for(let i=0;i<=n;i++){
   const x=breadth*(i/n-.5),h=(rise-base)*(1-2*Math.abs(x)/breadth)
   if(h>.075)box(a,x,y+base+h*.5,.134,.087,h,.059,trim)
  }
  box(a,0,y+base,.135,breadth,.127,.089,trim)
  for(let s of [-1,1]){
   const slope=group(s*w*.25,y+rise*.5,.256,0,a)
   slope.rotation.z=-s*Math.atan2(rise,w*.5)
   const L=Math.hypot(w*.5,rise)
   box(slope,0,-.136,.088,L+.143,.314,.126,trim)
   box(slope,0,-.017,.154,L+.172,.076,.139,cream)
   box(slope,0,-.298,.069,L+.129,.077,.151,0xc7bb9c)
  }
 }
 shell(q,span,len,6.232)
 gable(e,len,span,6.232,4.409,russet,slate)
 gableLace(e,len,6.232,4.432,2.172)
 chimneypot(q,-4.349,10.27,-2.873,.48,3.625,0x855449)
 shell(g,7.044,2.398,6.914)
 pediment(g,0,6.913,.062,7.682,4.782,6.738,russet,trim,slate,'side',.371)
 gableLace(g,7.682,6.913,4.792,2.064)
 pane(g,-.062,9.014,.218,1.418,1.024,2,cream)
 box(g,-.062,9.57,.232,1.568,.094,.139,cream)
 pane(e,.252,8.572,.183,1.51,1.048,2,trim)
 // The lower room turns the corner below a short shingled slope.
 const corner=group(-18.148,0,133.177,pi,p)
 shell(corner,2.143,3.786,4.875)
 porchRoof(group(0,0,-1.701,0,corner),0,4.889,2.574,1.968,.605,slate)
 box(corner,-1.071,3.073,-1.855,.082,3.591,3.799,russet,'side')
 box(corner,-1.065,1.355,-1.894,.149,.15,3.852,iron)
 pane(group(-1.134,0,-1.785,-pi*.5,corner),0,3.161,.056,.799,1.478,1,cream)
 box(e,3.354,2.872,.029,.087,3.793,.076,rose)
 powerMeter(e,1.638,2.39,5.916)
 function segmentSash(a,x,y,z,width,h,n=2,arch=true){
  const u=group(x,y,z,0,a)
  const gap=h*.5,b=width+.312
  box(u,0,0,.021,b,h+.336,.139,trim)
  pane(u,0,0,.094,width,h,n,cream)
  box(u,0,-gap-.112,.135,b+.052,.084,.181,cream)
  if(arch){
   box(u,0,gap+.288,.011,b,.523,.109,trim)
   box(u,0,gap+.21,.098,width,.334,.028,0x323739,'glass')
   segmentLight(u,0,gap+.375,.105,width,.175,cream,0x454345,.117,1)
   box(u,0,gap+.074,.121,b,.103,.082,cream)
   for(let s of [-1,1])box(u,s*(width*.5+.075),gap+.256,.129,.162,.43,.076,trim)
  }else{
   box(u,0,gap+.127,.159,b+.124,.147,.128,trim)
   box(u,0,gap+.236,.171,b+.207,.056,.223,cream)
  }
  drape(u,0,0,width-.049,h,.119,0xa29f97,.144)
 }
 function ribbonLights(a,width,middle){
  const count=middle?3:2
  box(a,0,4.518,.116,width,.524,.163,trim)
  for(let j=0;j<count;j++){
   const x=width*((j+.5)/count-.5)
   box(a,x,4.521,.204,width/count-.09,.259,.036,0x202123,'glass')
  }
  for(let y of [4.314,4.742])box(a,0,y,.193,width+.109,.062,.145,cream)
  box(a,0,4.837,.208,width+.199,.139,.281,trim)
 }
 function cap(a,w,mid,y,d,rise){
  const ring=(scale,back,h)=>{
   const u=w*.5*scale,f=mid*.5*scale,v=d*scale
   return [[-u,h,-back],[-u,h,.086-back],[-f,h,v-back],[f,h,v-back],[u,h,.086-back],[u,h,-back]]
  }
  const bottom=ring(1.129,.009,y),top=ring(.927,.071,y+rise)
  for(let j=1;j<6;j++){
   face(a,[bottom[j-1],bottom[j],top[j],top[j-1]],slate,'roof')
   beam(a,bottom[j-1],bottom[j],.062,trim)
   beam(a,top[j-1],top[j],.048,iron)
  }
  face(a,top,slate,'roof')
 }
 const bay=facetedWindows(g,-1.181,4.057,2.167,1.046,1.366,7.016,russet,trim,(a,w,mid)=>{
  segmentSash(a,0,3.14,.064,mid?1.214:.548,1.406,mid?2:1,mid)
  if(!mid){
   box(a,0,3.994,.179,.78,.558,.116,trim)
   box(a,0,4.001,.25,.501,.348,.037,0x414447,'glass')
  }
  segmentSash(a,0,6.159,.064,mid?.948:.654,1.367,1,false)
  ribbonLights(a,w,mid)
  box(a,0,1.368,.101,w+.121,.14,.168,iron)
  if(mid)pane(a,0,.955,.085,.771,.252,2,iron)
 })
 cap(bay,4.057,2.167,4.877,1.046,.342)
 cap(bay,4.057,2.167,7.097,1.046,.879)
 segmentSash(g,1.951,3.146,.081,1.207,1.491)
 segmentSash(g,1.948,6.067,.072,.952,1.333,1,false)
 box(g,2.103,4.805,.119,3.118,.111,.217,trim)
 box(g,2.103,4.895,.086,3.203,.076,.283,slate)
 // A second cross-gable, with a shallower projection on Hillsborough.
 const hbay=group(-139.19,0,-17.046,0,hillsborough)
 shell(hbay,4.616,2.347,7.39,1.463)
 pediment(hbay,0,7.384,.072,5.017,2.606,3.906,russet,trim,slate,'side',.276)
 gableLace(hbay,4.938,7.386,2.571,1.337)
 const lower=facetedWindows(hbay,0,4.188,3.012,.829,1.482,4.9,russet,trim,(a,width,mid)=>{
  if(mid)for(let s of [-1,1])segmentSash(a,s*.736,3.395,.05,.778,1.734,1,false)
  else segmentSash(a,0,3.395,.05,.461,1.744,1,false)
  const b=group(0,.465,0,0,a)
  ribbonLights(b,width,mid)
  box(a,0,1.469,.097,width+.123,.175,.128,iron)
 })
 cap(lower,4.255,3.013,5.357,.865,.424)
 for(let s of [-1,1])segmentSash(hbay,s*.733,6.714,.097,.698,1.364,1,false)
 // Boarded vestibule set in front of a shallower open veranda.
 const porch=group(-26.997,0,132.283,pi,p)
 box(porch,.018,2.711,-.914,1.705,2.792,1.858,russet,'side')
 box(porch,.007,1.284,-.773,1.991,.25,2.221,foundation,'block')
 box(porch,.009,2.729,.042,1.473,2.732,.151,trim)
 box(porch,0,2.536,.148,1.137,2.313,.118,0x292831,'wood')
 box(porch,0,3.869,.157,.972,.254,.119,0x252628,'glass')
 box(porch,0,4.072,.128,1.397,.119,.204,cream)
 for(let i=0;i<6;i++){
  const h=i===5?.609:.247,y=i===5?3.217:1.603+i*.286
  box(porch,-.025,y,.216,.891,h,.041,0x11101b)
  box(porch,-.025,y,.242,.832,h-.063,.032,0x24212a,'wood')
 }
 post(porch,.469,2.332,.252,.047,.093,0xc4af8b).rotation.x=pi*.5
 box(porch,.456,2.254,.232,.07,.228,.046,0x69695f)
 box(porch,0,1.364,.303,1.454,.092,.55,0x807465,'cement')
 box(porch,0,4.248,-.678,1.718,.218,2.082,trim)
 pediment(porch,0,4.251,.348,1.977,.437,2.2,iron,cream,slate,'wood',.101)
 for(let s of [-1,1])beam(porch,[s*.653,3.715,.089],[s*.677,4.231,.462],.039,trim)
 lightFixture(porch,-.895,3.683,.14)
 decal(porch,-.977,3.024,.114,.428,.252,'178','#282529','#e5dfd7')
 const deck=group(-29.741,0,132.535,pi,p)
 box(deck,0,1.102,-.876,4.198,.494,1.785,iron,'wood')
 box(deck,0,1.359,-.884,4.324,.09,1.913,cream)
 box(deck,0,2.961,-1.33,4.23,3.742,.519,russet,'side')
 box(deck,0,4.268,-.013,4.629,.285,.327,trim)
 box(deck,0,4.417,-.788,4.788,.161,2.102,cream)
 const shed=group(0,4.938,-.753,0,deck)
 shed.rotation.x=.409
 box(shed,0,0,0,4.883,.207,2.743,slate,'roof')
 for(let x of [-1.991,.071,1.952]){
  box(deck,x,2.805,.037,.099,2.901,.11,cream)
  for(let [y,w,h] of [[1.63,.139,.491],[2.423,.153,.071],[3.949,.138,.117],[4.144,.145,.29]])box(deck,x,y,.037,w,h,w,trim)
  for(let s of [-1,1]){
   const a=group(x,4.174,.037,s===1?0:pi,deck)
   for(let j=0;j<6;j++){
    const h=.31*(1-Math.sqrt((j+.4)/6))+.038
    box(a,j*.059+.084,-.5*h,0,.063,h,.134,trim)
   }
   post(a,.112,-.229,0,.039,.132,cream)
   post(a,.447,-.078,0,.03,.103,cream)
  }
 }
 segmentSash(deck,.994,2.944,-1.032,1.095,1.527)
 box(deck,-.757,2.491,-.979,.376,.186,.099,iron)
 box(deck,-1.487,2.572,-1.018,.903,2.357,.086,trim)
 box(deck,-1.487,2.511,-.948,.787,2.197,.082,0x2e2827)
 for(let i=0;i<32;i++){
  const x=-1.938+i*.123
  post(deck,x,1.879,.045,.018,.933,trim)
  for(let y of [1.722,1.907,2.164])post(deck,x,y,.045,.029,.093,trim)
 }
 for(let y of [1.451,2.359])box(deck,-.019,y,.053,4.1,.069,.096,cream)
 // The side gable and its small lower wing are visible west of the ramp.
 const west=group(span*.5,0,-len*.5,pi*.5,q)
 for(let x of [-3.154,-1.041,1.741]){
  segmentSash(west,x,3.027,.054,.842,1.428,1)
  segmentSash(west,x,6.031,.054,.794,1.529,1,false)
 }
 pane(west,.139,8.601,.091,.938,1.01,2,trim)
 const lowerWest=group(-32.325,0,139.047,pi,p)
 house(lowerWest,2.675,4.178,3.453,1.652,russet,true,slate,.714)
 box(lowerWest,0,2.183,.037,1.963,2.411,.132,trim)
 for(let s of [-1,1]){
  box(lowerWest,s*.433,2.098,.127,.803,2.197,.097,rose)
  pane(lowerWest,s*.426,2.762,.2,.612,.726,2,iron,true)
 }
 for(let [x,z] of [[-17.102,133.166],[-23.584,132.904],[-31.741,132.428]]){
  const a=group(x,0,z,pi,p)
  const c=x< -31?cream:iron
  beam(a,[0,.665,.158],[0,4.689,.158],.053,c)
  beam(a,[0,.665,.158],[0,.514,1.214],.058,c)
 }
 seed=save
}
{
 const p=euston,save=seed,ivory=0xe4decb
 seed=6198297
 const lawn=(x,z)=>{
  const dome=softstep(-9.146,-16.314,x)*softstep(-37.687,-31.183,x)
  const shoulder=softstep(128.471,132.762,z)
  const ease=softstep(143.723,140.451,z)
  return .108+(.701+.061*Math.sin(x+z*.88))*dome*shoulder*ease
 }
 gardenSurface(p,-36.537,-8.991,128.477,143.716,(x,z)=>{
  const a=softstep(2.563,1.924,Math.abs(x+27.076))*softstep(128.295,130.946,z)*softstep(133,132.489,z)
  return [lawn(x,z)+a*.018,.191+a*.612,0,.114]
 },.302).userData.paved=false
 pathSlope(p,-26.932,128.408,-26.986,130.901,1.22,lawn,'paving',0xaba597,7)
 const step=group(-26.995,0,131.854,pi,p)
 for(let i=0;i<4;i++){
  let z=i*.263,y=1.412-i*.238,b=lawn(-27,131.854-z)-.116
  box(step,0,(b+y)*.5,z,1.337,y-b,.27,0x7c7367,'cement')
 }
 for(let s of [-1,1]){
  const x=s*.713
  for(let z of [-.481,.954]){
   let y=z<0?1.421:.623
   box(step,x,y+.439,z,.117,1.122,.124,ivory)
   box(step,x,y+.981,z,.156,.083,.166,ivory)
  }
  for(let i=0;i<12;i++){
   let t=i/11
   post(step,x,1.854-.804*t,-.436+1.369*t,.028,.796,ivory)
   for(let y of [1.643,2.107])post(step,x,y-.804*t,-.436+1.369*t,.045,.106,ivory)
  }
  for(let y of [1.459,2.269])beam(step,[x,y,-.451],[x,y-.813,.938],.047,ivory)
 }
 const ramp=group(-31.813,0,133.312,pi,p),run=2.939
 const ht=x=>1.398-.211*x
 face(ramp,[[0,ht(0),-.743],[run,ht(run),-.743],[run,ht(run),.743],[0,ht(0),.743]],0x826d62,'wood')
 for(let s of [-1,1]){
  const z=.723*s
  for(let i=0;i<=23;i++){
   const x=i*run/23,y=ht(x)
   box(ramp,x,y-.213,z,.12,.422,.112,ivory,'wood')
   if(i===0||i===23){
    box(ramp,x,y+.433,z,.107,1.119,.115,ivory)
    box(ramp,x,y+.984,z,.166,.078,.164,ivory)
   }else{
    post(ramp,x,y+.462,z,.026,.931,ivory)
    post(ramp,x,y+.632,z,.039,.133,ivory)
   }
  }
  for(let y of [.048,.926])beam(ramp,[0,ht(0)+y,z],[run,ht(run)+y,z],.047,ivory)
  beam(ramp,[0,ht(0),z],[run,ht(run),z],.067,0x453c34)
 }
 pathSlope(p,-34.692,133.364,-35.147,133.376,1.411,(x,z)=>.74+softstep(-34.725,-35.206,x)*(lawn(x,z)-.701),'cement',0xb6aa96,3)
 pathSlope(p,-35.151,132.706,-34.961,141.884,1.352,lawn,'cement',0xafa38e,8)
 privacyPanels(p,-36.154,142.687,0,2.553,2.423,0xa79177)
 for(let [x,z,w,h,c] of [[-25.451,131.659,1.196,2.635,0x354731],[-28.655,131.733,.854,2.079,0x33432a],[-29.138,130.331,.553,.979,0x464c26],[-12.518,130.727,1.039,1.281,0x344322],[-13.386,130.89,.925,1.161,0x354527],[-32.565,134.774,.879,2.478,0x22321c],[-33.291,137.367,1.061,2.428,0x3a4c26]])plant(p,x,z,w,h,c)
 hydrangea(p,-28.432,130.648,1.329,.801,0x62723b,[0x8b944d,0xbab56a,0xbac498])
 gardenFringe(p,[-29.227,129.547],[-28.131,132.411],.38,.466,85,[0x4b572b,0x8c953b,0x7a8e4b],lawn)
 gardenFringe(p,[-25.364,130.97],[-26.399,129.323],.353,.266,77,[0x4b6128,0x5b6231],lawn)
 onSite(p,-11.484,137.609,(u,s)=>tree(u,s,9.751,3.466,0x744a3d,25,.786,.153))
 const signboard=group(-12.768,.417,131.189,2.296,p)
 for(let x of [-.914,.914]){
  box(signboard,x,.808,0,.124,1.587,.136,0x2b2928)
  box(signboard,x,1.608,0,.178,.079,.18,0x343231)
  post(signboard,x,1.681,0,.054,.114,0x242526)
 }
 sign(signboard,0,1.275,.045,1.746,1.161,'rgba(0,0,0,0)',(g,t)=>{
  g.lineWidth=.029;g.strokeStyle='#657c96';g.fillStyle='#ecf0ec';g.beginPath()
  g.moveTo(.035,.469);g.lineTo(.148,.446);g.lineTo(.148,.229);g.lineTo(.628,.207)
  g.bezierCurveTo(.724,-.037,1.068,-.019,1.127,.206)
  for(let [x,y] of [[1.591,.228],[1.602,.449],[1.716,.469],[1.716,.985],[1.512,.985],[1.476,1.047],[1.038,1.047],[.891,1.139],[.752,1.047],[.244,1.047],[.172,.985],[.035,.985]])g.lineTo(x,y)
  g.closePath();g.fill();g.stroke()
  g.fillStyle='#3ba3b5';g.fillRect(.746,.143,.245,.25)
  g.fillStyle='#92b951';g.beginPath();g.moveTo(.744,.396);g.lineTo(.901,.238);g.lineTo(1.003,.396);g.fill()
  t('CANADIAN MENTAL HEALTH',.883,.558,.104,1.405,'#496180')
  t('ASSOCIATION',.884,.71,.112,1.16,'#496180')
  g.fillStyle='#788090';g.fillRect(.219,.787,1.311,.012)
  t('Prince Edward Island',.88,.908,.071,.991,'#6b803d')
 })
 seed=save
}
