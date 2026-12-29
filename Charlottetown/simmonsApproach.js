// Street View source: Sloping planks beside the two swing hangers (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=0-8xuxVgYjHyT2gmc0vwCw&heading=292.2&pitch=0.25&fov=25.5
// The two ends look very different. Follow the exposed edges down
// as far as the fence. The bottom of each run, spacing of the treads
// and section sizes below the floor are estimates in the shadow.
{
 const old=seed
 seed=246371
 const p=group(0,1.2,0,0,euston)
 const datum=terrain.floor('simmonsApproach.js')+1.2
 const soil=(x,z)=>terrain.at(...axis(p,x,z))-datum
 const timber=[0x837565,0x8a7964,0x887560,0x7e6f5e,0x897762,0x826d59]
 const rim=0x61513f,flank=0x726150,tread=0x836e57
 const black=0x383633,metal=0x575756
 // Take the plane through the fully visible corner of the first
 // plank and the cut just above the fence. Local X runs downhill.
 const head=[247.005,1.684,346.363],width=1.904
 const angle=-Math.atan2(.059,width),pitch=Math.atan(1.562)
 const r=group(...head,angle,p),ramp=group(0,0,0,0,r)
 ramp.rotation.z=-pitch
 const n=10,length=1.54
 for(let j=0;j<n;j++){
  const x=length*(j+.5)/n
  box(ramp,x,-.02,-width/2,length/n-.004,.04,width,pick(timber),'wood')
  for(const z of [-.067,-width+.066]){
   for(const d of [-.036,.037])post(ramp,x+d,.001,z,.006,.005,metal)
  }
  if(j%3===1)box(ramp,x+.031,.0003,-.956,.004,.001,1.361,flank,'wood')
 }
 for(const z of [.036,-width-.027]){
  box(ramp,.756,-.048,z,1.618,.174,.068,rim,'wood')
  box(ramp,.75,.041,z,1.611,.008,.066,0x8a775d,'wood')
  for(const t of [.12,.62,1.226]){
   const u=post(ramp,t,-.056,z+(z>0?.035:-.035),.014,.011,metal)
   u.rotation.x=pi/2
  }
  // Edge of the higher outside rail seen against the dark opening.
  const f=z>0?.098:.077
  box(ramp,.752,f,z,1.595,.099,.051,flank,'wood')
  for(const x of [.053,.731,1.401])post(ramp,x,f+.05,z,.009,.007,black)
 }
 for(const z of [-.052,-.656,-1.284,-1.848])
  box(ramp,length/2,-.103,z,length+.012,.13,.071,flank,'wood')
 // Dark metal fitting astride the first joint, close to the right
 // edge. Its outline is clearer than its purpose.
 const fix=group(.181,.007,-1.599,-.136,ramp)
 box(fix,0,0,0,.166,.013,.115,black)
 for(const s of [-1,1]){
  box(fix,s*.064,.022,0,.02,.044,.073,metal)
  for(const z of [-.039,.039])post(fix,.046*s,.009,z,.009,.009,0x868275)
 }
 beam(fix,[-.066,.042,.006],[.07,.042,.006],.009,0x343433)
 recordParcel(r,.416,-width/2,.96,width+.146,false,2)
 // The darker flight descends north beside the other maple. The
 // pole and stairs are almost in line through the gap in the branches.
 const a=245.674,b=247.096,z0=340.105,z1=338.826,high=1.686
 const count=7,run=(z0-z1)/count,drop=(high-.402)/count
 for(let j=0;j<count;j++){
  const y=high-(j+1)*drop,z=z0-(j+.5)*run
  box(p,(a+b)/2,y-.024,z,b-a-.022,.048,run+.013,pick(timber),'wood')
  box(p,(a+b)/2,y-.005,z-run/2,b-a-.058,.01,.018,tread,'wood')
  for(const x of [a+.072,b-.072])post(p,x,y,z,.009,.005,metal)
 }
 function slope(x,z,y,end,low,h,w,c){
  const beam=box(p,x,(y+low)/2,(z+end)/2,w,h,Math.hypot(z-end,y-low)+.018,c,'wood')
  beam.rotation.x=-Math.atan2(y-low,z-end)
 }
 for(const [x,s] of [[a,-1],[b,1]]){
  const base=soil(x,z1)-.089
  const head=s===-1?1.771:1.468
  // The upright continues above the point where the diagonal
  // meets it. Show both overlapping boards and the narrow open gap.
  box(p,x,(base+head)/2,z1,.117,head-base,.117,pick(timber),'wood')
  box(p,x,head-.035,z1,.121,.065,.124,rim,'wood')
  slope(x,z0,high-.109,z1-.064,.238,.158,.061,rim)
  const u=x+s*.061
  slope(u,z0+.056,2.5,z1+.08,head-.017,.106,.048,flank)
  slope(u,z0+.056,2.257,z1+.08,head-.239,.076,.045,rim)
  slope(u,z0+.031,1.987,z1+.017,head-.486,.08,.045,rim)
  for(const [z,y] of [[z0,2.444],[z0,2.214],[z1,head-.074],[z1,head-.275]]){
   post(p,u+s*.027,y,z,.014,.012,metal).rotation.z=pi/2
   post(p,u+s*.034,y,z,.008,.007,black).rotation.z=pi/2
  }
 }
 slope((a+b)/2,z0,high-.109,z1-.064,.238,.149,.051,rim)
 recordParcel(p,(a+b)/2,(z0+z1)/2,b-a+.172,z0-z1+.174,false,2)
 seed=old
}
