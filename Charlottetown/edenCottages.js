// Street View source: Gabled porches (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=F3NsmI6BHjlfWGdgsVeexQ&heading=340&pitch=2&fov=100
// The dark row at 53 is not aligned to a single plane. An inset west door,
// a second projecting gable and white trim on the porch distinguish the units.
{
 const olive=0x666451,ash=0x4e5449,tin=0x767776,ivory=0xefebe1,enso=0x8c765c
 let a=frontage(p,76.436,-7.302,10.942,14.503,6.16,1.829,ash,true,0x53565a,.273)
 const bay=group(-.386,0,.426,0,a)
 walls(bay,4.368,1.279,6.157,ash,.297)
 gable(bay,4.377,4.138,6.147,1.117,ash,0x5f6264)
 const eye=group(.778,0,.299,0,bay)
 walls(eye,2.531,.683,6.132,olive,.212)
 gable(eye,2.515,2.162,6.118,.781,olive,tin)
 const right=group(3.651,0,.152,0,a)
 walls(right,3.625,.575,6.116,olive,.272)
 box(right,.117,3.018,.034,3.508,5.909,.073,olive,'tin')
 pediment(right,.125,6.079,.115,2.412,1.136,2.883,olive,ivory,0x555c60,'tin')
 gableVent(group(.121,0,.124,0,right),0,6.373,.365)
 box(a,-3.334,5.707,.449,3.559,.221,1.113,0xdcdfd5)
 box(a,-3.494,3.054,.271,3.837,5.307,.421,olive,'tin')
 for(let [q,x,y,w,h,n,f,c] of [
  [a,-4.416,1.861,1.315,1.31,2,.494,0xa39e8d],[a,-3.773,4.534,1.431,1.139,2,.494,0x948877],
  [eye,-.032,1.861,1.829,1.341,3,.023,0x944f4a],[eye,-.039,4.689,1.864,1.398,3,.023,0xaf7e9d],
  [right,-.628,1.917,1.499,1.376,2,.103,0xd7c7aa],[right,.141,4.737,1.491,1.43,2,.102,0xc6c2b8]
 ]){
  pane(q,x,y,f,w,h,n,ivory)
  drape(q,x,y,w,h,f,c,n===3?.331:.166)
 }
 for(let [q,x,z] of [[a,-3.16,.503],[bay,-1.011,.037],[right,1.121,.119]]){
  entryGlass(q,x,.329,z,ivory)
  lightFixture(q,x-.711,2.277,z+.127)
 }
 let over=group(-.497,0,.873,0,a)
 over.scale.set(.981,1,.704)
 box(over,0,3.26,-.171,12.182,.189,2.395,0x858680,'roof').rotation.x=.207
 box(over,0,2.956,.974,12.187,.164,.188,ivory)
 box(over,0,2.882,.588,12.06,.052,.762,ivory)
 for(let x of [-4.85,-1.996,-.155,2.214,6.034]){
  let z=x< -1.882?.572:-.391
  box(over,x,1.631,z,.11,2.669,.115,ivory)
  box(over,x,2.801,z,.165,.123,.174,ivory)
 }
 box(a,-3.937,.21,.912,3.163,.372,2.132,0xab957b,'wood')
 for(let i=0;i<14;i++)box(a,-5.431+i*.142,.971,1.951,.034,.987,.039,0xacae9b)
 for(let y of [.529,1.402])box(a,-4.504,y,1.957,1.886,.061,.057,ivory)
 for(let x of [-4.85,-3.505])porchSeat(a,x,1.435,.761,0x908879,0x957563).position.y=.373
 steps(a,-2.956,1.947,.368,1.119,2,.311,null)
 steps(a,-1.404,.731,.374,1.292,2,.358,null,0x434847)
 steps(a,4.742,.614,.39,1.61,2,.416,null,0x434847)
 borderPath(p,73.495,-4.743,73.253,-2.139,1.193,0xaa9986)
 borderPath(p,74.953,-5.792,74.94,-2.163,.869,0xb7ac9f)
 borderPath(p,81.029,-5.647,81.522,-2.221,.756,0x95806e)
 porchSeat(a,.35,1.319,1.021,0x555758,0xc7baa2)
 // A-frame swing, canopy and the short chains hanging into each end of the seat.
 porchSeat(a,3.359,1.447,1.331,0xb6a386,0xd6c8af)
 for(let i of [-1,1]){
  let u=3.359+i*.788
  for(let j of [-1,1])beam(a,[u,.023,1.418+j*.61],[u,1.849,1.418],.028,0x9b8c78)
  beam(a,[u,1.847,1.414],[u-i*.157,.483,1.452],.012,0x6f7069)
 }
 beam(a,[2.551,1.832,1.418],[4.177,1.832,1.418],.029,0x9c8a70)
 let flank=group(5.506,0,-7.12,pi/2,a)
 for(let [y,x] of [[1.914,-2.239],[3.578,-3.413],[5.643,-2.899],[5.38,3.048]]){
  post(flank,x,y,.411,.294,.062,0x9a9e9a).rotation.x=-1.235
  beam(flank,[x,y,.118],[x-.068,y+.059,.376],.047,iron)
  beam(flank,[x,y-.221,.431],[x+.16,y-.023,.77],.014,0xe5e3db)
 }
 let behind=group(-5.512,0,-7.289,-pi/2,a)
 door(behind,4.963,.219,.059,0xcbcbce)
 meterRail(behind,-2.687,2.023,5,6.471)
 for(let k of [-1,1])chimneypot(a,-5.338,7.035,-12.087+k*.838,.519,6.92,0xa06f58)
 const rear=group(68.438,0,-16.959,0,p)
 walls(rear,4.125,4.456,3.203,ash,.147)
 gable(rear,4.18,4.588,3.208,.841,ash,tin)
 door(rear,-.728,.067,.032)
 drain(rear,-1.984,3.129)
 // Two hedges which frame the gaps on either side of the porch.
 for(let j=0;j<21;j++)plant(p,range(82.785,87.391),range(-7.343,-4.127),1.021,range(1.585,2.199),pick([0x80903c,0x66752a,0x646827]))
 apronLot(p,57.023,70.848,-28.717,-7.13,0xddc8b2,'washed',.026)
 apronLot(p,57.178,65.646,-10.978,-2.246,0xcbbeb0,'washed',.027)
 park(p,59.247,-18.812,pi*.322,0x8c9295,1)
 for(let z of [-24.923,-25.941,-26.475])container(p,61.524,z)
}

