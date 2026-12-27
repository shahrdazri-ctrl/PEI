// Street View source: Weymouth • yellow barrel roof (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=AmgRchtqZ5VCTk6T0TWsxA&heading=227&pitch=4&fov=100
// Cream enclosed vestibule. The roof wraps over a shallow three-sided
// box with narrow side glazing, a black door and nine small panes.
{
 const p=weymouth
 const q=group(-171.958,0,-10.745,0,p),trim=0xf0efe7
 box(q,0,1.793,.684,2.034,2.639,1.426,0xe5d2a2,'side')
 archCanopy(q,0,3.119,.003,2.372,1.499,1.02,trim,0x706557)
 for(let s of [-1,1]){
  const side=group(s*1.017,0,.722,s*pi*.5,q)
  duplexWindow(side,0,1.922,.002,.827,1.476,[1],4)
  box(q,s*1.006,1.867,1.413,.116,2.537,.141,trim)
 }
 box(q,0,1.733,1.428,1.121,2.262,.117,trim)
 box(q,0,1.731,1.496,.964,2.119,.063,0x1f2027)
 box(q,0,2.059,1.54,.72,1.101,.037,trim)
 box(q,0,2.059,1.571,.64,1.012,.039,0x394047,'glass')
 for(let s of [-1,1]){
  box(q,s*.104,2.058,1.599,.032,1.035,.028,trim)
  box(q,0,2.058+s*.168,1.599,.655,.026,.028,trim)
  box(q,s*.216,1.087,1.534,.323,.678,.022,0x262525)
 }
 post(q,-.406,1.468,1.561,.039,.068,0x858583).rotation.x=pi*.5
 box(q,0,2.856,1.499,1.259,.069,.197,trim)
 box(q,0,.335,.728,2.108,.673,1.397,0xb4a393,'cement')
 for(let i=0;i<3;i++)box(q,0,.328-i*.066,1.601+i*.282,1.307,.657-i*.132,.297,0xbeafa0,'cement')
 pathSlope(q,0,2.297,0,5.825,.974,(u,z)=>.131+.267*(1-softstep(.048,5.121,z)),'cement',0xb8a898,7)
}
