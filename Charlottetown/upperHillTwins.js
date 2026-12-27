// Street View source: Twin porch gables (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=s2Q7SlNTQbQNghN9-JAvdg&heading=268&pitch=6&fov=100
// Twin gables above the old clapboard duplex. The two doors and their
// transoms face one another across a recessed porch behind the end bays.
{
 const warm=0xd5cabe,clay=0xb28e7a,slate=0x68615c,ivory=0xf2efe6
 const a=frontage(p,-199.974,-3.391,10.221,8.683,5.034,2.436,warm,true,slate,.343)
 box(a,0,4.897,.084,10.507,.154,.237,ivory)
 for(let k of [-1,1]){
  const g=group(1.927*k,0,.561,0,a)
  box(g,0,5.007,-1.357,3.226,1.048,2.764,warm,'side')
  gable(g,3.325,3.012,5.514,2.201,warm,0x57595b)
  pane(g,0,5.285,.049,.845,1.392)
  box(g,0,6.114,.059,1.201,.117,.167,white)
  if(k>0){
   box(g,0,4.792,.234,.693,.368,.518,0xc1bdb1)
   for(let i=0;i<6;i++)box(g,0,4.689+.038*i,.498,.614,.024,.014,0x6d6e6b)
  }
  chimney(a,2.266*k,7.061,-4.205,2.267)
  // Window bay and the shoulder on the outside of each entrance.
  const b=group(3.596*k,0,1.046,0,a)
  box(b,0,.316,-.544,1.978,.553,1.116,0x867969,'cement')
  box(b,0,2.146,-.52,1.993,3.298,1.142,warm,'side')
  box(b,0,2.245,.066,1.979,3.082,.15,warm,'side')
  for(let j of [-1,1])box(b,.929*j,2.157,.131,.129,3.236,.13,ivory)
  pane(b,0,2.293,.157,1.084,1.976)
  box(b,0,3.397,.176,1.453,.117,.147,ivory)
  const c=group(k*1.922,0,.065,.053*k,a)
  box(c,0,2.056,0,1.227,2.776,.111,ivory)
  entryGlass(c,0,.654,.087,0x393630,0x4b5756)
  pane(c,0,3.152,.083,.915,.387)
  let f=group(5.144*k,0,-4.351,pi*.5*k,a)
  for(let [x,y] of [[-2.414,2.197],[-2.416,4.307],[1.997,4.334]])pane(f,x,y,.051,.794,1.099)
  pane(f,1.791,2.107,.05,.812,1.07)
  drain(a,5.046*k,5.113)
 }
 box(a,0,3.658,.826,9.724,.173,1.812,ivory)
 box(a,0,3.892,.827,9.918,.156,2.091,0x706863,'roof').rotation.x=.198
 box(a,0,3.613,1.866,9.938,.143,.22,0xa29e85)
 box(a,0,4.424,.155,6.608,.779,.475,warm,'side')
 box(a,0,.509,.779,5.889,.125,1.559,0xb39577,'wood')
 for(let j=0;j<9;j++)box(a,0,.579,.151+.169*j,5.794,.041,.159,0xaf9075,'wood')
 for(let s of [-1,1]){
  box(a,s*.891,2.107,1.427,.144,3.013,.153,ivory)
  box(a,s*.89,.884,1.43,.206,.599,.199,ivory)
  box(a,s*.893,3.515,1.429,.242,.224,.241,ivory)
  box(a,2.211*s,.157,1.803,1.068,.318,.498,clay,'cement')
 }
 lightFixture(a,0,2.629,.103)
 box(a,0,1.697,.154,.654,.189,.214,iron)
 box(a,0,1.828,.154,.695,.059,.239,iron)
 steps(a,0,1.467,.457,4.174,3,.286,null)
 box(a,0,.399,1.808,3.991,.061,.327,0x6c948c,'wood')
 for(let s of [-1,1]){
  for(let j=0;j<4;j++){
   const x=s*(2.21+j*.756)
   plant(a,x,1.698,.737,range(.931,1.367),0x627530)
   fountainGrass(a,x,2.112,.706,.836,[0x566228,0x465425,0x99a743],104)
  }
  gardenFringe(a,[s*2.316,1.903],[s*4.516,2.13],.422,.606,381,[0x5c782a,0x6d8832,0x3d5724])
 }
 shade(a,0,1.102,13.283,4.887)
 permitSign(p,-204.119,-1.411,.029)
 container(p,-203.513,1.847,0x2c3033)
 container(p,-204.302,1.936,0x3c5933)
 // The cream house is set a little forward of its neighbours.
 const q=frontage(p,-210.981,-2.871,6.748,13.822,6.712,1.536,0xeae9df,false,0x645249,.311)
 for(let x of [-1.922,.024,1.924]){
  pane(q,x,5.427,.076,.909,1.621)
  shutterPair(q,x,5.417,.098,.94,1.648,0x9e574a)
 }
 pane(q,-.936,2.267,.036,2.882,1.698,3)
 shutterPair(q,-.935,2.263,.098,2.951,1.767,0xa34e41)
 entryGlass(q,2.217,.622,.074,0xe6dccc,0x5c544d)
 box(q,1.068,1.618,.153,.441,.215,.133,iron)
 lightFixture(q,1.232,2.425,.052)
 for(let i of [-1,1])drain(q,3.328*i,6.73)
 for(let u of [2.995,5.396])pane(group(3.374,0,-6.932,pi*.5,q),u,4.956,.056,.689,1.107)
 box(q,1.653,.454,.746,2.255,.187,1.433,0x674742,'wood')
 apartmentRail(q,1.707,.541,1.39,2.339,0,0x6d2824)
 steps(group(2.731,0,.79,pi*.5,q),0,.066,.514,1.239,3,.24,null,0x8a4e40)
 apronLot(q,-3.216,2.481,.063,2.412,0x795645,'lot')
 for(let [x,z,h,col] of [[-1.603,1.831,2.139,0x9d4438],[-2.578,1.156,1.498,0x548033],[1.524,1.883,1.989,0x5c5a38],[1.425,1.16,2.593,0x524633]])plant(q,x,z,1.017,h,col)
 floweringBorder(q,[[-1.841,1.873],[-1.225,1.445],[.253,1.476]],1.568,.747,0x698637,[0x91342d,0xd37955,0xab4b31])
 borderPath(p,-206.211,.763,-206.149,-14.669,1.08)
 apronLot(p,-220.819,-214.617,-21.356,1.814,0xbba594,'road')
 const shed=frontage(p,-219.79,-11.092,6.743,7.491,2.941,1.284,0xe1dad0,false,0x6b6259)
 serviceBay(shed,0,.067,.041,3.47,2.336,0xd2ceca,0)
 gableVent(shed,0,3.687,.452,ivory)
 container(p,-217.676,-9.849,0x423b33)
 container(p,-218.415,-9.837,0x384f34)
 grove(p,[[-207.218,-22.774,11.68,4.617,0x6c8627],[-219.619,-19.975,12.416,3.668,0x987c33]])
}
