// Street View source: Cold store and blue pallet on Kent (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=neweqfcJcWUE4CFy0Y1RJA&heading=309&pitch=-4&fov=52.05
// Cold store and dock behind the trucks. Facing the step from Kent,
// the left door faces east. The grey one at the far end faces west.
{
 const p=group(0,1.2,0,0,euston),ash=0xe5e3db,trim=0xf4f1e8,metal=0x827b70
 const save=seed
 seed=31798
 // Chipped front edge in front of the concrete slab and wood nosing.
 box(p,417.004,-1.193,232.366,9.688,.703,1.859,0xc0a08b,'cement')
 box(p,417.003,-.847,232.372,9.714,.074,1.894,0xcab59c,'cement')
 for(let j=0;j<5;j++){
  const x=413.181+j*1.925
  box(p,x,-.924,233.339,1.917,.169,.086,j===3?0xc9b49f:0xe5dcd0,'wood')
  for(let i=0;i<19;i++){
   const u=x+range(-.844,.836)
   box(p,u,-.986+range(.002,.113),233.388,range(.021,.15),range(.013,.052),.006,pick([0xac9373,0x897361,0xcfb796]))
  }
  for(let u of [-.816,.816])post(p,x+u,-.912,233.397,.017,.02,iron).rotation.x=pi/2
 }
 for(let [z,y] of [[233.392,-.816],[233.888,-.983]]){
  box(p,412.816,(y-1.282)*.5,z,1.277,y+1.282,z>233.8?.332:.685,0xd6c6ae,'cement')
  box(p,412.817,y-.013,z+(z>233.8?.167:.345),1.301,.043,.042,0xe3dacb)
 }
 const [X,Z]=axis(p,0,0),m=p.matrixWorld.elements
 banks.push({X,Z,ca:m[0],sa:-m[2],x1:412.173,x2:413.462,z1:231.45,z2:234.063,sample:(x,z)=>[z>233.725?.204:.346]})
 banks.push({X,Z,ca:m[0],sa:-m[2],x1:413.46,x2:421.843,z1:231.45,z2:233.36,sample:(x,z)=>[.348+.018*(x-413.46)]})
 recordParcel(p,417.706,233.298,8.371,.101,false,2)
 box(p,417.016,.251,228.615,9.689,3.246,5.528,ash,'cedar')
 const front=group(0,0,231.38,0,p)
 // Overlapping green roof with the narrow oxidised drip flashing.
 const roofPanel=group(417.067,2.591,228.837,0,p)
 roofPanel.rotation.x=.247
 box(roofPanel,0,0,0,9.754,.109,6.275,0x91a175,'roof')
 box(p,417.043,1.777,231.817,9.824,.148,.177,trim)
 box(p,417.043,1.869,231.81,9.823,.047,.214,0x5aa9ab)
 for(let j=0;j<38;j++)box(p,412.322+j*.255,1.895,231.788,.016,.046,.213,0x5a695b)
 for(let x of [413.915,414.891,416.963,418.914,420.982]){
  post(p,x,3.193,226.832,.069,.318,trim)
  post(p,x,3.345,226.832,.116,.043,0xb8bfb2)
 }
 // Tall transverse building seen above the cold room. Its depth is
 // obscured. Only the gable, eaves and first side windows are resolved.
 box(p,417.037,1.897,221.97,9.831,6.255,8.154,0xf2f0e7,'side')
 face(p,[[412.12,5.022,226.052],[421.96,5.022,226.052],[417.027,7.091,226.052]],trim,'side')
 for(let s of [-1,1]){
  const r=group(417.022+s*2.592,6.127,221.97,0,p)
  r.rotation.z=-s*.399
  box(r,0,0,0,5.661,.128,8.658,0x716958,'roof')
  box(r,0,-.064,4.339,5.671,.211,.122,trim)
  const x=417.003+s*3.603
  box(p,x,4.411,226.059,.349,.311,.025,0x594f45)
  for(let j=-2;j<=2;j++)box(p,x,4.419+j*.065,226.086,.348,.037,.064,trim)
  box(p,x,4.4,226.119,.023,.338,.052,trim)
 }
 box(p,417.033,6.573,226.082,.195,.361,.037,0x71695f)
 for(let k=0;k<6;k++)box(p,417.033,6.431+k*.057,226.109,.186,.031,.037,trim)
 for(let j=0;j<3;j++){
  const z=224.965-2.84*j
  box(p,422.006,2.073,z,.181,6.027,.354,0xa75d49,'redBlock')
  box(p,421.984,4.13,z-1.385,.12,1.427,2.461,trim)
  box(p,422.048,4.13,z-1.385,.019,1.301,2.313,0x51606a,'glass')
  box(p,422.091,4.13,z-1.385,.094,1.33,.061,trim)
 }
 // Lean-to over the right door. The wheel lane runs beside its east wall.
 box(p,422.916,-1.077,229.695,2.182,.638,7.607,0xbe9985,'cement')
 box(p,422.916,.762,229.695,2.167,3.062,7.601,ash,'cedar')
 face(p,[[421.834,2.285,233.497],[424,2.285,233.497],[421.834,3.084,233.497]],ash,'cedar')
 const cap=group(422.97,2.644,229.662,0,p)
 cap.rotation.z=-.383
 box(cap,0,0,0,2.734,.12,7.988,0x73726c,'roof')
 box(cap,0,-.046,4.039,2.775,.208,.142,trim)
 box(p,421.847,1.111,233.506,.109,3.751,.136,trim)
 face(p,[[421.823,1.642,231.364],[421.823,1.642,233.524],[421.823,3.077,233.524],[421.823,3.077,231.364]],ash,'cedar')
 box(p,421.799,3.052,229.695,.121,.199,7.994,trim)
 box(p,421.762,1.713,232.551,.216,.128,1.935,trim)
 // Refrigerator hinges, insulated door seal and latch.
 box(front,413.214,.377,.061,1.123,2.223,.128,trim)
 box(front,413.214,.358,.136,1.002,2.099,.047,metal)
 box(front,413.213,.349,.169,.959,2.078,.051,white)
 for(let y of [-.369,1.016]){
  box(front,413.613,y,.224,.221,.059,.056,0xaca898)
  post(front,413.705,y,.229,.024,.126,metal)
 }
 post(front,412.831,.254,.247,.024,.285,0x83613d)
 for(let x of [415.22,419.533]){
  box(front,x,1.214,.069,.311,.487,.057,trim)
  sign(front,x,1.214,.099,.284,.462,'#eceae4',(g,t)=>{
   t('P',.141,.136,.13,.102,'#232223')
   g.strokeStyle='#b24032';g.lineWidth=.014
   g.beginPath();g.arc(.141,.136,.089,0,tau);g.stroke()
   g.beginPath();g.moveTo(.079,.073);g.lineTo(.211,.195);g.stroke()
   t('↔',.143,.379,.121,.242,'#393835')
  })
 }
 box(front,417.435,1.473,.143,.229,.263,.261,0x464340)
 box(front,417.436,1.399,.24,.197,.096,.148,0xefebd7,'lamp')
 luminaire(front,417.436,1.331,.439)
 for(let [x,z,a] of [[412.238,233.113,pi/2],[421.831,232.61,-pi/2]]){
  const q=group(x,0,z,a,p),east=a<0
  box(q,0,.347,.082,1.03,2.258,.154,trim)
  box(q,0,.35,.171,.917,2.127,.052,east?0x666561:0xdad8d4)
  if(east){
   box(q,0,-.428,.208,.891,.516,.015,0x949590)
   box(q,0,.939,.21,.292,.349,.022,trim)
   box(q,0,1.067,.226,.278,.059,.011,0xb2473b)
  }else{
   for(let s of [-1,1])for(let i=0;i<3;i++){
    const y=[-.311,.473,1.106][i],h=i===2?.219:.642
    box(q,s*.198,y,.207,.294,h,.029,0xb6b5ac)
    box(q,s*.198,y,.224,.256,h-.047,.019,0xe2dfd8)
   }
   box(q,1.182,.939,.049,.697,.941,.085,trim)
   box(q,1.182,.937,.099,.558,.812,.037,0x53534f,'glass')
   box(q,1.182,.999,.129,.596,.043,.046,trim)
  }
  post(q,.32,.205,.236,.044,.065,metal).rotation.x=pi/2
 }
 // A worn blue pallet leans against the siding to the right of the light.
 const pallet=group(421.169,-.268,231.726,-.026,p)
 pallet.rotation.x=-.318
 for(let i=-1;i<=1;i++)box(pallet,0,i*.463,0,1.182,.116,.13,0xb8a488,'wood')
 for(let i=-3;i<=3;i++){
  box(pallet,i*.173,0,.083,.115,1.083,.048,0x396797,'wood')
  for(let j=0;j<5;j++)box(pallet,i*.173,range(-.469,.461),.109,range(.028,.107),range(.012,.051),.008,0xb9a174)
 }
 recordParcel(p,421.191,231.79,1.115,.499,false,2)
 seed=save
}
