// Street View source: Two angled fittings and the loose wire (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=ioEcLOhlShb86gQw48_P3Q&heading=343.88&pitch=4.44&fov=25.5
// Two pale tips beside the first Grafton corner. Compare the
// dark upper housing seen edge-on with the one below the branch.
// Their exact function and the origin of the draped line are unclear.
{
 const p=group(0,1.2,0,0,euston)
 const pale=0xe5ded0,iron=0x604c3c,chalk=0xf4ecdd
 const run=(points,r,c)=>{
  for(let i=1;i<points.length;i++)beam(p,points[i-1],points[i],r,c)
 }
 box(p,253.758,4.018,346.846,.057,.133,.106,pale)
 box(p,253.723,4.018,346.846,.016,.125,.098,0xbda98b)
 for(const h of [3.975,4.06]){
  for(const z of [346.822,346.873])
   post(p,253.712,h,z,.005,.009,iron).rotation.z=pi/2
 }
 box(p,253.761,4.328,346.828,.047,.108,.093,iron)
 run([[253.742,3.778,346.806],[253.741,3.79,346.828],
  [253.74,3.817,346.841],[253.74,3.953,346.845]],.0126,0xa69f92)
 run([[253.75,4.08,346.843],[253.747,4.109,346.828],
  [253.744,4.286,346.816]],.0096,0x836e54)
 // The white circular ends have different axes. Separate their
 // flange, narrow stem, hood, inset face and two fasteners.
 function fitting(start,heel,tip,body){
  const origin=v(...heel),end=v(...tip),axis=end.clone().sub(origin)
  const length=axis.length(),q=group(...heel,0,p)
  q.quaternion.setFromUnitVectors(v(0,1,0),axis.normalize())
  beam(p,start,heel,.0136,body)
  const ring=(r0,r1,a,b,tone)=>{
   const g=new T.CylinderGeometry(r1,r0,b-a,20)
   part(q,g,0,(a+b)/2,0,1,1,1,tone)
  }
  ring(.022,.026,-.008,.014,body)
  ring(.023,.042,.014,length-.01,body)
  ring(.045,.045,length-.012,length-.002,pale)
  ring(.037,.037,length-.002,length,0xafa792)
  ring(.033,.031,length,length+.004,0xfff9e6)
  for(const j of [-1,1])post(q,.041*j,length,0,.0028,.005,iron)
 }
 fitting([253.732,4.023,346.844],[253.713,4.012,346.823],[253.661,3.99,346.802],chalk)
 fitting([253.746,4.312,346.827],[253.723,4.349,346.792],[253.668,4.345,346.782],iron)
 beam(p,[253.71,4.352,346.79],[253.7,4.386,346.777],.012,pale)
 // A thin loose run loops below the feed and turns over the
 // brick. Only the length visible next to the box is traced.
 run([[253.714,4.319,346.796],[253.693,4.248,346.698],
  [253.692,4.182,346.588],[253.704,4.142,346.613],
  [253.736,4.098,346.784],[253.725,4.013,346.82]],.0055,0xb0986c)
 run([[253.719,3.978,346.809],[253.695,3.921,346.814],
  [253.697,3.853,346.874],[253.713,3.748,346.956],
  [253.76,3.67,346.961],[253.797,3.654,346.956],
  [253.918,3.68,346.958],[254.151,3.731,346.948]],.005,0xa78f68)
}
