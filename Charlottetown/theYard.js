// Street View source: 26 Maloney Drive (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=S6IwPFGIbs2PrCUTnpzXqw&heading=315&pitch=-1&fov=93.01
// Terrain and landscaping at the driveway.
function softstep(a,b,t){let x=Math.max(0,Math.min(1,(t-a)/(b-a)));return x*x*(3-2*x)}
function stripYard(p,u,v0,n,m,getPoint){
 const pos=[],fields=[],ix=[]
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
  let idx=pos.length/3
  let [x,y,z,g,t,c]=getPoint(i/n,j/m)
  pos.push(x-u,y,z-v0)
  fields.push(g,t,c)
  if(i&&j)ix.push(idx-n-2,idx-n-1,idx,idx,idx-1,idx-n-2)
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 geo.setAttribute('fields',new T.Float32BufferAttribute(fields,3))
 geo.setIndex(ix);geo.computeVertexNormals()
 return part(p,geo,u,0,v0,1,1,1,white,'yard')
}
function yardHeight(x,s){
 const edge=path(s)+.5*path(s,2)
 const t=Math.max(0,x-edge)
 let border=softstep(111.7,114.761,s)*softstep(139.5,135.364,s)*softstep(29.5,24.135,x)
 let lawn=softstep(120.392,124.158,s)*softstep(136.372,130.48,s)
 let hill=.015+softstep(-1.08,5.788,t)*(.187+.838*lawn)
 hill-=.517*softstep(15.716,24.643,x)*lawn
 hill+=.04*Math.sin(s*1.78+x*.652)*Math.cos(x*1.27)*Math.min(t,1)
 return .016+border*hill
}
{
 const edge=s=>driveMargin(s,1)
 const drive=x=>117.616+.23*Math.sin(.41*x)+.584*softstep(9.41,17.314,x)+.711*softstep(17.3,23.42,x)
 const walk=x=>126.879+.51*Math.sin((x-6.17)*.347)+.787*softstep(10.28,13.473,x)
 function get(x,s){
  const d=Math.abs(s-drive(x))-(1.596-.49*softstep(7.1,16.45,x)+.173*Math.sin(x*.919))
  const w=Math.abs(s-walk(x))-(.242+.026*Math.sin(x*6.381))
  const gravel=softstep(.26,-.221,d)*softstep(28.182,22.763,x)
  const worn=softstep(.154,-.139,w)*softstep(14.414,13.287,x)*(.553+.447*softstep(7.902,9.276,x))
  const ruts=.142+.702*softstep(.51,0,Math.abs(Math.abs(s-drive(x))-.668))
  return [gravel,worn,ruts]
 }
 stripYard(root,16,-126,137,184,(u,v0)=>{
  let s=111.7+27.8*v0,road=edge(s)-.031
  let x=road+u*(29.51-road)
  let [g,t,c]=get(x,s)
  return [x,yardHeight(x,s)-.016*c*g-.009*t,-s,g,t,c]
 })
 // INCLUDE tufts
}
 // Rounded black waste carts, hinges, hollow grab handle and twin wheels.
 function wheelie(x,s,yaw,c,scale=1,height=0){
   let cart=group(x,height,-s,yaw)
   cart.scale.setScalar(scale)
   const mat=new T.CylinderGeometry(.424,.332,.878,4,1)
   mat.rotateY(pi/4)
   part(cart,mat,0,.533,0,.885,1,1.021,c)
   box(cart,0,.988,0,.598,.062,.692,c)
   box(cart,0,1.048,0,.583,.076,.667,c)
   for(let a of [-1,1]){
    post(cart,a*.262,.124,-.204,.119,.087,0x191b1b).rotation.z=pi*.5
    post(cart,a*.311,.124,-.204,.061,.013,0x50504b).rotation.z=pi*.5
    box(cart,a*.214,.964,-.36,.081,.187,.103,c)
    box(cart,a*.129,1.088,0,.059,.04,.482,c)
   }
   post(cart,0,.978,-.435,.026,.557,0x47484a).rotation.z=pi*.5
   box(cart,0,1.092,.302,.214,.016,.079,iron)
   shade(cart,0,0,1.32,1.46)
 }
{
 for(let [x,s,a] of [[6.956,39.38,1.89],[6.142,39.659,1.376],[8.191,51.119,-1.173],[8.882,51.239,-1.627],[9.267,65.963,1.449],[9.931,65.74,1.245],[8.949,77.525,-1.661],[8.943,78.555,-1.597],[9.14,95.52,-1.691],[9.04,94.517,-1.107],[7.445,105.947,1.571]]){
  wheelie(x,s,a,[6.956,8.882,9.267,8.949,9.14].includes(x)?0x3c5135:0x25292c,.98,.026)
 }
 wheelie(7.354,120.168,-.18,0x252a2e,.963,.006)
 wheelie(17.744,122.927,.829,0x374c29,1,yardHeight(17.744,122.927))
 wheelie(-2.355,136.947,1.662,0x272b2b,1,.025)
 wheelie(-2.123,136.146,1.433,0x475f3b,.961,.026)
 wheelie(-1.951,135.331,1.547,0x344834,.995,.028)
 let co=group(5.633,0,-145.324,-.136)
 wheelie(5.217,146.848,.377,0x30353b,1,.019)
 wheelie(5.213,147.61,.331,0x24282c,.942,.021)
 wheelie(6.188,145.769,.469,0x4c673c,.969,.026)
 wheelie(6.981,145.63,.363,0x455a35,.96,.024)
 // Upturned black container, gridded base and four green wire legs.
 // The adjacent yellow sleeve belongs to the pole in maloney.js.
 const pot=group(10.023,.016,-137.79,-1.823)
 const tub=new T.CylinderGeometry(.369,.434,.317,4)
 tub.rotateY(pi*.25)
 part(pot,tub,0,.178,0,1.057,1,1.09,0x1c1d21)
 box(pot,0,.351,0,.576,.044,.579,0x27292f)
 for(let i=0;i<3;i++)for(let j=0;j<3;j++)
  box(pot,(i-1)*.18,.373,(j-1)*.18,.158,.016,.149,0x383b42)
 for(let a of [-1,1]){
  for(let b of [-1,1])beam(pot,[a*.314,.056,b*.323],[a*.335,.804,b*.359],.009,0x3c7769)
  beam(pot,[a*.309,.213,.316],[a*.31,.233,-.323],.011,0x366358)
  beam(pot,[-.313,.013,a*.324],[.317,.013,a*.324],.012,0x3b665b)
 }
 shade(pot,0,0,1.175,1.18)

}
