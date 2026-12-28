// Street View source: Leaning pole by the parking lot (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=ab5YCdIfTj5fdgIRdaAy9Q&heading=0&pitch=-5.5&fov=93.31
// Timber edging and patches of bare soil by the leaning pole. The bed
// flattens towards the two stems, then drops to three different surfaces.
{
 const save=seed
 seed=282434
 const start=x=>112.921-.535*softstep(281.34,282.862,x)+.112*softstep(282.919,283.978,x)
 const height=(x,z)=>{
  const [,edge,,lip]=shopCross(x)
  const face=softstep(edge,115.524,z),rear=softstep(start(x)-.06,114.006,z)
  const left=softstep(279.06,279.544,x),right=softstep(284.193,283.799,x)
  const blend=.716-.069*rear+.039*softstep(280.238,282.431,x)-.254*softstep(114.021,115.626,z)
  const slight=left*right*face*rear*(.016*Math.cos(x*4.736+z*.4)*Math.cos(z*4.93+x*.45)+.009*Math.sin(11*z)*Math.cos(9.8*x))
  const pole=.06*softstep(.643,.069,Math.hypot(x-283.322,z-115.779))
  const h=lip+(blend-lip)*face+pole+slight
  const side=shopFrontH(x,z)+.012+.072*softstep(115.416,115.55,z)*face
  const high=side+(h-side)*right
  const plain=collegeH(x,z)
  return plain+(high-plain)*left*softstep(start(x),start(x)+.386,z)+.009
 }
 const at=(x,z,b=0)=>[x,height(x,z)+b,z]
 const point=(s,t)=>{
  const x=279.071+5.117*s
  const z=start(x)+(shopCross(x)[1]+.012-start(x))*t
  return at(x,z)
 }
 // Dark inside the boards, dry grass mixed in towards the pavement.
 for(let i=0;i<54;i++)for(let j=0;j<38;j++){
  const a=i/54,b=(i+1)/54,u=j/38,t=(j+1)/38
  const begin=point(a,u)
  const f=Math.sin(begin[0]*2.598+begin[2]*1.62)+Math.sin(begin[0]*8.14-begin[2]*3.411)
  const dry=f*.151+(j<4||j>=32||i<=3?.79:.27)+range(-.061,.091)
  const col=dry>.545?pick([0x957759,0x927657,0x897253]):dry>.222?0x806653:0x796250
  face(p,[begin,point(a,t),point(b,t),point(b,u)],col,'lot')
 }
 for(let [x,z,u,t,h0,h1,w] of [
  [282.188,115.627,284.185,115.599,.519,.475,.089],
  [284.185,115.599,284.096,113.546,.475,.655,.1],
  [284.096,113.546,283.83,112.664,.655,.756,.095],
  [283.83,112.664,282.822,112.421,.756,.84,.101],
  [279.238,112.978,279.14,114.66,.708,.547,.046],
  [279.14,114.66,279.185,115.496,.547,.223,.04]
 ]){
  const d=Math.hypot(x-u,z-t)
  const timber=group((x+u)*.5,(h0+h1)*.5,(z+t)*.5,Math.atan2(z-t,u-x),p)
  timber.rotation.order='YXZ';timber.rotation.z=Math.atan2(h1-h0,d)
  box(timber,0,-.094,0,Math.hypot(d,h1-h0)+.033,.187,w,x>280?0x9a8974:0x73685d,'wood')
  for(let side of [-1,1]){
   const end=side*(d*.5-.053)
   post(timber,end,.002,0,.009,.009,0x4f504b)
   if(w>.061)box(timber,end,-.082,w*.613,.058,.195,.052,0x95836e,'wood')
  }
 }
 // Fallen leaves, chips, fine stems and a low scattering of grey-green rosettes.
 for(let i=0;i<1353;i++){
  const x=range(279.117,284.157),z=range(start(x)+.039,shopCross(x)[1]-.029)
  const q=at(x,z,.006),a=range(-pi,pi),length=range(.012,.045),w=range(.004,.021)
  const col=pick([0x99653c,0x553827,0x5e5435,0xa1853b,0x908853,0x707049,0x847266,0x694831,0x6a6136])
  const dx=Math.cos(a),dz=Math.sin(a)
  const pt=(k,s,b)=>at(x+dx*k*length+dz*s*w,z+dz*k*length-dx*s*w,b)
  face(p,[q,pt(.593,1,.009),pt(1.18,0,.012),pt(.61,-1,.008)],col)
  if(i%5===0||z>115.63||x<279.2){
   const c=pick([0x666b32,0x6b6e4d,0x9b874d,0x5b6a38,0x6c8054])
   for(let j=0;j<3;j++)face(p,[pt(.72,1,.001),pt(1.36,j-1,.032+.018*j),pt(.42,0,.005)],c)
  }
 }
 // INCLUDE fitzroyFruitTrees
 recordParcel(p,281.611,114.251,5.079,2.69,false,1)
 seed=save
}
