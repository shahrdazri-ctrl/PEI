// Street View source: Applied Science campus sign (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=qdNb1uxM_4_42Wc-0VpdHg&heading=160&pitch=-5&fov=48.68
// The raised west door and the lower double doors have different
// approaches. The upper path curves between the end screen and the tree.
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
  const cut=sat((1.97-Math.abs(t-.657))/1.098)*sat((8-u)/1.36)*sat((u+.96)/.87)
  const bank=terrace*(.035+.965*sat((x-314)/3.24))
  // Drop the end of the old terrace into the loading drive. The
  // pavement and the grass now follow the same grade at the edge.
  const end=sat((x-386)/10)
  return (.049*end+(bank+(landing-bank)*cut)*(1-end))*(.05+.95*sat((282.71-z)/5.2))
 }
 gardenSurface(p,314,336.57,255.67,282.71,(x,z)=>[herb(x,z)],.375)
 gardenSurface(p,336.56,396.18,254.99,266.07,(x,z)=>[herb(x,z)],.447)
 // Share edges through the bend and sample both sides of the ridge.
 const route=[[321.08,255.18],[322.38,257.57],[323.37,259.64],[324.44,262.12],[325.71,264.41],[327.45,267.33],[329.37,269.65],[332.37,272.31],[336.29,274.08]]
 const edges=route.map(([x,z],i)=>{
  const [a,b]=route[Math.max(0,i-1)],[c,d]=route[Math.min(route.length-1,i+1)]
  const f=1.16/Math.hypot(c-a,d-b)
  return [-1,-.5,0,.5,1].map(s=>[x+s*f*(d-b),z+s*f*(a-c)])
 })
 for(let i=1;i<edges.length;i++){
  const at=(k,t)=>{
   const [x,z]=edges[i][k].map((v,j)=>v*t+edges[i-1][k][j]*(1-t))
   return [x,herb(x,z)+.046,z]
  }
  for(let j=0;j<12;j++)for(let k=0;k<4;k++){
   const a=j/12,b=(j+.998)/12
   face(p,[at(k,a),at(k+1,a),at(k+1,b),at(k,b)],0xd6c4ae,'cement')
  }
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
 for(let i=0;i<27;i++){
  const x=range(329.3,335.4),z=range(262.4,265)
  for(let k=0;k<13;k++)beam(p,[x,herb(x,z),z],[x+range(-.34,.34),herb(x,z)+range(.55,1.27),z+range(-.3,.3)],.014,0xb4995e)
 }
 for(let [x,z,h,w] of [[344.07,258.49,6.6,1.59],[358.41,257.78,7.45,1.68],[372.99,257.57,7.4,1.74],[329.34,257.74,4.97,1.49]])
  onSite(p,x,z,(u,v)=>tree(u,v,h,w,0x50692c,17,.62))
 const hydrant=group(323.5,herb(323.5,256.13),256.13,0,p)
 post(hydrant,0,.42,0,.129,.84,0xa02a22)
 post(hydrant,0,.838,0,.157,.126,0x375d46)
 post(hydrant,0,.951,0,.044,.113,0x524b41)
 post(hydrant,0,.665,0,.087,.465,0x9f2923).rotation.z=pi/2
 seed=save
}
