// Street View source: Gerald 76 (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=2bzVPrtBAPFrWKIZPcbE1g&heading=116&pitch=0&fov=100
// The silver-roofed house at 76, with green window boxes. The shorter
// section is shingled and the gate is a fine square lattice, not boards.
{
 const c=0xd4d7d3,trim=0xf7f1e6
 const q=frontage(p,61.074,6.136,6.537,10.383,5.699,3.451,c,false,0x9e9c99,.231,'tin')
 for(let x of [-1.886,-.049,1.778]){
  pane(q,x,4.788,.121,x>1?1.009:.689,1.411)
  if(x<1){
   pane(q,x,2.208,.121,.781,1.461)
   box(q,x,1.392,.213,.936,.158,.381,0x73a784)
   box(q,x,1.461,.218,1.041,.082,.465,0x598561)
  }
 }
 pane(q,-.028,7.088,.123,.803,1.408)
 drain(q,-3.119,5.651)
 door(q,1.889,.544,.119,trim)
 pane(q,1.881,2.215,.258,.851,1.37)
 steps(q,1.884,.168,.502,1.868,3,.368,null)
 box(q,1.011,1.861,.218,.394,.165,.218,0xeebb52)
 powerMeter(q,-2.789,2.008,5.594)
 beam(q,[-2.798,5.596,.121],[-3.356,5.857,.251],.027,0x3b3d46)
 let add=group(-5.924,0,-2.154,0,q)
 walls(add,5.296,7.751,4.972,0xcab69a,.147)
 box(add,.14,5.001,-3.777,6.216,.249,8.477,0xe4e2dc)
 box(add,.141,5.188,-3.776,6.174,.063,8.481,0x817671)
 pane(add,1.323,2.344,.109,.645,1.53)
 box(add,1.288,1.513,.211,.861,.159,.364,0x78a380)
 for(let x of [63.483,62.712,61.987,61.276,60.41,60.093,65.431,66.496,67.268])plant(p,x,5.468,.571,.768,pick([0x40542e,0x44612d,0x384a24]))
 plant(p,68.087,6.495,1.092,2.821,0xa8a034)
 const rail=group(68.611,0,6.491,-.02,p)
 for(let i=0;i<=5;i++){
  let d=i*2.16
  box(rail,d,.969,0,.116,1.866,.113,0xac774d,'wood')
  box(rail,d,1.974,0,.155,.091,.122,0x935733)
  if(i===5)break
  for(let y of [.386,1.721])box(rail,d+1.079,y,.007,2.094,.134,.069,0x986140,'wood')
  for(let v=0;v<21;v++)box(rail,d+.086+v*.099,1.051,.036,.042,1.322,.035,0x9d704e)
  for(let v=0;v<14;v++)box(rail,d+1.076,.406+v*.099,.002,2.119,.041,.034,0xad7247)
  if(!i){
   for(let y of [.497,1.519])beam(rail,[d+.074,1.041,-.061],[d+2.088,y,-.061],.062,0x935737)
   for(let y of [.689,1.489])box(rail,.136,y,-.068,.305,.083,.047,0x48322a)
  }
 }
 grove(p,[[73.377,9.013,12.012,6.169,0x454526],[75.418,9.379,11.682,5.387,0x343c22],[77.813,15.765,7.547,2.712,0x476c29],[80.453,19.347,12.431,4.332,0x697f35]])
 for(let j=0;j<23;j++)plant(p,68.757+j*.486,5.919,.513,.617,pick([0x475e28,0x5f642a,0x536130]))
 gardenFringe(p,[60.154,4.795],[78.963,5.044],.356,.362,788,[0x597734,0x515326,0x7d8f27])
 // Gravel alley to the flat-roofed house.
 apronLot(p,79.667,83.957,4.459,17.575,0xd3cbbb,'lot',.024)
 const wing=frontage(p,87.128,5.966,6.527,11.411,6.439,.134,0xe2e5d9,true,0xa49d94,.302)
 box(wing,0,6.494,-5.723,7.071,.132,12.021,0xe4e8dd)
 for(let x of [-1.733,-.224,2.174])pane(wing,x,5.045,.119,.796,1.246)
 for(let x of [-1.661,-.018])pane(wing,x,2.31,.123,.826,1.262)
 drain(wing,3.145,6.517)
 door(wing,2.251,.548,.147,trim)
 let cover=group(2.216,0,1.177,0,wing)
 gable(cover,2.016,1.157,2.814,.346,trim,0x706763)
 for(let s of [-1,1])beam(cover,[s*.874,2.281,-1.109],[s*.874,2.806,-.087],.059,trim)
 steps(wing,2.237,.181,.53,1.598,3,.356,null,0x9d826b)
 for(let j of [0,1])post(wing,2.988,.692-j*.218,.258+j*.935,.031,.949,iron)
 beam(wing,[2.988,1.281,.188],[2.988,.979,1.234],.035,iron)
 box(wing,3.097,1.878,.213,.446,.148,.166,0x58595b)
 lightFixture(wing,1.392,2.826,.189)
 for(let x of [-.953,-1.962,-2.663])plant(p,x+89.238,5.084,.746,.599,0x62813d)
}
