// Street View source: Lower walk on Grafton above the play yard (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=FhUciymOJuDeyF9zhVIFGw&heading=333.99&pitch=-6.89&fov=25.51
// The lower walk runs up over a crest, then down the cut in the
// lawn to a wide landing under the bridge. All heights are relative
// to the same datum as the gate walk and the sill of West Wing.
{
 const old=seed
 seed=241157
 const p=group(0,1.2,0,0,euston),datum=terrain.floor('simmonsLower.js')+1.2
 const [X,Z]=axis(p,0,0),m=p.matrixWorld.elements
 const floor=(x,z)=>terrain.at(X+m[0]*x+m[8]*z,Z+m[2]*x+m[10]*z)-datum
 const {lowerAxis:mid,lowerWidth:half,lowerWalk:top}=terrain
 const lip=358.948
 const side=(s,z)=>mid(z)+s*half(z)
 function pt(s,z,h=0){
  const x=side(s,z)
  return [x,top(x,z)+h,z]
 }
 // Two pours. Face the cut edges above the path-side depression,
 // and continue the longitudinal joint through the landing.
 const seams=[320.54,322.61,324.663,326.63,328.67,330.71,332.75,
  334.79,336.83,338.87,340.91,342.95,344.99,347.03,349.07,
  351.11,353.15,355.19,357.14,lip]
 for(let j=1;j<seams.length;j++){
  const a=seams[j-1],b=seams[j]
  const cuts=j===4?[a,326.745,326.886,326.995,327.104,327.256,327.36,327.72,328.17,b]:
   Array.from({length:7},(_,k)=>a+(b-a)*k/6)
  const color=[pick([0xcbc0af,0xc9bdad,0xc8bfaf]),pick([0xc6bcac,0xcac1b2,0xccc1af])]
  for(let k=1;k<cuts.length;k++){
   const u=cuts[k-1],v=cuts[k]
   for(const s of [-1,1]){
    const l=s<0?-1:0,r=l+1
    face(p,[pt(l,u),pt(l,v),pt(r,v),pt(r,u)],color[(s+1)/2],'cement')
    face(p,[pt(s,u),pt(s,v),pt(s,v,-.162),pt(s,u,-.162)],0x857660,'cement')
    const d=.9892*s
    face(p,[pt(d,u,.002),pt(d,v,.002),pt(s,v,.002),pt(s,u,.002)],0xb6aa98,'cement')
   }
   // A shallow saw cut with a pale lip, six to nine millimetres
   // wide. Keep it visible through the bend and the fall beyond.
   for(const [l,r,c] of [[-.005,.002,0x8e8275],[.002,.005,0xd9cdbb]])
    face(p,[pt(l,u,.002),pt(l,v,.002),pt(r,v,.002),pt(r,u,.002)],c)
  }
  for(let l of [-1,0]){
   const r=l+1
   if(j>1)face(p,[pt(l,a,.003),pt(l,a+.007,.003),pt(r,a+.007,.003),pt(r,a,.003)],0x9e9382)
   for(let z of j===1?[a]:j===seams.length-1?[b]:[])
    face(p,[pt(l,z),pt(l,z,-.177),pt(r,z,-.177),pt(r,z)],0x978b78,'cement')
  }
 }
 // Small discoloured patches run beside the grass. The bare strip
 // between this concrete and the sidewalk is visible from both sides.
 for(let i=0;i<228;i++){
  const s=i%2?1:-1,z=range(321,358.72)
  if(z>326.38&&z<327.51)continue
  const a=s*range(.815,.991),b=Math.min(1,Math.abs(a)+range(.006,.074))*s
  const v=z+range(.023,.137)
  face(p,[pt(a,z,.002),pt(a,v,.002),pt(b,v,.002),pt(b,z,.002)],pick([0xbfb29d,0xb9ad97,0xc1b4a3]),'cement')
 }
 banks.push({X,Z,ca:m[0],sa:-m[2],x1:239.61,x2:243.52,z1:320.54,z2:lip,
  sample:(x,z)=>[Math.abs(x-mid(z))<=half(z)?top(x,z)-floor(x,z):0]})
 walkLot(euston,223.326,243.959,321.294,359.322)
 walkLot(euston,239.785,243.521,320.559,321.311)
 walkLot(euston,243.91,253.708,352.585,359.293)
 // The opposite shoulder is low enough to see a strip of the edge
 // in profile. Taper into the existing lawn above the five windows.
 const dist=(x,z)=>Math.max(Math.abs(x-mid(z))-half(z),z-lip,320.58-z)
 const shape=(x,z)=>softstep(228.7,231.2,x)*softstep(254.4,252.5,x)
  *softstep(319.9,321.2,z)*softstep(359.28,358.92,z)
 function turf(x,z){
  const f=shape(x,z),d=dist(x,z),soil=floor(x,z)
  const grit=.013+.011*Math.sin(3.8*x-z)*Math.cos(5.1*z+x*.71)
  const hollow=.081*softstep(242,242.7,x)*softstep(346,350,z)*softstep(355.92,352.2,z)
  const t=softstep(-.184,-.019,d)*softstep(.489,.028,d)
  const h=soil+grit+(top(x,z)-.028-hollow-soil-grit)*t
  return soil-.049+(h-soil+.049)*f
 }
 const inverse=euston.matrixWorld.clone().invert()
 for(const [geo,cx,cz] of campusGround){
  const a=geo.attributes.position,t=v()
  for(let i=0;i<a.count;i++){
   t.set(cx+a.getX(i),0,cz-a.getY(i)).applyMatrix4(inverse)
   if(t.x<228.89||t.x>254.1||t.z<320||t.z>359.35)continue
   const f=softstep(229.27,232,t.x)*softstep(254,252,t.x)
    *softstep(320.53,321.52,t.z)*softstep(359.36,358.35,t.z)
   a.setZ(i,a.getZ(i)-.139*f)
  }
 }
 const lawn=stripYard(p,241,340,194,300,(u,t)=>{
  const x=228.68+25.73*u,z=319.854+39.525*t,d=dist(x,z)
  const wear=.191*softstep(.74,0,d)+.21*softstep(1.11,.17,Math.hypot(x-245.83,z-355.744))
  const bare=softstep(353.68,358.74,z)*softstep(239.92,239.15,x)
  const soil=.176+.078*Math.sin(2.75*z+x)**2+.073*Math.cos(.81*x-1.61*z)**2
   +range(-.106,.114)+bare*(.067+.07*Math.cos(z*5.8+x)**2)
  const fade=shape(x,z)
  return [x,turf(x,z),z,fade*(soil+wear),0,fade*(.35+wear)]
 })
 lawn.userData.paved=false
 // The last pair of slabs ends short of the sidewalk. Fill only the
 // narrow strip between the two and expose the aggregate at its edge.
 const edge=x=>{
  const j=graftonWestCuts.findIndex(t=>t[0]>x)
  const [a,h]=graftonWestCuts[j-1],[b,k]=graftonWestCuts[j]
  return h+(k-h)*(x-a)/(b-a)-graftonWalkDepth(x)
 }
 const seam=(x,z)=>{
  const delta=Math.max(0,Math.abs(x-mid(lip))-half(lip))
  const high=top(x,lip)-.016-.016*r()-.017*softstep(0,.15,delta)
  const kerb=floor(x,edge(x))+.112
  return high+(kerb-high)*softstep(lip,edge(x),z)
 }
 const toe=stripYard(p,241,359,42,5,(u,t)=>{
  const x=239.788+u*2.78,z=lip-.027+(edge(x)-lip+.083)*t
  return [x,seam(x,z),z,range(.234,.658),0,.39]
 })
 toe.userData.paved=false
 const colors=[0x616325,0x62712f,0x515824,0x858248,0x77833c]
 for(let z=321.541;z<358.8;z+=.33)for(const s of [-1,1]){
  const v=Math.min(z+.33,358.931)
  gardenFringe(p,[side(s,z)+s*.058,z],[side(s,v)+s*.058,v],.05,.073,24,colors,turf)
 }
 for(let x=239.859;x<242.406;x+=.126){
  gardenFringe(p,[x,lip+.017],[x+.124,edge(x+.124)-.023],.023,.043,21,colors,seam)
 }
 // Individual upright blades break up the edge-on view from the two
 // nearest panoramas. Cluster the windfall on the west side of the path.
 for(let i=0;i<543;i++){
  const z=range(324.3,358.776),s=i%5? -1:1
  const x=side(s,z)+s*range(.243,5.4)
  if(x>243.86&&z<352.8)continue
  gardenFringe(p,[x,z],[x+range(-.16,.16),z+.129],.128,range(.026,.073),13,colors,turf)
 }
 mapleLitter(p,litter=>{
  // A light line across the path, with larger accumulations below
  // the trunk and at the fence. The high west grass stays clearer.
  for(let i=0;i<2274;i++){
   const z=range(321.72,358.897),s=i%3?-1:1
   const x=side(s,z)+s*(.034+3.82*r()**2.67)
   if(x>243.946&&z<352.665)continue
   litter(x,z,turf(x,z)+range(.008,.018))
  }
  for(const [u,v,a,b,n] of [[-1.16,355.68,1.03,2.3,716],[-.52,351.65,.46,1.59,301],
   [-2.47,354.21,.52,1.4,243],[-.36,357.56,.39,.57,208],[1.25,354.408,1.1,1.04,361]]){
   for(let i=0;i<n;i++){
    const q=range(0,tau),d=r()**.71
    const z=v+Math.sin(q)*b*d,x=side(Math.sign(u),z)+u+a*d*Math.cos(q)
    if(z>358.82||dist(x,z)<.026)continue
    litter(x,z,turf(x,z)+range(.012,.028))
   }
  }
  for(let i=0;i<347;i++){
   const z=range(321.47,358.85)
   const x=mid(z)+(i%2?1:-1)*(half(z)-.049)*(1-r()**1.67)
   litter(x,z,top(x,z)+.005)
  }
 })
 seed=old
}
