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
   part(q,plane,w*((i+.5)/n-.5),0,.123,w/n,b-a,1,0x2c3741,'glass')
  }
  for(let j=0;j<=n;j++)box(q,(j/n-.5)*w,0,.157,.056,b-a,.086,trim)
  for(let j=0;j<4;j++)box(q,0,(b-a)*(j/3-.5),.156,w,.057,.074,trim)
  box(q,0,(a-b)*.5-.028,.117,w+.101,.075,.186,trim,'cement')
 }
 for(let x of [1.391,3.96,6.52,12.491,18.194]){
  for(let [a,b] of [[.016,2.252],[3.761,6.484]])window(x,a,b,0)
 }
 for(let x of [9.633,12.268,15.492,18.206])window(x,8.584,10.237,0,x===15.492?2:1,x===15.492?1.69:1.031)
 for(let i=0;i<18;i++)box(p,-(i+.5)*1.138,3.248,.062,1.126,.426,.129,trim,'cement')
 box(p,-15.577,3.28,.438,3.258,9.399,.88,brick,'redBlock')
 box(p,-15.577,7.69,.436,3.361,.341,1.024,trim,'cement')
 box(p,-15.577,3.248,.476,3.333,.431,1.005,trim,'cement')
 window(15.577,3.745,6.482,.877,3,2.13)
 box(p,-15.577,.911,.904,1.839,2.24,.122,0x583d32)
 for(let x of [-15.99,-15.164]){
  for(let y of [.363,1.421])box(p,x,y,.991,.688,.857,.039,0x1c232c,'glass')
  box(p,x+(x<-15.58?.303:-.303),.869,1.041,.038,.371,.093,iron)
 }
 // The light is a small wall pack over the meeting stiles.
 box(p,-15.577,2.706,.949,.267,.173,.169,0x483f37)
 box(p,-15.577,2.647,1.052,.195,.069,.059,0xeddcb9)
 luminaire(p,-15.577,2.641,1.066)
 box(p,-15.577,2.106,.922,2.019,.115,.136,0xa46d53,'redBlock')
 box(p,-15.577,-.149,1.006,1.917,.048,.218,trim,'cement')
 for(let x of [-16.426,-15.577,-14.728])box(p,x,.942,.982,.057,2.156,.069,0x754c38)
 for(let j=0;j<2;j++)box(p,-15.951,1.498+j*.147,1.003,.174,.1,.009,0xc6bfb4)
 for(let j=0;j<11;j++)box(p,-8.266-j*1.131,11.426,.067,1.12,.383,.134,trim,'cement')
}
