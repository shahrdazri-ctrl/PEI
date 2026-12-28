// Street View source: Edward Street at Kent (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=By7F3nJthWUqyarzn8YB0Q&heading=134&pitch=-7&fov=87.84
// Edward runs across the Kent frame. Keep the changing curb offsets
// around the crossing separate from the narrower residential block.
const edward=group(0,0,0,-pi/2,euston)
const edwardCuts=[[174.65,-466.661,-456.613],[180.357,-466.518,-456.476],
 [188.813,-466.106,-456.389],[199.078,-466.047,-456.273],[208.869,-465.99,-455.918],
 [218.151,-465.712,-455.878],[227.735,-465.346,-455.768],[235.364,-465.483,-455.591],
 [238.214,-465.696,-455.262],[247.515,-465.91,-454.25]]
{
 const save=seed,p=euston
 seed=460203
 const r=curvingRoad(edward,edwardCuts,0xada39e,.031,[false,false],[[],[]],12)
 r.walk(1,edwardCuts[0][0],188.813,1.314)
 r.walk(0,edwardCuts[0][0],188.813,1.298,[[183.187,186.19]])
 r.walk(1,188.813,238.214,1.314,[[194.58,198.61],[205.72,209.23],[213.764,217.113]])
 r.walk(0,188.813,235.401,1.298,[[193.286,196.238],[205.596,208.812],[215.498,217.928]])
 // Return each curb with a radiused fan of asphalt to the tangent.
 // Inside the bend, keep the sidewalk panels on the grass side.
 function corner(x,z,rx,rz,w){
  const point=(a,s,h)=>[x+rx*(Math.abs(rx)-s)/Math.abs(rx)*Math.cos(a),x===469.094?Math.min(h,.046+.08*softstep(.98,.42,a)):h,z+rz*(Math.abs(rz)-s)/Math.abs(rz)*Math.sin(a)]
  const inner=[x+rx,.033,z+rz]
  for(let i=0;i<14;i++){
   const a=i*pi/28,b=(i+1)*pi/28
   face(p,[point(a,0,.033),point(b,0,.033),inner],0xa59e99,'road')
   face(p,[point(a,0,.033),point(a,0,.117),point(b,0,.117),point(b,0,.033)],0x9e9589,'cement')
   face(p,[point(a,0,.117),point(a,w,.127),point(b,w,.127),point(b,0,.117)],i%5===0?0xd2c2ac:0xdfcebb,'cement')
  }
 }
 corner(451.982,238.214,3.28,3.63,1.43)
 corner(471.315,235.401,-5.83,4.088,1.3)
 // The Kent curb slopes away from the tangent of the round corner.
 // Continue asphalt under the east crosswalk to meet both road cuts.
 face(p,[[465.348,.029,239.384],[471.323,.029,239.384],[471.323,.029,240.157],[465.348,.029,240.157]],0xa59e99,'road')
 // Follow the changing grade through the crossing into the stripped
 // section. The last row under the blocks reaches the concrete walk.
 for(let i=0;i<17;i++){
  const edge=(j,k)=>{
   const z=247.256+j*(258.637-247.256)/17
   const l=454.043-.998*softstep(256.4,257.28,z)
   return [l+(466.316-l)*k/19,.031,z]
  }
  for(let k=0;k<19;k++)
   face(p,[edge(i,k),edge(i+1,k),edge(i+1,k+1),edge(i,k+1)],0xb0a39b,'road')
 }
 corner(453.523,257.204,1.92,-1.913,1.468)
 corner(469.094,256.221,-3.088,-3.565,.216)
 for(let [x,z] of [[454.747,241.847],[461.161,245.575],[455.024,252.461]])grate(p,x,z,.337)
 // Continue the edges under the ends of the crossing where the walk
 // flares. Use the same density on the paint as the changing grade.
 for(let [a,b,start,end] of [[453.11,454.23,255.278,256.08],[466.29,466.56,254.22,257.283]]){
  apronLot(p,a,b,start,end,0xb0a39b,'road',.027)
 }
 face(p,[[466.524,.026,254.218],[466.524,.026,256.21],[467.046,.026,255.203],[467.046,.026,254.218]],0xb0a39b,"road")
 const paint=(x,z,u,t,w=.112)=>{
  const n=Math.ceil(Math.hypot(u-x,t-z)*2.17)
  for(let i=0;i<n;i++)
   ribbon(p,x+(u-x)*i/n,z+(t-z)*i/n,x+(u-x)*(i+1)/n,z+(t-z)*(i+1)/n,w,0xe8e3d9,'mark',.048)
 }
 // Paired crosswalk lines, stop bars and the painted line in front of the closure.
 paint(449.49,243.29,449.113,254.041,.451)
 paint(451.267,242.128,450.953,255.118)
 paint(453.187,241.812,452.914,255.149)
 paint(456.265,235.41,460.645,235.301,.409)
 paint(455.322,238.016,466.044,238.308)
 paint(454.976,239.906,467.689,239.177)
 paint(467.689,239.177,467.785,252.934)
 paint(469.772,239.829,469.931,252.371)
 paint(473.67,239.508,474.078,245.382,.433)
 paint(453.134,255.397,466.984,255.088)
 paint(453.606,257.076,466.543,256.905)
 for(let [x,z] of [[452.128,241.089],[455.085,238.688],[466.343,237.934],[470.581,239.056],[452.311,255.833]]){
  patch(p,x,z,.791,.621,0xe0b46c,'mark',.134)
  for(let i=-5;i<=5;i++)for(let j=-4;j<=4;j++)post(p,x+.071*i,.137,z+j*.066,.014,.01,0xb48a46)
 }
 seed=save
}
