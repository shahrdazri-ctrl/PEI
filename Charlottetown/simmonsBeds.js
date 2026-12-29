// Street View source: Small plaque and planting bed below the first three windows (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=W_UUU3WvVu00F5XAVveFBw&heading=43.86&pitch=-1.1&fov=31.64
// Three separate plantings along the west face of Performance Hall.
// Local heights share the sill and landing datum, including the lawn
// falling to Weymouth. The plaque is on its own stand in front of
// the taller shrub. The inscription cannot be read from the street.
{
 const saved=seed,p=group(0,1.2,0,0,euston)
 seed=140283
 const datum=terrain.floor('simmonsBeds.js')+1.2
 const ground=(x,z)=>terrain.at(...axis(p,x,z))-datum
 // The four corners on their own give a weak depth estimate. Fit one
 // rectangle to them, the midpoints and the shaft (qa/simmons_plaque.py).
 const postBase=group(189.667,0,283.967,-.4357,p)
 const plate=group(0,5.044,0,0,postBase)
 plate.rotation.x=-.69
 const cast=0x262421,bead=0x9c8963
 box(postBase,0,4.047,0,.264,.126,.238,0xa39880,'cement')
 post(postBase,0,4.112,0,.089,.021,cast)
 post(postBase,0,4.545,0,.049,.857,0x1b1b1d)
 recordParcel(postBase,0,0,.323,.243,false,2)
 for(let y of [4.142,4.937])post(postBase,0,y,0,.057,.027,iron)
 for(let u of [-.055,.055]){
  beam(postBase,[0,4.903,0],[u,5.091,-.092],.012,iron)
  beam(postBase,[0,4.898,0],[u,4.931,.054],.012,iron)
 }
 box(plate,0,0,-.012,.357,.416,.024,cast)
 box(plate,0,0,.001,.352,.410,.006,0x695e48)
 box(plate,0,0,.005,.318,.384,.006,0x302d26)
 for(let s of [-1,1]){
  box(plate,s*.159,0,.009,.005,.384,.007,bead)
  box(plate,0,s*.192,.009,.323,.005,.007,bead)
  for(let t of [-1,1])post(plate,s*.146,t*.178,.011,.006,.005,bead).rotation.x=pi/2
 }
 // Preserve only the light and dark areas of the panel.
 box(plate,0,.126,.009,.211,.036,.003,0x252520)
 for(let j=0;j<14;j++){
  const w=j<2?.185:j===13?.128:range(.226,.263)
  box(plate,0,.079-j*.017,.009,w,.008,.002,j%3?0x62594c:0x564f41)
 }
 // Sample the grade under each ring. Fine, irregular chips and the
 // grass at the lip sit above this mesh, separate from the walk sampler.
 function mulch(cx,cz,n,outline){
  const rim=new T.CatmullRomCurve3(outline.map(([x,z])=>v(x,0,z)),true)
  const soil=(x,z,t)=>ground(x,z)+.022+.033*(1-t)+.006*Math.cos(9.172*x-2.91*z)
  const count=outline.length*12
  const g=stripYard(p,cx,cz,count,12,(u,t)=>{
   const pt=rim.getPoint(u)
   const f=t*(1+.011*Math.sin(29*tau*u)+.007*Math.cos(47*tau*u))
   const x=cx+(pt.x-cx)*f,z=cz+(pt.z-cz)*f
   const chip=range(.237,.48)+.056*Math.sin(12.8*z+3*x)
   return [x,soil(x,z,t)-.017*t**19,z,chip,chip*range(.476,.67),chip*.327]
  })
  // The lot material supplies coarse and fine aggregate. Keep this
  // soil out of vehicle navigation just like the other mulched beds.
  g.userData.m='lot'
  g.userData.paved=false
  const xyz=[],rgb=[],idx=[]
  const chip=(x,y,z,c)=>{
   xyz.push(x-cx,y,z-cz)
   rgb.push(c.r,c.g,c.b)
  }
  for(let i=0;i<n;i++){
   const pt=rim.getPoint(r()),f=Math.sqrt(r())
   const x=cx+(pt.x-cx)*f,z=cz+(pt.z-cz)*f
   const y=soil(x,z,f)+range(.001,.009)
   const a=range(0,tau),l=range(.014,.061),dx=Math.cos(a)*l,dz=Math.sin(a)*l
   const tone=new T.Color(pick([0x4d3929,0x44342a,0x624935,0x75523c,0x57331e,0x3f2e25]))
   const j=xyz.length/3
   chip(x-dx,y,z-dz,tone)
   chip(x-dz*.41,y+.005,z+dx*.41,tone)
   chip(x+dx*.48,y+.012,z+dz*.48,tone.multiplyScalar(1.31))
   chip(x+dz*.38,y-.002,z-dx*.38,tone.multiplyScalar(.66))
   idx.push(j,j+1,j+2,j+2,j+3,j)
  }
  const chips=new T.BufferGeometry()
  chips.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
  chips.setAttribute('fields',new T.Float32BufferAttribute(rgb,3))
  chips.setIndex(idx);chips.computeVertexNormals()
  part(p,chips,cx,0,cz,1,1,1,white,'tuft')
  const patch=group(cx,0,cz,0,p)
  const lip=(x,z)=>ground(cx+x,cz+z)+.009
  for(let i=0;i<outline.length;i++){
   const a=outline[i],b=outline[(i+1)%outline.length]
   gardenFringe(patch,[a[0]-cx,a[1]-cz],[b[0]-cx,b[1]-cz],.076,.074,Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])*67),
    [0x505a21,0x827c36,0x7c7732,0x41471b],lip)
  }
 }
 mulch(189.735,282.937,1014,[[188.649,281.533],[189.159,281.245],[190.768,281.303],
  [191.176,282.163],[191.263,283.335],[191.257,284.564],[190.956,285.129],
  [190.161,285.065],[189.536,284.57],[188.291,283.99],[187.965,283.388],[188.167,282.327]])
 mulch(192.149,301.892,1519,[[192.937,298.131],[193.824,298.049],[193.798,300.921],
  [193.881,304.828],[192.336,304.9],[191.565,305.077],[189.754,305.039],
  [189.295,304.295],[189.855,302.334],[190.766,300.066],[191.861,298.837]])
 mulch(192.779,315.412,506,[[192.084,314.172],[192.647,314.001],[193.743,314.001],
  [193.734,316.542],[192.829,316.629],[192.056,316.442],[191.931,315.308]])
 // The two shoulders and the lower shoots share a woody base.
 // On the right the foliage falls away before the sloping tablet.
 recordParcel(p,189.716,282.466,1.151,1.29,false,2)
 for(const [x,z,w,h,d,y,tone] of [
  [189.731,282.403,1.992,1.442,2.059,3.976,0x2e401c],
  [189.397,281.837,1.841,1.431,1.412,4.413,0x455025],
  [189.761,282.456,2.301,1.281,1.586,4.605,0x3c4c21],
  [190.158,283.218,1.729,1.279,1.378,4.494,0x3d4a20],
  [188.948,282.916,1.035,1.218,1.035,4.321,0x344720],
  [188.947,282.019,.884,.857,1.151,4.044,0x32401e],
  [190.391,283.127,1.146,.931,.963,4.054,0x43502a]
 ]){
  const a=[189.738,4.031,282.468],b=[(a[0]+x)*.5,4.61,(a[2]+z)*.5]
  beam(p,a,b,.034,0x493f36)
  beam(p,b,[x,y+h*.46,z],.018,0x3c3126)
  clippedShrub(p,x,y,z,w,h,d,tone,.94)
  // Small, uneven sprays along the top margins and the low fork.
  // Anchor each cluster in the outer face of its parent crown.
  const tip=(q)=>Math.sign(q)*Math.abs(q)**.94
  for(let i=0;i<43;i++){
   const az=2.39996*i,el=range(-.774,1.404),leaf=range(.054,.137)
   const u=x+.498*w*tip(Math.cos(az)*Math.cos(el))
   const v=z+.494*d*tip(Math.sin(az)*Math.cos(el))
   const base=y+h*(.484+.491*tip(Math.sin(el)))
   hostaClump(p,u,base,v,leaf*1.19,leaf,tone,pick([0x455a24,0x334720,0x4c5f2b,0x37471d]),9,'plain')
  }
 }
 // Keep the large leaves and the outline of the overhanging grass
 // visible from across Weymouth. Only the fine sprays use the short LOD.
 function broad(x,z,r,h,tint,edge,count=41){
  hostaClump(p,x,ground(x,z)+.012,z,r,h,tint,edge,count,'plain')
 }
 for(const [x,z,r,h] of [
  [188.459,283.414,.481,.541],[188.826,283.609,.29,.327],
  [190.497,284.611,.546,.568],[190.831,284.759,.369,.488],[190.227,284.432,.313,.393],
  [193.09,298.767,.591,.762],[193.203,299.226,.507,.723],[193.194,300.591,.57,.777],
  [192.611,301.763,.677,.694],[192.083,302.527,.701,.673],[192.694,303.65,.655,.616],
  [191.837,304.316,.603,.579],[192.62,304.428,.479,.563],
  [192.595,314.324,.344,.393],[192.859,315.975,.582,.478],[192.508,316.114,.361,.34]
 ]){
  const bright=z<286||z>314
  broad(x,z,r,h,bright?0x22451c:0x223e15,bright?0x728935:0x627327)
  hostaClump(p,x+.057,ground(x,z)+.038,z-.039,r*.76,h*.69,0x375221,0x637636,39)
 }
 // Taller brown centre between the two low green plants at the ramp.
 for(let i=0;i<19;i++){
  const a=2.4*i,t=range(.086,.491)
  const x=192.784+t*Math.cos(a),z=314.892+t*Math.sin(a)
  const h=4.547-.396*t+range(-.038,.061)
  beam(p,[192.792,4.154,314.874],[x,h,z],.008,0x4e3321)
  hostaClump(p,x,h-.086,z,.185,.224,0x3e231f,pick([0x72322b,0x552d23,0x613733]),13,'plain')
 }
 const green=[0x657132,0x546128,0x68612e,0x947e41,0x515223]
 const straw=[0x937746,0x786b38,0x715938,0xad9054,0x6c5e2a]
 for(let [x,z,h,r] of [
  [192.828,299.657,.714,.604],[192.617,300.862,.953,.637],
  [193.181,301.662,.704,.57],[193.136,302.48,.721,.574],
  [192.45,303.105,.92,.589],[193.286,304.185,.85,.486],
  [191.88,299.463,.634,.653],[191.658,300.415,.711,.598],
  [190.988,301.386,.781,.643],[190.638,302.311,.729,.601],
  [191.121,303.051,.627,.617],[190.347,303.425,.671,.604],[190.038,304.181,.417,.512]
 ]){
  const q=group(x,ground(x,z)+.03,z,0,p)
  fountainGrass(q,0,0,h,r,green,153,'plain')
  fountainGrass(q,0,0,h*.727,r*1.076,straw,125,'plain')
  gardenFringe(q,[-.126,0],[.112,0],.114,h*.823,107,green)
 }
 seed=saved
}
