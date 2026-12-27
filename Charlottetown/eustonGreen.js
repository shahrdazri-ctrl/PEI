// Street View source: Green twin gables (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=rHwp7XwJvp014D59oX9iZQ&heading=150&pitch=8&fov=100
// The paired green gables face Euston. The end gable, deck, thicket
// and gravel parking court are also visible from Hillsborough.
{
 const p=euston,q=group(-23.513,0,12.794,pi,p)
 const herb=0x606e54,cream=0xe9e1ce,ivory=0xf1eee8,slate=0x474542,bark=0x675141
 const w=16.362,d=9.046,h=7.916
 const east=group(-w*.5,0,-d*.5,-pi*.5,q),west=group(w*.5,0,-d*.5,pi*.5,q)
 const window=(a,x,y,width,height,n,z=.058)=>{
  pane(a,x,y,z,width,height,n,cream)
  box(a,x,y-height*.5-.068,z+.077,width+.231,.103,.179,cream)
  box(a,x,y+height*.5+.052,z+.079,width+.241,.143,.147,cream)
  for(let s of [-1,1])box(a,x+s*(width*.5+.062),y,z+.078,.14,height+.17,.157,cream)
  for(let j=1;j<n;j++)box(a,x-width*.5+j*width/n,y,z+.183,.135,height,.054,cream)
 }
 box(q,0,.548,-d*.5,w,1.122,d,0x725342,'redBlock')
 box(q,0,4.423,-d*.5,w,6.951,d,herb,'side')
 gable(east,d,w,h,4.156,herb,slate)
 for(let side of [east,west]){
  for(let s of [-1,1])beam(side,[0,12.12,.313],[s*4.681,7.778,.315],.143,cream)
  window(side,0,9.744,2.526,.964,2)
  for(let k of [-1,1])box(side,4.491*k,4.447,.055,.167,6.944,.141,cream)
  box(side,0,1.084,.037,d,.163,.186,cream)
  box(side,0,11.259,.065,.632,.499,.095,cream)
  for(let j=0;j<4;j++)box(side,0,11.12+j*.1,.127,.457,.027,.017,0x978c7f)
 }
 const endBay=group(-2.218,0,.916,0,east)
 walls(endBay,3.736,.97,4.546,herb,1.01)
 hip(endBay,3.748,1.091,4.622,.821,slate)
 window(endBay,-.014,3.026,2.968,2.156,3)
 window(east,-2.017,6.353,1.363,1.988,2)
 powerMeter(east,3.522,2.333,2.667)
 drain(east,4.417,8.101)
 for(let x of [-2.727,.534]){
  window(west,x,3.221,1.074,1.823,1)
  window(west,x,6.257,.846,1.644,1)
 }
 // Narrow return lights flank the six triplets. The third row is
 // inset under a projecting eave. Roof valleys meet the main pitch.
 for(let [y,l] of [[1.329,.15],[4.403,.158],[5.452,.169],[7.928,.212]]){
  box(q,0,y,.065,w+.118,l,.138,cream)
 }
 box(q,0,h-.009,.29,w+.736,.178,.104,cream)
 for(let s of [-1,1]){
  let x=s*5.338
  const bay=group(x,0,1.219,0,q)
  box(bay,0,.594,-.612,3.201,1.179,1.288,0x774e3c,'redBlock')
  box(bay,0,5.961,-.624,3.187,9.689,1.319,herb,'side')
  gable(bay,3.378,4.772,10.454,1.571,herb,slate)
  for(let j of [-1,1]){
   const verge=group(.886*j,11.218,.31,0,bay)
   verge.rotation.z=-j*.749
   box(verge,0,0,0,2.567,.283,.226,cream)
   box(verge,0,.136,.107,2.602,.071,.133,ivory)
   box(bay,j*1.503,5.809,.058,.18,9.303,.161,cream)
   const side=group(j*1.58,0,-.613,j*pi*.5,bay)
   for(let y of [3.111,6.739]){
    window(side,-.058,y,.647,y<4?2.069:1.817,1,.073)
   }
   box(bay,j*1.559,9.166,-1.953,.115,2.583,3.904,herb,'side')
   box(bay,j*1.566,10.396,-2.318,.139,.171,4.669,cream)
  }
  for(let [y,n] of [[1.499,.146],[4.535,.134],[5.693,.138],[7.893,.184],[9.043,.117]]){
   box(bay,0,y,.047,3.266,n,.196,cream)
   for(let j of [-1,1])box(bay,j*1.605,y,-.592,.115,n,1.39,cream)
  }
  for(let [y,h] of [[3.089,2.094],[6.751,1.949],[9.781,1.308]])window(bay,0,y,2.731,h,3,.085)
  window(q,s*2.778,3.147,1.517,2.186,2)
  window(q,s*1.966,6.728,1.021,1.927,1)
  box(q,s*8.131,4.417,.053,.176,6.938,.202,cream)
  drain(q,s*8.258,7.932)
 }
 const attic=group(-.037,0,-.892,0,q)
 box(attic,0,9.407,-1.613,2.396,2.202,3.246,cream,'side')
 box(attic,0,10.713,-1.603,2.718,.169,3.585,slate,'roof').rotation.x=.173
 box(attic,0,10.436,.075,2.749,.173,.339,cream)
 window(attic,0,9.516,2.01,1.438,2,.027)
 chimneypot(q,-6.116,12.281,-4.351,.786,1.607,0x925039)
 chimneypot(q,5.733,11.573,-4.82,.654,1.645,0x8d4c35)
 // Double transoms, narrow lights in the doors and separate house numbers.
 for(let s of [-1,1]){
  let f=group(s*.869,1.352,.037,0,q)
  box(f,0,1.416,0,1.214,2.996,.146,cream)
  box(f,0,2.657,.106,.913,.369,.095,0x3b3932,'glass')
  box(f,0,1.17,.133,1.049,2.354,.111,ivory)
  box(f,0,1.449,.233,.771,1.451,.068,0x39434a,'glass')
  for(let j=1;j<4;j++)box(f,0,.712+j*.372,.289,.785,.029,.031,ivory)
  for(let j of [-1,1]){
   box(f,j*.129,1.456,.288,.022,1.466,.028,ivory)
   box(f,j*.162,2.659,.157,.023,.391,.029,cream)
  }
  for(let j of [.221,.632])box(f,0,j,.194,.698,.047,.031,0xafa895)
  box(f,0,.427,.194,.68,.338,.019,0xe6e0d3)
  post(f,.444,.998,.258,.038,.069,0xc6a169)
  const n=s>0?'202':'204'
  for(let i=0;i<3;i++)decal(f,-s*.556,1.785-i*.168,.153,.102,.158,n[i],'#e4dcc9','#3d342e')
 }
 lightFixture(q,.034,3.807,.084)
 box(q,.03,2.863,.133,.372,.213,.188,0x979689)
 const stair=group(.372,0,.757,0,q)
 box(stair,0,.681,-.312,3.822,1.393,.921,0x817165,'wood')
 steps(stair,0,.101,1.373,3.817,7,.321,0x88786c,0x887565)
 for(let j of [-1,1]){
  let x=j*1.863
  box(stair,x,1.742,-.279,.091,1.044,.13,bark)
  box(stair,x,2.242,-.268,.142,.079,.883,bark)
  beam(stair,[x,2.269,.116],[x,.929,2.338],.064,0x726457)
  beam(stair,[x,1.338,.117],[x,.068,2.357],.103,0x695949)
  box(stair,x,.514,2.183,.117,1.057,.123,bark)
 }
 // Extension running across the back up to the timber deck on the east wall.
 const annex=group(1.119,0,-d-6.917,pi,q)
 walls(annex,14.128,6.981,6.217,herb,.917)
 box(annex,0,6.412,-3.394,14.718,.233,7.51,slate,'roof').rotation.x=.113
 box(annex,0,6.173,.154,14.791,.184,.299,cream)
 for(let y of [2.957,5.207])for(let x of [-5.296,-1.871,1.136,4.762])window(annex,x,y,.892,1.38,1)
 const a=group(7.012,0,-3.495,pi*.5,annex)
 window(a,-1.609,3.266,1.187,1.273,1,.081)
 window(a,-1.611,5.451,1.166,.824,1,.095)
 entryGlass(a,1.218,1.317,.089,0x6c3429)
 porchRoof(a,1.231,3.918,2.599,1.153,.456,slate)
 window(a,1.211,5.162,.971,1.175,1)
 const deck=group(-1.061,0,2.616,0,east)
 box(deck,-3.79,1.194,-.916,6.092,.253,1.761,bark,'wood')
 for(let j=0;j<44;j++)box(deck,-6.744+j*.138,.559,-.187,.126,1.048,.049,0x807360,'wood')
 plankGuard(deck,-3.73,1.318,-.079,6.036,0,0x6d4933)
 plankGuard(deck,-.686,1.32,-.986,1.892,pi*.5,0x65402c)
 box(a,1.161,1.177,1.89,3.817,.226,3.639,bark,'wood')
 steps(group(-.586,0,2.389,-pi*.5,a),0,0,1.311,1.652,7,.313,0x655443,0x83715d)
 for(let s of [-1,1]){
  apronLot(q,s>0?2.103:-8.089,s>0?8.231:-1.711,1.269,2.962,0x665438,'lot')
  for(let j=0;j<12;j++){
   plant(q,s*(2.367+.48*j),range(1.692,2.096),range(.436,.791),range(.468,1.036),pick([0x445a28,0x415625,0x58732e,0x7e7434]))
  }
 }
 for(let [x,z,w,h,c] of [[2.972,1.678,.927,2.017,0x506627],[6.272,2.418,.962,.898,0x747639],[-5.936,2.229,.961,.732,0x5a6a27],[-7.91,1.874,1.103,.986,0x5f7428]])plant(q,x,z,w,h,c)
 apronLot(p,-35.416,-31.761,8.833,28.514,0x8c796b,'road',.0191)
 for(let j=0;j<5;j++)plant(east,1.741-j*1.022,.639,.648,.726,0x526828)
 gardenFringe(east,[-3.9,.744],[3.295,.594],.812,.423,207,[0x517236,0x918736,0x6d5927])
 for(let [x,z,y] of [[-11.315,13.671,.833],[-10.701,13.596,.746],[-11.774,13.112,.532],[-10.71,13.323,.556]]){
  fountainGrass(p,x,z,y,.524,[0x7e8334,0x465b29,0x9e793e],73)
 }
 shade(q,.833,-3.268,21.218,15.78)
 shade(east,-4.876,1.123,9.897,4.645)
}
