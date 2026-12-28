// Street View source: Holland College lower doorway (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=lhKy8q9p0mlKd9aFH4RgQQ&heading=171&pitch=4&fov=69.99
// A second, lower entrance opens onto the mall. The older street-level
// views show the masonry behind the tree. Use the newer views for paving.
{
 const p=group(290.22,1.2,264.82,pi/2-.014,euston)
 const trim=0xcdbfb0,brick=0x9c6052
 function window(x,a,b,z,n=1,w=1.013){
  const q=group(-x,(a+b)/2,z,0,p)
  box(q,0,0,.05,w+.096,b-a+.089,.098,0x392d2d)
  for(let i=0;i<n;i++){
   part(q,plane,w*((i+.5)/n-.5),0,.106,w/n,b-a,1,0x2c3741,'glass')
  }
  for(let j=0;j<=n;j++)box(q,(j/n-.5)*w,0,.147,.056,b-a,.086,trim)
  for(let j=0;j<4;j++)box(q,0,(b-a)*(j/3-.5),.144,w,.057,.074,trim)
  box(q,0,(a-b)*.5-.028,.117,w+.101,.075,.186,trim,'cement')
 }
 for(let x of [1.391,3.96,6.52,12.491,17.222]){
  for(let [a,b] of [[.016,2.252],[3.761,6.484]])window(x,a,b,0)
 }
 for(let x of [9.633,12.268,14.253,17.174])window(x,8.584,10.237,0,x===12.268?2:1,x===12.268?1.438:1.031)
 for(let x=-.56;x>-20;x-=1.125)box(p,x,3.248,.062,1.114,.426,.129,trim,'cement')
 box(p,-14.968,3.28,.438,3.255,9.011,.88,brick,'redBlock')
 box(p,-14.968,7.47,.436,3.361,.341,1.024,trim,'cement')
 box(p,-14.968,3.248,.476,3.333,.431,1.005,trim,'cement')
 window(14.968,3.745,6.482,.877,3,2.13)
 box(p,-14.968,.651,.904,1.81,2.167,.122,0x583d32)
 for(let x of [-15.356,-14.58]){
  for(let y of [.157,1.093])box(p,x,y,.976,.624,.766,.04,0x252a2d,'glass')
  box(p,x+(x<-15?.303:-.303),.577,1.041,.038,.371,.093,iron)
 }
 lightFixture(p,-14.968,2.422,.961)
 for(let j=0;j<11;j++)box(p,-8.266-j*1.131,11.426,.067,1.12,.383,.134,trim,'cement')
}
