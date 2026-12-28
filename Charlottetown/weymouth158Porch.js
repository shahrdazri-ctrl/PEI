// Street View source: 158 Weymouth Street (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=w6boS6XZhi4bjk7k9bBu8A&heading=35&pitch=6&fov=88.63
// Screened entrance looking across Weymouth. The door is offset toward
// the bay, with a double-width light to the left and a narrow right one.
{
 const q=group(166.597,1.2,226.354,-pi/2,euston)
 const trim=0xf0ede3,blue=0x1e3b63,rail=0x968677,brick=0x87352a
 recordParcel(q,-.36,-.746,3.384,1.491,false,2)
 box(q,-.36,5.041,-.71,3.394,.16,1.558,trim)
 for(let [y,w,h,d,c] of [[7.669,3.772,.125,1.926,trim],[7.763,4.036,.089,2.047,trim],[7.83,4.081,.061,2.043,0x666466]]){
  box(q,-.36,y,-.592,w,h,d,c)
 }
 for(let [x,w,h,a] of [[-.36,3.35,0,0],[-2.023,1.476,-.73,-pi/2],[1.303,1.491,-.73,pi/2]]){
  const g=group(x,0,h,a,q)
  for(let [u,width] of a===0?[[-1.239,1.443],[.85,.687]]:[[0,w-.147]]){
   box(g,u,5.468,0,width,.694,.083,blue)
   for(let j=.074;j<width;j+=.106)box(g,u-width/2+j,5.476,.052,.047,.683,.044,0x18365a)
   box(g,u,5.834,.038,width,.087,.115,trim)
   part(g,plane,u,6.693,.033,width,1.636,1,0x3e3c35,'glass')
   for(let y of [5.9,6.687,7.498])box(g,u,y,.076,width,.048,.048,brick)
   for(let s of [-1,1])box(g,u+s*(width/2-.017),6.691,.076,.042,1.603,.043,brick)
   if(width>.8)box(g,u,6.69,.076,.033,1.594,.038,brick)
  }
  box(g,0,7.571,.025,w,.128,.135,trim)
  for(let y of [4.516,4.94])box(g,0,y,0,w,.073,.099,trim)
  for(let j=-w/2;j<w/2;j+=.127)box(g,j,4.73,0,.039,.427,.057,0x5976a0)
  for(let y of [4.606,4.729,4.853])box(g,0,y,-.03,w,.039,.04,0x425a7f)
 }
 for(let x of [-2.003,1.268]){
  box(q,x,6.015,.043,.202,3.161,.192,trim)
  box(q,x,7.436,.043,.253,.117,.236,trim)
 }
 box(q,0,6.27,.028,1.074,2.315,.134,trim)
 box(q,0,6.175,.111,.922,2.05,.052,0xe2e3de,'wood')
 box(q,0,6.497,.142,.696,1.112,.016,0x797268)
 part(q,plane,0,6.495,.154,.664,1.084,1,0x584e41,'glass')
 for(let k of [-1,1]){
  box(q,k*.113,6.495,.163,.019,1.091,.018,trim)
  box(q,0,6.495+k*.181,.163,.665,.023,.021,trim)
  box(q,k*.189,5.538,.148,.32,.622,.028,0xd4d7d3)
  box(q,k*.191,5.538,.164,.265,.575,.012,0xe2e3de)
 }
 for(let y of [6.001,6.173])post(q,-.386,y,.191,.047,.082,iron).rotation.x=pi/2
 box(q,-.702,5.801,.135,.31,.207,.132,0x252b30)
 box(q,-.702,5.868,.206,.191,.044,.024,0x6d6963)
 decal(q,1.264,6.675,.144,.189,.125,'158','#efeadf','#603732')
 post(q,1.411,6.188,.072,.041,2.681,trim)
 beam(q,[1.411,7.51,.072],[1.608,7.719,.297],.042,trim)
 for(let i=0;i<5;i++){
  const y=5.128-.179*i,z=.176+i*.278
  box(q,0,y-.112,z,1.262,.216,.282,0x8c7868,'wood')
  for(let j of [-1,1])box(q,0,y-.013,z+j*.069,1.326,.041,.135,0xada193,'wood')
 }
 for(let s of [-1,1]){
  const x=s*.624
  for(let [z,y] of [[.137,5.128],[.426,5.11],[1.307,4.448]])box(q,x,y+.418,z,.085,.876,.093,rail,'wood')
  for(let h of [.156,.78]){
   beam(q,[x,5.128+h,.107],[x,5.128+h,.433],.049,rail)
   beam(q,[x,5.128+h,.418],[x,4.422+h,1.406],.052,rail)
  }
 }
}
