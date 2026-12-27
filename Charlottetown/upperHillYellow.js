// Street View source: Yellow bay window (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=ePjkYHdbTBHFDI7zwX7wGQ&heading=276&pitch=3&fov=99.54
// Narrow yellow gable, splayed bay and glazed side porch. The external
// stair on the north elevation rises away from the street.
{
 const corn=0xe6bd75,pearl=0xf2eadd
 const q=frontage(p,-168.293,-4.861,4.503,11.87,4.765,2.812,corn,false,0x585451,.48)
 pane(q,0,4.965,.033,.744,1.539)
 box(q,0,5.837,.11,.991,.085,.145,pearl)
 for(let i of [-1,1])drain(q,2.203*i,4.823)
 const points=[[-1.923,0],[-.947,.969],[.887,.969],[1.917,0]]
 const ridge=[0,4.016,-.207]
 for(let i=1;i<4;i++){
  let [u,z]=points[i-1],[a,t]=points[i]
  let width=Math.hypot(a-u,t-z)
  const faceBay=group((u+a)*.5,0,(z+t)*.5,Math.atan2(z-t,a-u),q)
  box(faceBay,0,1.895,.021,width,2.928,.146,corn,'side')
  box(faceBay,0,.262,.038,width,.454,.151,0x80634d,'cement')
  box(faceBay,0,3.301,.129,width+.104,.124,.223,pearl)
  box(faceBay,-width*.5,1.904,.098,.097,2.991,.127,pearl)
  pane(faceBay,0,1.995,.107,i===2?1.052:.892,1.755)
  for(let j=0;j<6;j++)box(faceBay,0,2.702-j*.058,.214,i===2?.954:.863,.027,.013,0xc3bdb1)
  let aa=[u*1.111,3.398,z+.249],bb=[a*1.111,3.398,t+.249]
  face(q,[aa,bb,ridge],0x5e5752,'roof')
  beam(q,aa,bb,.055,pearl);beam(q,bb,ridge,.047,0x514943)
 }
 const porch=group(-3.136,0,-1.044,0,q)
 walls(porch,2.01,5.082,3.022,corn,.501)
 hip(porch,2.132,5.336,3.046,.727,0x625d55)
 pane(porch,-.058,1.976,.053,1.494,1.433,2,pearl)
 let side=group(-1.022,0,-2.548,-pi*.5,porch)
 for(let u of [-1.802,-.862,1.496])pane(side,u,1.933,.058,.754,1.473)
 entryGlass(side,.413,.458,.048,pearl)
 steps(side,.413,.048,.476,1.179,3,.266,null)
 borderPath(p,-173.014,-1.051,-173.006,-13.156,.972)
 borderPath(p,-173.322,-12.764,-171.445,-12.817,.972)
 const north=group(2.261,0,-5.857,pi*.5,q)
 meterRail(north,-4.642,1.873,3,4.787)
 meterRail(north,-3.274,1.863,2,1.997)
 box(north,-1.614,2.049,.889,1.916,.175,1.388,0x766553,'wood')
 for(let j=0;j<11;j++){
  let x=-1.222-.278*j,y=2.033-.171*j
  box(north,x,y,.911,.287,.073,1.232,0x826f5d,'wood')
  box(north,x,y+.385,1.468,.059,.838,.081,0x83715c,'wood')
 }
 for(let z of [.374,1.489]){
  for(let h of [.026,.931])beam(north,[-1.225,2.054+h,z],[-4.134,.217+h,z],.05,0x8b795f)
  box(north,-1.434,1.077,z,.106,2.154,.116,0x81705b,'wood')
  box(north,.581,1.079,z,.104,2.159,.114,0x79664f,'wood')
 }
 box(north,-.408,1.993,.911,2.055,.188,1.26,0x8a775e,'wood')
 plankGuard(north,-.345,2.105,1.54,2.121,0,0x806c56)
 entryGlass(north,-.241,2.122,.036,pearl)
 const wing=group(2.92,0,-9.016,pi*.5,q)
 walls(wing,4.356,4.214,4.797,corn,.359)
 gable(wing,4.373,4.364,4.799,1.949,corn,0x555256)
 pane(wing,0,4.628,.051,.836,1.366)
 chimney(q,.555,6.047,-3.223,2.756)
 shade(q,-.197,.581,7.37,4.851)
 shade(porch,0,0,5.928,4.308)
}
