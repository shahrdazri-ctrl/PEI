// Street View source: Walthen at Gay (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=U12tJp9UlgEuQsqgaf54LA&heading=245&pitch=5&fov=86.08
// Northbound past the low school speed sign, to the four-way stop.
{
 const p=walthen,save=seed
 seed=107441
 roadRun(p,66.814,154.686,-3.754,6.071,0xc4b9a8,[false,false],.0347)
 drivewayPath(p,66.785,116.58,-3.763,1.341,[[68.79,72.134],[94.388,99.222]])
 drivewayPath(p,66.787,115.118,6.07,1.446,[[66.767,70.176],[73.328,89.878],[100.081,103.637]])
 powerRun(p,[[55.42,-5.498,10.657,null],[92.98,-5.53,10.486],[115.585,-5.521,10.379,true]],[5.715,6.211,6.624,9.607],.461)
 for(let [x,u,v] of [[55.41,44.173,14.717],[55.47,62.453,14.963],[92.925,92.841,13.483],[92.977,104.97,-10.496],[115.621,113.507,17.173]]){
  serviceLine(p,[x,6.072,-5.522],[u,5.362,v],.383,.017)
 }
 for(let [x,z,w,d] of [[72.211,-.983,5.768,2.302],[87.917,1.173,5.876,1.251],[92.302,-1.001,4.776,.616],[112.348,2.575,2.89,1.778]])patch(p,x,z,w,d,0xb6aba2,'road',.041)
 for(let j=0;j<16;j++)patch(p,range(69.179,112.978),range(-3.064,5.166),range(.919,4.6),range(.014,.023),0x847366,'plain',.045)
 for(let [x,z] of [[77.993,-2.418],[79.63,1.768],[117.106,-2.65],[120.485,3.371]])grate(p,x,z,.343)
 const small=group(70.863,0,7.93,-pi*.5,p)
 post(small,0,.647,0,.029,1.281,0x9a876b)
 box(small,0,.998,.017,.517,.517,.038,0xf0cf82).rotation.z=pi*.25
 box(small,0,.998,.047,.48,.48,.056,0x614736).rotation.z=pi*.25
 box(small,0,.998,.088,.441,.441,.036,0xffeab1).rotation.z=pi*.25
 for(let i=-1;i<2;i++)part(small,new T.CylinderGeometry(.065,.065,.014,10),.111*i,.98,.115,1,1,1,0x292724).rotation.x=pi*.5
 post(p,114.861,.441,-3.372,.047,.829,0xe7551e)
 for(let h of [.642,.726])post(p,114.862,h,-3.372,.049,.052,white)
 box(p,114.865,.066,-3.35,.396,.083,.452,0x4b4b46)
 cornerStop(p,113.514,6.991,-pi*.5)
 cornerStop(p,127.224,-5.479,pi*.5)
 cornerStop(p,123.807,11.318,0)
 signPost(p,113.503,6.998,0,"SUMMER","WALTHEN")
 drivewayPath(p,123.785,154.562,-3.757,1.312,[[149.812,154.551]])
 drivewayPath(p,124.861,154.613,6.075,1.366,[[124.891,134.004],[149.325,154.687]])
 powerRun(p,[[115.583,-5.525,10.386,null],[150.804,-5.616,10.684,true]],[5.872,6.147,8.986],.607)
 apronLot(p,117.413,123.822,-5.878,-3.674,0xb4a499,'road',.0352)
 apronLot(p,115.43,124.89,6.062,11.016,0x8d7b6d,'lot',.035)
 apronLot(p,117.104,123.049,10.481,40.774,0x89705c,'lot',.032)
 // INCLUDE walthenFlats
 // INCLUDE walthenGables
 // INCLUDE walthenCrossing
 seed=save
}
