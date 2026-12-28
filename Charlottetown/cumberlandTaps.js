// Street View source: Cumberland service spools (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=bdHOEZwXVsThYoHAbVvStw&heading=256&pitch=40&fov=32.73
// The three spools sit east of the pole, on the side opposite the
// transformer. One short loop returns from each tap to a bushing.
{
 const wire=0x26282c,rust=0x834f39
 box(p,304.308,8.341,53.527,.041,.86,.057,rust)
 for(const [i,t] of canRack.entries()){
  const [x,y,z]=t
  beam(p,postAt(y),[x-.062,y,z],.023,clamp)
  for(let s of [-1,1]){
   box(p,x-.034,y+.073*s,z,.122,.019,.033,rust)
   post(p,x,y+.031*s,z,.052,.027,insul)
  }
  post(p,x,y,z,.024,.163,tin)
  post(p,x,y,z,.036,.105,insul)
  const cap=[304.003,9.014-i*.167,53.076]
  const loop=[304.373,y+.046,53.123]
  serviceLine(p,t,loop,.086,.009,wire)
  serviceLine(p,loop,cap,.091,.008,wire)
  beam(p,[303.925,cap[1],53.144],cap,.038,tin)
  beam(p,cap,[304.034,cap[1],53.033],.028,insul)
 }
 const lower=[304.362,7.652,53.486]
 beam(p,postAt(lower[1]),lower,.021,clamp)
 serviceLine(p,canRack[2],lower,.346,.01,wire)
 serviceLine(p,canRack[0],lower,.07,.01,porcelain)
 const outer=[304.195,5.976,52.936]
 const near=[304.121,6.034,53.398]
 beam(p,postAt(6.036),near,.032,clamp)
 for(let t of [canJoin,outer]){
  beam(p,near,t,.017,wire)
  const b=group(...t,0,p)
  box(b,0,-.016,0,.078,.061,.214,wire)
  for(let step of [-1,1]){
   post(b,0,0,step*.078,.043,.033,insul).rotation.x=pi/2
   beam(b,[0,-.031,step*.068],[0,-.082,step*.083],.009,clamp)
  }
 }
 for(let i=0;i<5;i++){
  let o=part(p,new T.TorusGeometry(.119+i*.005,.005,4,27),
   304.125+i*.012,5.922+i*.017,53.213-i*.01,1,1,1,wire)
  o.rotation.y=1.123+i*.242
  o.rotation.x=.316*Math.sin(2*i)
 }
 serviceLine(p,[304.113,6.338,53.354],canJoin,.044,.005,wire)
 beam(p,postAt(6.338),[304.113,6.338,53.354],.013,tin)
}
