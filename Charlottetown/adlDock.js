// Street View source: Red dock beyond the gate (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=PF4-XKFeupkkzjSz8T0aEQ&heading=265.5&pitch=2.5&fov=84.59
// Far end of the loading lane. The bins obscure the bottoms of the
// doors. The roof returns beyond the fans are only depth estimates.
{
 const west=group(219.52,0,62.65,pi/2-.009,p)
 const dock=group(219.618,0,52.553,-.087,p)
 const red=0xa83439
 box(dock,13.182,4.047,-6.643,26.371,7.101,13.159,0x892931)
 rib(dock,0,26.377,.848,7.572,red,.156)
 flashing(dock,0,26.377,7.738)
 const back=group(26.376,0,0,pi/2,dock)
 rib(back,0,13.179,.846,7.527,0x852833,.149)
 flashing(back,0,13.181,7.721)
 const shed=group(246.228,0,41.516,0,p)
 box(shed,4.284,3.012,-2.167,8.573,5.224,4.305,tin)
 rib(shed,0,8.589,.718,5.61,red)
 flashing(shed,0,8.601,5.729)
 box(shed,2.716,3.001,.003,3.444,4.344,.153,rubber)
 box(shed,2.716,5.238,.591,4.509,.301,1.481,lip)
 box(shed,6.297,2.496,.044,.923,1.055,.105,lip)
 box(shed,6.297,2.496,.105,.779,.925,.049,0x565560,'glass')
 for(let x of [4.349,20.127,26.187])flood(dock,x,6.938)
 for(let x of [8.963,26.221]){
  post(dock,x,4.121,.105,.073,6.917,zinc)
  for(let y of [1.34,3.152,5.323,7.281])post(dock,x,y,.105,.084,.074,lip)
  pipe(dock,[[x,7.536,.105],[x,7.788,.061],[x,7.788,-.231]],.073,zinc)
 }
 for(let x of [7.896,11.343,15.47,19.666,23.68]){
  box(dock,x,2.531,.075,.367,.568,.156,zinc)
  box(dock,x,2.531,.158,.287,.488,.039,lip)
 }
 box(dock,6.865,3.719,.387,.748,1.083,.741,0x963236)
 post(dock,6.865,4.269,.388,.37,.739,0xb54643).rotation.z=pi/2
 pipe(dock,[[7.889,5.729,.087],[7.889,3.221,.087],[7.56,3.221,.087]],.036,zinc)
 for(let y of [1.369,1.454])beam(dock,[5.976,y,.219],[26.369,y,.219],.045,zinc)
 // Upper roof equipment, including the turned silver elbow.
 for(let x of [236.011,244.974]){
  const q=group(x,7.679,39.919,0,p)
  box(q,0,.597,0,1.497,1.248,1.244,0x757a84)
  post(q,0,1.45,0,.396,.551,zinc)
  pipe(q,[[0,1.611,0],[-.055,1.844,0],[-.189,2.011,0],[-.383,2.048,0],[-.639,1.915,0]],.369,zinc)
  beam(q,[-.621,1.928,0],[-.69,1.885,0],.371,0x535361)
 }
 for(let x of [227.24,238.879]){
  box(dock,x-219.75,8.149,-3.051,1.846,1.094,1.335,0x919299,'sheet')
  for(let j=0;j<6;j++)box(dock,x-219.75,7.918+j*.105,-2.368,1.155,.066,.028,0x4e5261)
 }
 // Low gable and the short stair visible between the tanks and skips.
 const g=group(212.739,0,62.165,-.072,p)
 box(g,0,3.787,-5.799,13.519,6.973,11.361,0x91323b)
 rib(g,-6.795,6.795,.721,7.304,tin,.135)
 face(g,[[-6.802,7.289,0],[6.802,7.289,0],[0,8.416,0]],tin)
 for(let s of [-1,1]){
  beam(g,[0,8.416,.013],[6.84*s,7.284,.013],.116,lip)
  face(g,[[0,8.412,0],[6.86*s,7.266,0],[6.86*s,7.266,-11.57],[0,8.412,-11.57]],0x747684,'roof')
 }
 rib(west,0,10.144,.781,7.307,tin,.149)
 flashing(west,0,10.146,7.421)
 function light(q,x,y,w,h){
  box(q,x,y,.033,w,h,.102,lip)
  box(q,x,y,.086,w-.127,h-.127,.03,0x374251,'glass')
  box(q,x,y-.063,.115,w-.079,.052,.048,zinc)
 }
 light(g,3.442,3.226,.889,1.316)
 light(g,1.898,3.417,.681,.779)
 light(west,2.554,3.218,.912,1.423)
 box(west,4.253,2.652,.044,1.245,2.844,.143,zinc)
 box(west,4.253,2.683,.122,1.047,2.611,.048,lip)
 light(west,4.253,3.301,.823,.776)
 box(west,6.863,2.673,.033,2.568,2.899,.136,zinc)
 for(let s of [-1,1]){
  box(west,6.863+s*.598,2.674,.118,1.184,2.741,.065,0xc5c6c9)
  box(west,6.863+s*.144,2.669,.171,.078,.296,.065,0x55535d)
 }
 box(west,5.818,.942,.781,5.331,.812,1.618,0x777477,'cement')
 for(let j=0;j<3;j++)box(west,2.986-.324*j,1.031-.188*j,.731,.345,.269,1.49,0x868386,'cement')
 for(let x of [2.31,3.113,4.657,6.492,8.366])post(west,x,x<3?1.357:1.862,1.529,.027,1.013,zinc)
 pipe(west,[[2.014,1.688,1.529],[3.158,2.342,1.529],[8.39,2.342,1.529]],.033,zinc)
 box(dock,2.023,2.327,.063,2.798,2.973,.101,rubber)
 for(let i=0;i<7;i++)box(dock,2.023,1.114+i*.382,.123,2.651,.371,.053,0xbebdc0,'sheet')
 for(let [x,z,c] of [[226.595,60.538,0xa9be2e],[232.368,61.912,0x242331]]){
  const bin=group(x,.811,z,-.134,p)
  box(bin,0,.801,0,2.944,1.403,1.746,c,'sheet')
  for(let i of [-1,1]){
   box(bin,i*1.491,.824,0,.072,1.498,1.803,c)
   box(bin,0,1.553,i*.877,3.137,.119,.093,0x464350)
   for(let j of [-1,1])post(bin,i*1.189,.107,j*.633,.115,.092,rubber).rotation.z=pi/2
  }
  for(let i=0;i<3;i++)box(bin,-.978+i*.98,1.551,0,.957,.069,1.747,0x39353c)
  box(bin,0,1.032,.888,.463,.397,.036,lip)
  recordParcel(bin,0,0,3.023,1.764,false)
 }
 for(let i=0;i<3;i++){
  const stack=group(233.735+i*1.176,.836,60.39+i*.107,-.11,p)
  for(let j=0;j<8-i;j++){
   box(stack,0,.121+j*.154,0,1.157,.057,1.154,0x244e84)
   for(let k of [-1,0,1])box(stack,k*.501,.05+j*.154,0,.126,.107,1.113,0x18376b)
  }
  recordParcel(stack,0,0,1.148,1.144,false)
 }
}
