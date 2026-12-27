// Street View source: Green fire escape (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=DDl7ocsyfCI7srxxg_A4lw&heading=61&pitch=14&fov=100
// The green mansard at the maple. A timber escape crosses one bay and
// lands at the dormers. Its lower flight stops above the side passage.
{
 const q=group(-232.642,0,15.438,pi,p)
 const paint=0xa5be85,trim=0xece6da,top=0x444142,cap=0x4a433d,woodwork=0x685444,weather=0x8b8476
 let w=15.306,d=14.804
 box(q,0,.256,-d*.5,w,.52,d,0x797669,'cement')
 box(q,0,3.811,-d*.5,w,6.838,d,paint,'cedar')
 box(q,0,6.996,-d*.5,w+.167,.498,d+.111,trim)
 box(q,0,7.214,-d*.5,w+.538,.138,d+.484,trim)
 box(q,0,7.299,-d*.5,w+.816,.116,d+.716,trim)
 for(let j=-11;j<=11;j++){
  let x=j*.649
  box(q,x,7.011,.164,.106,.408,.299,trim)
  box(q,x,7.168,.208,.17,.081,.423,trim)
  beam(q,[x,6.87,.143],[x,7.131,.355],.051,trim)
 }
 const roofBase=7.356,crown=9.687
 for(let s of [-1,1]){
  const a=s*(d*.5+.364),b=s*(d*.5-.369),front=-d*.5+a,rear=-d*.5+b
  face(q,[[-8.128,roofBase,front],[8.128,roofBase,front],[7.47,crown,rear],[-7.47,crown,rear]],top,'roof')
  face(q,[[8.128*s,roofBase,.364],[8.128*s,roofBase,-d-.364],[7.47*s,crown,-d+.369],[7.47*s,crown,-.369]],top,'roof')
  box(q,0,7.36,front,16.318,.088,.091,trim)
  box(q,0,7.415,front-s*.039,16.146,.053,.092,0xbdb6ad)
  beam(q,[8.109*s,roofBase,.364],[7.47*s,crown,-.369],.046,cap)
 }
 box(q,0,crown,-d*.5,15.19,.159,d-.361,0x565253,'roof')
 for(let x of [-3.528,.118,3.671]){
  let a=group(x,0,.442,0,q)
  box(a,0,8.574,-.712,1.125,1.782,1.451,trim,'side')
  gable(a,1.122,1.441,9.455,.454,trim,top)
  if(x<0)pane(a,0,8.564,.038,.739,1.365)
  else door(a,0,7.202,.161,trim,true)
  pane(q,x,5.764,.058,.894,1.52,1,0xd3cabe)
  box(q,x,6.645,.078,1.31,.158,.246,trim)
  box(q,x,6.747,.108,1.467,.067,.327,trim)
 }
 const side=group(w*.5,0,-d*.5,pi*.5,q)
 for(let [u,h,wide,tall,n] of [[-5.732,5.699,.811,1.383,1],[-2.584,2.303,1.653,1.809,2],[-2.634,5.677,.816,1.579,1],[1.566,2.303,1.776,1.873,2],[1.567,5.674,.967,1.58,1],[5.666,2.331,.82,1.83,1],[5.665,5.622,.77,1.558,1],[-6.114,2.281,.663,1.776,1]])pane(side,u,h,.061,wide,tall,n,trim)
 let dormer=group(-.169,0,-.251,0,side)
 box(dormer,0,8.44,-.312,10.052,2.376,1.538,trim,'side')
 box(dormer,0,9.746,-.412,10.385,.186,2.003,top,'roof')
 for(let u of [-3.504,.685,2.683])pane(dormer,u,8.644,.497,.775,1.36)
 for(let s of [-1,1]){
  cantedBay(q,s*3.782,2.792,1.488,1.086,.089,3.984,paint,trim,top,.411,2.253,2.239,trim)
  const x=s*1.047
  door(q,x,.691,.053,trim,true)
  box(q,x,2.051,.205,.741,1.178,.04,0x454849,'glass')
  box(q,x,1.919,.235,.723,.031,.029,trim)
  box(q,x,1.076,.221,.766,.477,.045,trim)
  pane(q,x,3.044,.079,.973,.463,1,trim)
  box(q,x,3.49,.123,1.269,.189,.285,trim)
  box(q,s*2.028,1.841,.165,.406,.137,.219,trim)
  box(q,s*2.029,1.759,.133,.348,.071,.186,0x746550)
  box(q,s*2.467,3.565,.829,.134,.318,.28,trim)
  fountainGrass(q,s*4.367,1.376,1.08,.826,[0x57612e,0x777f37,0x989850],191)
 }
 box(q,0,3.796,.634,7.451,.177,1.32,trim)
 box(q,0,3.923,.647,7.577,.087,1.371,cap,'roof')
 box(q,0,2.16,1.091,.102,3.225,.119,trim)
 box(q,0,.334,.577,5.428,.622,1.359,0x726454,'wood')
 steps(q,0,1.184,.501,4.895,3,.291,null,woodwork)
 borderPath(p,-232.694,11.742,-232.773,13.584,.882)
 meterRail(q,6.893,2.391,6,6.339)
 for(let i=0;i<6;i++)post(q,6.255+i*.26,1.232,.115,.026,2.358,0x9d9483)
 for(let j=0;j<3;j++)box(q,5.913,1.36+j*.401,.122,.276,.293,.144,0x918e83)
 // Joists, stair stringers, returned rails and iron braces.
 const deck=group(1.893,7.174,.838,0,q),pale=0xbfb9ac
 box(deck,0,-.084,0,5.136,.151,1.997,weather,'wood')
 for(let i=-5;i<=5;i++)box(deck,i*.48,-.204,0,.073,.146,1.945,0x74634d)
 apartmentRail(deck,0,.019,.951,5.128,0,pale)
 apartmentRail(deck,2.536,.019,.026,1.934,pi*.5,pale)
 for(let i of [-2.31,-1.33,1.531,2.372]){
  beam(deck,[i,-1.685,-.858],[i,-.195,.884],.042,weather)
  beam(deck,[i,-.259,-.863],[i,-.233,.827],.046,weather)
 }
 function flight(x0,h,start,end,steps){
  const pitch=(start-h)/steps,dx=(end-x0)/steps
  for(let j=0;j<steps;j++)box(q,x0+dx*(j+.5),h+(j+1)*pitch-.034,.901,dx+.016,.066,.995,woodwork,'wood')
  for(let z of [.438,1.381]){
   beam(q,[x0,h-.063,z],[end,start-.073,z],.095,woodwork)
   for(let y of [.41,.981])beam(q,[x0,h+y,z],[end,start+y,z],.043,weather)
   for(let t of [0,.502,1])box(q,x0+(end-x0)*t,h+(start-h)*t+.453,z,.088,1.146,.086,weather)
  }
 }
 flight(-3.862,4.585,7.173,-.655,16)
 flight(-7.989,2.373,4.585,-5.309,11)
 box(q,-4.553,4.493,.778,1.58,.154,1.364,woodwork,'wood')
 for(let y of [5.014,5.552])beam(q,[-5.409,y,1.361],[-3.872,y,1.361],.046,weather)
 box(q,-7.49,2.278,.742,1.092,.151,1.441,woodwork,'wood')
 for(let x of [-7.048,-7.438])beam(q,[x,1.193,.071],[x,2.237,1.266],.065,woodwork)
 part(q,new T.SphereGeometry(1,11,6),-4.611,6.912,.42,.46,.313,.088,0x848682).rotation.z=.361
 beam(q,[-4.517,6.741,.082],[-4.611,6.892,.418],.047,iron)
 // Alley, two parked cars and green gabled garage.
 apronLot(p,-247.651,-240.437,10.466,34.724,0x94857b,'road')
 apronLot(p,-247.699,-245.331,12.161,22.591,0x9f876b,'lot',.024)
 const garage=frontage(p,-243.972,34.121,5.981,7.117,2.735,.998,0x92b164,false,0x494348)
 serviceBay(garage,0,.075,.05,3.875,2.258,trim,2)
 park(p,-244.923,16.633,.081,0x59636c,0)
 park(p,-243.491,29.475,.031,0x54555a,0)
 grove(p,[[-227.852,33.496,11.401,5.438,0x56733a],[-222.012,27.647,10.656,4.397,0x466635]])
 clippedHedge(p,-248.443,18.974,-248.311,29.862,1.979,.747,0x476127)
 apronLot(p,-225.137,-222.161,10.618,27.461,0x78634b,'lot')
 for(let [x,z] of [[-219.882,12.556],[-217.475,13.411],[-215.831,13.792],[-214.115,13.409]])gardenFringe(p,[x-1.07,z+.586],[x+.906,z-.187],1.166,.625,416,[0x374e29,0x58682c,0x536124])
}
