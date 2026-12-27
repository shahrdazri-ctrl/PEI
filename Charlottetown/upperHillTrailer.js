// Street View source: Upper Hill • white cap (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=VyH9jr2HZl54X9SddFrwAg&heading=65&pitch=0&fov=100
{
 apronLot(p,-37.952,-31.807,5.652,24.627,0x948175,'road')
 park(p,-33.179,10.628,.034,0x20355e,3)
 // A black wedge-nose cargo trailer, tongue jack and safety chains.
 const q=group(-36.535,0,10.974,pi-.043,p),aluminum=0xc5c6c2,skin=0x191a22
 box(q,0,.489,0,1.742,.171,4.37,iron)
 box(q,0,1.448,0,1.984,1.942,4.211,skin)
 box(q,0,2.403,0,2.05,.079,4.252,aluminum)
 const nose=2.837
 for(let s of [-1,1]){
  let wing=group(.499*s,0,(2.1+nose)*.5,s*.5*pi-s*.934,q)
  for(let [y,h,col] of [[.745,.523,aluminum],[1.694,1.378,skin],[2.402,.081,aluminum]]){
   box(wing,0,y,0,1.246,h,.051,col)
  }
  for(let z of [-2.086,2.102])box(q,s*.984,1.475,z,.061,1.901,.063,aluminum)
  for(let z of [-1.606,-.948,-.357,.34,1.006,1.684]){
   box(q,s*.991,1.491,z,.017,1.792,.014,0x33343d)
   for(let h of [.679,1.379,2.245])box(q,s*1.003,h,z,.012,.018,.018,aluminum)
  }
  box(q,s*.992,.721,1.68,.028,.479,.863,aluminum)
  box(q,s*.98,.537,0,.064,.094,4.251,aluminum)
  beam(q,[s*.868,.393,1.964],[0,.407,3.609],.058,iron)
  let tire=group(1.034*s,.344,-.552,0,q)
  for(let [x,rad,c,w] of [[0,.332,0x18181a,.193],[.098,.205,aluminum,.079],[.14,.146,0x595956,.027],[.171,.079,0xbfbab2,.064]])post(tire,s*x,0,0,rad,w,c).rotation.z=pi*.5
  for(let i=0;i<6;i++)post(tire,.166*s,.117*Math.sin(i*pi/3),.117*Math.cos(i*pi/3),.019,.031,0xe4dacd).rotation.z=pi/2
  box(tire,0,.404,0,.41,.083,.705,aluminum)
  for(let t of [-1,1])box(tire,0,.185,t*.412,.406,.484,.077,aluminum).rotation.x=-t*.41
 }
 face(q,[[-1,2.436,2.1],[0,2.436,nose],[1,2.436,2.1]],aluminum)
 box(q,0,1.451,nose,.068,1.985,.079,aluminum)
 let side=group(1.029,0,.945,pi*.5,q)
 box(side,0,1.449,0,.991,1.826,.034,aluminum)
 box(side,0,1.431,.028,.902,1.689,.037,0x15171c)
 for(let y of [.764,1.491,2.127])box(side,-.492,y,.062,.152,.069,.051,aluminum)
 box(side,.377,1.494,.094,.228,.069,.087,0xa8a79c)
 box(q,0,.412,3.534,.128,.117,.406,iron)
 post(q,.109,.352,3.295,.046,.689,aluminum)
 post(q,.109,.062,3.295,.129,.05,iron)
 beam(q,[.11,.68,3.294],[.273,.672,3.276],.019,iron)
 for(let s of [-1,1])serviceLine(q,[0,.326,3.583],[.232*s,.381,3.069],.22,.016,iron)
 shade(q,0,0,3.608,7.426)
 // Sage-grey facade and dark standing-seam roof.
 const m=foursquare(-44.18,14.058,8.703,12.319,6.432,.712,gray,2.327,0x484746)
 roofWindow(m,.017,6.312,-1.305,2.223,1.336,gray,0x484746)
 for(let i of [-1,1]){
  pane(m,2.121*i,5.265,.037,1.354,1.455,2)
  let flank=group(i*4.338,0,-6.43,i*pi*.5,m)
  for(let [x,y,w,h,n] of [[-4.268,2.428,1.476,1.517,2],[-2.176,2.944,1.532,.669,2],[3.256,5.084,.713,1.202,1],[2.518,2.639,1.228,1.413,2]])pane(flank,x,y,.028,w,h,n)
  if(i>0)for(let j=0;j<12;j++){
   let u=(j-5.5)*.663,deep=Math.min(4.618,6.552-Math.abs(u))
   beam(m,[u,6.45,-.227],[u,6.45+deep*.49,-.227-deep],.013,0x80807a)
  }
 }
 chimneypot(m,.58,8.679,-6.883,.56,1.569,0x633e34)
 let room=sunRoom(m,-.032,7.501,1.283,3.945,.701,gray,0x6f756d)
 porchGlass(room,-1.03,2.399,.033,4.196,1.917,4)
 for(let x of [1.66,3.081])pane(room,x,2.114,.03,.441,1.706)
 entryGlass(room,2.386,.747,.047,white,0x3f4339)
 lightFixture(room,2.366,3.124,.057)
 steps(room,2.376,.114,.758,1.399,5,.264)
 container(room,3.454,.661)
 apronLot(p,-52.377,-45.024,5.923,12.827,0x95857d,'road')
 apronLot(p,-52.448,-48.681,12.789,22.266,0x887973,'road',.021)
 onSite(p,-43.318,8.224,(x,s)=>tree(x,s,12.827,5.133,0x6d7738,32,1.479,2.14))
 for(let [x,z] of [[-43.868,7.897],[-44.111,8.799],[-43.132,9.093]])plant(p,x,z,.815,2.573,0x646e2f)
 gardenFringe(p,[-40.351,11.099],[-44.711,11.563],.662,.73,332,[0x526428,0x6b813b])
 gardenPickets(p,-48.693,17.281,-53.341,17.281,1.01,0xe6e1db,.218)
 gardenPickets(p,-53.339,13.554,-53.339,20.835,.971,white,.196)
 const cover=group(-50.932,0,19.291,pi,p)
 house(cover,2.752,4.16,1.581,.813,0xc2ab83,false,0xb2a383,.039)
}
