// Street View source: Grafton along the bank toward school (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=VoOmJbNvZ89sTDTk1IS5jQ&heading=46&pitch=-3&fov=96.56
// West of the college crossing. The parking strip on the school
// side nearly disappears below the broad steps in the bank.
const graftonWestCuts=[
 [127.538,361.58,371.869],[139.23,361.464,371.71],
 [143.809,360.854,371.746],[148.084,360.521,371.799],
 [154.01,359.555,372.26],[160.203,358.778,372.779],
 [167.34,358.602,372.912],[174.523,358.487,372.987],
 [186.48,358.524,372.838],[197.812,358.736,373.29],
 [208.68,359.125,373.412],[221.408,359.423,373.002],
 [230.622,359.47,373.497],[238.819,360.118,373.997],
 [241.631,360.008,374.169],
 [252.744,359.68,373.854],[262.836,359.605,374.199],graftonCuts[0]]
// The slabs under the West Wing bank are only 74–96 cm deep.
// Keep the posts in the grass and retain the asphalt at the gutter.
const graftonWalkDepth=x=>1.404-.728*softstep(260,274.8,x)
 -(.663-.214*softstep(205,219,x))*softstep(165,181,x)*(1-softstep(228,240,x))
 // The foot of the path spans the narrow slabs above the round grate.
 -.448*softstep(231.5,239.4,x)*(1-softstep(243.2,255.64,x))
{
 const save=seed,p=euston
 seed=167813
 const g=curvingRoad(p,graftonWestCuts,0xb9b6b5,.032,[false,false],[[],[]],23)
 g.walk(0,127.538,144.276,1.36,[[143.84,144.276]])
 g.walk(1,127.538,142.071,.432,[[141.462,142.071]])
 g.walk(0,163.427,274.8,graftonWalkDepth,[[163.427,164.01]],[],.116,1.499,{
  51:[238.807,238.935],52:[240.205,240.279],53:[242.074,242.062]
 })
 g.walk(1,163.204,274.8,1.236,[[163.204,164.14],[185.302,190.713],[198.031,202.674],
  [206.323,212.129],[227.94,231.85],[261.117,267.717]])
 // Areas of milled pavement and a lighter gutter meet the older
 // lane surface at the signal. Leave the faint longitudinal seams.
 for(let side of [1,2])for(let j=0;j<220;j++){
  const x=168.539+.48*j
  const a=g.edge(x,side),b=g.edge(x+.48,side)
  const d=(side===1?1:-1)*(.564+.167*Math.sin(x*.426))
  face(p,[[x,.036,a],[x,.036,a+d],[x+.48,.036,b+d],[x+.48,.036,b]],0xd4cabe,'road')
 }
 for(let [start,end,z,d] of [[171.038,219.73,362.002,.024],[198.973,258.812,369.226,.013],
  [230.74,269.387,362.493,.021],[135.77,144.094,363.33,-.011]]){
  let x=start,y=z
  while(x<end){
   const u=x+range(.24,1.16),w=z+d*(u-start)+range(-.067,.067)
   if(r()<.87)ribbon(p,x,y,u,w,range(.012,.033),0x615854,'mark',.042)
   x=u;y=w
  }
 }
 // Narrow milling grooves run along the bank, with a broken
 // transition into the older surface close to the school.
 for(let i=0;i<163;i++){
  const x=range(168.91,232.61),v=range(360.21,372.461)
  const len=range(1.571,7.671)
  for(let j=0;j<3;j++){
   const u=x+len*j/3,z=v+(u-x)*.018
   ribbon(p,u,z,u+len/3,z+.006*len,range(.009,.028),i%3?0xb7b1aa:0x87817b,'mark',.039)
  }
 }
 grate(p,240.51,361.555,.293)
 grate(p,206.854,359.442,.265)
 seed=save
}
