// Street View source: White bay and side steps (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=EDbO4tMOMD0QKJCBVRmfTw&heading=317&pitch=10&fov=88.44
// The same two-storey projecting form occurs on both sides of the
// crossing, with different widths, frame profiles and floor heights.
function facetedWindows(p,x,w,mid,d,base,top,body,edge,build){
 const q=group(x,0,0,0,p)
 const corners=[[-w*.5,-.018],[-mid*.5,d],[mid*.5,d],[w*.5,-.018]]
 for(let j=1;j<4;j++){
  const [x,z]=corners[j-1],[u,t]=corners[j]
  const a=group((x+u)*.5,0,(z+t)*.5,Math.atan2(z-t,u-x),q)
  const width=Math.hypot(u-x,t-z)
  box(a,0,(top+base)*.5,-.05,width+.036,top-base,.102,body,'side')
  for(let y of [base,top])box(a,0,y,.017,width+.068,.098,.123,edge)
  build(a,width,j===2)
 }
 for(let [u,t] of corners)box(q,u,(top+base)*.5,t,.123,top-base,.117,edge)
 face(q,corners.map(([u,t])=>[u,top,t]),edge)
 box(q,0,base*.5,d*.37,mid+.052,base,d*1.19,0x817b6d,'cement')
 for(let j=1;j<4;j++){
  const [x,z]=corners[j-1],[u,t]=corners[j]
  face(q,[[x,0,z],[u,0,t],[u,base,t],[x,base,z]],0x969085,'cement')
 }
 return q
}
{
 const q=group(0,0,109.51,0,euston),save=seed
 seed=75610278
 const clap=0xe4e3db,sill=0x474a4c,frame=0x62656a,slate=0x454347
 // On the Fitzroy end the roof breaks into a steep gable then flattens
 // above the side entrance. Its lower edge meets the original hip.
 const slope=[[13.793,7.044],[18.751,11.272],[22.254,8.423],[25.654,7.046]]
 for(let j=1;j<slope.length;j++){
  const [x,y]=slope[j-1],[u,h]=slope[j],span=Math.hypot(u-x,h-y)
  const r=group((x+u)*.5,(y+h)*.5,0,0,q)
  r.rotation.z=Math.atan2(h-y,u-x)
  box(r,0,.061,.208,span+.173,.176,.41,slate,'roof')
  box(r,0,-.044,.388,span+.179,.201,.137,sill)
  box(r,0,.091,.442,span+.144,.07,.113,0xb4b4b1)
  face(q,[[x,6.972,.012],[u,6.972,.012],[u,h,.012],[x,y,.012]],clap,'side')
 }
 // Wide horizontal boards on the west portion and a pair of attic lights.
 for(let j=0;j<20;j++)box(q,16.785,.659+j*.319,.012,5.214,.011,.024,0xb3b0ac)
 for(let x of [17.891,19.442]){
  pane(q,x,8.772,.038,.69,1.167)
  drape(q,x,8.772,.685,1.127,.071,0xaca7a0,.17)
 }
 pane(q,24.033,6.087,.055,.704,1.241,1,sill)
 pane(group(25.323,0,-1.693,pi*.5,q),0,5.942,.051,.679,1.18)
 facetedWindows(q,21.287,3.271,1.48,1.041,.754,7.652,clap,frame,(a,w)=>{
  for(let y of [2.458,6.072]){
   box(a,0,y,.026,w-.052,2.288,.119,frame)
   pane(a,0,y,.102,w-.405,1.981,1,0xf4f1ee)
   drape(a,0,y,w-.411,1.92,.117,y>4?0xaaa4a1:0x9b9994,.133)
   box(a,0,y-1.142,.097,w+.034,.099,.145,sill)
  }
  box(a,0,3.983,.082,w+.041,.39,.151,frame)
  for(let i=-3;i<=3;i++){
   const u=w*i*.133
   box(a,u,3.97,.162,.091,.097,.017,sill).rotation.z=.785
   box(a,u,3.979,.172,.038,.039,.019,0xa29f97).rotation.z=.785
  }
  for(let y of [3.74,4.161])box(a,0,y,.099,w+.171,.081,.233,sill)
 })
 pediment(q,21.291,7.569,1.141,3.589,1.613,2.51,clap,sill,slate,'side',.183)
 box(q,21.291,7.556,1.148,3.38,.145,.211,frame)
 for(let s of [-1,1]){
  const f=group(21.291+s*.857,7.514,1.094,0,q)
  for(let i=0;i<4;i++)beam(f,[s*.017,-.416,0],[s*(i+1)*.151,0,0],.023,frame)
  beam(f,[s*.046,-.397,0],[s*.636,0,0],.039,sill)
 }
 // Black six-light door and four cast steps with a landing.
 const a=group(23.872,0,1.329,0,q)
 box(a,0,2.149,-.677,1.996,3.788,1.361,clap,'side')
 pediment(a,0,4.021,.072,2.464,1.062,1.813,clap,sill,slate,'side')
 box(a,0,2.327,.039,1.228,2.819,.142,sill)
 box(a,0,2.301,.123,1.001,2.682,.079,0x393939)
 for(let i=-1;i<=1;i++){
  for(let y of [3.357,3.014]){
   box(a,i*.274,y,.166,.247,.322,.052,0x29292a)
   box(a,i*.274,y,.199,.194,.273,.033,0x161c22,'glass')
  }
  box(a,i*.272,2.031,.171,.23,1.297,.049,0x4b4948,'wood')
 }
 post(a,.427,2.394,.206,.052,.103,0x87755b).rotation.x=pi*.5
 box(a,.803,2.383,.139,.314,.251,.193,0x727271)
 box(a,.809,2.531,.137,.365,.051,.232,0x414342)
 pane(group(1.013,0,-.708,pi*.5,a),0,2.735,.017,.601,.993,1,sill)
 box(a,0,.59,.306,1.385,1.181,.556,0xa0988d,'cement')
 steps(group(0,.394,0,0,a),-.056,.573,.786,1.397,4,.312,0)
 seed=save
}
{
 const p=euston,save=seed
 seed=4627918
 const slope=(x,z)=>.074+softstep(115.316,109.801,z)*(.067+.337*softstep(15.163,18.019,x)*softstep(25.778,24.276,x))
 gardenSurface(p,7.554,25.925,109.212,114.986,(x,z)=>[slope(x,z),.198+.094*Math.cos(z+x*2),0,.15])
 pathSlope(p,23.818,112.496,23.324,115.027,.917,slope,'cement',0x92877a,3)
 const soil=group(0,.352,0,0,p)
 for(let [x,z,c] of [[17.393,110.322,0x383843],[18.203,110.373,0x3e5633]])container(soil,x,z,c)
 container(group(0,.091,0,0,p),25.039,114.564,0x335b3c)
 onSite(p,22.293,111.528,(u,s)=>bush(u,s,1.014,3.855,0x384824))
 plant(p,21.794,111.694,.846,2.738,0x465624)
 plant(p,25.071,111.477,.751,1.62,0x3a502f)
 gardenFringe(p,[19.438,110.191],[22.786,111.391],.423,.422,89,[0x718036,0x4e5d2d,0x45541c],slope)
 gardenFringe(p,[24.689,111.317],[25.593,110.363],.371,.462,67,[0x728337,0x3c4619,0x455423],slope)
 // The width at the sidewalk differs from the width by the shingled wing.
 gardenSurface(p,25.45,32.869,100.932,115.061,(x,z)=>{
  const a=softstep(25.554,25.909,x),b=softstep(32.681,31.953-softstep(110.343,115.055,z)*1.773,x)
  return [.032+.032*Math.cos(.85*x)*Math.sin(z*.681)*.182,a*b,0,.242]
 },.194)
 for(let [x,z,h,c] of [[27.994,103.93,.078,0xbdbdc0],[30.701,103.974,-.12,0x14191d],[31.093,111.279,.252,0x151923]]){
  park(p,x,z,pi+h,c)
 }
 const a=group(29.951,0,101.072,0,p)
 const grey=0x98918b,black=0x2b2b29
 box(a,0,.494,-3.19,7.912,.972,6.38,0xa49b8c,'cement')
 box(a,0,2.428,-3.19,7.896,2.975,6.38,grey,'cedar')
 const wing=group(0,0,-3.19,pi/2,a)
 gable(group(0,0,3.954,0,wing),6.396,7.908,3.873,2.593,grey,0x464a51,undefined,'tin')
 pediment(a,1.046,3.779,.057,6.217,1.995,2.655,grey,white,0x414449,'cedar',.096)
 box(a,-2.933,3.8,-.425,2.023,.225,1.069,0x474744,'roof')
 pane(a,1.051,4.61,.095,.585,.743)
 pane(a,2.019,1.939,.036,1.954,.955,2,white,true)
 pane(a,-3.097,2.493,.055,.966,.739)
 const entry=group(-.918,0,.131,0,a)
 box(entry,0,1.855,0,1.22,2.938,.245,black)
 box(entry,0,3.345,.084,1.361,.119,.36,0x424441)
 box(entry,0,1.821,.128,1.03,2.634,.037,0x333335)
 for(let s of [-1,1])for(let y of [1.016,1.94]){
  box(entry,.234*s,y,.17,.402,.847,.065,0x242524)
  box(entry,.234*s,y,.205,.303,.766,.041,0x363534)
 }
 for(let i=0;i<12;i++){
  const arc=j=>[.365*Math.cos(j*pi/12),2.494+.351*Math.sin(j*pi/12),.178]
  face(entry,[arc(i),arc(i+1),[0,2.493,.178]],0x636565,'glass')
 }
 post(entry,.458,1.735,.218,.054,.095,0x8c8463).rotation.x=pi/2
 steps(entry,0,.105,.501,1.516,3,.28,0)
 lightFixture(a,.523,3.183,.074)
 for(let i=0;i<29;i++){
  const x=range(-3.921,-1.317),h=3.968+Math.min(0,(x+1.603)*.016)
  const t=range(.209,1.246)+(Math.abs(x+2.203)<.414?1.842:0)
  beam(a,[x,h,.314],[x+.08,h-t,.262],.012,0x615338)
  for(let j=0;j<6;j++){
   let y=h-t*r()
   box(a,x+range(-.108,.164),y,.283+range(-.044,.044),.112,.143,.046,pick([0x344221,0x454b29,0x564f31])).rotation.z=range(-1.32,1.32)
  }
 }
 const pickets=group(32.73,0,114.422,pi*.5,p)
 for(let i=0;i<83;i++){
  let x=.153*i,y=range(1.593,1.641)
  box(pickets,x,y*.5,0,.149,y,.049,0xd2d5d7,'wood')
  post(pickets,x,y,0,.074,.049,0xd5d6d5).rotation.x=pi*.5
 }
 for(let x=0;x<11;x+=2.037)box(pickets,x,.803,-.053,.098,1.607,.101,0xc6c9c6)
 for(let y of [.198,1.405])box(pickets,6.317,y,-.051,12.683,.066,.048,white)
 onSite(p,33.361,112.647,(u,s)=>tree(u,s,7.926,3.609,0x52622c,31,.933,.543))
 post(p,33.721,1.304,114.531,.038,2.58,0x777771)
 sign(p,33.742,2.33,114.603,.319,.436,'#e6e6dd',g=>{
  g.fillStyle='#292929'
  g.font='bold .14px sans-serif'
  g.fillText('P',.11,.214)
  g.strokeStyle='#9d261e';g.lineWidth=.021
  g.beginPath();g.arc(.159,.159,.101,0,tau);g.stroke()
  g.beginPath();g.moveTo(.086,.085);g.lineTo(.23,.234);g.stroke()
  g.fillRect(.048,.328,.226,.018)
 })
 seed=save
}
