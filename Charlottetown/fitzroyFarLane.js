// Street View source: Burgundy car at the end of the lane (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=mtQiKptAGa2ezlKZN68r3g&heading=148&pitch=0&fov=37.97
// Through the narrow gap by the fan, only the back of the burgundy car,
// two lengths of vertical fence board and a canopy of trees are visible.
{
 const taper=z=>-.043*Math.min(6,z)-.931*softstep(-12,-24,z)
 const width=z=>3.126+.096*softstep(3.146,-4.397,z)
 const edge=z=>-9.406+taper(z)
 const lane=(z,u)=>[edge(z)-u*width(z),.131,z]
 // The gravel drive widens behind the end of the building.
 for(let i=0;i<21;i++){
  const a=6.021-i*1.704,b=a-1.704
  face(q,[lane(a,0),lane(a,1),lane(b,1),lane(b,0)],0x8c8e91,'washed')
  for(let k of [.235,.754]){
   ribbon(q,edge(a)-k*width(a),a,edge(b)-k*width(b),b,.633,0x868486,'road',.136)
  }
 }
 face(q,[[-12.79,.072,6.111],[-9.46,.072,5.961],[-9.46,.141,5.746],[-12.781,.141,5.904]],0xa7a49e,'washed')
 gardenSurface(q,-9.796,-8.749,-10.871,.052,(x,z)=>{
  const rim=softstep(edge(z)-.017,edge(z)+.386,x)
  return [.119+rim*(.173+.5*softstep(-4.461,.004,z)),.432]
 },.159)
 apronLot(q,-13.448,-6.143,-33.067,-14.593,0x817e77,'washed',.13)
 const fence=privacyPanels(q,-13.625,-13.31,pi*.486,18.855,1.822,0x918e7e)
 const back=privacyPanels(q,-12.979,-32.165,.025,9.574,1.788,0x817c73)
 recordParcel(fence,9.431,0,18.855,.165,false,2)
 recordParcel(back,4.794,0,9.574,.17,false,2)
 for(let i=0;i<193;i++){
  const z=range(-19.17,5.726),x=edge(z)-range(.118,3.109)
  patch(q,x,z,range(.024,.066),range(.034,.094),pick([0x868379,0x7a6e5a,0xb0a8a0,0x59544b]),'plain',.138).rotateZ(.12*i)
 }
 gardenFringe(q,[-11.207,5.473],[-10.642,-8.087],.195,.03,342,[0x3d4b26,0x836c43,0x756d47],()=>.135)
 const sedan=park(q,-9.893,-29.36,pi+.017,0x58232e,0)
 sedan.position.y=.14
 sedan.userData.vehicle.subject='Burgundy car at the end of the lane'
 for(let [x,z,w,h] of [[-12.623,-33.462,4.166,12.256],[-9.198,-35.311,4.395,10.386],[-15.393,-23.062,3.117,9.875],[-5.782,-27.576,2.754,9.644]]){
  plant(q,x,z,w,h,0x304322)
  const u=q.localToWorld(v(x,0,z))
  mapleCrown(u.x,-u.z,w*1.24,h*.791,1.423,[0x314322,0x294020,0x32431e,0x425124])
 }
}
