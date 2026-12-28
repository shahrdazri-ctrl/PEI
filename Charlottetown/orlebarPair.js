// Street View source: Orlebar • blue cross gable (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=Y85Y2TjPz2nfZDKKmcd33w&heading=245&pitch=0&fov=100
// Gambrel at the end of the lane. Compare the rear eave from Upper
// Hillsborough with the shingle siding and matching shutters on Orlebar.
{
 const q=group(-335.012,0,60.584,.012,p)
 const mist=0xa3adb9,sash=0x202435,slate=0x383942,base=0x997e6b
 const w=12.006,d=9.242,h=5.867
 walls(q,w,d,h,mist,.614)
 const cheek=group(-w*.5,0,-d*.5,-pi*.5,q)
 gable(cheek,d,w,h,2.263,mist,slate,[[-4.621,0],[-2.236,2.002],[.202,2.345],[2.352,2.148],[4.621,0]])
 const back=group(0,0,-d,pi,q),right=group(w*.5,0,-d*.5,pi*.5,q)
 for(let side of [cheek,right]){
  for(let x of [-1.972,.066,2.167]){
   pane(side,x,6.683,.073,1.237,1.013,2,0xe4e0da)
   for(let s of [-1,1])box(side,x+s*.821,6.687,.088,.275,1.164,.046,sash)
  }
  pane(side,.701,2.766,.052,1.207,.972)
 }
 pane(cheek,-3.272,1.834,.079,1.243,1.835,2)
 shutterPair(cheek,-3.272,1.834,.139,1.242,1.785,sash)
 heatPump(right,-2.927,.987)
 post(right,-2.697,.448,.23,.027,.611,0x8a8780)
 for(let s of [-1,1]){
  const x=s*3.897
  pane(q,x,2.35,.065,.942,1.696)
  shutterPair(q,x,2.35,.088,.902,1.828,sash)
  for(let face of [q,back]){
   pane(face,x,4.693,.061,.931,1.408)
   shutterPair(face,x,4.693,.108,.947,1.464,sash)
  }
  box(q,x,1.357,.216,1.163,.207,.329,0x756968,'wood')
  for(let j=0;j<18;j++){
   const pt=q.localToWorld(v(x+range(-.591,.591),range(1.47,1.598),range(.157,.386)))
   spray(pt.x,pt.y,pt.z,.227,.213,.215,pick([0x467120,0x547628,0xa7494a,0xd89b36,0xece5bc]))
  }
  const u=1.174*s
  box(q,u,1.907,.045,1.174,2.673,.149,0xf1eee8)
  box(q,u,2.962,.138,.907,.308,.064,0x50575c,'glass')
  box(q,u,1.695,.135,.963,2.077,.075,s<0?0x663b29:0x222129)
  box(q,u,1.796,.179,.747,1.728,.072,s<0?0x71432c:0x444143,'glass')
  for(let y of [.83,1.811,2.739])box(q,u,y,.229,.916,.056,.029,white)
  box(q,u-.34,1.636,.268,.031,.191,.057,0x969086)
  steps(q,u,.166,.672,1.63,4,.289,null,s<0?0x4b5364:0xb19c81)
  lightFixture(q,u-.743,2.387,.129)
  box(q,u-.82,1.894,.158,.409,.203,.211,0x312d2d)
  powerMeter(q,2.529*s,1.923,5.976)
  drain(q,s*5.988,5.837)
  apronLot(q,u-.913,u+.904,1.149,1.654,0xb8a99e,'cement',.0259)
  for(let j=0;j<6;j++)plant(q,s*(2.805+.421*j),.636,.419,range(.349,.716),pick([0x647535,0x63702e,0x476229]))
 }
 pane(q,0,4.726,.055,.904,1.356)
 shutterPair(q,0,4.71,.095,.928,1.399,sash)
 const loft=(parent,x)=>{
  const a=group(x,0,-.56,0,parent)
  box(a,0,6.862,-1.228,1.252,1.51,2.511,mist,'side')
  box(a,0,7.578,-1.229,1.652,.177,2.974,white).rotation.x=.146
  box(a,0,7.687,-1.209,1.74,.093,3.01,slate,'roof').rotation.x=.146
  pane(a,0,6.791,.083,.817,.994)
  for(let s of [-1,1])box(a,.601*s,6.807,.053,.125,1.307,.161,white)
 }
 loft(q,-.638)
 loft(back,.853)
 pane(back,1.534,4.721,.079,.794,1.293)
 shutterPair(back,1.534,4.721,.081,.825,1.403,sash)
 chimneypot(q,-4.778,9.083,-4.311,.459,1.978,0x956650)
 apronLot(p,-346.294,-340.973,40.941,62.002,0x8f7e72,'road')
 park(p,-343.514,45.924,.038,0xe8e7dc)
 apronLot(p,-329.027,-324.159,41.474,62.19,0x83726b,'road')
 park(p,-326.875,47.426,-.078,0x2e333b,1)
 gardenPickets(p,-324.677,45.408,-324.471,57.534,1.27,wood,.124)
 // The white wagon stands at the curb beyond the west drive.
 park(root,-396.53,599.169,-pi*.5-.035,0xe6e8e7,1)
 // The garage front is visible above the white sedan from the gate.
 // Its hidden rear depth is estimated from the drive.
 const garage=group(-402.65,0,578.412,-.013)
 house(garage,3.731,5.172,2.518,1.279,0x71818d,false,0x464449)
 box(garage,0,1.195,.063,3.118,2.427,.132,white)
 box(garage,0,1.162,.142,2.869,2.288,.047,0x56565a)
 for(let j=1;j<7;j++)box(garage,0,.32*j,.171,2.871,.024,.021,0x3e4147)
 box(garage,0,1.937,.175,2.849,.379,.047,0x373941,'glass')
 for(let k=-2;k<=2;k++)box(garage,k*.548,1.934,.204,.031,.376,.024,0x6c7072)
 gableVent(garage,0,2.901,.266)
 shade(p,-336.747,57.616,19.013,15.812)
}
