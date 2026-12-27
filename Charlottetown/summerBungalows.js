// Street View source: Porch and red shutters (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=4NA_-L8mQKpoiOVubhhZjg&heading=335&pitch=0&fov=100
// Houses on the north verge, in order from the glazed porch to Queen.
// The red roof is largely concealed from the second station on this block.
{
 const q=frontage(p,-134.924,-13.463,9.479,7.693,4.144,2.126,0xe3ddd0,true,0x87564a,.483)
 for(let x of [-2.862,2.803]){
  pane(q,x,2.58,.036,1.394,1.49,2)
  shutterPair(q,x,2.58,0,1.394,1.482,0x752d36)
 }
 let d=group(-.476,0,-.48,0,q)
 box(d,0,4.986,-1.269,3.136,1.682,2.55,0xe9e9e3,'side')
 gable(d,3.282,2.561,5.833,.677,0xe2dfd6,0x8a5140)
 pane(d,0,5.063,.079,1.491,1.073,2)
 shutterPair(d,0,5.084,.057,1.47,1.173,0x893540)
 let entry=sunPorch(q,-.337,1.769,2.521,3.279,.813,0xe7e5d8,0x764439,.668)
 door(entry,0,.872,.011,0x55232e,true)
 for(let s of [-1,1]){
  pane(entry,s*.769,1.983,.056,.332,1.446)
  pane(group(1.268*s,0,-.866,pi*.5*s,entry),0,2.284,0,.982,1.437,2)
  drain(q,s*4.737,4.156)
 }
 steps(entry,0,.139,.853,1.46,4,.277,0x252730)
 lightFixture(entry,0,3.487,.034)
 borderPath(p,-135.311,-10.695,-135.451,-5.531,.684,0xbaac96)
 chimney(q,2.898,6.137,-3.398,1.14)
 cheek(q,1,9.479,7.693,4.144,[[.907,2.282,1.374,1.193]])
 plant(p,-133.339,-9.223,.872,2.274,0x8b6a38)
 plant(p,-132.24,-11.433,1.331,3.307,0x657d37)
 plant(p,-136.717,-11.126,.667,.673,0x4a5c29)
 plant(p,-140.789,-7.304,4.066,9.422,0x3a592a)
 plant(p,-139.455,-11.987,2.13,6.632,0x5a642e)
 plant(p,-143.008,-18.985,1.074,2.663,0x344c23)
 beam(p,[-139.067,8.277,-5.91],[-137.312,.072,-6.175],.014,0x493a30)
 beam(p,[-137.801,2.447,-6.105],[-137.312,.11,-6.175],.037,0xe5c77a)
 apronLot(p,-144.648,-141.253,-23.559,-5.383,0xb5a699,'washed',.021)
}
{
 let width=9.382,d=9.171
 const q=frontage(p,-150.676,-13.23,width,d,6.743,.831,0xf3f2ed,true,0x6f7883,.388)
 box(q,0,6.787,-4.574,width+.901,.192,d+.782,0xe1ded6)
 box(q,0,6.911,-4.574,width+.927,.095,d+.783,0x7d7875)
 for(let s of [-1,1]){
  pane(q,s*2.602,2.808,.04,1.143,1.704,2)
  drape(q,s*2.602,2.811,1.138,1.672,.16,s===-1?0x938276:0x6c6f6b)
  drain(q,s*4.671,6.748)
  let side=cheek(q,s,width,d,6.733,[[-1.909,2.917,.86,1.189],[2.142,5.322,.791,.815]])
  if(s<0){
   box(side,1.263,.697,.616,.771,1.214,1.67,0xaaaaa4).rotation.y=.094
   post(side,1.263,1.318,.719,.367,1.653,0xb8b8b0).rotation.x=pi*.5
  }
  box(q,s*2.597,.164,.093,1.183,.176,.39,0xd2cbc0)
 }
 for(let j of [-1,0,1])pane(q,2.761*j,5.982,.033,.767,.898,2,0xeae7df)
 door(q,0,.931,.058,0xaca291,true)
 lightFixture(q,.711,2.771,.091)
 box(q,.773,2.079,.143,.463,.196,.149,0xb3a793)
 channelLetters(q,.661,2.429,.153,.213,.119,'17','#343129')
 box(q,0,.455,.49,1.545,.887,.859,0xb5a791,'cement')
 for(let j=0;j<3;j++)box(q,0,.759-j*.181,1.085+j*.298,1.624,.173,.324,0xc2b39e,'cement')
 for(let j=0;j<6;j++)post(q,.746,1.201-.091*j,.136+.308*j,.017,1.071,iron)
 beam(q,[.746,1.769,.117],[.746,1.239,1.699],.036,iron)
 plant(q,-1.656,1.299,.824,1.036,0x435322)
 for(let [x,z] of [[-156.161,-9.921],[-146.327,-10.153]]){
  plant(p,x,z,1.228,2.648,0x476223)
  plant(p,x-.013,z+.117,.862,2.968,0x6e7931)
 }
 gardenFringe(p,[-156.198,-10.083],[-155.712,-6.74],.381,.779,283,[0xada15e,0xc7a854,0xb89541,0x968e3e])
}
{
 const q=frontage(p,-160.96,-12.691,5.927,7.021,3.44,1.517,0x828991,true,0x4c4948,.57)
 let h=group(0,0,.08,0,q)
 pane(h,-1.662,2.138,0,1.257,1.623,2)
 pane(h,1.881,2.343,0,.714,1.218)
 box(h,1.883,1.969,.222,.557,.357,.344,0xcecdc3)
 for(let j=0;j<6;j++)box(h,1.878,1.812+j*.056,.395,.479,.027,.026,0x656456)
 door(h,.359,.913,.037,0xd4d4cc)
 drape(h,.359,2.316,.644,1.002,.219,0x998f83,.351)
 lightFixture(h,1.134,2.95,.041)
 box(h,-.394,2.121,.111,.434,.241,.161,0xb6b5a7)
 channelLetters(h,-.414,2.381,.095,.24,.116,'15','#dbd5c9','bold')
 let rail=0x767573
 box(h,.361,.819,.991,2.581,.179,1.977,0x9c8a73,'wood')
 for(let x of [-.758,1.512]){
  for(let z of [.271,1.838])box(h,x,.409,z,.151,.849,.162,rail,'wood')
  box(h,x,1.451,1.838,.097,1.082,.094,rail)
 }
 apartmentRail(h,.321,.899,1.903,2.384,0,rail)
 apartmentRail(h,1.582,.899,.957,1.893,pi*.5,rail)
 for(let j=0;j<16;j++){
  let x=-.968-j*.146,y=.893-j*.051
  box(h,x,y,.829,.145,.135,1.433,0xb4a58f,'wood')
  for(let s of [-1,1])box(h,x,y+.483,.826+.68*s,.035,.997,.038,rail)
 }
 for(let s of [-1,1])beam(h,[-.824,1.919,.83+.68*s],[-3.224,1.078,.83+.68*s],.05,rail)
 for(let s of [-1,1])drain(q,s*2.967,3.469)
 for(let k=0;k<3;k++)post(q,.472,5.321+k*.239,-3.627,.123,.373,0x424448)
 gardenFringe(p,[-162.661,-10.629],[-159.03,-10.637],.452,.587,262,[0xb3a867,0x847b36,0x667736,0x736635])
 for(let x of [-163.363,-164.221])container(p,x,-10.843,0x2e4236)
 // Two worn wheel tracks with a narrower grass strip in between.
 gardenSurface(p,-169.36,-165.806,-22.558,-5.068,(x,z)=>{
  let center=-167.393+.044*(z+5),d=Math.abs(x-center)
  let gravel=1-T.MathUtils.smoothstep(Math.abs(d-.783),.254,.629)
  return [.027,gravel*(1-T.MathUtils.smoothstep(-z,13.217,20.317)),.076,.63]
 })
 plant(p,-164.489,-7.951,3.379,7.331,0x778130)
 plant(p,-165.862,-21.925,4.491,8.646,0x6d6824)
 plant(p,-172.897,-10.923,2.873,7.558,0x735d2b)
 plant(p,-173.922,-15.771,3.071,10.487,0x415526)
 for(let j=0;j<7;j++)plant(p,-173.38+range(-.219,.226),-6.624-j*1.336,1.044,range(1.477,2.879),pick([0x834b28,0x4b622d,0x7a7931]))
 apronLot(p,-178.617,-174.568,-24.739,-5.06,0xb5a797,'lot',.0228)
 for(let j=0;j<6;j++)container(p,-174.431+range(-.157,.133),-7.323-1.119*j,j<3?0x354332:0x292d30)
}
// INCLUDE summerGambrels
