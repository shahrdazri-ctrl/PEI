// Street View source: Walthen south bungalow (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=tbHFHC-R2MxCDxk91CcWQA&heading=155&pitch=0&fov=100
// The grey bungalow beside the speed sign. The off-centre enclosed
// entrance has its own little gable and a different stair stringer.
{
 const c=0xacb0b5
 const f=frontage(p,-51.013,-10.216,9.268,7.929,3.318,1.866,c,true,0xa28b77,.368)
 let a=group(-4.668,0,-3.959,-pi*.5,f)
 door(a,-.13,.232,.092,white,true)
 pediment(a,-.109,2.496,.585,1.629,.495,.693,white,white,0x796657,'side',.094)
 for(let i of [-1,1]){
  pane(a,i*2.216,1.83,.085,.818,1.654,1)
  let b=group(i*4.653,0,-3.992,pi*.5*i,f)
  if(i===1)pane(b,0,4.259,.104,.734,.917)
 }
 pane(f,-2.539,2.023,.079,2.931,1.481,3)
 drape(f,-2.52,2.013,2.95,1.526,.092,0x673632,.236)
 for(let i=-1;i<2;i++){
  box(f,-2.543+i*.968,2.375,.218,.918,.039,.034,0xdfd9c7)
  box(f,-2.534+i*.968,2.399,.217,.031,.664,.027,0xe4dfd0)
 }
 pane(f,2.106,2.078,.098,1.461,1.516,2)
 const gate=group(.336,0,1.165,0,f)
 house(gate,2.718,2.114,3.175,.981,c,false,0x665c55,.711)
 door(gate,-.491,.691,.102,0xd6cfbf,true)
 pane(gate,.745,2.076,.087,.876,1.43)
 box(gate,-.488,2.009,.266,.656,.037,.018,white)
 for(let i=0;i<4;i++)box(gate,.745,1.973+i*.098,.211,.862,.053,.026,0xb3b2a4)
 wallLantern(gate,-.438,3.05,.158)
 steps(gate,-.483,.146,.682,1.737,4,.378,null,0x978474)
 for(let i of [-1,1]){
  let k=-.483+i*.847
  beam(gate,[k,1.545,.091],[k,.896,1.79],.055,0x85786a)
  for(let j=0;j<=9;j++)box(gate,k,1.067-.072*j,.147+j*.179,j%9?.023:.088,.905,.072,0x8d7f72,'wood')
 }
 for(let u of [-1.431,1.314]){
  let x=u+.324
  for(let a of [-.16,.16])beam(gate,[u,3.031,.18],[u+a,2.349,.26],.007,iron)
  post(gate,u,2.235,.269,.197,.212,0x554b49)
  for(let k=0;k<7;k++){
   let a=.895*k
   part(gate,new T.IcosahedronGeometry(1,0),u+.151*Math.cos(a),2.328,.267+.164*Math.sin(a),.098,.142,.102,0x475a26)
   part(gate,new T.IcosahedronGeometry(1,0),u+.199*Math.cos(a),range(2.311,2.51),.269+.211*Math.sin(a),.054,.062,.048,pick([0xc0456b,0xae363e,0xc16678]))
  }
 }
 borderPath(p,-51.133,-7.252,-51.174,-5.141,1.37,0x957b63)
 floweringBorder(p,[[-55.279,-9.856],[-53.356,-9.453],[-52.272,-8.454]],.483,.798,0x65813b,[0xdbd1bd,0xb5af9a,0x966864])
 floweringBorder(p,[[-49.208,-8.88],[-48.592,-8.725],[-47.602,-9.026]],.514,.952,0x4b5f27,[0xe2d3bc,0xf4d685,0xeceae5])
 plant(p,-48.014,-9.481,1.113,2.245,0x41532d)
 plant(p,-52.548,-9.081,.577,1.726,0x944b3b)
 chimneypot(f,.238,5.378,-4.377,.412,1.148)
 apronLot(p,-60.112,-56.179,-22.177,-5.05,0x928679,'road')
 let garage=frontage(p,-58.985,-20.764,4.728,6.079,3.123,1.151,0xe9e6dc,false,0x8c796b,.118)
 serviceBay(garage,0,.073,.105,3.483,2.428,0xe0ded7,1)
 starMedallion(garage,0,3.35,.112,.329,0x3c3a33)
 for(let j of [-1,1])wallLantern(garage,j*2.051,2.471,.124)
 plant(p,-61.487,-9.96,1.271,.851,0x5b712e)
 gardenFringe(p,[-60.951,-9.61],[-61.961,-9.399],.423,.496,211,[0xf2f0db,0x57562e,0x6f7d2a])
}
// The projecting gable of the white house is a full room. Note the
// matching curtains in the pair of western windows and herringbone path.
{
 const c=0xe9e5db
 const q=frontage(p,-68.59,-11.201,8.982,9.722,3.422,1.469,c,true,0x857668,.403)
 const wing=group(-74.067,0,-9.917,0,p)
 house(wing,4.557,10.749,3.391,1.136,c,false,0x867466,.368)
 let h=group(-2.281,0,-5.534,-pi*.5,wing)
 for(let k of [-1.029,1.039]){
  pane(wing,k,2.184,.082,1.067,1.614)
  for(let j=0;j<7;j++){
   let offset=.346-j*.051
   for(let side of [-1,1])beam(wing,[k+side*offset*1.42,2.899,.201],[k+side*.492,1.484,.212],.037,0xd4cfbb)
  }
  box(wing,k,2.893,.239,1.07,.061,.031,0xe7e7df)
 }
 pane(h,2.274,2.04,.124,1.632,1.172)
 pane(h,-1.423,2.028,.132,.961,1.258)
 door(h,-3.743,.248,.092,white,true)
 porchRoof(h,-3.764,2.606,1.899,.953,.314,0x685d55)
 for(let i of [-1,1])beam(h,[-3.751+i*.727,2.135,.082],[-3.751+i*.727,2.468,.744],.042,white)
 pane(q,-1.977,2.023,.112,1.581,1.621,2)
 pane(q,2.304,2.024,.114,1.946,1.623,2)
 drape(q,2.293,2.023,1.971,1.63,.14,0x713030,.199)
 for(let i=-6;i<=6;i++)box(q,2.306+i*.139,1.611,.258,.132,.628,.026,i%2?0xe0d8d1:0xc9c4ba)
 door(q,.137,.528,.121,0xe2ddcd)
 box(q,.15,1.777,.259,.031,1.283,.015,white)
 wallLantern(q,-.753,2.517,.198)
 porchRoof(q,.857,3.325,7.412,1.526,.362,0x827364)
 box(q,.76,.311,.697,7.513,.482,1.429,0xa59381,'washed')
 steps(q,.224,1.396,.536,2.157,3,.302,null)
 for(let j=0;j<6;j++)box(q,2.362+.08*j,.738,1.243,.067,.081,.246,0x80624d)
 for(let k=0;k<=7;k++){
  const u=-68.309+Math.sin(k*1.17)*.049
  patch(p,u,-8.687+.461*k,.986,.437,pick([0xb6a28c,0xa89787,0xa7907c]),'washed',.024)
 }
 floweringBorder(p,[[-70.026,-9.711],[-70.915,-9.456],[-71.987,-9.319]],1.093,.948,0x4f6627,[0xf2efe0,0xe8dcc0,0xe8e7d2])
 for(let x of [-75.572,-74.544,-73.734])plant(p,x,-9.425,.773,.659,0x405125)
 for(let z of [-9.613,-10.329])container(p,-63.827,z,z>-10?0x464638:0x393c42)
 apronLot(p,-80.537,-76.648,-24.57,-5.089,0xb2a494,'road')
 grove(p,[[-75.56,-24.236,5.467,14.645,0x4f6730],[-65.781,-26.619,4.375,10.145,0x4b6323],[-59.852,-24.121,5.591,13.414,0x8a4631]])
}
