// Street View source: Brick beside the wood and stone above the fence (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=ioEcLOhlShb86gQw48_P3Q&heading=339.73&pitch=0.88&fov=25.5
// The brick between the cabin doorway and the nearer corner of
// the college is visible through both banks of openings. The belt
// comes around the corner above the fence and meets the wood.
{
 const old=seed
 seed=253782
 const p=group(0,1.2,0,0,euston)
 const x=253.782,lo=335.68,hi=346.917
 const base=2.47,cap=2.925,faceTone=0x945443
 const q=group(x,0,lo,-pi/2,p),wide=hi-lo
 // Behind the roof the wall receives light through the seven
 // openings. The hemisphere and short-range bake alone leave it
 // nearly as bright as the exposed brick. Taper the extra shade at
 // the ends of the shingled roof, keeping the brick bond continuous.
 function sheltered(z,h){
  return softstep(336.974,337.438,z)*(1-softstep(344.93,345.408,z))*(1-softstep(3.29,3.691,h))
 }
 function wall(rows,y,h){
  const g=new T.BoxGeometry(1,1,1,68,rows,1),a=g.attributes.position
  const stain=g.userData.stain=new Float32Array(a.count*3).fill(1)
  for(let i=0;i<a.count;i++){
   if(a.getZ(i)<.49)continue
   const z=lo+wide*(.5+a.getX(i))
   const value=1-.824*sheltered(z,y+h*a.getY(i))
   stain.fill(value,3*i,3*i+3)
  }
  part(q,g,wide/2,y,-.146,wide,h,.292,faceTone,'faceBrick')
 }
 wall(12,(base-.148)/2,base+.148)
 wall(7,(cap+3.91)/2,3.91-cap)
 recordParcel(q,wide/2,-.146,wide,.292)
 const joints=[lo,337.055,338.398,339.785,341.173,342.563,343.959,345.35,hi+.049]
 for(let j=1;j<joints.length;j++){
  const u=joints[j-1]-lo,b=joints[j]-lo,t=b-u
  const c=pick([0xb8a588,0xb7a88e,0xbdaa8c,0xc0af98])
  const shade=1-.717*sheltered(lo+u+t/2,cap)
  const tone=c=>new T.Color(c).multiplyScalar(shade).getHex()
  box(q,u+t/2,(base+cap)/2-.023,-.119,t-.008,cap-base-.046,.349,tone(c),'cement')
  box(q,u+t/2,cap-.025,-.12,t-.008,.064,.343,tone(0xc9b79c),'cement').rotation.x=.127
  box(q,u+t/2,base+.004,.047,t-.009,.013,.021,tone(0x8f7e69))
  box(q,u+.002,(base+cap)/2,-.107,.014,cap-base,.309,tone(0x897660),'cement')
 }
 // The first section of the return ends under the projecting
 // stone pier. Keep its joint separate from the corner block.
 const right=254.969,dx=right-x-.292
 box(p,right-dx/2,(base-.148)/2,hi-.146,dx,base+.148,.292,0x9f614e,'faceBrick')
 box(p,right-dx/2,(cap+3.91)/2,hi-.146,dx,3.91-cap,.292,0x9f614e,'faceBrick')
 recordParcel(p,right-dx/2,hi-.146,dx,.292)
 box(p,right-dx/2,(cap+base)/2-.023,hi-.122,dx-.006,cap-base-.046,.352,vocationalStone(0xbfad94),'cement')
 box(p,right-dx/2,cap-.025,hi-.12,dx-.006,.063,.342,vocationalStone(0xc5b398),'cement').rotation.x=.123
 box(p,(x-.053+right)/2,base+.003,hi+.052,right-x+.047,.012,.014,0x867461)
 // The lower lip of the sash is clear of the conduit. Its white
 // end turns upward toward a pair of angled fittings at the corner.
 const wire=0xa69f92
 beam(p,[253.742,3.778,lo],[253.742,3.778,346.812],.0125,wire)
 for(let j=0;j<10;j++){
  const z=lo+.386+j*1.141
  box(p,253.755,3.78,z,.059,.064,.031,0x837668)
  post(p,253.746,3.779,z,.018,.041,0xc3b5a3).rotation.x=pi/2
 }
 seed=old
}
