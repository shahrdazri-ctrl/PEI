// Street View source: Road between the yard and the blue row (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=mYlpYOO16eRRF8cdkCzS8A&heading=44&pitch=-13&fov=100
// Measured from the westbound lane, using the joints of the two
// sidewalks, the outer wheel tracks and the repeated paint dashes.
// End at the curb cut before the next crossing.
const fitzroyEastCuts=[
 fitzroyEnd.at(-1),[210.99,-3.956,7.812],[215.971,-3.911,7.787],
 [219.721,-3.806,7.809],[225.148,-3.758,7.842],[231.512,-3.733,7.944],
 [235.243,-3.788,8.027],[241.419,-3.812,8.017],[245.894,-3.756,7.984],
 [251.116,-3.667,8.052],[254.514,-3.576,8.148],[259.728,-3.54,8.197],
 [263.757,-3.489,8.223],[267.873,-3.442,8.19],[272.711,-3.4,8.157],
 [278.052,-3.41,8.079],[284.021,-3.434,8.113],[289.145,-3.538,8.164],
 [294.062,-3.49,8.238],[298.175,-3.368,8.357],[302.974,-3.112,8.552]
]
// INCLUDE hollandLot
// INCLUDE hollandNotice
// INCLUDE hollandLighting
// INCLUDE hollandChain
// INCLUDE hollandPickets
// INCLUDE hollandPine
{
 const p=fitzroy,save=seed
 seed=24661
 const side=curvingRoad(p,fitzroyEastCuts,0xb4acaa,.0339,[false,false])
 side.walk(0,207.994,302.974,1.321,collegeDrives,[[279.229,302.974]])
 side.walk(1,207.994,302.974,1.321,[[215.811,219.085],[228.476,232.987],[234.94,243.408],[251.672,264.72],[276.964,280.615],[301.663,302.974]])
 const white=0xdfded8,ochre=0xe2be61
 function paint(x,z,u,t,w,color=white){
  ribbon(p,x,z,u,t,w,color,'plain',.044)
  const n=(Math.hypot(x-u,z-t)*w*42)|0
  const a=Math.atan2(z-t,u-x)
  for(let k=0;k<n;k++){
   let f=range(.021,.984),b=range(-.454,.455)*w
   patch(p,x+(u-x)*f+b*Math.sin(a),z+(t-z)*f+b*Math.cos(a),range(.025,.156),range(.009,.028),pick([0x7a7371,0xc9c0bb,0xaca193]),'road',.0453).rotateZ(a)
  }
 }
 const centre=x=>2.237+(x-207.994)*.00336-.092*softstep(247,263,x)+.15*softstep(272,302,x)
 for(let j=0;j<14;j++){
  let x=210.498+j*5.969
  paint(x,centre(x),x+1.753,centre(x+1.753),.093)
 }
 paint(292.961,centre(292.961),302.971,centre(302.971),.097)
 // Faded yellow end caps, and the white no-parking symbols along
 // both sides of the two driveways that interrupt the kerb.
 for(let [x,i,d] of [[228.016,0,2.213],[237.36,0,2.158],[249.791,0,2.201],[251.012,0,2.17],[262.533,0,2.196],[251.601,1,2.021],[265.152,1,2.105]]){
  const z=side.edge(x,i+1),e=z+(i?-d:d)
  paint(x,z,x-.061,e,.102,ochre)
  paint(x-.441,e,x+.337,e+.02,.099,ochre)
 }
 for(let [x,z] of [[233.388,-2.167],[244.348,-1.983],[258.61,-2.046],[254.461,7.171],[261.211,7.122]])noParkingRoundel(p,x,z,z<0?0:pi)
 // The lettering is read along the direction of the traffic. ZONE
 // sits across the last letter, where the colour of the asphalt changes.
 const bay=group(256.162,.047,7.173,pi*.5+.005,p)
 bay.rotation.order='YXZ'
 bay.rotation.x=-pi*.5
 sign(bay,0,-1.838,0,1.497,3.692,'rgba(0,0,0,0)',(g,t)=>{
  for(let j=0;j<7;j++)t('LOADING'[j],.75,.223+j*.431,.431,.351,'#d6d4d0')
  for(let j=0;j<4;j++)t('ZONE'[j],.227+j*.346,3.372,.454,.349,'#d9d8d3')
  for(let k=0;k<890;k++)g.clearRect(range(.016,1.496),range(.005,3.68),range(.012,.063),range(.004,.045))
 })
 sharedLaneSymbol(p,296.426,.857,-.014,0xe1dfd8)
 for(let [x,z] of [[245.872,-1.272],[246.293,6.072],[275.191,-1.863]])grate(p,x,z,.307)
 for(let [x,z] of [[245.911,-1.325],[246.061,6.371],[254.635,6.47],[269.109,1.735],[279.025,-1.159],[295.372,7.411],[301.316,-2.633]]){
  for(let s of [-1,1]){
   let u=x,t=z
   const line=[[u,t]]
   for(let k=0;k<23;k++)line.push([u+=range(-.115,.233),t+=s*range(-.107,.295)])
   pavedPath(p,line,.024,0x756f6c,'plain',.0367)
  }
 }
 // INCLUDE fitzroyEastWires
 seed=save
}
