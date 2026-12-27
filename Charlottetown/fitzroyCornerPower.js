// Street View source: Three meters at the corner (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=MyGhnbGPXUgig7nyU27Vlg&heading=124&pitch=4&fov=56.25
// The bank on the Fitzroy wall is fed from above. Three separate
// disconnects under it and a much smaller box to the left. The
// two wires do not land on the same hook.
{
 const mast=group(-1.837,0,.086,0,q)
 post(mast,-.257,4.679,-.03,.034,4.239,aluminium)
 for(let y of [2.776,4.139,5.989,6.714])post(mast,-.257,y,-.027,.04,.041,zinc)
 box(mast,0,2.385,.024,.622,.326,.117,iron)
 for(let i=-1;i<=1;i++){
  const dial=group(.193*i,2.393,.097,0,mast)
  box(dial,0,.005,-.025,.182,.296,.089,zinc)
  box(dial,0,.013,.007,.177,.267,.027,0x869199)
  for(let [r,d,z,c] of [[.084,.046,.034,iron],[.078,.046,.071,slate],[.069,.017,.096,0xc4c8af]]){
   part(dial,new T.CylinderGeometry(r,r,d,24),0,0,z,1,1,1,c,'glass').rotation.x=pi*.5
  }
  box(dial,0,.014,.111,.071,.023,.013,slate)
  box(dial,0,-.021,.11,.033,.008,.009,iron)
  for(let x of [-.031,0,.031])post(dial,x,-.041,.111,.007,.009,zinc).rotation.x=pi*.5
  const lower=group(.237*i,0,.041,0,mast)
  post(lower,0,1.524,0,.027,1.688,iron)
  post(lower,0,1.242,0,.031,1.127,zinc)
  box(lower,0,1.952,-.005,.208,.311,.159,slate)
  box(lower,0,1.952,.081,.177,.294,.031,zinc)
  box(lower,-.075,1.892,.101,.015,.063,.018,slate)
 }
 box(mast,-.529,2.383,.006,.143,.236,.139,slate)
 box(mast,-.547,2.383,.076,.138,.222,.033,zinc)
 box(mast,-.474,2.053,.009,.179,.207,.139,aluminium)
 box(mast,-.734,2.047,.01,.208,.167,.134,0x7d776c)
 // Slack loops at the weatherhead and low down beneath the mast.
 function cable(points,radius,colour){
  const path=new T.CatmullRomCurve3(points.map(a=>v(...a)))
  const n=points.length*3
  for(let j=0;j<n;j++)beam(mast,path.getPoint(j/n).toArray(),path.getPoint((j+1)/n).toArray(),radius,colour)
 }
 for(let j=0;j<2;j++)cable([[-.257,6.803,.006],[-.3,6.842,.071+j*.067],[-.425,6.385,.135+j*.064],[-.528,6.302,.191],[-.712,6.361,.241]],.012,coal)
 box(mast,-.976,5.891,-.005,.076,.113,.129,zinc)
 box(mast,-.984,5.949,.034,.196,.044,.067,iron)
 cable([[-.964,5.985,.041],[-1.168,5.923,.064],[-1.391,6.036,.177],[-1.532,6.024,.397],[-1.452,4.354,.497],[-1.347,2.741,.387],[-1.018,2.257,.311],[-.786,2.129,.265],[-.502,2.354,.106]],.009,coal)
 post(mast,-.973,4.033,-.006,.009,3.716,zinc)
 serviceLine(euston,[294.42,6.302,137.677],[302.045,7.345,132.224],.247,.012,coal)
 serviceLine(euston,[294.448,6.326,137.669],[302.054,7.392,132.232],.323,.009,iron)
 serviceLine(euston,[295.408,6.046,137.513],[302.045,6.598,132.229],.116,.008,coal)
}
