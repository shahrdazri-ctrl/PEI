// Street View source: Two striped ovals behind the low window (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=0-8xuxVgYjHyT2gmc0vwCw&heading=339.15&pitch=-2.72&fov=25.5
// The main band of brick turns very slightly. Three roof bearings
// give 347.12 at the white edge of the step. The front of the low
// trim and the upper sills give the same turn within a few cm.
// Keep the bottom of the course continuous with the stone pier.
function vocationalEastPlane(){
 const line=group(261.19,1.2,346.917,-Math.atan(.0146),euston)
 return group(-261.19,0,0,0,line)
}
function vocationalPlinthPatch(p,top,x,u,foot){
 const h=Math.hypot(x-u,top-foot),angle=Math.atan2(u-x,top-foot)
 const tone=vocationalStone(0xb7a990),m=(u+x)/2,t=(top+foot)/2
 box(p,m,t,.036,.071,h,.013,tone,'cement').rotation.z=angle
 box(p,m-.019,t,.043,.018,h-.021,.005,0xcac1b0).rotation.z=angle
 box(p,m+.027,t,.043,.009,h-.011,.004,0x938575).rotation.z=angle
}
// The short pale shades over the two inner flanking windows leave
// a dark band visible above the meeting rail. Below, the fine slats
// are almost closed. There is a lighter line where they meet.
function vocationalSplit(p,x,w,bottom,bar,centre){
 const left=x-w/2+.112,right=x+w/2-.112,z=-.221
 for(const [a,b] of [[left,centre-.014],[centre+.014,right]]){
  const span=b-a,c=(a+b)/2,top=bar-.054
  box(p,c,(bottom+top)/2,z,span,top-bottom,.019,0x687178)
  for(let y=bottom+.014;y<top;y+=.031){
   box(p,c,y,z+.012,span,.006,.012,0x94999f).rotation.x=.294
  }
 }
 box(p,centre,(bar-.054+bottom)/2,z-.017,.042,bar-.054-bottom,.022,0xe0e0d2)
}
{
 const a=261.19,b=266.245
 const lower=[261.825,262.503,263.119,264.392,265.007,265.674]
 const middle=[261.56,262.28,262.987,264.467,265.173,265.87]
 const upper=[[261.58,262.623],[263.03,264.458],[264.866,265.89]]
 const setting={p:vocationalEastPlane(),foot:.438,head:2.465,midFoot:3.967,midHead:6.651,highFoot:8.121,highHead:10.814}
 const p=vocationalFront(a,b,lower,middle,upper,a-.045,setting)
 vocationalCourse(p,[a,261.713,263.071,264.444,265.816],[a,262.496,263.925,265.332,b])
 vocationalCoping(p,a,b,[263.348,265.835])
 vocationalPlinthPatch(p,.375,263.046,263.114,.075)
 vocationalPlinthPatch(p,.374,264.14,264.163,.067)
 vocationalSash(p,lower,setting.foot,setting.head,1.117,[1.955,1.942,1.938,1.879,1.888],
  {cellar:true,depth:.019,width:.119,blind:0xcbdcd3,colours:[,,,0xafc6ca,0xb3c3c4],obscured:[0,1,3,4],sill:.053})
 vocationalSash(p,middle,setting.midFoot,setting.midHead,5.065,[4.492,4.496,4.728,4.461,4.474],
  {width:.16,depth:.108,blind:0xc1cfba,colours:[,,0xd9dcc8,0xc9cbbb,0xc6cbbb],obscured:[0,1,3,4]})
 vocationalHead(p,middle[0],middle.at(-1),setting.midHead)
 for(const u of [262.996,264.433])vocationalJoint(p,u,3.848,.108,.059)
 for(const [i,edges] of upper.entries()){
  const [u,v]=edges
  vocationalSash(p,edges,setting.highFoot,setting.highHead,9.157,[[8.501,8.228,9.805][i]],
   {top:true,depth:.153,blind:[0xe5e6d6,0xe9ecdf,0xd6d8d0][i]})
  vocationalHead(p,u,v,setting.highHead,true)
  vocationalJoint(p,[261.964,263.578,265.366][i],8.005,.106,.021,i?.025:-.116)
 }
 vocationalSplit(p,265.378,1.024,8.23,9.157,265.367)
 // The red stripe crosses a post when seen from the east. The
 // centre of each oval is about a metre behind the outer face.
 // Only the visible colour bands and small lower loops are known.
 const ball=new T.SphereGeometry(1,18,13)
 const band=new T.SphereGeometry(1,7,12,1.064,1.013,.089,pi-.178)
 for(const [x,y,z,paint,d] of [[263.137,1.512,-1.061,0xc7b492,-1],[264.362,1.427,-1.061,0xc73a31,1]]){
  const q=group(x,y,z,.156*d,p)
  part(q,ball,0,0,0,.106,.147,.093,d>0?0xbcae93:0x68938c)
  part(q,band,0,0,.001,.108,.15,.096,paint)
  for(const k of [-1,1])beam(q,[k*.065,-.109,0],[k*.023,-.184,0],.004,0xdfcfb9)
  box(q,0,-.197,0,.051,.053,.045,0xa88c67)
 }
 // Dim round marks on the bottom centre pane. Use a short shadow
 // behind each rim, with the surrounding glass left clear.
 for(const [x,y,r] of [[263.604,.885,.064],[263.75,.857,.046],[263.9,.901,.066]]){
  part(p,ball,x,y,-.07,r,.891*r,.016,0x4a594e)
  part(p,ball,x,y-.003,-.057,r*.738,.647*r,.007,0x27322f)
  box(p,x,y-.102,-.068,.014,.111,.006,0x3d5048)
 }
}
