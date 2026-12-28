// Street View source: Gerald at Orlebar (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=Ay9kVEVD5lR7MmlPZiSo0Q&heading=211&pitch=3&fov=100
// The two shallow steps in the white wall before Orlebar. The high ribbon
// of windows sits over a dark brick foundation and wide basement sashes.
{
 const snow=0xedece9,shade=0xa0c8bf
 function split(x,z,w,d,h){
  let q=frontage(p,x,z,w,d,h,1.592,snow,true,0x74716b,1.185)
  box(q,0,.569,.055,w-.086,1.122,.126,0x9a604a,'redBlock')
  box(q,0,1.152,.096,w,.151,.171,snow)
  box(q,0,h-.178,.245,w+.323,.179,.619,snow)
  box(q,.003,h-.311,.217,w+.311,.089,.632,0xeae7db)
  for(let s of [-1,1])drain(q,s*(w/2-.091),h)
  for(let x of [-1.215,.724])pane(q,x,.617,.142,1.117,.596,2)
  return q
 }
 let wing=split(93.725,-8.388,6.281,8.947,4.048)
 let q=split(100.371,-7.403,7.142,10.931,4.188)
 for(let [t,x,w,n] of [[wing,-1.264,1.908,3],[wing,1.704,1.438,2],[q,-1.612,1.316,2],[q,1.305,1.734,3]]){
  pane(t,x,3.111,.141,w,1.582,n)
  drape(t,x,3.144,w-.023,1.416,.249,0xf0eddb,.237)
  shutterPair(t,x,3.15,.178,w+.117,1.543,shade)
 }
 let side=group(3.629,0,-5.928,pi*.5,q)
 door(side,1.445,.288,.128,0x90ada4)
 lightFixture(side,.821,2.206,.127)
 steps(side,1.444,.103,.245,1.366,2,.311,null)
 let roof=group(1.456,0,.992,0,side)
 gable(roof,1.824,1.024,2.734,.439,snow,0x736e64)
 for(let x of [-.722,.718])beam(roof,[x,2.121,-.92],[x,2.706,-.067],.042,white)
 pane(side,3.147,3.659,.123,1.318,1.119,2)
 borderPath(p,104.956,-14.843,104.897,-19.141,.84)
 // The gravel apron is now fitted to the bins and both wheel tracks
 // in orlebarGravel. The path branches just past the corner.
 chimneypot(q,-1.461,6.111,-5.447,.434,1.066)
 chimneypot(wing,.019,6.132,-4.693,.38,1.185)
 let tones=[0x606b2c,0x798040,0x807243,0x607133]
 for(let i=0;i<19;i++)plant(p,90.789+i*.857,-6.771+Math.cos(i*.41)*.351,range(.337,.962),range(.534,1.062),pick(tones))
 for(let x of [91.318,93.333,95.272,97.332,100.127,104.428])gardenFringe(p,[x,-6.246],[x+1.73,-5.989],.61,.881,147,tones)
}
// 88. Green-grey shutters and a short flight at the gable, then a long
// veranda and a pair of pink hydrangeas. The narrow sidewalk wraps around
// behind the stop sign.
{
 const c=0xded9d1,paint=0x464843,slate=0x696667
 const q=frontage(p,105.933,5.921,5.913,9.312,4.637,3.016,c,false,slate,.434)
 for(let [x,y,w,h] of [[-.871,2.419,1.049,1.498],[.214,5.128,.806,1.428]]){
  pane(q,x,y,.147,w,h)
  shutterPair(q,x,y,.187,w+.225,h,paint)
 }
 door(q,1.562,.571,.149,0xeae9df)
 pane(q,1.579,2.171,.277,.713,1.02)
 lightFixture(q,2.252,2.71,.177)
 box(q,2.293,2.075,.134,.413,.253,.126,0x504c45)
 steps(q,1.579,.177,.491,1.25,3,.368,null)
 beam(q,[2.132,.183,1.216],[2.132,.995,1.216],.021,iron)
 beam(q,[2.134,.571,.251],[2.134,1.427,.251],.021,iron)
 beam(q,[2.135,1.409,.251],[2.135,1.013,1.216],.023,iron)
 let side=group(-3.041,0,-4.557,-pi*.5,q)
 for(let x of [-2.363,1.555]){
  pane(side,x,2.495,.101,.816,1.366)
  shutterPair(side,x,2.495,.162,.982,1.405,paint)
 }
 chimneypot(q,-.856,7.917,-5.659,.517,1.242)
 const g=frontage(p,100.064,8.918,6.491,7.959,4.328,1.924,c,true,slate,.307)
 const dormer=group(.098,0,.064,0,g)
 walls(group(0,3.855,0,0,dormer),1.031,2.877,1.735,c,.044)
 gable(dormer,1.158,3.548,5.498,.628,c,slate)
 pane(dormer,.001,4.871,.134,.618,.997)
 porchRoof(g,.003,3.351,6.758,1.913,.718,slate)
 door(g,.779,.513,.127,white)
 pane(g,2.221,2.212,.141,.928,1.213,1,white,true)
 for(let x of [-2.97,-.734,1.686,3.082])box(g,x,1.817,1.734,.141,2.912,.149,white)
 box(g,0,.286,.811,6.068,.49,1.669,0x968574,'wood')
 apartmentRail(g,.021,.535,1.607,6.11,0,0xa7a08b)
 for(let x of [-2.116,-1.127])redGardenSeat(g,x,.653,.134,0x415272)
 apronLot(p,90.431,96.829,4.528,24.834,0x96918e,'lot',.027)
 privacyPanels(p,90.487,16.712,-pi*.5,9.502,1.731,0x8c816d)
 for(let x of [97.261,99.4]){
  hydrangea(p,x,6.127,1.716,1.281,0x43602b,[0xcc8189,0xf1c2b8,0xd091a3,0xe6949e,0xd6757b])
 }
 clippedHedge(p,109.413,6.46,109.366,14.708,.871,.393,0x527128)
 plant(p,94.924,22.816,5.697,14.33,0x4b6526)
 plant(p,97.197,24.563,4.329,11.817,0x436123)
}
