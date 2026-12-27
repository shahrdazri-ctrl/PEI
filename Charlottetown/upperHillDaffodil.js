// Street View source: Upper Hill • daffodil bungalow (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=f3uQcrkuEcmZzlblDNauSQ&heading=245&pitch=0&fov=100
// The raised yellow bungalow and its car shelter. The grass falls away
// from the low basement windows to the last two steps near the sidewalk.
{
 const q=group(-276.368,0,-3.498,0,p)
 const size=10.066,d=10.176,wash=0xf0d792,cap=0x817e70,trim=0xf4efe3,black=0x29282d
 walls(q,size,d,4.113,wash,1.108)
 hip(q,size+.067,d,4.136,1.957,cap)
 chimneypot(q,-.377,6.474,-5.597,.433,1.461,0x987054)
 for(let x of [-2.734,2.691]){
  pane(q,x,2.704,.07,1.867,1.354,2,trim)
  box(q,x,2.744,.198,1.831,.051,.028,trim)
  for(let i of [-1,1])box(q,x+i*.442,3.085,.183,.019,.629,.026,trim)
  pane(q,x,.792,.075,1.528,.496,2,0x736e57)
  box(q,x,3.519,.071,2.165,.121,.204,trim)
 }
 box(q,-2.746,1.883,.203,1.982,.227,.415,trim,'wood')
 floweringBorder(q,[[-3.495,.335],[-2.593,.357],[-1.923,.376]],1.998,.244,0x59763f,[0xd3444b,0x963443,0xede2b5])
 box(q,-.079,2.413,.086,1.215,2.551,.208,trim)
 box(q,-.079,2.352,.197,.98,2.363,.073,black)
 pane(q,-.073,3.172,.246,.658,.435,3,trim)
 for(let j=0;j<3;j++){
  let x=-.389+j*.311
  box(q,x,2.055,.251,.019,1.606,.028,0x3a3939)
 }
 post(q,.29,2.184,.287,.045,.134,0x99774b)
 for(let s of [-1,1]){
  lightFixture(q,s*.747-.027,3.236,.063)
  box(q,-.069+s*.548,2.402,.21,.082,2.431,.123,trim)
  plant(q,s*4.653,.477,.453,2.615,0x606527)
 }
 sign(q,1.094,2.923,.084,.406,.29,'rgba(0,0,0,0)',(g,t)=>t('25',.203,.148,.27,.384,'#3d3027'))
 const walk=group(-.085,0,0,0,q)
 box(walk,0,.585,.551,1.442,1.167,1.105,0xaaa496,'cement')
 for(let j=0;j<7;j++){
  let z=1.14+j*.419,h=1.067-.146*j
  box(walk,0,h*.49,z,1.531,h,.424,0xbbb6ab,'cement')
  box(walk,0,h,z+.074,1.529,.052,.306,0xc7c2b4)
 }
 for(let k of [-1,1]){
  for(let [z,h] of [[.577,1.156],[1.161,1.029],[2.479,.566]]){
   box(walk,.692*k,h+.457,z,.124,.988,.128,trim)
   box(walk,.692*k,h+.955,z,.205,.072,.217,trim)
  }
  beam(walk,[k*.692,2.002,.582],[k*.692,1.424,2.458],.069,trim)
  box(walk,.694*k,1.582,.61,.088,.879,.955,trim)
 }
 patch(walk,0,4.508,1.493,2.766,0xd9d0c7,'cement',.061)
 const slope=(x,z)=>Math.max(.007,Math.min(1,1-(z-.07)/5.789,Math.min(1,(5.887-Math.abs(x))*.965),Math.max(0,(Math.abs(x)-.656)*1.688))*.592)
 gardenSurface(q,-5.898,5.879,-.018,5.81,(x,z)=>[slope(x,z),.029,.092,.114])
 for(let k of [-1,1]){
  gardenFringe(q,[k*1.435,1.409],[k*4.622,2.675],1.111,.342,543,[0x87943a,0x6d892c,0x465426],slope)
  gardenFringe(q,[k*1.218,.811],[k*1.116,4.436],.459,.627,349,[0x7b8837,0x789141,0x4e743c],slope)
 }
 floweringBorder(q,[[-1.547,.518],[-1.361,1.692],[-1.012,2.101]],1.692,.483,0x48864b,[0xf0c3bc,0xc6577c,0xeed2a6])
 plant(q,-1.498,.691,.528,2.889,0x668238)
 // The shallow sloping carport roof has an exposed white edge and beam.
 const wing=group(-6.725,0,-.412,0,q)
 box(wing,0,3.553,-3.697,3.841,.142,7.967,0x696968,'roof').rotation.z=.172
 box(wing,0,3.444,-3.697,3.822,.079,7.923,trim).rotation.z=.172
 box(wing,0,3.529,.273,3.858,.157,.123,trim).rotation.z=.172
 box(wing,-1.818,3.178,-3.702,.162,.281,7.981,trim)
 for(let k=0;k<3;k++)box(wing,-1.644,1.576,-.139-k*3.646,.094,3.143,.104,trim)
 apronLot(p,-285.177,-281.328,-19.621,3.771,0x927c68,'lot')
 park(p,-283.023,-6.891,.022,0x7f7971,0)
 const shed=frontage(p,-285.623,-16.344,6.208,5.101,3.086,1.55,0x9c3e3c,false,0x564f48)
 serviceBay(shed,.346,.041,.055,3.633,2.226,0xdbdeda,3)
 gardenPickets(q,5.128,.021,5.673,-10.558,1.338,0xbfb9a7)
 stackCones(p,-272.53,-14.664,2.711,9.216,0x3c5c2c)
}
