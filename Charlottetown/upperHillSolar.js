// Street View source: Rooftop solar panels (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=dVjvpTNgsi2D2eUOGtJb6Q&heading=284&pitch=10&fov=94.13
{
 const q=group(-150.624,0,-5.305,0,p),w=6.897,d=13.045,h=5.641,rise=3.496
 box(q,0,.308,-d*.5,w,.56,d,0xb9b5a9,'cement')
 box(q,0,3.085,-d*.5,w,5.079,d,sea,'cedar')
 gable(q,w,d,h,rise,sea,0x52545a,null,'tin')
 for(let s of [-1,1]){
  box(q,s*w*.5,h*.5,0,.135,h,.127,cream)
  drain(q,s*(w*.5-.011),h)
  pane(q,1.262*s,5.219,.046,.715,1.376)
 }
 pane(q,0,7.822,.057,.412,.489)
 chimney(q,-1.173,8.33,-4.535,2.425)
 // The modules stand slightly above the metal seams.
 for(let s of [-1,1]){
  const slope=group(0,h+rise,0,0,q)
  slope.rotation.z=-s*Math.atan2(rise,w*.5)
  for(let i=0;i<(s===1?3:11);i++)for(let j=0;j<4;j++){
   if(s===-1&&i>=4&&i<=6&&j>1||s===1&&i===2&&j>1)continue
   let z=-.721-1.129*i,xx=s*(.736+1.145*j)
   const panel=group(xx,.221,z,0,slope)
   box(panel,0,0,0,1.128,.078,1.121,0xa1a3a4,'sheet')
   box(panel,0,.047,0,1.035,.029,1.04,0x213655,'paint')
   for(let k=-2;k<=2;k++){
    box(panel,k*.19,.063,0,.011,.006,1.056,0x495973)
    box(panel,0,.064,k*.19,1.063,.006,.009,0x44536c)
   }
  }
  let wall=group(w*.5*s,0,-d*.5,pi*.5*s,q)
  for(let [u,y,m,n] of (s===1?[[-3.087,5.125,.764,1.396],[-2.71,2.433,.653,1.091],[-.891,2.469,.962,1.132],[1.83,4.721,.886,.49],[4.168,2.251,.759,.703]]:[[-4.761,2.551,.644,1.441],[-3.855,2.565,.633,1.456],[-.803,2.586,.742,1.48],[.633,2.547,.741,1.503],[3.387,2.344,.689,.722],[3.373,.467,.903,.367]]))pane(wall,u,y,.047,m,n)
  if(s===1){
   for(let a of [.035,4.395]){
    const hatch=group(a,0,0,0,wall)
    box(hatch,0,5.68,-.645,1.639,1.328,1.403,sea,'side')
    box(hatch,0,6.457,-.612,2.051,.138,1.871,0x51505a,'tin').rotation.x=.267
    box(hatch,0,6.181,.283,2.104,.122,.158,cream)
    pane(hatch,0,5.431,.09,.713,1.361)
   }
   box(wall,2.845,1.611,.553,3.155,3.223,1.144,sea,'cedar')
   box(wall,2.802,3.305,.547,3.593,.206,1.728,0x3c3a37,'roof').rotation.x=.188
   edgePane(wall,3.661,2.419,1.174,.61,.836)
   entryGlass(group(1.23,0,.613,-pi*.5,wall),0,.476,.026,white)
   steps(group(1.156,0,.626,-pi*.5,wall),0,.042,.51,1.092,3,.246,wood,0x97856a)
   continue
  }
  // Paired windows above the return on the left.
  const ret=group(-.146,0,.452,0,wall)
  box(ret,0,5.421,-.807,2.244,2.113,1.722,sea,'cedar')
  hip(ret,2.37,2.688,6.511,.917,0x615b56)
  for(let k of [-1,1])pane(ret,k*.522,5.241,.104,.802,1.412)
  meterRail(wall,4.944,1.537,2,5.516)
 }
 const porch=group(.022,0,1.784,0,q)
 box(porch,0,.378,-.913,7.068,.723,1.861,0x8e6651,'wood')
 box(porch,0,2.119,-.923,7.056,2.762,1.853,sea,'cedar')
 box(porch,0,3.487,-.947,7.477,.186,2.374,cream)
 hip(porch,7.167,2.058,3.677,.688,0x595852)
 const extra=group(3.598,0,-1.76,0,porch)
 box(extra,0,1.972,-.521,2.496,2.843,2.111,sea,'cedar')
 box(extra,0,.31,-.523,2.492,.578,2.088,0x936549,'wood')
 box(extra,0,3.415,-.538,2.633,.132,2.496,0x52534f,'roof').rotation.z=-.141
 for(let dx of [2.617,3.435,4.792])box(porch,dx,1.767,-1.197,.101,3.127,.162,cream)
 for(let j of [-1,1])box(porch,3.482*j,1.98,.025,.102,2.939,.136,cream)
 const glassWall=group(-3.539,0,-.871,-pi*.5,porch)
 pane(glassWall,.031,2.211,.026,1.288,1.492)
 drain(porch,-3.44,3.448)
 edgePane(porch,-1.245,2.337,.057,3.283,1.592,4)
 for(let i of [-1,1])for(let j=0;j<5;j++)box(porch,-1.221+i*(.357+.142*j),2.335,.185,.119,1.553,.027,0xb1aea5)
 box(porch,1.452,1.928,.073,1.111,2.238,.114,cream)
 box(porch,1.452,1.928,.16,.892,2.122,.083,0x333a3e)
 edgePane(porch,2.569,2.214,.054,.698,1.433)
 box(porch,.665,1.689,.176,.479,.245,.151,0xbb8352)
 box(porch,.666,1.845,.175,.534,.098,.208,0xdaa368)
 steps(porch,1.457,.127,.814,1.187,5,.248,iron)
 borderPath(porch,1.475,1.385,1.622,1.916,1.079)
 shade(q,0,-4.588,11.311,22.418)
 shade(porch,.266,.151,11.833,4.48)
 for(let [x,z] of [[.437,.318],[2.355,.379]]){
  stackCones(porch,x,z,.481,1.986,0x3e5228)
  plant(porch,x,z+.492,.447,.573,0xa04441)
 }
 for(let s of [-1,1])fountainGrass(porch,3.289*s,.466,1.43,.652,[0xbd9958,0x93844d,0x93652f,0xc4ad75],119)
 floweringBorder(porch,[[-2.769,.629],[-1.935,.426],[-1.141,.427],[.567,.879]],.529,.384,0x53692d,[0xc05942,0x98413e,0xb9675b])
 for(let i=0;i<4;i++)plant(porch,-2.943+i*.742,.457,.411,range(.447,.703),i===3?0x88333d:0x7c922f)
 apronLot(p,-158.091,-154.993,-23.41,-.034,0xb5a595,'road')
 park(p,-156.559,-15.676,-.032,0x252529,1)
 apronLot(p,-164.563,-158.416,-17.34,.144,0xaba096,'road')
 park(p,-160.433,-7.467,.134,0xd7d7d4,1)
 for(let i=0;i<9;i++)plant(p,-158.399,-3.229-i*1.114,.537,range(.615,1.479),i>1?0x57622b:0x966543)
 fountainGrass(p,-158.537,-7.613,1.581,1.262,[0x856431,0xaea15c,0xb0995b])
 const garage=group(-156.795,0,-20.256,0,p)
 walls(garage,4.747,6.123,3.786,sea)
 hip(garage,4.746,6.113,3.806,1.336,0x42403d)
 serviceBay(garage,0,.035,.061,3.624,2.455,0xb6c2c0)
 pane(garage,0,3.031,.056,2.739,.693,3)
 let shed=frontage(p,-161.538,-19.384,2.372,3.181,2.184,.993,0xe4bf6a)
 for(let k of [-1,1])box(shed,k*.447,1.076,.058,.877,2.129,.076,0xe6c88b,'wood')
 gardenPickets(p,-157.419,-25.393,-172.458,-25.394,1.668,white,.161)
 grove(p,[[-159.638,-23.214,12.05,4.617,0x556429],[-164.263,-24.93,10.928,3.742,0x6d7024],[-148.105,-21.324,9.793,2.632,0x40521f]])
}
