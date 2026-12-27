// Street View source: Bags, green bins and gravel tracks (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=oqV2ILR3D3cYFg0UF_L7UQ&heading=341&pitch=-4&fov=66.25
// Green track beside the white shutters, then two short paths with
// different slopes leading to the concrete steps at 25 and 27.
{
 const p=euston,save=seed
 seed=387819
 const base=(x,z)=>{
  if(x<106.57)return .043+.222*softstep(103.151,104.54,x)*(1-softstep(182.082,186.676,z))
  if(x<117.743)return .124+.409*(1-softstep(182.955,186.68,z))*(1-.543*softstep(116.338,117.674,x))
  return .124+.501*(1-softstep(180.814,186.68,z))*(1-.521*softstep(128.091,129.641,x))
 }
 gardenSurface(p,103.154,106.681,165.316,186.73,(x,z)=>{
  const tire=.825*Math.exp(-((Math.abs(x-104.867-.093*Math.sin(z*1.03))-.814)**2)/.089)
  return [base(x,z),tire,.33*tire+.358*softstep(104.3,105.6,x)]
 },.188)
 gardenSurface(p,106.559,117.721,182.885,186.754,(x,z)=>[base(x,z),.062,(1-softstep(183.174,183.642,z))*.757],.223)
 gardenSurface(p,117.725,129.553,179.977,186.765,(x,z)=>{
  const b=.993*(1-softstep(181.505,182.58,z))+.422*(1-softstep(181.973,183.984,z))*(1-softstep(1.381,2.418,Math.abs(x-123.41)))
  return [base(x,z)*(1-.904*softstep(127.111,127.498,x)*softstep(181.695,182.219,z)),.064,Math.min(.943,b)]
 },.235)
 pathSlope(p,111.542,184.486,111.701,186.706,.829,base,'cement',0xb39a7f,4)
 pathSlope(p,123.389,184.346,123.415,186.75,1.78,base,'cement',0xb9a98f,4)
 cycloneFence(p,103.199,166.942,.027,3.406,1.58)
 onSite(p,103.815,165.312,(x,s)=>tree(x,s,9.861,3.09,0x718232,26,1.466,.186))
 for(let i=-1;i<2;i++){
  let x=105.869-.083*i,z=180.384+.729*i
  onSite(p,x,z,(u,s)=>bin(u,s,[0x3f4c3b,0x60723a,0x708a41][i+1],base(x,z),-pi*.5-1.253))
 }
 onSite(p,129.742,179.433,(u,s)=>bin(u,s,0x617f39,.144,-1.231))
 gardenFringe(p,[103.383,183.82],[103.332,169.733],.14,.352,1023,[0x5d7630,0x6d7a2d,0x7d863c],base)
 gardenFringe(p,[106.572,183.614],[110.709,183.36],.178,.143,187,[0x7a742e,0x946534,0x90a046],base)
 gardenFringe(p,[112.306,183.573],[116.885,183.364],.241,.248,337,[0x6d862e,0x71842d,0x869143],base)
 // The garden borders tuck beneath the paired windows. The small dark
 // rose beside the right railing is lower than its counterpart at left.
 for(let [x,z,w,h,d,c] of [[118.215,181.022,1.228,1.626,1.069,0x3e562b],[119.502,180.925,1.609,1.293,1.214,0x415327],
  [120.901,181.891,1.171,1.025,.877,0x334421],[126.863,180.853,1.587,1.391,1.166,0x4c5828],[128.482,180.834,1.42,.946,1.292,0x472b2e],
  [125.753,181.842,1.131,.716,.959,0x384b23]]){
  clippedShrub(p,x,base(x,z)-.011,z,w,h,d,c,.803)
  const start=seed
  for(let j=0;j<50;j++){
   const a=j*2.39996,lat=range(-1.22,1.332),r=.52*Math.cos(lat)
   const u=x+w*Math.cos(a)*r,q=z+d*Math.sin(a)*r,v=base(x,z)+h*(.52+.475*Math.sin(lat))
   pushFrond(p.localToWorld(new T.Vector3(u-.046*Math.cos(a),v-.052,q-.047*Math.sin(a))),p.localToWorld(new T.Vector3(u+.042*Math.cos(a),v+.124,q+.052*Math.sin(a))),.177,c,range(1.032,1.69),2,a)
  }
  seed=start
 }
 const bud=new T.IcosahedronGeometry(1,0)
 for(let [x,z,radius,h,c] of [[120.84,182.156,.584,.828,0xc64656],[121.275,182.193,.341,.77,0xd74964],[128.149,181.367,.646,.754,0xb64e63],[125.669,182.217,.291,.537,0xc8638a]]){
  const o=group(x,base(x,z),z,0,p)
  for(let k=0;k<17;k++){
   const a=range(0,tau),t=range(.2,1)*radius,u=t*Math.sin(a),b=t*Math.cos(a)
   const y=h*(1.336-t*.451)+range(-.211,.068)
   beam(o,[u*.296,.034,b*.251],[u,y,b],.009,0x385724)
   for(let v of [-1,1])part(o,bud,u+v*.036,y-.149,b,.063,.091,.04,pick([0x355029,0x536724])).rotation.z=-v*.51
   for(let j=0;j<5;j++)part(o,bud,u+.034*Math.cos(j*1.257),y,b+.035*Math.sin(j*1.257),.051,.044,.051,pick([c,0xb93552,0xe99898]))
  }
 }
 for(let [x,z,r] of [[118.887,181.895,.621],[119.676,181.918,.681],[121.684,183.006,.756],[122.042,183.406,.584],
  [124.784,183.46,.583],[125.369,183.033,.697],[126.693,181.679,.61],[127.401,181.608,.619]]){
  hostaClump(p,x,base(x,z)-.022,z,r,r*.88,x<121?0x7f972b:0x607928,0x97ac48,49)
 }
 gardenFringe(p,[119.817,182.218],[122.287,183.401],.277,.174,221,[0x576727,0x747934,0x79532d],base)
 gardenFringe(p,[126.836,181.613],[129.092,181.683],.169,.315,221,[0x74882e,0x667631,0x604d27],base)
 // Loose blue sacks gathered around the west pole and a no-parking
 // sign in the verge between the flight of steps and the asphalt strip.
 const sack=new T.DodecahedronGeometry(1,1)
 for(let [x,z,h] of [[106.74,186.134,.282],[106.834,186.564,.223],[107.233,185.919,.209],[107.592,186.443,.269],[107.909,186.519,.238],[108.095,186.123,.271]]){
  const y=base(x,z)
  part(p,sack,x,y+h*.854,z,.212,h,.207,pick([0x477da9,0x4e81ac,0x5376a2])).rotation.y=range(-1,2)
  for(let j=0;j<6;j++){
   let a=j*1.046
   part(p,bud,x+.147*Math.cos(a),y+h*1.347,z+.158*Math.sin(a),.078,.074,.081,pick([0x6da0ba,0x5087ac,0x7cb0d7,0x37659c]))
  }
  for(let s of [-1,1])part(p,bud,x+s*.031,y+h*1.884,z,.033,.053,.032,0x8db4ce).rotation.z=-s*.596
 }
 for(let [x,z,a,arrow] of [[107.258,186.394,-.128,'←'],[126.376,186.463,-.221,'←    →']]){
  const f=group(x,0,z,a,p)
  post(f,0,1.314,0,.023,2.55,0x969a9c)
  box(f,0,2.384,0,.363,.401,.041,0x96978f)
  sign(f,0,2.384,.029,.341,.389,'#f3f2ef',(g,t)=>{
   t('P',.17,.154,.221,.231,'#212125')
   g.lineWidth=.026;g.strokeStyle='#b92a37'
   g.beginPath();g.arc(.17,.157,.126,0,tau);g.moveTo(.078,.071);g.lineTo(.26,.245);g.stroke()
   t(arrow,.171,.337,.077,.314,'#353638')
  })
 }
 seed=save
}
