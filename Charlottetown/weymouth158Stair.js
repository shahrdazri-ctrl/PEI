// Street View source: Outside staircase behind 158 (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=arLgB-lEIj_48bjO5ibleA&heading=287&pitch=2&fov=42.72
// The stair descends away from Kent. The lower
// treads behind the sapling and the back wall are partly screened.
{
 const q=group(177.89,1.2,229.618,0,euston),trim=0xe9e7dc,wood=0xb6a286
 box(q,1.121,6.293,-2.584,2.244,2.985,5.186,0x335787,'cedar')
 box(q,1.109,2.188,-2.582,2.191,5.284,5.144,0x858ca1,'cement')
 marineSash(q,.942,6.994,.683,1.331)
 const g=group(0,0,2.825,pi/2,q)
 marineSash(g,1.657,6.726,.798,1.949)
 box(g,4.555,9.091,.036,.944,2.341,.119,trim)
 box(g,4.549,9.207,.103,.768,1.874,.065,0x413934)
 marineSash(g,6.057,9.341,1.294,1.941,2)
 for(let x of [0,2.208])box(q,x,6.414,.064,.125,3.011,.126,trim)
 for(let y of [5.183,7.804]){
  box(q,1.141,y,.055,2.451,.147,.154,trim)
  box(q,2.267,y,-2.597,.167,.157,5.328,trim)
 }
 box(q,1.339,7.945,-2.598,2.735,.161,5.497,0x91836a,'wood')
 box(q,3.334,7.606,-.669,1.417,.174,2.058,wood,'wood')
 for(let z of [.273,-1.599]){
  beam(q,[2.246,6.071,z],[3.87,7.528,z],.087,trim)
  box(q,3.11,7.466,z,1.841,.164,.131,trim)
 }
 function fence(x,z,u,v,h){
  const n=Math.ceil(Math.hypot(u-x,v-z)/.152)
  for(let j=0;j<=n;j++){
   const w=j===0||j===n?.089:.041
   box(q,x+(u-x)*j/n,h+.592,z+(v-z)*j/n,w,1.194,w,wood,'wood')
  }
  for(let y of [h+.125,h+1.176])beam(q,[x,y,z],[u,y,v],.048,wood)
 }
 fence(.02,.077,2.669,.077,8.044)
 box(q,2.821,7.816,-.641,.371,.225,1.489,wood,'wood')
 fence(2.669,-1.631,2.669,-5.19,8.044)
 fence(2.678,.315,3.967,.315,7.583)
 fence(3.967,.315,3.967,-1.646,7.583)
 for(let j=0;j<18;j++){
  const z=-1.75-j*.208,y=7.501-.181*j
  box(q,3.366,y,z,1.138,.049,.246,wood,'wood')
  for(let x of [2.819,3.914])box(q,x,y+.463,z,.044,1.042,.051,wood)
 }
 for(let x of [2.819,3.914])for(let h of [-.129,.932])beam(q,[x,7.687+h,-1.558],[x,4.316+h,-5.442],.072,wood)
 recordParcel(q,3.362,-3.525,1.224,3.845,false,2)
 // Top and bottom newels tie into the landing and ground.
 for(let x of [2.819,3.914]){
  box(q,x,8.126,-1.646,.104,1.282,.106,wood,'wood')
  box(q,x,4.628,-5.303,.104,1.534,.103,wood,'wood')
 }
 // Low back entry facing the dark vehicle and timber fence.
 const back=group(1.165,0,-5.179,pi,q)
 box(back,0,6.105,.059,.892,2.101,.141,0x3b4144)
 box(back,0,6.467,.142,.586,.959,.023,0x727271,'glass')
 box(back,0,7.649,.463,2.637,.169,1.223,trim)
 box(back,0,4.991,.776,2.571,.197,1.622,wood)
 fence(.042,-6.715,2.349,-6.715,5.029)
 recordParcel(back,0,.817,2.53,1.617,false,2)
}
