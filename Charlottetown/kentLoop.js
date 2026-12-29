// Street View source: Kent at Weymouth Street (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=PKxhmMVn35lbxtbbDlWouQ&heading=46&pitch=-5&fov=100
// The curb and the lane centre diverge where the first diagonal stall
// begins. Keep the wider pavement in the mesh and a smooth through route.
const kentLoopCuts=[[129.84,240.486,251.849],[137.43,240.61,251.843],[145.14,240.92,251.619],
 [148.76,240.862,251.746],[155.27,240.669,251.426],[161.316,240.574,251.269],
 [165.88,240.371,251.176],[172.839,240.136,251.046],[175.206,240.074,251.867],kentWestCuts[0]]
const weKentCuts=[[-273.072,-6.1074,7.3524],[-272.34,-6.114,7.366],[-261.54,-6.027,7.574],[-257.4,-5.891,7.638],
 [-252.34,-5.774,7.408],[-246.25,-4.905,7.517],[-239.09,-4.079,7.546],
 [-236.12,-3.952,7.512],[-231.674,-3.828,7.477],[-218.325,-3.639,7.603],weymouthCuts[0]]
{
 const p=euston,save=seed
 seed=137227
 const sections=kentLoopCuts.slice(0,-2).concat([[173.313,240.116,251.294],[173.676,240.099,251.991],
  [174.455,240.084,255.357],[174.863,240.078,256.019],[175.69,240.071,256.377],[180.5,240.06,256.46]])
 const k=curvingRoad(p,sections,0xa29995,.036,[false,false],[[],[]],14)
 const w=curvingRoad(weymouth,weKentCuts,0xa59e99,.0316,[false,false],[[],[]],17)
 const whiteLine=0xe3ded3
 const paint=(x,z,u,t,d=.105,c=whiteLine)=>ribbon(p,x,z,u,t,d,c,'mark',.046)
 // Follow the observed centre seams through the stop bars.
 paint(155.82,215.125,155.34,236.428,.104,0xe6b658)
 paint(154.436,257.45,154.389,272.34,.103,0xe6b856)
 paint(149.87,236.358,155.337,236.459,.506)
 paint(154.421,257.473,161.014,257.628,.481)
 paint(129.84,246.117,144.887,246.172,.112)
 paint(144.854,241.03,144.911,251.62,.442)
 paint(163.133,246.122,178.162,246.224)
 // The two spaces nearest the hydrant approach a right angle. The
 // yellow separators and the stall between them follow in kentParking.
 paint(176.13,256.193,174.915,251.114)
 paint(179.418,256.319,178.53,251.26)
 // Short gravel drive alongside the white dormer house.
 const apron=[[182.275,186.423,240.183],[182.694,186.134,238.68],[182.446,185.743,236.358],
  [182.18,185.446,233.687],[182.062,185.174,231.91]]
 for(let j=1;j<apron.length;j++){
  const [a,b,z]=apron[j-1],[c,d,t]=apron[j]
  const at=(l,r,k)=>[l+(r-l)*k/5,.041,z+(t-z)*k/5]
  for(let k=0;k<5;k++)face(p,[at(a,c,k),at(b,d,k),at(b,d,k+1),at(a,c,k+1)],0xd1bca8,'lot')
 }
 for(let i=0;i<316;i++)patch(p,range(182.773,185.131),range(232.136,238.62),range(.012,.048),range(.01,.042),pick([0x806751,0xac8d6c,0xdbd0ba]),'plain',.044)
 for(let j=0;j<102;j++){
  const x=range(173.71,177.86),z=Math.min(256.3,251.774+(x-173.676)*4.071)-r()*.372
  patch(p,x,z,range(.059,.158),range(.023,.067),pick([0x9a7044,0x735638,0xbb9849]),'plain',.052).rotateZ(r()*tau)
 }
 for(const [x,z,u,t] of [[149.793,238.536,161.258,238.743],[149.541,240.199,161.357,240.306],
  [147.931,252.311,161.543,252.576],[147.778,254.417,161.369,254.762],
  [146.203,240.944,146.53,251.727],[148.171,241.061,148.389,251.948],
  [161.285,240.54,161.553,251.217],[163.231,240.491,163.44,251.168]]){
  paint(x,z,u,t,.141)
  for(let j=0;j<20;j++){
   const s=r(),a=x+(u-x)*s,b=z+(t-z)*s
   patch(p,a,b,range(.016,.071),range(.018,.064),0xafa49a,'plain',.047)
  }
 }
 // Narrow radiused lips and lowered concrete landings. The fan under
 // each lip is still asphalt, right out to the tangent of the curb.
 function corner(x,z,s,t,radius){
  // Overlap the two independently interpolated street edges at the
  // tangent. A few centimetres of verge otherwise show through the joint.
  patch(p,x+s*.023,z+t*.023,.312,.315,0xa69e98,'road',.0375)
  const point=(i,d,y)=>[x+s*(radius-(radius-d)*Math.cos(i*pi/20)),y,z+t*(radius-(radius-d)*Math.sin(i*pi/20))]
  for(let i=0;i<10;i++){
   const a=point(i,0,.039),b=point(i+1,0,.039)
   face(p,[[x-s*.164,.039,z-t*.152],a,b],0xaca39b,'road')
   const c=point(i,0,.076),d=point(i+1,0,.076)
   face(p,[a,b,d,c],0xa69281,'cement')
   face(p,[c,d,point(i+1,.159,.083),point(i,.159,.083)],0xd4c9ba,'cement')
   face(p,[point(i,.159,.083),point(i+1,.159,.083),[x+s*radius,.093,z+t*radius]],0xd9cdbf,'cement')
  }
 }
 corner(149.808,240.891,-1,-1,1.721)
 corner(161.344,240.563,1,-1,1.889)
 corner(148.061,251.708,-1,1,1.437)
 corner(161.196,251.254,1,1,2.263)
 w.walk(1,-238.684,-215.127,1.309,[[-238.7,-237.16],[-221.866,-216.124]])
 // Four joints from the tuft at the shelter to the broken corner
 // above the white roundel, one more to the south approach.
 w.walk(1,-273.072,-253.304,1.447,[[-255.03,-253.51]],[],.116,1.523)
 w.walk(0,-272.34,-253.152,1.387,[[-254.73,-253.14]])
 k.walk(0,163.224,180.5,1.321,[[163.19,164.04]])
 k.walk(1,129.84,146.624,1.379,[[145.459,146.65]])
 k.walk(1,175.69,180.5,1.472)
 for(const [q,i,a,b] of [[k,0,129.84,148.09],[w,0,-239.17,-215.127]])
  q.walk(i,a,b,.174,[],[],.126)
 // End each curb panel at a change of direction so it cannot cut
 // across the corner and leave an exposed strip of grass on the road.
 let last=163.49
 for(let [x] of sections){
  if(x<=last||x>175.69)continue
  k.walk(1,last,x,.174,[],[],.126)
  last=x
 }
 function walk(A){
  for(let i=1;i<A.length;i++){
   const [a,b]=A[i-1],[c,d]=A[i],n=Math.ceil(Math.hypot(c-a,d-b)/1.51)
   const x=j=>a+(c-a)*j/n,z=j=>b+(d-b)*j/n
   for(let j=0;j<n;j++)ribbon(p,x(j),z(j),x(j+.99),z(j+.99),1.409,pick([0xd2c3b3,0xe0d3c4,0xddcbba]),'cement',.089+i*.001)
   walkStrips.push([axis(p,a,b),axis(p,c,d),1.409])
  }
 }
 walk([[161.95,256.787],[163.565,256.875],[166.625,256.953],[175.876,257.149]])
 walk([[129.84,237.27],[140.829,237.34],[145.653,237.237],[147.413,237.944],[149.739,238.841]])
 walk([[145.918,240.917],[145.982,237.116],[145.398,229.554],[145.668,215.127]])
 for(let [x,z] of [[162.113,254.056],[146.067,252.407],[148.965,238.942],[162.129,239.854]]){
  const q=group(x,.101,z,0,p)
  box(q,0,0,0,.874,.012,.618,0xceac7d)
  for(let j=-6;j<=6;j++)for(let i=-4;i<=4;i++)post(q,j*.066,.011,i*.066,.012,.011,0xb28d58)
 }
 for(let [x,z] of [[148.682,252.37],[149.874,239.02],[160.992,240.129]])grate(p,x,z,.295)
 for(let [x,z,u,t] of [[148.79,252.71,148.626,251.971],[148.794,252.113,147.732,251.819],[161.322,239.971,160.338,239.805],
 [149.982,239.519,150.63,239.786],[162.825,251.175,166.497,250.92],[156.04,216.007,156.581,229.364]]){
  const pts=[]
  for(let j=0;j<=14;j++)pts.push([x+(u-x)*j/14+range(-.069,.069),z+(t-z)*j/14+range(-.075,.075)])
  pavedPath(p,pts,.031,0x756a61,'plain',.043)
 }
 seed=save
}
