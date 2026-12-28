// Street View source: Between the two groups of spruce (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=upSRkVHepN3QX3PBKuTr1Q&heading=113&pitch=1&fov=59.04
// Low blue conifers ring the island. The taller spruce in the
// foreground hides the inner bed from the eastern camera on Kent.
{
 const p=euston,save=seed
 seed=493338
 walkLot(p,466.38,511.76,252.29,305.33)
 function spruce(x,z,w,h,c){
  onSite(p,x,z,(u,s)=>fir(u,s,w,h,c))
  // Low lateral whorls brush the lawn under the taller trees.
  if(h>5)onSite(p,x,z,(X,S)=>{
   for(let j=0;j<17;j++){
    const a=j*2.4,u=range(.62,.987)*w
    const start=v(X,h*.148,-S),end=v(X+u*Math.sin(a),range(.158,.635),-S+u*Math.cos(a))
    pushFrond(start,end,.811*w,c,range(.711,1.024),1,.213)
   }
  })
  recordParcel(p,x,z,.135*w,.135*w,false,2)
 }
 spruce(493.338,262.284,2.316,7.922,0x3f5655)
 spruce(500.012,264.981,1.736,5.374,0x4e6769)
 spruce(499.027,265.447,1.415,5.223,0x435b59)
 spruce(493.922,274.961,1.688,3.756,0x3f626e)
 spruce(494.907,274.063,1.322,3.083,0x405b69)
 spruce(491.417,277.098,1.773,3.219,0x456570)
 spruce(487.585,283.118,1.424,3.095,0x496473)
 for(let [x,z,w,h,c] of [[494.287,272.224,1.694,1.46,0x394b23],[493.277,272.66,1.106,1.301,0x526333],
  [492.371,273.344,1.138,1.035,0x344724],[491.835,275.211,1.263,.668,0x41552e],
  [490.778,275.914,1.42,.53,0x3d5134],[489.864,276.449,1.046,.434,0x475d36],
  [489.341,280.722,1.1,.602,0x677943],[487.739,280.113,.985,.412,0x3c4b35],
  [487.208,281.549,.937,.547,0x404b30],[486.221,282.846,1.019,1.318,0x535c26],
  [486.452,284.674,1.06,1.027,0x414e27],[485.906,285.603,.619,.46,0x31382b]]){
  plant(p,x,z,w,h,c)
 }
 for(let [x,z,w,h] of [[488.755,277.815,.622,1.319],[488.994,278.859,.632,1.428],[488.028,279.087,.454,1.167]]){
  plant(p,x,z,w*1.423,.898,0x533235)
  gardenFringe(p,[x-.193,z],[x+.219,z],w,h,584,[0x682f36,0x884942,0x8c6050,0x693c3e])
 }
 for(let [x,z] of [[487.78,279.857],[490.753,276.273],[492.717,274.392],[495.92,271.91]]){
  gardenFringe(p,[x-.24,z],[x+.122,z-.13],.14,.371,127,[0xb19247,0x697134,0x666128])
 }
 // Beyond the path the four stems split apart when viewed from
 // the east. Keep the thinner tree nearest Edward almost bare.
 for(let [x,z,w,h,c] of [[474.25,298.868,3.867,10.522,0x435531],[479.354,299.901,4.572,12.271,0x80854b],
  [484.656,288.896,3.19,7.448,0x506636],[487.646,304.262,3.073,13.738,0x717946]]){
  plant(p,x,z,w,h,c)
  recordParcel(p,x,z,.036*h,.036*h,false,2)
 }
 const x=471.668,z=290.773
 onSite(p,x,z,(x,s)=>{
  const {woodPath,place}=trunk(x,-s)
  const base=v(x,0,-s)
  const pt=(y,u,w)=>v(x+u,y,-s+w)
  woodPath([base,pt(2.76,.063,.044),pt(5.463,.089,.18),pt(7.112,.052,.319),pt(9.102,-.044,.453)],
   [.172,.119,.085,.049,.012])
  for(let j=0;j<17;j++){
   const a=j*2.397,h=range(2.664,6.826),r=range(1.867,2.944)
   const fork=(k,d=0)=>pt(h+2.146*k,.067+r*Math.cos(a+d)*k,.192+r*Math.sin(a+d)*k)
   woodPath([fork(0),fork(.386),fork(.72,.123),fork(1,.081)],[.063,.046,.027,.009])
   for(let side of [-1,1]){
    const end=fork(1,side*.358)
    woodPath([fork(.386),fork(.734,side*.245),end],[.029,.014,.006],4)
    if(j%3===1)pushFrond(fork(.734,side*.245),end,.611,0x848242,.78,2,.811)
   }
  }
  place()
 })
 recordParcel(p,x,z,.334,.334,false,2)
 // Tapered foot and glazed lantern by the crossing of park paths.
 const a=group(509.794,0,274.098,0,p)
 for(let [y,r,h] of [[.135,.19,.271],[.333,.144,.13],[.491,.105,.242],[2.617,.051,4.327],[4.718,.103,.076],
  [4.798,.134,.042],[5.229,.159,.04],[5.427,.045,.105]])post(a,0,y,0,r,h,0x2c2f34)
 post(a,0,5.014,0,.126,.391,0xd9e1dc,'lamp')
 for(let j=0;j<6;j++)post(a,.131*Math.cos(j*pi/3),5.014,.131*Math.sin(j*pi/3),.012,.411,iron)
 part(a,new T.ConeGeometry(.216,.181,6),0,5.338,0,1,1,1,iron)
 luminaire(a,0,5.009,0)
 recordParcel(a,0,0,.376,.376,false,2)
 seed=save
}
