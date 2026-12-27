// Street View source: Summer at University (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=HnGAbQCmyFdcW9e5FEdcXQ&heading=65&pitch=0&fov=86.08
// The Summer Street approach west of University is wider than the
// residential half and has a long resurfaced strip on the north lane.
{
 const approach=group(-71.213,0,0,-pi*.5,p)
 roadRun(approach,-73.011,-6.032,-4.257,4.267,0xc2bbb6,[false,false],.0348)
 apronLot(approach,-72.981,-6.038,-3.971,-1.103,0x8e8c8b,'road',.0369)
 face(approach,[[-10.003,.039,4.058],[-6.021,.039,4.916],[-6.031,.039,-5.079],[-10.008,.039,-4.111]],0xb7b2ac,'road')
 for(let x of [-6.727,-8.092])patch(approach,x,0,.231,8.435,creamLine,'plain',.048)
 patch(approach,-10.719,2.125,.361,4.248,creamLine,'plain',.048)
 signPost(p,-75.637,-8.708,0,'SUMMER','UNIVERSITY')
 cornerStop(p,-75.637,-8.708,pi)
 for(let [a,b] of [[-49.943,-22.913],[-16.132,-7.649]]){
  box(approach,(a+b)*.5,.082,4.269,b-a,.141,.166,0xcabfb1,'cement')
 }
 // Quarter-circle curbs and tapered sidewalk landings
 for(let s of [-1,1]){
  const cx=-8.535,cz=6.779
  const arc=(a,r,h)=>[cx+r*Math.sin(a),h,s*(cz-r*Math.cos(a))]
  apronLot(approach,-8.74,-6.027,s*4.179,s*6.995,0xbfbab2,'road',.0396)
  for(let j=0;j<13;j++){
   let h=j*pi/26,t=(j+1)*pi/26-.004
   let d=s<0?1.514:1.078
   face(approach,[arc(h,2.528,.123),arc(h,2.534,.022),arc(t,2.534,.022),arc(t,2.528,.123)],0xaba594,'cement')
   face(approach,[arc(h,2.531,.123),arc(t,2.531,.123),arc(t,2.353,.129),arc(h,2.353,.129)],0xc1b6a6,'cement')
   face(approach,[arc(h,2.357,.121),arc(t,2.357,.121),arc(t,d,.114),arc(h,d,.114)],s<0?0xd9cbb9:0x999e58,s<0?'cement':'grass')
  }
  for(let j=0;j<2;j++)box(approach,-7.944,.071,s*(6.146+j*1.43),1.536,.122,1.416,0xd6cbba,'cement')
 }
 for(let [x,z] of [[-8.376,3.641],[-10.597,-3.892],[-37.512,3.867],[-55.938,-3.81]])grate(approach,x,z)
 // Long apron for the north-side parking entrances and a low curved lip.
 drivewayPath(approach,-71.353,-8.413,-4.306,1.532,[[-67.014,-24.972],[-23.811,-15.442]],[],.127)
 for(let x=-72.004;x<-9;x+=1.717){
  let h=x< -25.11||x>-23.51&&x< -15.442?.046:.105
  box(approach,x,h*.43,-4.302,1.692,h,.167,0xb7b1a4,'cement')
 }
 apronLot(p,-78.581,-75.462,-32.311,-27.213,0xcebfaa,'cement',.112)
 apronLot(p,-77.073,-75.447,-27.711,-23.531,0x84934d,'grass',.116)
 box(p,-77.116,.076,-25.611,.117,.148,4.256,0xd4c8b4,'cement')
 for(let j=0;j<=11;j++){
  let a=j*pi/12,b=a+pi/12
  let pt=i=>[-76.313+.805*Math.cos(i),.118,-23.522+.805*Math.sin(i)]
  beam(p,pt(a),pt(b),.083,0xc8c1ae)
  face(p,[pt(a),pt(b),[-76.313,.118,-23.534]],0x84934d,'grass')
 }
 for(let x of [-19.643,-40.382,-51.311,-62.841]){
  let pts=[],u=x,v=-4.113
  for(let j=0;j<26;j++)pts.push([u+=range(-.307,.294),v+=range(.197,.428)])
  pavedPath(approach,pts,.022,0x605147,'plain',.044)
 }
}
