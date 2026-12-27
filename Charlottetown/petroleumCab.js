// Street View source: Island Petroleum tanker (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=qyn4qoS5uuc3aoBGa-eWHA&heading=170&pitch=-1&fov=100
// Sloping long hood, two-piece windscreen, ribbed radiator and
// individual arches over the front wheels.
{
 function loft(rows,c){
  const rings=rows.map(([z,w,y,h,r])=>[
   [-w+r,y,z],[w-r,y,z],[w,y+r,z],[w,y+h-r,z],
   [w-r,y+h,z],[-w+r,y+h,z],[-w,y+h-r,z],[-w,y+r,z]
  ])
  for(let i=1;i<rings.length;i++){
   let a=rings[i-1],b=rings[i]
   for(let j=0;j<8;j++){
    let k=(j+1)%8
    face(truck,[a[j],a[k],b[k],b[j]],c,'paint')
   }
  }
  face(truck,rings[0].slice().reverse(),c,'paint')
  face(truck,rings.at(-1),c,'paint')
 }
 loft([[1.219,.846,1.011,2.067,.145],[1.439,1.042,1.003,2.155,.173],[2.341,1.066,1.004,2.116,.177],[2.587,1.028,1.051,1.943,.153],[2.832,.98,1.064,1.068,.137]],teal)
 loft([[2.711,.776,.875,1.391,.149],[3.147,.716,.84,1.366,.156],[4.138,.628,.823,1.145,.127],[4.364,.608,.82,1.074,.102]],teal)
 box(truck,0,2.147,2.756,2.043,.142,.183,shadow,'paint')
 box(truck,0,3.058,2.56,2.11,.074,.453,chrome,'sheet').rotation.x=.161
 for(let s of [-1,1]){
  const wind=group(s*.495,2.573,2.746,-s*.046,truck)
  wind.rotation.x=-.275
  box(wind,0,0,0,.997,.79,.076,coal)
  box(wind,0,.013,.045,.903,.696,.053,0x374550,'glass')
  box(wind,0,.312,.09,.881,.083,.025,0x213337,'glass')
  beam(wind,[.341*s,-.427,.16],[-.158*s,-.259,.164],.017,black)
  box(wind,-.019,-.248,.157,.567,.028,.039,black).rotation.z=.132*s
  box(truck,s*.932,2.466,2.711,.127,1.11,.139,teal,'paint').rotation.x=-.265
  let cab=group(1.053*s,0,2.027,pi*.5*s,truck)
  box(cab,0,1.793,.003,1.084,1.546,.046,shadow)
  box(cab,0,1.796,.033,1.038,1.512,.03,teal,'paint')
  box(cab,.035*s,2.568,.045,.94,.754,.063,black)
  box(cab,.035*s,2.571,.085,.867,.689,.034,0x3e4f50,'glass')
  box(cab,-.247*s,2.549,.102,.058,.722,.039,coal)
  box(cab,.291*s,2.091,.097,.231,.069,.082,chrome,'sheet')
  box(cab,.036*s,1.479,.071,.724,.076,.041,0xbaaa85)
  for(let y of [2.169,2.744])beam(cab,[-s*.41,y,.111],[-s*.577,y,.423],.026,chrome)
  box(cab,-s*.568,2.453,.436,.138,.561,.22,alloy,'sheet')
  box(cab,-s*.493,2.45,.437,.025,.52,.192,0x4e5b63,'glass')
  post(cab,-s*.556,2.019,.408,.117,.045,alloy,'sheet').rotation.z=pi/2
  let step=group(1.004*s,0,1.915,s*pi*.5,truck)
  post(step,0,.756,0,.317,1.37,silver,'sheet').rotation.z=pi*.5
  for(let j of [-1,1])post(step,j*.538,.756,0,.328,.051,coal).rotation.z=pi*.5
  for(let j of [0,1]){
   box(step,0,.417+j*.324,.262,1.282,.087,.193,alloy,'sheet')
   for(let k=0;k<14;k++)box(step,-.548+k*.084,.466+j*.324,.303,.031,.017,.133,0x585655)
  }
  for(let j=0;j<12;j++){
   let angle=(j+.5)*.158-.617
   let f=group(.902*s,.506+.695*Math.cos(angle),3.479+.695*Math.sin(angle),0,truck)
   f.rotation.x=angle
   box(f,0,0,0,.575,.157,.195,teal,'paint')
   box(f,.291*s,-.032,0,.036,.092,.174,shadow,'paint')
  }
  let nose=group(s*.848,0,4.262,0,truck)
  nose.rotation.y=.131*s
  box(nose,0,1.001,.004,.593,.613,.439,teal,'paint')
  box(nose,0,1.032,.215,.497,.276,.073,silver,'sheet')
  box(nose,0,1.044,.261,.451,.206,.049,0xefe8d5,'lamp')
  for(let j of [-1,1])post(nose,.103*j,1.046,.289,.079,.025,0xddddcf,'sheet').rotation.x=pi*.5
  box(nose,s*.218,.944,.287,.078,.191,.04,0xd99030)
  box(nose,0,.626,.227,.702,.347,.153,0xa8a59b,'sheet')
  for(let j of [-1,1])post(nose,j*.244,.655,.306,.023,.017,coal).rotation.x=pi*.5
  beam(truck,[s*.787,1.539,3.662],[s*.961,2.053,3.589],.019,alloy)
  post(truck,s*.953,2.062,3.583,.11,.081,alloy,'sheet').rotation.x=pi*.5
  box(truck,s*1.016,.671,2.77,.451,.959,.081,coal)
 }
 post(truck,-1.103,2.424,1.338,.101,2.414,0x969493,'sheet')
 post(truck,-1.103,2.036,1.338,.147,1.738,alloy,'sheet')
 post(truck,-1.103,3.633,1.338,.081,.019,0x1c1d1f)
 for(let x of [-.738,-.277,0,.277,.738])box(truck,x,3.174,2.297,.121,.084,.192,0xe9a844)
 const grille=group(0,1.339,4.384,0,truck)
 grille.rotation.x=-.033
 box(grille,0,0,0,1.226,1.017,.164,silver,'sheet')
 box(grille,0,0,.079,1.134,.944,.04,0x424545)
 for(let j=0;j<27;j++)box(grille,-.537+j*.0414,0,.116,.017,.91,.024,alloy,'sheet')
 for(let j=-6;j<=6;j++)box(grille,0,j*.067,.127,1.104,.015,.026,0x8b8e8a)
 box(grille,0,0,.161,.048,1.058,.081,chrome,'sheet')
 post(grille,0,.409,.206,.098,.139,0x95212c).rotation.x=pi*.5
 box(grille,0,.418,.28,.045,.107,.012,silver)
 box(truck,0,.618,4.465,1.199,.359,.193,silver,'sheet')
 for(let i of [-1,1])box(truck,.339*i,.629,4.565,.177,.094,.018,coal)
 hazard(truck,.68,.623,4.657)
}
