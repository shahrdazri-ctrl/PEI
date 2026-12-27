// Street View source: Weymouth at Fitzroy (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=IGe7d0fdy7zH0X6cDYbXww&heading=324&pitch=1&fov=92.92
// The lighter edges of the two asphalt surfaces continue past the
// crosswalks. The four pairs of paint lines have different setbacks.
// Work in both streets' local coordinates, then connect the same cuts in
// navGrid. A station x on Fitzroy corresponds to z = x - 153.799 here.
const weToFitzroy=[
 weymouthCuts.at(-1),[-148.117,-4.407,8.161],[-145.636,-4.403,8.197],
 [-143.357,-4.376,8.173],[-140.464,-4.378,8.153],[-137.615,-4.341,8.126],
 [-134.726,-4.257,8.056],[-132.477,-4.171,8.042],[-130.811,-4.09,8.063],
 [-128.063,-3.976,8.18],[-122.109,-3.819,8.28],[-116.409,-3.68,8.331],
 [-113.54,-3.621,8.365],[-109.947,-3.596,8.391],[-106.36,-3.549,8.392],
 [-101.297,-3.454,8.397],[-97.548,-3.389,8.363],[-93.966,-3.316,8.406],[-90.831,-3.294,8.489]
]
const fitzroyEnd=[
 fitzroyCuts.at(-1),[132.225,-4.279,7.235],[137.428,-4.314,7.389],
 [140.761,-4.449,7.497],[143.523,-4.482,7.572],[146.948,-4.504,7.537],[148.412,-4.466,7.55],[148.752,-4.448,7.55],
 [149.78,-4.45,7.505],[154.395,-4.153,7.461],[159.709,-3.888,7.466],
 [162.091,-3.835,7.461],[163.283,-3.844,7.457],[163.444,-3.844,7.458],[166.281,-3.837,7.682],[169.811,-3.934,7.933],
 [174.132,-4.048,7.978],[181.662,-4.083,8.048],[188.12,-4.019,8.14],
 [193.396,-4.019,8.122],[197.606,-4.003,8.006],[201.342,-3.992,7.939],[207.994,-3.957,7.848]
]
{
 const p=weymouth,f=fitzroy,save=seed
 seed=398961
 const limits=[false,false]
 const we=curvingRoad(p,weToFitzroy,0xb3ada7,.0316,limits)
 const fz=curvingRoad(f,fitzroyEnd,0xb4acaa,.0339,limits)
 for(let i=0;i<2;i++){
  const end=i?-129.274:-129.38,start=i?-115.335:-114.703
  const width=i?1.309:1.381
  const firstDrive=i?[-146.124,-143.194]:[-151.15,-150.111]
  we.walk(i,-151.145,end,width,[firstDrive,[end-1.292,end]])
  we.walk(i,start,-90.831,width,[[start,start+1.318]])
  const left=i?148.412:148.752,right=i?163.283:163.444
  fz.walk(i,128.39,left,1.333,[[128.28,128.955],[left-1.33,left]])
  fz.walk(i,right,207.994,1.321,[[right,right+1.109],...(i?[[172.416,184.624],[194.264,196.762]]:[])])
 }
 // Corners are sloped, nearly square panels. Keep the centre of the
 // crossing flush where the two strips of asphalt meet them.
 function corner(x,z,dx,dz,w,h){
  const a=[x,.046,z],b=[x+dx*w,.057,z],c=[x+dx*w,.096,z+dz*h],d=[x,.059,z+dz*h]
  face(p,[a,b,c,d],0xdfd4c1,'cement')
  face(p,[a,[a[0],.016,a[2]],[b[0],.016,b[2]],b],0x95897a,'cement')
  face(p,[a,[a[0],.016,a[2]],[d[0],.016,d[2]],d],0xa59987,'cement')
 }
 corner(-128.05,-4.012,-1,-1,1.33,1.375)
 corner(-116.052,-3.681,1,-1,1.349,1.366)
 corner(-127.957,8.166,-1,1,1.317,1.318)
 corner(-116.656,8.326,1,1,1.321,1.319)
 const yellow=0xe9b658
 for(let [x,z,u,t] of [[-151.145,1.89,-143.32,1.935],[-143.32,1.935,-136.653,2.052],
  [-136.653,2.052,-132.014,2.142],[-117.091,2.152,-109.947,2.256],[-109.947,2.256,-90.831,2.499]]){
  ribbon(p,x,z,u,t,.1,yellow,'plain',.0408)
  const len=Math.ceil((u-x)*7)
  for(let k=0;k<len;k++){
   const f=r(),a=x+(u-x)*f,b=z+(t-z)*f+range(-.047,.047)
   ribbon(p,a,b,a+range(.014,.085),b+.005,range(.007,.031),0xa18b6e,'road',.042)
  }
 }
 // A driveway cut and short yellow corner bracket next to the charcoal
 // car beyond the white electric saloon.
 noParkingRoundel(p,-144.829,7.062,pi)
 for(let [x,z,u,t] of [[-147.572,8.129,-147.539,6.635],[-147.539,6.635,-148.156,6.629],[-142.306,8.131,-142.296,7.632]]){
  ribbon(p,x,z,u,t,.103,0xe5c16a,'plain',.0422)
 }
 seed=save
}
