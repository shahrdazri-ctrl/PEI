// Street View source: Pole just west of Weymouth on Kent (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=PKxhmMVn35lbxtbbDlWouQ&heading=200&pitch=16&fov=100
// Follow the three high wires from the transformer across Weymouth.
// East of that pole the lower service continues to the atrium. The
// bare upper part of the next timber has no transverse arm.
{
 const q=euston,steel=0x736f68,dark=0x353435
 function shaft(a,b,r,R,tone){
  const v1=v(...a),v2=v(...b),centre=v1.clone().lerp(v2,.5)
  const partLog=part(q,new T.CylinderGeometry(R,r,v1.distanceTo(v2),16),...centre.toArray(),1,1,1,tone,'barkpole')
  partLog.quaternion.setFromUnitVectors(v(0,1,0),v2.sub(v1).normalize())
  recordParcel(q,a[0],a[2],2*r,2*r,false,2)
  return h=>a.map((x,i)=>x+(b[i]-x)*(h-a[1])/(b[1]-a[1]))
 }
 function band(centre,y,r,h=.036,c=steel){
  beam(q,centre(y-h/2),centre(y+h/2),r,c)
 }
 const west=shaft([135.343,.032,251.719],[135.179,10.626,251.601],.16,.109,0xb2a790)
 const east=shaft([224.847,.024,254.219],[224.309,10.72,253.668],.143,.097,0xb29b85)
 const lamp=shaft([224.091,.02,241.493],[224.188,8.802,241.371],.142,.088,0xdad4cd)
 // The asphalt has broken away at the west sleeve. The earth
 // reaches the white T. Tufts at the two sockets are higher than
 // the dry blades at the edges, and leave the sidewalk clear.
 const save=seed
 seed=135251
 const soil=(x,z)=>.046+.039*Math.max(0,1-Math.hypot((x-135.441)*.86,(z-251.396)*1.47))
 const pts=[[136.766,251.837],[136.502,250.808],[135.917,250.662],[134.364,250.602],[134.18,251.831]]
 for(let i=0;i<5;i++){
  const [x,z]=pts[i],[u,t]=pts[(i+1)%5]
  let a=[x,soil(x,z),z]
  const n=Math.ceil(Math.hypot(x-u,z-t)*13)
  for(let j=1;j<=n;j++){
   const x1=x+(u-x)*j/n+(j<n?range(-.038,.038):0),z1=z+(t-z)*j/n+(j<n?range(-.032,.032):0)
   const b=[x1,soil(x1,z1),z1]
   face(q,[[135.441,.084,251.396],a,b],pick([0x564336,0x564238,0x513f34]),'plain')
   a=b
  }
 }
 const greens=[0x515725,0x44441b,0x613d23,0x69683c,0x634c27,0x323f1d]
 for(let [x,z,u,t,w,h,n] of [
  [134.656,251.207,136.176,251.386,.407,.09,1348],
  [135.138,251.107,135.769,251.315,.298,.219,957],
  [135.15,251.523,135.57,251.572,.136,.337,435]
 ])gardenFringe(q,[x,z],[u,t],w,h,n,greens,soil)
 mapleLitter(q,litter=>{
  for(let j=0;j<302;j++){
   const x=range(134.219,136.524),z=range(250.59,251.839)
   litter(x,z,soil(x,z)+range(.011,.061))
  }
  for(let j=0;j<314;j++){
   const x=range(130.09,143.675),z=Math.min(251.837,251.843-.029*(x-137.43))-range(.002,.087)
   litter(x,z,.047)
  }
  for(let i=0;i<777;i++){
   const x=range(198.36,233.76),z=256.412+(x-180.5)*.0097-r()**3*.396
   litter(x,z,.047)
  }
 })
 seed=save
 // Narrow concrete sleeve on the lane side of the west pole. Keep
 // the sidewalk behind it open. Two dark straps bind the sleeve.
 post(q,135.292,.676,251.458,.19,1.317,0xbbb19b,'cement')
 recordParcel(q,135.292,251.458,.369,.369,false,2)
 for(let h of [.424,.827]){
  post(q,135.292,h,251.458,.198,.031,dark)
  band(west,h,.169,.031,dark)
  for(let dx of [-.172,.172])beam(q,[135.292+dx,h,251.458],[135.343+dx,h,251.716],.014,dark)
 }
 for(let [dx,y] of [[-.071,5.451],[.071,2.374]]){
  const x=135.299+dx
  beam(q,[x,1.348,251.507],[x-.061,y,251.502],.045,0xc2c6c5)
  for(let h of [1.401,y-.076])post(q,x-.061*(h-1.348)/(y-1.348),h,251.507,.054,.051,0xa4a49f)
 }
 for(let y of [5.225,5.466,5.693,6.149,8.071,9.687,10.25])band(west,y,.167-.003*y)
 const heads=[[135.17,10.196,251.018],[135.217,10.746,251.622],[134.84,10.683,252.356]]
 for(let [j,t] of heads.entries()){
  const [x,y,z]=t
  beam(q,west(y-.221),[x,y-.218,z],.027,steel)
  beam(q,west(y-.622),[x,y-.218,z],.017,dark)
  post(q,x,y-.101,z,.033,.241,steel)
  for(let h of [-.112,-.067,-.022])post(q,x,y+h,z,.066,.028,dark)
  const a=[182.895+.048*(j-1)*1.02-.75,10.317,253.622+(j-1)*1.02]
  serviceLine(q,a,t,.479+.018*j,.009)
  serviceLine(q,[x,y-.012,z],west(9.428+.156*j),.216,.009)
 }
 for(let i of [-1,1]){
  const x=135.142+i*.127,z=251.614+i*.376
  beam(q,west(9.216),[x,9.21,z],.028,steel)
  beam(q,[x,9.159,z],[x-.037,9.816,z],.023,dark)
  for(let j=0;j<5;j++)post(q,x-.009*j,9.354+.061*j,z,.056,.023,steel)
  serviceLine(q,[x,9.213,z],west(8.143),.25,.011)
 }
 // Lower bundles cross the intersection at a shallower height.
 // Two splice cases, their clamps and the loops below them are
 // visible against the clapboards from either end of the row.
 for(let [x,y,z,len,r] of [[134.155,5.469,251.518,.862,.095],[133.984,4.781,251.504,.57,.046]]){
  const a=[x+len*.5,y+.074,z],b=[x-len*.5,y-.074,z-.027]
  beam(q,a,b,r,dark)
  serviceLine(q,a,west(y+.156),.065,.024)
  for(let h of [0,.076])serviceLine(q,b,west(y+.091+h),.301+h,.012)
  for(let j of [-1,1])beam(q,[x+j*len*.402,y+.061*j,z-.012],[x+j*len*.402+.029,y+.061*j,z-.012],r+.012,steel)
 }
 for(let j=0;j<2;j++){
  const at=t=>[135.071+.205*Math.sin(t),5.099+.366*Math.cos(t),251.49+.077*j]
  for(let i=0;i<14;i++)beam(q,at(i*pi/7),at((i+1)*pi/7),.011,dark)
  beam(q,at(0),west(5.519),.016,steel)
 }
 for(let h of [5.407,5.594])serviceLine(q,west(h),[161.02,h+.023,258.245],.214,.018)
 // East post stands on a stripe just east of the round inlet.
 for(let h of [5.643,5.792,6.152,6.294,6.578])band(east,h,.13)
 for(let i of [0,1]){
  const h=i?6.296:5.686
  beam(q,east(h),[224.432,h-.037,253.892],.032,steel)
  const a=[183.389,i?5.587:5.357,253.621],b=east(h)
  const sag=i?.21:.373
  serviceLine(q,a,b,sag,i?.022:.012)
  const at=t=>a.map((u,j)=>u+t*(b[j]-u)-(j===1?sag*Math.sin(pi*t):0))
  serviceLine(q,[224.432,h-.037,253.892],at(.955),.109,.009)
  const loop=t=>[224.168+.158*Math.cos(t),h-.163+.174*Math.sin(t),253.897]
  for(let j=0;j<16;j++)beam(q,loop(pi*j/8),loop(pi*(j+1)/8),.007,dark)
  beam(q,loop(0),[224.432,h-.037,253.892],.011,dark)
  if(i){
   beam(q,at(.766),at(.786),.076,dark)
   for(let t of [.768,.784])beam(q,at(t),at(t+.001),.08,steel)
   serviceLine(q,at(.766),at(.731),-.118,.008)
   serviceLine(q,at(.766),at(.796),-.099,.009)
   for(let t of [.459,.489,.519])serviceLine(q,at(t),at(t+.046),.173,.009)
  }
 }
 // The lamp arm rises in a shallow arc and ends in an oval lens.
 for(let h of [5.75,6.121,8.156,8.552,8.729])band(lamp,h,.137-.003*h,.041)
 const arc=t=>[224.219-.067*t,8.162+1.533*(1-(1-t)**1.387),241.398+3.271*t]
 for(let j=0;j<10;j++)beam(q,arc(j/10),arc((j+1)/10),.051-.019*j/10,steel)
 const hood=group(224.149,9.649,244.697,-.014,q)
 for(let [y,w,h,d,c,m] of [[0,.185,.089,.347,0x858680,'sheet'],[-.059,.146,.044,.287,0xfff0c9,'lamp']])
  part(hood,new T.SphereGeometry(1,16,7),0,y,0,w,h,d,c,m)
 luminaire(q,224.148,9.482,244.702)
 for(let dh of [0,.167])
  serviceLine(q,lamp(5.953+dh),east(6.478+dh),.367,.011)
 serviceLine(q,lamp(8.735),east(6.784),.422,.009)
 for(let y of [8.385,8.698]){
  const a=lamp(y)
  beam(q,a,[a[0]-.19,y,a[2]],.033,steel)
  post(q,a[0]-.164,y+.019,a[2],.063,.093,dark)
 }
}
