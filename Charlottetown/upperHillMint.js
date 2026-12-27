// Street View source: Mint dormers (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=DDl7ocsyfCI7srxxg_A4lw&heading=264&pitch=6&fov=100
// The four little dormers are set back from a hipped eave. The last
// extension steps down on the south side, beside the green duplex.
{
 const a=group(-230.628,0,-1.093,0,p),mint=0xb3ddce,frost=0xf4f1eb,slate=0x5e655d
 walls(a,10.648,9.161,4.517,mint,.614)
 hip(a,10.648,9.161,4.523,3.112,slate)
 box(a,0,4.264,.085,10.729,.174,.193,frost)
 for(let x of [-3.951,-1.279,.647,3.351]){
  const d=group(x,0,-.541,0,a)
  box(d,0,5.457,-1.304,1.101,1.164,2.625,mint,'side')
  gable(d,1.106,2.342,6.029,.594,mint,slate)
  pane(d,0,5.466,.057,.644,.979)
  box(d,0,5.469,.163,.034,.976,.029,frost)
  for(let k of [-1,1])box(d,k*.489,5.429,.051,.091,1.149,.088,frost)
 }
 for(let k of [-1,1]){
  let x=k*3.483
  pane(a,x,2.452,.071,1.054,1.962)
  box(a,x,2.445,.201,1.084,.058,.042,frost)
  box(a,x,3.547,.056,1.352,.118,.228,frost)
  pane(a,x,.379,.017,.772,.358,2,iron)
  drain(a,k*5.318,4.392)
  lightFixture(a,1.765*k,2.656,.078)
  const u=k*.946,blk=0x202634
  entryGlass(a,u,.829,.09,blk,0x38454a)
  for(let s of [-1,1])box(a,u+s*.121,2.235,.272,.027,.788,.026,frost)
  box(a,u,2.239,.278,.681,.047,.021,frost)
  pane(a,u,3.168,.079,.901,.224)
  box(a,u,3.447,.128,1.373,.179,.429,frost)
  for(let j of [-1,1])box(a,u+j*.557,2.237,.099,.146,2.365,.173,frost)
  box(a,u,1.312,.259,.728,.573,.042,0x232934)
  const b=k*2.017
  for(let [z,h] of [[.118,.813],[1.043,.813],[2.116,.137]]){
   box(a,b,h+.443,z,.142,.967,.151,frost)
   box(a,b,h+.933,z,.205,.073,.207,frost)
  }
  box(a,b,1.692,.579,.139,.111,.977,frost)
  beam(a,[b,1.69,.976],[b,1.033,2.161],.128,frost)
  box(a,b,1.274,.591,.089,.753,.904,frost)
  for(let [x,z,w,h] of [[2.229,.613,.542,2.871],[4.842,.849,.371,2.251]]){
   plant(a,x*k,z,w,h,k===1?0x64732e:0x526828)
   plant(a,x*k,z,w*1.21,h*.742,0x556428)
  }
  gardenFringe(a,[k*2.209,1.393],[k*5.291,1.641],.43,.399,237,[0x3c5128,0x535f2f,0x8a8d38])
 }
 box(a,0,.435,.535,4.121,.768,1.074,0xc9c8c1,'cement')
 steps(a,0,1.049,.727,4.127,4,.278,null)
 post(a,0,.943,.516,.233,.246,0x65655e)
 const petals=new T.IcosahedronGeometry(1,0)
 for(let i=0;i<29;i++)part(a,petals,range(-.225,.238),range(1.064,1.237),range(.394,.663),.067,.045,.061,pick([0xddd8be,0xb67645,0xce9d44]))
 const annex=group(-6.689,0,-.156,0,a)
 walls(annex,2.683,7.955,3.556,mint,.421)
 box(annex,0,3.847,-3.95,3.058,.166,8.376,slate,'roof').rotation.z=.17
 box(annex,0,3.813,.266,3.071,.151,.122,frost).rotation.z=.17
 face(annex,[[-1.412,3.54,.034],[1.411,3.54,.034],[1.411,4.137,.034]],mint,'side')
 pane(annex,.492,2.309,.063,1.014,1.778)
 plant(annex,-.841,.74,.337,2.366,0x52622b)
 box(a,2.233,6.365,-5.065,.553,2.588,.657,0x9f6653,'brick')
 apronLot(p,-225.244,-220.602,-20.386,2.196,0xb5aba4,'road')
 permitSign(p,-225.463,.852)
 const mintSide=group(5.337,0,-4.226,pi*.5,a)
 pane(mintSide,-1.244,1.846,.087,.922,1.297)
 box(mintSide,2.551,3.264,.102,.217,.189,.174,0xaaa098)
 const bump=group(5.617,0,-7.745,0,a)
 walls(bump,1.169,2.183,2.594,mint,.275)
 hip(bump,1.195,2.215,2.619,.461,slate)
 const side=group(-214.378,0,-2.876,-pi*.5,p)
 for(let x of [-7.194,-11.696])for(let y of [2.093,5.423]){
  pane(side,x,y,.055,.893,1.514)
  shutterPair(side,x,y,.09,.924,1.538,0x9e574a)
 }
 grove(p,[[-225.478,-16.198,12.11,4.821,0x76853b],[-232.517,-16.944,9.327,4.27,0x547031]])
}
