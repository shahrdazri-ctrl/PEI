// Street View source: Black stairs on the gable end (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=LMAHpLmo0XCfKHaBkLNhiA&heading=104&pitch=4&fov=51.42
// The stair is fastened to the end wall and stops well above the
// lawn. A pair of brackets supports the landing and one supports the
// lower end. The windows beyond the steps are in three short rows.
{
 const side=lateral
 for(let [x,h,w] of [[.616,.631,.461],[2.433,.561,.438]]){
  for(let [y,hh] of [[1.638,h],[4.777,h],[7.627,x<1?.966:h]]){
   sash(side,x,y,w,hh,0,x<1&&hh>.9?1:2)
  }
 }
 const landing=group(-4.295,0,.119,0,side)
 door(landing,.114,3.458,0,0xebe8df)
 box(landing,.086,5.021,.132,.853,.746,.053,0x49555b,'glass')
 box(landing,.086,5.033,.168,.044,.748,.045,white)
 const stain=0x47382f
 for(let x of [-.721,.724]){
  box(landing,x,3.335,.633,.103,.225,1.336,stain,'wood')
  box(landing,x,3.936,1.242,.136,1.302,.114,stain,'wood')
  beam(landing,[x,2.393,.019],[x,3.296,1.192],.059,0x3e3329)
 }
 for(let j=0;j<10;j++)box(landing,0,3.434,.075+.129*j,1.569,.071,.12,0x54463c,'wood')
 for(let i=0;i<=9;i++)box(landing,-.691+i*.153,3.97,1.261,.047,1.016,.056,stain,'wood')
 for(let y of [3.493,4.487]){
  box(landing,0,y,1.252,1.618,.091,.092,stain,'wood')
  box(landing,-.728,y,.592,.103,.087,1.192,stain,'wood')
 }
 for(let i=0;i<8;i++)box(landing,-.728,3.966,.042+i*.148,.068,1.048,.053,stain,'wood')
 const n=11,going=.255,rise=.201
 for(let i=0;i<n;i++){
  const x=.839+going*i,y=3.243-rise*i
  box(landing,x,y,.693,.287,.069,1.155,0x68513d,'wood')
  for(let s of [.159,1.237])box(landing,x,y+.507,s,.044,.975,.045,stain,'wood')
 }
 for(let s of [.158,1.222]){
  for(let [y,h] of [[3.319,.189],[4.49,.089]]){
   box(landing,.72+n*going*.5,y-n*rise*.5,s,Math.hypot(going,rise)*n+.116,h,.097,stain,'wood').rotation.z=-Math.atan2(rise,going)
  }
  box(landing,3.483,1.693,s,.128,1.306,.116,stain,'wood')
  beam(landing,[2.518,.031,.012],[3.476,1.142,s],.062,0x3f3125)
 }
 // Utilities on the corner and the short drain run next to the bay.
 post(p,10.466,3.082,-.245,.054,6.124,trim)
 beam(p,[10.466,5.836,-.245],[10.334,6.246,.465],.048,trim)
 beam(p,[10.466,.224,-.245],[10.534,.141,.209],.048,trim)
 post(p,10.753,2.571,-.263,.05,4.971,0x614e3e)
 for(let i of [-1,1]){
  post(p,10.759+.098*i,4.911,-.207,.087,.146,iron).rotation.x=pi/2
  box(p,10.768+.1*i,4.908,-.11,.097,.123,.076,0x81715b)
 }
 for(let off of [0,.159])serviceLine(p,[10.738,5.024+off,-.143],[17.757,6.117+off,11.458],.742,.015)
 for(let off of [0,.25]){
  const pts=24
  const at=t=>[10.753+.176*Math.cos(t*tau/pts),4.93+off+.164*Math.sin(t*tau/pts),-.117]
  for(let i=0;i<pts;i++)beam(p,at(i),at(i+1),.013,iron)
 }
}
