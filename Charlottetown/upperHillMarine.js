// Street View source: Upper Hill • marine shingles (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=sGC3PAb0Hk_fqX7Hk_Q8KQ&heading=65&pitch=0&fov=100
// Navy semi-detached house with a centre cross-gable, separate sills
// and a pair of plated house-number plaques.
{
 const a=group(-321.801,0,16.151,pi,p)
 const w=11.076,d=13.236,blue=0x185476,cap=0x3f4147,trim=0xe7e3d8,ink=0x252532
 box(a,0,.274,-d*.5,w,.54,d,0x948779,'cement')
 box(a,0,2.444,-d*.5,w,4.092,d,blue,'side')
 box(a,0,4.007,-d*.5,11.083,.87,d+.028,blue,'cedar')
 gable(group(-w*.5,0,-d*.5,-pi*.5,a),d,w,4.492,2.983,blue,cap)
 const front=group(0,0,.221,0,a)
 const roofSide=4.301,top=9.021
 for(let k of [-1,1]){
  let g=group(k*2.168,6.563,-3.489,0,front)
  g.rotation.z=k*-Math.atan2(top-4.21,roofSide)
  box(g,0,.019,0,6.563,.15,7.631,cap,'roof')
  box(g,0,.024,3.822,6.555,.216,.111,trim)
  face(front,[[k*4.329,4.193,.043],[k*4.311,4.195,-7.274],[k*1.478,7.372,-7.274]],blue,'side')
 }
 face(front,[[-4.271,4.228,-7.267],[0,8.916,-7.267],[4.271,4.228,-7.267]],blue,'cedar')
 face(front,[[-4.385,4.133,.044],[0,9.043,.044],[4.385,4.133,.044]],blue,'cedar')
 box(front,0,2.348,.006,8.683,3.631,.114,blue,'side')
 box(front,0,.253,0,8.674,.482,.132,0x908880)
 for(let k of [-1,1]){
  box(a,k*5.486,2.408,.048,.144,4.314,.143,trim)
  box(a,k*4.961,4.451,.214,1.632,.18,.148,trim)
  drain(a,k*5.503,4.397)
  pane(front,k*1.014,5.214,.161,.967,1.569)
  const bay=cantedBay(front,k*3.369,2.621,1.456,1.035,.574,3.685,trim,trim,cap,.906,1.693,2.178,blue)
  box(bay,0,.342,.442,1.417,.673,.891,0x25242b)
  box(bay,0,.763,.521,1.428,.354,1.072,trim)
  box(bay,0,2.103,1.218,1.196,.053,.037,trim)
  box(bay,0,1.234,1.155,1.478,.162,.186,trim)
  for(let s of [-1,1])box(bay,.688*s,2.207,1.126,.096,2.603,.144,trim)
  const x=1.017*k
  box(front,x,1.759,.207,1.121,2.164,.169,trim)
  box(front,x,1.755,.319,.927,2.071,.084,ink)
  pane(front,x,2.459,.348,.624,.439,3,trim)
  box(front,x,2.454,.484,.61,.027,.043,trim)
  box(front,x,2.904,.274,1.242,.111,.317,trim)
  post(front,x-k*.347,1.637,.393,.046,.091,0xb4ae95)
  post(front,1.794*k,2.398,.171,.198,.095,0xb59666).rotation.x=pi*.5
  post(front,1.794*k,2.398,.23,.169,.043,0x282522).rotation.x=pi*.5
  starMedallion(front,1.794*k,2.422,.256,.061,0xc2a472)
  lightFixture(a,k*5.059,2.208,.091)
  const end=group(5.536*k,0,-6.619,k*pi*.5,a)
  for(let u of [-1.324,1.125])pane(end,u,4.591,.08,.689,1.343)
  pane(end,2.939*k,1.963,.071,1.087,1.299)
  pane(end,-4.732*k,2.062,.058,.812,1.283)
  box(end,.037,3.447,.094,.269,.152,.118,0xada899)
  apartmentRail(front,k*1.832,.686,.789,1.316,pi*.5)
  box(front,k*1.843,1.089,1.446,.176,.981,.172,trim)
  plant(front,k*4.968,1.132,.417,.918,0x536326)
  plant(front,k*3.361,1.576,.306,.576,0x658232)
 }
 box(front,0,.38,.802,3.894,.633,1.284,0x384047,'wood')
 for(let i=0;i<3;i++){
  box(front,0,.207-.064*i,1.655+.284*i,3.821,.517-.179*i,.284,trim)
  box(front,0,.491-.159*i,1.655+.284*i,3.847,.06,.296,0x343639,'wood')
 }
 lightFixture(front,0,2.419,.242)
 post(front,0,4.322,.222,.038,2.747,0x325168)
 post(front,0,5.567,.259,.051,.158,0x2b3032).rotation.x=pi*.5
 chimneypot(a,-3.113,8.228,-6.875,.427,1.436,0x764e42)
 apronLot(a,-5.644,5.574,.018,2.301,0x6a4931,'mulch')
 apronLot(a,-1.986,1.938,1.512,2.609,0xbaaea3,'cement',.0294)
 apronLot(p,-329.874,-327.353,12.362,32.114,0xa9a6a1,'lot')
 gardenFringe(p,[-328.711,14.117],[-328.43,24.784],.369,.192,476,[0x475623,0x6a7a3d,0x577436])
}
