// Street View source: Red doors at 226 and 228 (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=mYlpYOO16eRRF8cdkCzS8A&heading=157&pitch=2&fov=73.12
// Nos. 226 and 228 share a steep metal roof. The doors are at the
// outside corners. Four attic sashes are visible from the two lanes.
{
 const save=seed
 seed=226228
 const q=group(224.401,0,134.749,pi-.023,euston)
 const chalk=0xf7eee5,cream=0xf2dbcd,trim=0xecf0ec,mist=0xc7d0d1,berry=0x923837,dark=0x322a2c
 const a=4.948,d=8.561,w=a*2,h=6.339
 box(q,0,.382,-d*.5,w-.09,.862,d-.066,0x615b56,'cement')
 box(q,0,3.581,-d*.5,w,5.534,d,cream,'cedar')
 box(q,0,.914,-d*.5,w+.059,.227,d+.059,0xe4ccbc)
 box(q,0,1.024,.031,w+.075,.024,.065,0xdbbfb1)
 const end=[]
 for(let side of [-1,1]){
  const wing=group(a*side,0,0,side*pi/2,q)
  end.push(wing)
  const x=side*d*.5
  face(wing,[[x-d*.5,h-.022,.002],[x+d*.5,h-.022,.002],[x,10.968,.002]],cream,'cedar')
  for(let z of [0,-d])box(q,a*side,3.596,z,.118,5.632,.128,chalk)
 }
 shade(q,0,-d*.52,w+3.194,d+3.978)
 // A short, lower extension breaks the outline behind the east gable.
 // Its far end is lost behind the gable from the opposite driveway.
 const tail=group(-a+.081,0,-d+.165,-pi*.5,q)
 box(tail,-1.926,.381,-2.395,3.858,.804,4.678,0x685e55,'cement')
 box(tail,-1.926,3.457,-2.365,3.861,5.366,4.73,cream,'cedar')
 box(tail,-3.829,3.489,.007,.11,5.417,.136,chalk)
 box(tail,-1.937,6.084,.117,4.061,.136,.262,mist)
 box(tail,-1.932,6.171,.247,4.122,.114,.119,trim)
 for(let s of [-1,1]){
  const cap=group(-1.901,7.052,-2.411+s*1.288,0,tail)
  cap.rotation.x=s*Math.atan2(1.673,2.659)
  box(cap,0,0,0,4.199,.118,3.149,0x657582,'tin')
  box(cap,-2.059,-.087,0,.095,.179,3.158,chalk)
 }
 // INCLUDE fitzroyDoubleRoof
 // INCLUDE fitzroyDoubleWindows
 // INCLUDE fitzroyDoubleGarden
 seed=save
}
