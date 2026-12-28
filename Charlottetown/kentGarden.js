// Street View source: Applied Science campus sign (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=qdNb1uxM_4_42Wc-0VpdHg&heading=160&pitch=-5&fov=48.68
// The raised west door and the lower double doors have different
// approaches. The upper path curves between the end screen and the tree.
// Sections from the back edge of each cap to the lower paving.
// The maple obscures several joints. Interpolate between the visible
// ends of the two flights, sharing the profile with the walk camera.
const scienceTiers=[
 [318.393,261.507,1.97,316.91,267.468],
 [319.312,261.429,1.996,317.49,267.82],
 [320.17,261.746,2.037,318.01,268.214],
 [321.042,262.169,2.095,318.536,268.673],
 [321.906,262.609,2.135,319.082,269.161],
 [322.744,263.127,2.166,319.668,269.727],
 [323.541,263.719,2.217,320.204,270.317],
 [324.24,264.344,2.236,320.716,270.891],
 [324.866,265.056,2.269,321.235,271.469],
 [325.371,265.891,2.312,321.695,272.03],
 [325.774,266.756,2.328,322.09,272.648],
 [326.11,267.627,2.31,322.49,273.218],
 [326.474,268.554,2.282,322.87,273.739],
 [326.809,269.434,2.264,323.27,274.187],
 [327.091,270.263,2.241,323.62,274.653],
 [327.414,271.082,2.216,324.028,275.107],
 [327.837,271.809,2.194,324.396,275.469],
 [328.298,272.49,2.166,324.722,275.792],
 [329.372,273.16,2.183,325.114,276.818],
 [330.414,273.813,2.212,325.468,277.789]
]
{
 const p=euston,save=seed
 seed=300137
 const sat=t=>Math.min(1,Math.max(0,t))
 const herb=(x,z)=>{
  const west=sat((338-x)/4)*sat((x-314)/7)
  // The ridge follows the upper landing down toward the lamp. Keep
  // the brown door visible across the top from the east on Kent.
  const terrace=.094+sat((z-254.6)/7.3)*(.809+west*sat((z-256)/10)*(.984-.67*sat((z-266)/8)))
  // Use the same rotated landing for the soil and the camera.
  const u=(x-315.519)*Math.cos(1.177)-(z-266.858)*Math.sin(1.177)
  const t=(x-315.519)*Math.sin(1.177)+(z-266.858)*Math.cos(1.177)
  const landing=Math.min(1.44,Math.max(.046,.055+.274*u))
  const cut=sat((2.22-Math.abs(t-.657))/1.141)*sat((8-u)/1.36)*sat((u+.96)/.87)
  // Follow the narrow stone course. Beneath the side entrance
  // the path climbs to the sill and then falls away toward the racks.
  const crown=261.67+.687*Math.max(0,x-318.615)
  const face=sat((z-254.356)/(crown-254.356))
  const upper=1.852+.521*sat((x-318.45)/12)
  const rise=.046+(upper-.046)*face**.786
  const reach=sat((x-317.513)/2.408)*sat((337.582-x)/1.167)*sat((crown+5.81-z)/5.11)
  const bank=(terrace+(rise-terrace)*reach)*(.035+.965*sat((x-314)/3.24))
  // Drop the end of the old terrace into the loading drive. The
  // pavement and the grass now follow the same grade at the edge.
  const end=sat((x-386)/10)
  const apron=sat((z-270.467)/1.891)*sat((x-329.09)/1.987)*sat((278.041-z)/2.268)*sat((337.6-x)/1.23)
  const ground=(.049*end+(bank+(landing-bank)*cut)*(1-end))*(.05+.95*sat((282.71-z)/5.2))
  const sill=2.132+.03*(x-331.47)
  const verge=sat((z-255.627+.01*(x-314.43))/1.173)
  const turf=ground+(sill-ground)*apron-(ground-.068)*(1-verge)*sat((336.57-x)/.59)
  if(z<260.52)return turf
  // Continue at mall level past the last stone. The bank follows
  // the far handrail before it levels out at the foot of the steps.
  if(z>265.61){
   let a=315.58,b=266.812
   for(const [,,,u,v] of scienceTiers){
    if(x<=u){
     const edge=b+(v-b)*sat((x-a)/(u-a))
     if(z>=edge)return .045
     break
    }
    a=u;b=v
   }
   if(x>325.468&&z>=277.789){
    return .045+sat((x-325.468)/4.84)*sat((282.71-z)/4.921)*(turf-.045)
   }
  }
  // Look up the two straight sections bracketing this point.
  // Each one starts at the ridge. Its far end is on the mall.
  let last
  for(let i=0;i<scienceTiers.length;i++){
   const [a,b,h,c,d]=scienceTiers[i],u=c-a,v=d-b
   const side=(x-a)*v-(z-b)*u
   if(i&&side<=0&&last.side>=0){
    const k=last.side/(last.side-side||1)
    const t=last.t*(1-k)+k*((x-a)*u+(z-b)*v)/(u*u+v*v)
    const rise=last.h+(h-last.h)*k
    const at=.092+(rise-.092)*(1-sat(t))
    const blend=sat((t+.127)/.118)
    return turf+(at-turf)*blend
   }
   last={side,t:((x-a)*u+(z-b)*v)/(u*u+v*v),h}
  }
  // Blend the garden down the outside of the second rail.
  const side=(x-330.414)*.627+(z-273.813)*.779
  if(x>325.468&&z>273.348&&side>0){
   const t=sat(((330.414-x)*.779+(z-273.813)*.627)/6.346)
   return turf+(.071+(1-t)*2.112-turf)*sat((3.45-side)/3.35)*sat((z-273.348)/.465)
  }
  return turf
 }
 gardenSurface(p,314,336.57,255.382,282.71,(x,z)=>[herb(x,z)],.214)
 gardenSurface(p,336.56,396.18,254.99,266.07,(x,z)=>[herb(x,z)],.447)
 // Ease into the sidewalk at the bottom. Flare the top into the
 // landing under the side door and stop flush against the brickwork.
 const route=[[311.29,256.812],[314.18,256.59],[317.61,256.445],[320.247,256.493],
  [322.568,257.775],[324.313,259.484],[325.481,261.379],[326.446,263.457],
  [327.535,265.902],[328.611,268.51],[329.798,270.803],[331.711,272.092],
  [333.615,273.026],[336.33,273.31]]
 const curve=new T.CatmullRomCurve3(route.map(([x,z])=>new T.Vector3(x,0,z)))
 function section(t){
  const {x,z}=curve.getPoint(t),dir=curve.getTangent(t)
  const d=sat((x-329.71)/3.482),w=1.042+1.551*d
  return [-1,-.5,0,.5,1].map(k=>{
   const u=x+dir.z*k*w,v=z-dir.x*k*w
   return [u,herb(u,v)+.044,v]
  })
 }
 for(let i=0;i<130;i++){
  const a=section(i/130),b=section((i+(i%6===5?.953:1))/130)
  for(let j=0;j<4;j++)
   face(p,[a[j],a[j+1],b[j+1],b[j]],i%12<6?0xd2c0a9:0xd5c3ae,'cement')
  for(let j of [0,4]){
   const low=([x,y,z])=>[x,y-.098,z]
   face(p,[a[j],b[j],low(b[j]),low(a[j])],0xa6927b,'cement')
  }
 }
 // Fill the turn between the first tread and the curved path.
 const forecourt=[[328.251,272.477],[329.61,270.895],[332.962,272.512],[332.33,274.723],[330.412,273.818]]
 const center=[330.487,272.694]
 function fan([x,z],[u,v],i){
  const k=i/9,a=x+(u-x)*k,b=z+(v-z)*k
  return [a,herb(a,b)+.052,b]
 }
 for(let i=0;i<forecourt.length;i++){
  const a=forecourt[i],b=forecourt[(i+1)%forecourt.length]
  face(p,[fan(center,a,0),fan(center,a,1),fan(center,b,1)],0xd3c0aa,'cement')
  for(let j=1;j<9;j++)face(p,[fan(center,a,j),fan(center,a,j+1),fan(center,b,j+1),fan(center,b,j)],0xd3c0aa,'cement')
 }
 // Entry walk narrows toward the glazed doors. Expand to touch both
 // sides of each landing and keep the slope continuous at the joints.
 for(let i=0;i<19;i++){
  const pt=(side,k)=>{
   const f=k/19,z=254.52+7.09*f,x=366.338+side*(3.632-1.991*f)
   return [x,herb(x,z)+.036,z]
  }
  face(p,[pt(-1,i),pt(-1,i+.994),pt(1,i+.994),pt(1,i)],i%3===0?0xc9bdac:0xcfc4b4,'cement')
 }
 for(let s of [-1,1])for(let i=0;i<12;i++){
  const x=366.338+s*(3.817-i*.124),z=256.3+i*.476
  hostaClump(p,x,herb(x,z),z,.576,.447,0x43632a,0xd6ce9b)
 }
 for(let [x,z] of [[336.08,256.41],[362.48,256.8],[370.33,256.48]]){
  const q=group(x,herb(x,z),z,0,p)
  post(q,0,.157,0,.257,.32,0xbdb4a6,'cement')
  post(q,0,1.762,0,.068,3.24,iron)
  for(let [r,y,h] of [[.176,.361,.136],[.122,.55,.311],[.089,1.071,.891],[.137,3.33,.178],[.287,4.054,.077],[.21,4.129,.084],[.074,4.227,.127]])post(q,0,y,0,r,h,0x272728)
  part(q,new T.CylinderGeometry(.239,.091,.647,8),0,3.716,0,1,1,1,0xe4d7b8,'lamp')
  for(let j=0;j<6;j++){
   const a=j*pi/3
   beam(q,[.098*Math.cos(a),3.411,.098*Math.sin(a)],[.258*Math.cos(a),4.041,.258*Math.sin(a)],.024,iron)
  }
  luminaire(q,0,3.72,0)
 }
 const q=group(360.29,herb(360.29,259.25),259.25,pi,p)
 for(let x of [-.735,.735]){
  post(q,x,.103,0,.145,.219,0xafa9a1,'cement')
  post(q,x,.93,0,.051,1.852,iron)
  post(q,x,1.859,0,.063,.054,0x998256)
 }
 box(q,0,1.527,0,1.47,.622,.083,iron)
 sign(q,0,1.527,.044,1.46,.615,'#1c1919',g=>{
  g.textAlign='center';g.textBaseline='middle';g.fillStyle='#efd197'
  for(let [y,t] of [[.091,'CENTRE for'],[.245,'APPLIED SCIENCE'],[.397,'& TECHNOLOGY'],[.547,'P R I N C E   O F   W A L E S   C A M P U S']]){
   g.font='bold '+(y>.5?.065:.152)+'px Georgia, serif'
   g.fillText(t,.73,y,1.36)
  }
 })
 for(let x of [362.03,371.71]){
  const b=group(x,herb(x,255.29),255.29,pi,p)
  post(b,0,1.198,0,.031,2.431,0x898985)
  box(b,0,2.146,0,.34,.539,.03,white)
  decal(b,0,2.263,.022,.29,.163,'NO P','#f2efeb','#9f3129')
  decal(b,0,2.027,.022,.232,.194,'P','#2e5583')
  if(x<365)decal(b,0,1.67,.022,.32,.142,'PARKING','#ddbf4e','#252622')
 }
 // Stepped block retaining wall and grasses at the upper entrance.
 for(let j=0;j<4;j++)for(let i=0;i<9-j;i++){
  const z=258.2+i*.84+j*.84
  box(p,336.319,herb(336.319,z)+.143+.281*j,z,.484,.272,.821,0xa29882,'cement')
 }
 for(let [x,z,r] of [[330.754,262.262,.57],[332.567,262.613,.613],[334.147,262.773,.627],
  [330.83,263.581,.54],[333.569,264.049,.64],[331.167,265.132,.555],
  [334.59,265.595,.514],[334.836,267.258,.494],[332.715,266.262,.451]]){
  gardenFringe(p,[x-.24,z],[x+.24,z],r,1.281,233,[0xaa8350,0xbda166,0xc9aa70,0xe3c284],herb)
  gardenFringe(p,[x-.306,z-.391],[x+.373,z-.374],r,.213,67,[0x506034,0x6d6c39,0x8b7336],herb)
 }
 for(let z of [275.985,276.526,277.141])gardenFringe(p,[330.85,z],[334.721,z],.376,1.115,443,[0x998356,0xccac6b,0xaa8d59],herb)
 for(let [x,z,h,w] of [[344.07,258.49,6.6,1.59],[358.41,257.78,7.45,1.68],[372.99,257.57,7.4,1.74],[328.775,257.806,5.08,1.67]])
  onSite(p,x,z,(u,v)=>tree(u,v,h,w,0x50692c,17,.62))
 // Perforated parking post on the other side of the red hydrant.
 const postBase=group(327.261,herb(327.261,256.668),256.668,pi-.086,p)
 box(postBase,0,1.413,0,.054,2.875,.031,0x928f84)
 for(let i=0;i<48;i++)box(postBase,0,.114+i*.049,.016,.013,.013,.004,0x343336)
 box(postBase,0,2.684,0,.326,.37,.042,0xa69f98)
 sign(postBase,0,2.684,.024,.312,.355,'#ece8e0',(g,t)=>{
  t('P',.156,.161,.183,.188,'#292531')
  g.strokeStyle='#ad2728'
  g.lineWidth=.022
  g.beginPath()
  g.arc(.156,.159,.123,0,tau)
  g.moveTo(.071,.072);g.lineTo(.242,.249);g.stroke()
  g.fillStyle='#26232a'
  for(let x of [.08,.221])g.fillRect(x,.3,.026,.013)
 })
 recordParcel(postBase,0,0,.059,.057,false,2)
 const hydrant=group(323.466,herb(323.466,256.107),256.107,0,p)
 post(hydrant,0,.42,0,.129,.84,0xa02a22)
 post(hydrant,0,.838,0,.157,.126,0x375d46)
 post(hydrant,0,.951,0,.044,.113,0x524b41)
 post(hydrant,0,.665,0,.087,.465,0x9f2923).rotation.z=pi/2
 for(let i of [-1,1]){
  post(hydrant,i*.224,.665,0,.096,.067,0x395c49).rotation.z=pi/2
  post(hydrant,i*.269,.665,0,.041,.035,0x515b49).rotation.z=pi/2
 }
 for(let i=0;i<8;i++)post(hydrant,.131*Math.cos(i*pi/4),.913,.131*Math.sin(i*pi/4),.014,.031,iron)
 for(let h of [.078,.779])post(hydrant,0,h,0,.15,.054,0x8e3426)
 recordParcel(hydrant,0,0,.358,.278,false,2)
 seed=save
}
