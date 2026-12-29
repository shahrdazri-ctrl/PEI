// Street View source: Paired masts between the four window axes (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=a6ChVf4apMu3K73PCUOfLA&heading=137&pitch=-1&fov=63.79
// First four pairs west of the Kent entrance. The guard does not
// extend to the elbow at the blind arch. Both short legs turn in.
{
 const p=group(204.04,1.2,268.55,pi-.009,euston)
 const lights=[[3.746,1.401],[5.674,1.412],[7.591,1.419],[9.541,1.413]]
 simmonsWall(p,2.32,10.919,4.316,13.757,[[5.323,2.64,lights],[9.452,2.638,lights,true]])
 box(p,6.62,3.474,-.126,8.603,1.685,.254,0x6a5c50,'cement')
 const q=group(0,1.2,0,0,euston)
 // Upper portions of three dark basement openings are visible below
 // the ironwork. Their depth and lower edges are hidden by the lawn.
 for(let [x,w] of [[200.224,1.398],[198.366,1.372],[196.394,1.384]]){
  const z=268.31+(x-197)*.009
  box(q,x,4.024,z,w,.224,.035,0x171819)
  for(const s of [-1,1])box(q,x+s*w*.5,4.013,z,.096,.225,.087,0xa69f96,'cement')
  box(q,x,4.161,z,w+.087,.041,.058,iron)
 }
 const rail=0x302827
 function guard(x,z,u,v,n){
  const d=Math.hypot(u-x,v-z)
  const a=group(x,0,z,Math.atan2(z-v,u-x),q)
  for(let j=0;j<=n;j++){
   const top=j%6?4.799:4.842
   box(a,j*d/n,(top+3.909)/2,0,.023,top-3.909,.021,rail)
  }
  for(const y of [4.077,4.657])box(a,d*.5,y,0,d,.021,.022,rail)
  recordParcel(a,d*.5,0,d,.029,false,2)
 }
 guard(195.47,267.38,201.108,267.55,30)
 guard(195.47,267.38,195.457,268.399,6)
 guard(201.108,267.55,201.096,268.465,5)
 // Pale metal duct next to a tilted dark mast. The bundle runs out
 // over the grass to the pole in the painted strip, in front of the arch.
 const pale=0xaaa8a2,brown=0x41261e
 beam(q,[197.601,3.85,268.354],[197.543,10.42,268.336],.037,pale)
 for(let h of [4.045,5.821,7.504,8.479,9.683,10.203]){
  const x=197.601-.058*(h-3.85)/6.57
  post(q,x,h,268.345,.048,.062,iron)
  box(q,x,h,268.419,.036,.063,.146,iron)
 }
 const elbow=[[197.19,3.964,268.209],[197.323,4.048,268.221],[197.371,4.234,268.268],
  [197.354,7.811,268.287],[197.272,8.732,268.319],[197.172,10.41,268.205]]
 for(let j=1;j<elbow.length;j++)beam(q,elbow[j-1],elbow[j],.055,brown)
 for(let h of [5.12,7.74,8.428,9.262,10.236]){
  const x=197.36-.074*Math.max(0,h-7.83)
  box(q,x,h,268.332,.038,.046,.226,iron)
 }
 for(let [x,y,z,c] of [[197.544,10.405,268.336,pale],[197.164,10.425,268.188,iron]]){
  beam(q,[x,y,z],[x-.025,y+.028,z-.049],.054,c)
  beam(q,[x-.025,y+.028,z-.049],[x-.043,y-.011,z-.113],.055,c)
  serviceLine(q,[x-.043,y-.011,z-.113],[197.071,10.118,268.068],.109,.011)
 }
 beam(q,[197.071,10.118,268.068],[197.16,10.425,268.188],.021,iron)
 beam(q,[197.071,10.332,268.068],[197.16,10.425,268.188],.016,iron)
 for(let t of [0,.042,.214]){
  const a=[197.071,10.118+t,268.068]
  serviceLine(q,a,[183.51,8.834+t*.43,253.85],t>.2?.462:.954,t>.2?.009:.019)
 }
}
