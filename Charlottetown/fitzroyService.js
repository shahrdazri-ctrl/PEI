// Street View source: Fitzroy • meters below the service mast (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=fu_tZQHcU5OhViY7VJsBnA&heading=146&pitch=6&fov=87.02
// Four round covers, three boxes below. The conduit at the left of
// the bank continues past the upper sashes and curls towards the road.
{
 const socket=group(.057,2.507,.063,0,q)
 box(socket,0,0,.057,.934,.288,.177,0x4b5257)
 for(let j=0;j<4;j++){
  const x=-.332+.223*j
  box(socket,x,0,.129,.213,.211,.117,0x60696d)
  for(let [r,tint,z] of [[.104,0x272e31,.19],[.092,0x969ca1,.209],[.074,j?0xced3d3:0x717775,.223]]){
   post(socket,x,0,z,r,.031,tint).rotation.x=pi*.5
  }
  box(socket,x,.022,.24,.066,.016,.008,0x404749)
  if(!j)continue
  box(socket,x,-.486,.069,.192,.395,.148,0x444b51)
  box(socket,x,-.474,.149,.177,.349,.02,0x61666a)
  post(socket,x,-.198,.088,.029,.196,0x3a4043)
  post(socket,x,-1.129,.072,.024,.957,0x62696d)
 }
 for(let [u,y] of [[-2.928,2.012],[.657,2.547]]){
  box(q,u,y,.133,.218,.234,.181,0xa8ae9f)
  box(q,u,y,.236,.179,.199,.041,0xb8bcb0)
  post(q,u+.06,y-.148,.119,.021,.118,ink)
 }
 const pipe=group(-.398,0,.138,0,q)
 post(pipe,0,4.213,0,.041,3.268,0xa3acae)
 for(let j=1;j<=7;j++){
  const pt=i=>[.257-.257*Math.cos(i*pi/14),5.839+.257*Math.sin(i*pi/14),.001]
  beam(pipe,pt(j-1),pt(j),.044,edge)
 }
 for(let s of [1,-1]){
  const loop=t=>[.41+.137*Math.cos(t*tau/16),5.931+.236*Math.sin(t*tau/16),.093+.026*s]
  for(let i=0;i<16;i++)beam(pipe,loop(i),loop(i+1),.012,0x2b292b)
  const lead=t=>[.957+.107*Math.cos(t*tau/16),2.171+.383*Math.sin(t*tau/16),.081+s*.016]
  for(let i=0;i<16;i++)beam(pipe,lead(i),lead(i+1),.008,0x525558)
 }
 for(let y of [3.672,5.019,5.741])box(pipe,0,y,-.014,.147,.031,.104,0x4c4e4d)
 // Terminate the drops on the surveyed light pole in the Fitzroy
 // road frame. The same pole is visible from Weymouth.
 const pt=q.worldToLocal(fitzroy.localToWorld(v(205.785,0,7.871)))
 // A pale sleeve, with two small tags, wraps the weathered post.
 const marker=group(205.785,0,7.871,pi,fitzroy)
 post(marker,1e-3,1.328,0,.144,.607,0xaab1b2)
 for(let [y,w,h] of [[.782,.106,.238],[2.062,.151,.071],[2.431,.169,.066]]){
  box(marker,0,y,.144,w,h,.013,0xced0c7)
  box(marker,.012,y+.004,.153,w*.56,.009,.006,0x5b5853)
 }
 for(let i=0;i<3;i++){
  serviceLine(q,[.047,6.026,.214],[pt.x-.017,7.391+.068*i,pt.z],.548+i*.078,.015)
  serviceLine(q,[-.371,4.313-.028*i,.118],[pt.x+.041,6.571+.038*i,pt.z],.46+.028*i,.009)
 }
 serviceLine(q,[-8.198,4.232,.082],[.083,4.314,.112],.26,.009)
}
