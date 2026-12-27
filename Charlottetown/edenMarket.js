// Street View source: The lane at University (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=ACEpcdbYLsKyQcLYFHdAiw&heading=64&pitch=0&fov=94.13
// Connected service courts and parking. On the south side the brick block
// turns into unpainted parking and grass, with the blue skip set close to Eden.
{
 const neutral=0xb5a488,walnut=0x88745f
 apronLot(p,87.129,111.514,1.986,30.135,0xbab5b4,'washed',.026)
 apronLot(p,83.217,91.482,2.018,17.383,0xb5aa99,'washed',.024)
 for(let [i,c,k] of [[0,0x292c32,0],[1,0x6b3031,0],[2,0x787874,4],[3,0x373c46,0],[4,0xe2e1df,1]]){
  park(p,110.271-(i%2)*.286,11.273+i*2.91,-pi*.5+range(-.191,.117),c,k)
 }
 privacyPanels(p,88.354,27.871,pi*.5,14.337,1.821,0xac805c)
 for(let j=0;j<13;j++)container(p,89.726+j*.802,26.488,j>=8?0x4b5546:0x414445)
 for(let i=0;i<29;i++)plant(p,89.112+i*.849,27.668+range(-.347,.539),.967,range(1.819,2.714),0x334b26)
 grove(p,[[102.173,27.468,8.718,3.375,0x706032],[88.013,21.414,9.118,3.885,0x526122],[100.692,35.337,7.43,3.389,0x795539]])
 let skip=group(100.671,0,5.298,-.302,p)
 box(skip,0,.562,0,2.323,1.119,1.33,0x567dac)
 for(let x of [-1.128,1.128])box(skip,x,.586,0,.127,1.169,1.421,0x2b456b)
 for(let f of [-1,1]){
  box(skip,0,1.09,.667*f,2.449,.139,.072,0x466995)
  box(skip,.539*f,1.217,.03,1.132,.079,1.343,0x3d6194).rotation.z=-.097*f
 }
 box(skip,1.004,1.279,.018,.438,.477,.744,0xb28858).rotation.z=.123
 decal(skip,-.186,.684,.679,1.085,.249,'WASTE','#a03c31','#ffffff')
 box(skip,1.389,.774,-.528,.092,1.543,.095,0xb28b67).rotation.z=.319
 // Alley parking in between the clapboard and the market loading elevation.
 apronLot(p,50.109,61.879,1.981,34.267,0xd1c2ac,'washed',.026)
 apronLot(p,59.51,62.796,5.979,28.389,0xd4bca1,'lot',.024)
 park(p,58.565,18.055,-pi*.036,0x2f3e51,3)
 for(let k=0;k<3;k++){
  let e=group(52.614+3.549*k,0,25.367,pi+.073*k,p)
  box(e,0,.928,0,3.094,1.517,1.561,0xb5793f,'tin')
  for(let s of [-1,1]){
   for(let n of [-1.474,-.501,.501,1.474])box(e,n,.944,s*.821,.085,1.658,.094,0x8f5d34)
   box(e,.011,1.721,s*.023,3.137,.118,1.621,0x906041)
   post(e,s*1.294,.112,s*.547,.157,.17,iron).rotation.z=pi*.5
  }
  box(e,-.229,.961,.811,.714,.43,.071,0xe1ddd1)
 }
 for(let j=0;j<44;j++)plant(p,range(50.057,51.714),range(5.686,29.194),range(.171,.551),range(.187,.885),pick([0x938442,0x756936,0x516025,0x858046]))
 floweringBorder(p,[[50.42,6.719],[51.129,13.817],[51.541,22.713]],.192,.782,0x727429,[0xe0bb5e,0xd8d2bc,0x86796d])
 let rail=group(50.228,0,2.971,.017,p)
 box(rail,0,.662,0,2.465,.143,.095,0xe1dfda)
 for(let k=-2;k<=2;k++)box(rail,.447*k,.662,-.054,.091,.149,.025,0xcd8151).rotation.z=.504
 for(let s of [-1,1])for(let j of [-1,1])beam(rail,[s*1.031,.05,j*.371],[s*1.012,.683,0],.039,0xddd8c3)
 apronLot(p,33.226,54.339,-21.128,-1.978,0xd6c4b0,'washed',.026)
 stallRow(p,50.971,-4.567,6,2.706,4.877,pi*.5)
 park(p,37.222,-17.437,pi*.542,0xe6e7eb,0)
 park(p,49.941,-17.763,pi*.488,0x7d8284,1)
 for(let j=0;j<10;j++)container(p,54.006,-6.479-.852*j,j>6?0x555f45:0x3b3d43)
 for(let s of [0,1]){
  for(let j of [0,1,2])box(p,54.339-s*1.124,.541,-5.83-j*3.943,.099,1.149,.115,0x9b7050,'wood')
  for(let h of [.127,.83])box(p,54.354-s*1.155,h,-9.771,.07,.128,8.177,0xa07558,'wood')
 }
 cycloneFence(p,34.411,-20.712,0,18.122,1.684)
 for(let n=0;n<13;n++)plant(p,range(52.647,56.453),range(-20.332,-4.856),.813,range(.658,2.336),pick([0x606830,0x658039,0x78813a]))
 grove(p,[[55.391,-15.292,9.686,3.901,0x66762c],[41.976,-21.258,7.514,2.695,0x7c8938],[60.746,-30.341,10.779,4.216,0x4e622d]])
}
