// Street View source: Hearth hedge and front bed (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=gqb5CCB7CtW_t4TIhxYyyw&heading=318&pitch=-8&fov=85.08
// This is a raised bed with two different grades. The paving climbs
// three short steps from the sidewalk and then slopes up to the chairs.
{
 const p=euston,save=seed,stoneTint=0xb59179,iron=0x34383a
 seed=478206
 const slope=(x,z)=>.817-.101*Math.max(z-183.61,0)
 const high=(x,z)=>{
  const side=softstep(68.44,69.114,x)*(1-softstep(79.243,80.39,x))
  return .108+(.319+.187*(1-softstep(183.715,186.452,z)))*side
 }
 gardenSurface(p,68.407,80.566,183.218,186.767,(x,z)=>{
  const path=x>75.241&&x<77.241
  const h=path?Math.min(.353+.09*(186.46-z),slope(x,z)-.017):high(x,z)
  return [h*(1-.81*softstep(186.446,186.687,z)),.221,.81]
 },.209)
 for(let [z,y] of [[186.486,.244],[186.172,.401],[185.857,.582]]){
  box(p,76.468,y*.5,z,1.916,y,.323,stoneTint,'cement')
  box(p,76.468,y-.018,z,1.955,.057,.369,0xc69f82,'cement')
 }
 pathSlope(p,76.173,183.493,76.466,185.751,1.87,slope,'cement',0xae8a74,7)
 for(let s of [-1,1])for(let j=0;j<6;j++){
  const x=76.184+s*.481+.048*j,z=183.592+j*.365
  beam(p,[x,slope(x,z)+.028,z],[x+.044,slope(x,z+.346)+.028,z+.346],.009,0x926a55)
 }
 const rail=[[77.087,.812,183.613],[77.354,.569,185.773],[77.503,.135,186.591]]
 for(let j=1;j<3;j++){
  const a=rail[j-1],b=rail[j],n=j===1?9:4
  const at=(k,y)=>a.map((f,i)=>f+(b[i]-f)*(k/n)+(i===1?y:0))
  for(let k=1-j%2;k<=n;k++)beam(p,at(k,k===0||k===n?-.049:.129),at(k,.876),k===0||k===n?.024:.011,iron)
  for(let h of [.139,.808,.873])beam(p,at(0,h),at(n,h),h>.82?.029:.015,iron)
 }
 // Irregular, blunt-ended stones. The inner return stops at the stair.
 const rock=new T.BoxGeometry(2,2,2,3,2,3)
 const pos=rock.attributes.position
 for(let i=0;i<pos.count;i++){
  const a=pos.getX(i),b=pos.getY(i),d=pos.getZ(i)
  const rf=(1+.049*Math.sin(31*a+19*b+9*d))*(.701+.32/Math.hypot(a,b,d))
  pos.setXYZ(i,a*rf,b*rf,d*rf)
 }
 rock.computeVertexNormals()
 for(let [u,b,n] of [[68.968,75.43,14],[77.595,79.973,5]])for(let k=0;k<n;k++){
  let x=u+(b-u)*(k+.5)/n,z=186.528-.024*(x-76)**2*.172
  const y=high(x,z)
  part(p,rock,x,y*.619,z,(b-u)*range(.502,.568)/n,y*range(.428,.527),.203,pick([0xb49579,0x927968,0xb19579,0xc8a38c]),'cement').rotation.set(range(-.15,.15),range(-.42,.42),range(-.22,.22))
 }
 for(let [x1,x2,z1,z2] of [[69.172,75.15,183.321,186.343],[77.492,79.586,183.657,186.357]]){
  const n=Math.ceil((x2-x1)/.22)
  const surface=(i,k)=>{
   const x=x1+(x2-x1)*i/n,z=z1+(z2-z1)*k/15
   return [x,high(x,z)+.019,z]
  }
  for(let i=0;i<n;i++)for(let k=0;k<15;k++){
   face(p,[surface(i,k),surface(i+1,k),surface(i+1,k+1),surface(i,k+1)],pick([0x544332,0x534331,0x52412f,0x503d2d]),'lot')
  }
 }
 clippedShrub(p,69.912,.337,184.157,3.51,2.36,1.474,0x708438,.296)
 clippedShrub(p,70.039,.342,185.692,2.514,1.088,1.435,0x9bab43,.68)
 clippedShrub(p,73.431,.354,185.572,2.216,1.372,1.825,0x98af3f,.92)
 clippedShrub(p,74.118,.479,184.18,1.289,.986,1.046,0xb39535,.792)
 clippedShrub(p,78.094,.468,183.951,1.398,1.217,1.138,0xa39345,.781)
 for(let [x,z,r] of [[74.956,185.871,.562],[74.636,185.028,.729],[78.205,185.868,.555],[79.256,183.636,.661],[79.576,185.094,.427]]){
  hostaClump(p,x,high(x,z),z,r,r*1.057,0x6a892c,0xc0bf64,28)
 }
 // Pink hydrangeas to the right of the clipped chimney hedge.
 const spike=new T.IcosahedronGeometry(1,0)
 for(let j=0;j<13;j++){
  let x=range(71.538,72.214),z=range(184.557,185.633),y=range(.881,1.648)
  beam(p,[71.981,.414,185.066],[x,y,z],.011,0x796645)
  for(let s of [-1,1]){
   part(p,spike,x+s*.069,y-.227,z,.127,.085,.054,0x678332).rotation.z=s*.466
   for(let n=0;n<5;n++)part(p,spike,x+.088*Math.cos(n*1.257),y+s*.045,z+.088*Math.sin(n*1.257),.073,.079,.064,pick([0xd49281,0xebbfa8,0xd0928f,0xffddd6]))
  }
 }
 for(let u of [75.171,77.566]){
  for(let j=0;j<3;j++){
   const x=u+.131*j,z=184.184+j*.701
   post(p,x,high(x,z)+.119,z,.168,.243,0x494337)
   floweringBorder(p,[[x-.133,z],[x+.146,z]],high(x,z)+.221,.311,0x49642f,[0xe8404a,0xc53d55,0xed7c76,0xeaaf4b])
  }
 }
 for(let [a,b,z] of [[68.995,75.192,186.43],[77.68,80.124,186.418],[71.461,72.29,185.86],[78.328,78.947,185.074]]){
  gardenFringe(p,[a,z],[b,z-.03],.133,.248,Math.ceil((b-a)*58),[0x566226,0x789039,0x696630],high)
 }
 const fence=group(78.177,.224,182.77,0,p)
 cycloneFence(fence,0,0,0,1.782,1.226)
 cycloneFence(fence,1.786,0,pi*.5,6.368,1.21)
 beam(p,[79.895,1.673,182.306],[80.469,.041,185.56],.028,0xc1bdb3)
 const binPos=p.localToWorld(v(80.214,.124,183.691))
 bin(binPos.x,-binPos.z,0x668751,.124,-1.208)
 seed=save
}