// The cottage with the hipped entry bay, two-window dormer and side path.
{
 const bone=0xf4f0e6,charcoal=0x3e4149,shrub=0x416033
 let a=frontage(p,77.669,8.419,8.78,9.738,4.277,2.071,bone,true,0x585c65,.442)
 let dorm=group(.235,0,-.293,0,a)
 box(dorm,0,4.771,-1.842,2.082,2.863,3.712,bone,'side')
 gable(dorm,2.079,3.883,6.167,.839,bone,0x575b60)
 pane(dorm,0,5.311,.067,1.341,1.207,2,white)
 chimneypot(a,-1.98,6.031,-5.343,.547,1.909,0x926654)
 for(let k of [-1,1]){
  pane(a,2.744*k,2.642,.037,1.423,1.394,2)
  drape(a,2.744*k,2.642,1.423,1.394,.037,0xb3a795,.247)
  const edge=group(k*4.414,0,-4.774,k*pi*.5,a)
  for(let x of [-2.729,.391,2.05])pane(edge,x,2.403,.049,x>1?1.117:.771,1.332,x>1?2:1)
  for(let x of [-1.506,.081,1.521])pane(edge,x,4.963,.057,.711,1.145,1,white,x>1)
  shutterPair(edge,-1.506,4.962,.056,.711,1.133,0x555754)
  drain(a,k*4.298,4.171)
  post(edge,1.052,.193,.277,.052,4.604,0xf8f3ee).rotation.z=pi*.484
 }
 const porch=group(.104,0,1.914,0,a)
 walls(porch,3.241,2.094,3.477,bone,.361)
 hip(porch,3.232,2.357,3.506,.419,charcoal)
 let entry=group(-1.638,0,-1.009,-pi*.5,porch)
 door(entry,0,.733,.103,0x333637,true)
 steps(entry,0,.054,.733,1.331,4,.278,0x555764)
 finWindow(porch,0,2.422,1.792,1.519,0x464d4e,2,true)
 drape(porch,0,2.422,1.792,1.519,0,0xe6ddc4)
 lightFixture(porch,-1.474,2.911,.064)
 box(porch,-1.41,2.006,.127,.321,.218,.14,0x383c42)
 borderPath(p,80.431,7.292,81.016,2.159,.768,0xdcbfa6)
 borderPath(p,83.969,7.277,80.451,7.219,.797,0xc1aa97)
 for(let i=0;i<14;i++)plant(p,range(78.984,80.494),range(5.873,6.671),.46,range(.341,.739),0x526326)
 for(let i=0;i<14;i++)plant(p,range(76.098,77.238),range(5.743,6.732),.54,range(.779,1.629),0x5b363b)
 floweringBorder(p,[[82.637,9.54],[82.684,15.246]],.092,.672,0x485123,[0xd68739,0x983a28,0xf5b54f])
 const red=frontage(p,82.731,24.519,6.416,4.714,2.771,1.235,0xa64a41,true,0x605b5b)
 entryGlass(red,.038,.084,.101,bone)
 for(let k of [-1,1])pane(red,1.866*k,1.561,.053,.791,.903)
 grove(p,[[73.817,21.424,8.414,3.393,0x616331],[71.843,29.426,7.463,3.234,shrub],[84.173,29.789,9.918,3.677,0x5e642b]])
 // The small gabled building sits close to the lane. The visible ramp and
 // second entrance face the paved service yard.
 const b=frontage(p,64.679,4.781,5.342,11.669,3.586,2.229,0xf3efe6,false,0x736b68,.097)
 pane(b,.026,4.364,.064,.709,1.301)
 pane(b,.897,1.735,.071,.749,1.381)
 shutterPair(b,.026,4.364,.079,.704,1.323,0x995e5a)
 shutterPair(b,.897,1.735,.095,.757,1.374,0x995e5a)
 entryGlass(b,-1.178,.283,.069,0x5c5c52)
 pediment(b,-1.17,2.609,.622,1.336,.378,.732,bone,white,0x61605d,'side')
 box(b,-1.173,2.589,.329,1.403,.107,.714,white)
 box(b,0,5.469,.163,.263,.269,.042,0xd3cec5)
 chimneypot(b,-.378,6.412,-6.959,.433,1.319)
 const edge=group(2.673,0,-5.992,pi*.5,b)
 entryGlass(edge,-3.611,.273,.046,0x495550)
 pane(edge,.34,1.617,.061,1.316,1.173,2)
 shutterPair(edge,.34,1.617,.066,1.312,1.151,0x925655)
 for(let u of [-4.302,-2.933])box(edge,u,1.589,.11,.384,1.301,.081,0x955b56,'wood')
 gooseneck(edge,-2.497,2.574,.113)
 drain(b,2.692,3.513)
 box(edge,-3.621,.176,1.062,4.783,.23,2.192,0x9f8666,'wood')
 for(let j=0;j<=11;j++)box(edge,-5.984+j*.233,.276,1.063,.221,.051,2.101,0xa58d72,'wood')
 for(let k=0;k<3;k++)box(edge,-5.913,.656,.103+k, .096,1.039,.096,0x95816a,'wood')
 box(edge,-5.913,1.143,1.108,.121,.091,2.271,0x9d8769,'wood')
 const ext=frontage(p,64.606,16.276,5.695,7.379,3.377,1.28,0xe4dcca,false,0x696867)
 let f=group(2.894,0,-3.769,pi*.5,ext)
 for(let x of [-2.286,.183,2.718])pane(f,x,1.785,.088,1.016,1.263)
 for(let j=0;j<22;j++)plant(p,range(65.31,68.87),range(2.967,4.241),.697,range(1.07,2.21),pick([0x566627,0x536029,0x747035]))
 for(let j=0;j<17;j++)plant(p,69.661,3.351+j*.766,1.169,range(2.46,2.886),pick([0x384b22,0x45531e,0x59612a]))
}
