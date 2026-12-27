// Street View source: Driveway beside the last four apartments (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=gBK0BEUxLNmcpeeZ_CJH7A&heading=330&pitch=-9&fov=100
// The small side driveway is wider by the road than at its far end.
// Only the low concrete strip continues toward the timber gate.
{
 const old=seed
 seed=513039
 const outer=[[4.706,137.898],[5.346,138.251],[5.966,138.649],[6.943,138.993],[9.073,139.372],[11.591,139.669],[13.117,139.965],[15.172,140.335]]
 const inner=[[4.523,149.159],[4.919,148.113],[5.281,147.086],[5.71,146.361],[8.073,145.642],[10.093,145.61],[12.701,145.599],[15.015,145.523]]
 const pt=([x,s])=>[x,.0395,-s]
 for(let i=1;i<inner.length;i++){
  const a=outer[i-1],b=outer[i]
  face(root,[pt(a),pt(b),pt(inner[i]),pt(inner[i-1])],0xb7ada3,'lane')
  for(let k=0;k<24;k++){
   const t=k/24,x=a[0]+(b[0]-a[0])*t,s=a[1]+(b[1]-a[1])*t
   patch(root,x,-s+range(-.024,.042),range(.022,.089),range(.023,.127),pick([0x998976,0x79614e,0x877766]),'lot',range(.04,.044))
  }
 }
 for(let n=0;n<4;n++){
  const x=15.281+n*.479,s=145.143+.147*n
  box(root,x,.087+n*.029,-s,.478,.178+.058*n,.838,n%2?0xc2b4a0:0xbc9f7c,'cement').rotation.y=.289
 }
 // Sloping grass falls toward the blue house and the green wire frame.
 function rise(x,s){
  return .023+softstep(14.871,19.236,x)*(.613*softstep(134.39,140.426,s)+.086)
 }
 const cols=32,n=23
 stripYard(root,19.444,-140.173,cols,n,(u,t)=>{
  const x=15.23+u*8.378,s=134.417+12.1*t
  return [x,rise(x,s),-s,0,0,.189]
 })
 // Posts and the silver cap rail follow the change of grade. A short
 // transverse leg ties the mesh into the end of the dark wood fence.
 const line=[[17.189,146.692],[17.982,143.781],[18.999,140.534],[19.392,138.009],[19.775,135.341],[22.731,134.908],[25.124,134.774]]
 let last
 for(let [x,s] of line){
  const y=rise(x,s),h=y+1.129
  post(root,x,y+.609,-s,.028,1.27,0x818783)
  post(root,x,h+.108,-s,.036,.052,0x949c96)
  if(last){
   const [u,b,l]=last
   beam(root,[u,b,-l],[x,h,-s],.022,0x919691)
   face(root,[[u,b-1.113,-l],[u,b,-l],[x,h,-s],[x,h-1.093,-s]],0x7c8581,'chain')
   const len=Math.hypot(x-u,s-l)
   const panel=group((x+u)*.5,0,-(s+l)*.5,Math.atan2(s-l,x-u))
   recordParcel(panel,0,0,len,.059,false,2)
  }
  last=[x,h,s]
 }
 // Small red bucket below the tree.
 post(root,19.099,.282,-135.732,.172,.281,0x882e1c)
 post(root,19.099,.429,-135.732,.184,.042,0x9e3724)
 post(root,19.099,.451,-135.732,.161,.009,0x4e2420)
 for(let j=0;j<61;j++){
  const x=16.737+range(-.45,.577),s=146.718+range(-.331,.069),a=range(-.27,.27)
  beam(root,[x,.228,-s],[x+a,range(.31,.73),-s+.047],.012,0x5c602d)
 }
 seed=old
}
