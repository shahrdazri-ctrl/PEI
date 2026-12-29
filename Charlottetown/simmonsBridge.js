// Street View source: Lamp and coping of the lower entrance (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=FhUciymOJuDeyF9zhVIFGw&heading=323.26&pitch=-3.6&fov=25.5
// Horizontal form boards on the outer wall and vertical grain on
// the east jamb. The opening is deeper than the narrow cap.
{
 const old=seed
 seed=321326
 const p=group(0,1.2,0,0,euston)
 const left=239.792,right=243.524,far=253.754,wall=321.329
 const c=0xb9a794,stone=0xc5b6a4,iron=0x443c36
 const slat=0x8a7866
 function section(a,b,lo,hi,z,tone){
  const w=b-a,x=(a+b)*.5
  box(p,x,(lo+hi)*.5,(z+319.869)*.5,w,hi-lo,z-319.869,tone,'cement')
  if(hi-lo>2){
   // Keep the outer face solid, leaving the upper surface free
   // for the turn and the walk behind the parapet.
   recordParcel(p,x,z-.061,w,.122)
   const start=Math.max(a,239.43)
   if(b>start)recordParcel(p,(start+b)/2,(320.5+z)*.5,b-start,z-320.5)
  }
 }
 section(234.294,left,-.472,3.232,321.202,stone)
 section(left,right,2.061,3.218,wall,0xb6a38e)
 section(right,far,-.48,3.218,wall,0xb4a38d)
 box(p,left-.183,1.37,321.257,.366,3.719,.138,0xbeaf9e,'cement')
 recordParcel(p,left-.183,321.257,.366,.138)
 box(p,(left+right)/2,2.066,320.531,right-left,.015,1.592,0x8e7d6c,'cement')
 for(const x of [left+.002,right-.002]){
  box(p,x,.944,320.949,.003,2.224,.744,0x968674,'cement')
  for(let i=0;i<6;i++){
   box(p,x,.944,320.691+i*.114,.006,2.223,.007,0x706359)
  }
 }
 for(const [a,b,z] of [[234.325,left-.369,321.203],[left,right,wall+.002],[right,far,wall+.002]]){
  const h=a===left?2.061:a===right?1.951:1.166
  const pitch=a===234.325?.158:.134
  for(let y=3.195;y>h;y-=pitch){
   box(p,(a+b)/2,y,z,b-a,.007,.004,y>2.54?0x948373:0xa29480,'cement')
   box(p,(a+b)/2,y-.009,z+.001,b-a,.008,.004,stone,'cement')
  }
  if(a===234.325)for(const y of [1.439,2.041,2.655]){
   box(p,(a+b)/2,y,z+.003,b-a,.016,.005,slat,'cement')
  }
  if(a>=right)for(let x=a+.037;x<b;x+=.137){
   box(p,x,.823,z,.009,2.309,.004,0x907f6e,'cement')
   box(p,x-.009,.823,z+.001,.008,2.309,.004,0xbba996,'cement')
  }
  for(let j=0;j<(b-a)*22;j++){
   const u=range(a+.069,b-.069),y=range(h,3.173)
   const w=range(.003,.013)
   face(p,[[u-w,y,z+.004],[u+w,y+.51*w,z+.004],[u+w*.61,y-w,z+.004]],
    pick([0x8c7b6c,0x897662,0xb7a28f,0xdfcbb0]))
  }
 }
 // Dark horizontal vent. The lower two blades have separate pale edges.
 {
  const u=236.245,y=2.683,z=321.222
  box(p,u,y,z,.577,.435,.028,0x41372c)
  for(let d of [-1,1]){
   box(p,u+.286*d,y,z+.016,.019,.448,.031,0x867864)
   box(p,u,y+.214*d,z+.016,.585,.019,.031,slat)
  }
  for(let i=0;i<5;i++){
   const h=y+.157-.079*i
   const leaf=box(p,u,h,z+.023,.551,.019,.056,0x625547)
   leaf.rotation.x=.426
   box(p,u,h-.011,z+.05,.551,.008,.009,i>2?0xa69177:0x908373)
  }
  box(p,u-.16,y-.151,z+.052,.032,.062,.007,0x988057)
 }
 // A second, much taller opening shows through the gap between
 // the sheds and the tree. The fence hides the foot of the grille.
 {
  const u=251.199,z=321.349,w=1.188,y=1.35
  box(p,u,y,z,w,1.38,.035,0x231f1e)
  for(const d of [-1,1]){
   box(p,u+.595*d,y,z+.027,.034,1.418,.054,slat)
   box(p,u,y+.687*d,z+.025,w,.024,.055,0x7f705f)
  }
  for(let i=0;i<13;i++){
   const h=1.896-.096*i
   const blade=box(p,u,h,z+.043,w-.045,.034,.079,0x524e4a)
   blade.rotation.x=.43
   box(p,u,h-.015,z+.077,w-.044,.009,.011,0x87817a)
  }
  // A rectangular fitting projects in front of the top right corner.
  box(p,251.4,2.237,321.457,.227,.406,.254,0x79786a)
  box(p,251.396,2.399,321.476,.375,.061,.348,0x6b7374)
  box(p,251.4,2.237,321.59,.191,.286,.043,0xb8b1a1)
  for(const s of [-1,1])box(p,251.4+s*.092,2.241,321.607,.019,.31,.046,slat)
 }
 // Scars along the line of the bank and pale trails concentrated at
 // the corner of the lintel. Each varies in width and follows its own
 // polyline. A dark rim under the vent remains just above the grass.
 function trace(z,a,tone,width,breaks=0){
  for(let j=1;j<a.length;j++){
   const [x,y]=a[j-1],[u,v]=a[j]
   const n=Math.ceil(Math.hypot(u-x,v-y)/.042)
   let l=width*.235,dx=(u-x)/n,dy=(v-y)/n
   const angle=Math.atan2(v-y,u-x),c=Math.sin(angle),s=-Math.cos(angle)
   const pt=(k,t)=>[x+dx*k+t*c,y+dy*k+t*s,z]
   for(let i=0;i<n;i++){
    const w=width*range(.26,1.29)
    if(r()>=breaks)face(p,[pt(i,l),pt(i,-l),pt(i+1,-w),pt(i+1,w)],tone,'cement')
    l=w
   }
  }
 }
 const dark=[[234.181,1.813],[234.355,1.752],[234.693,1.728],[235.153,1.626],
  [235.493,1.545],[235.924,1.409],[236.231,1.301],[236.734,1.122]]
 trace(321.21,dark,0xe0d4be,.131,.026)
 trace(321.214,dark,0x665242,.086,.128)
 trace(321.217,[[234.708,1.767],[235.161,1.658]],0x48362a,.051,.05)
 trace(321.216,[[236.128,1.353],[236.758,1.12]],0x311e16,.079,.06)
 trace(321.213,[[236.79,1.034],[237.195,.837],[237.701,.556],[238.287,.184]],0xa69281,.056,.17)
 trace(321.215,[[238.202,.203],[238.33,.166]],0x5c4939,.039)
 const scars=[
  [[239.564,3.21],[239.671,2.998],[239.577,2.75],[239.645,2.463],[239.638,2.149]],
  [[239.983,3.213],[239.939,2.861],[239.981,2.568],[239.936,2.364],[239.958,2.065]],
  [[240.235,3.208],[240.259,2.957],[240.32,2.714],[240.284,2.471],[240.215,2.065]],
  [[240.182,3.135],[240.336,2.892],[240.719,2.969],[241.112,3.066]],
  [[240.599,2.213],[240.468,2.388],[240.501,2.671],[240.858,2.914],[241.075,3.045]],
  [[240.134,2.124],[240.262,2.297],[240.567,2.29],[240.668,2.14]]
 ]
 for(let i=0;i<scars.length;i++){
  const z=wall+.01+i*.0006
  trace(z,scars[i],0xd5caba,i===1?.049:.021,.114)
  trace(z+.00024,scars[i],0xe6e0d6,i===1?.026:.009,.171)
 }
 for(let i=0;i<186;i++){
  const x=239.763+range(-.365,.284),y=range(.018,3.193)
  if(x>left&&y<2.085)continue
  const w=range(.002,.017)
  face(p,[[x-w,y,321.337],[x,y+range(.005,.093),321.337],[x+w,y,321.337]],
   pick([0x927f6e,0x94877b,0xc8c2bf,0xe0d5c6]))
 }
 // Grey wall light, with a pale circular sensor immediately above it.
 const sensor=post(p,241.646,2.702,321.412,.068,.078,0x6f6960)
 sensor.rotation.x=pi/2
 post(p,241.646,2.702,321.459,.047,.019,0xd4dbd4).rotation.x=pi/2
 box(p,241.627,2.584,321.399,.152,.107,.132,0x635d56)
 box(p,241.627,2.569,321.464,.126,.069,.019,0xf0e3c1,'lamp')
 box(p,241.627,2.53,321.424,.141,.021,.119,0xbfb4a6)
 luminaire(p,241.627,2.573,321.475)
 // Jointed cap and the narrow open slot below the high solid panels.
 for(const [a,b,z] of [[234.318,239.768,321.181],[239.823,243.551,321.274],
  [243.576,247.571,321.259],[247.596,251.427,321.256],[251.455,far,321.251]]){
  const x=.5*(a+b),w=b-a
  box(p,x,3.27,z-.147,w+.027,.121,.489,0xcac7b9,'cement')
  box(p,x,3.312,z+.088,w+.015,.028,.054,0xd9d9d0)
  for(let n of (a<235?[234.683,235.944,237.14,238.301,239.532]:a<241?[240.127,241.331,242.597,243.335]:
   [a+.253,x,b-.262])){
   box(p,n,3.467,z-.105,.065,.354,.081,iron)
   box(p,n,3.335,z-.105,.141,.022,.154,0x5c5244)
  }
  box(p,x,3.899,z-.006,w,.568,.157,0xa18e78,'cement')
  box(p,x,4.18,z-.006,w,.016,.178,0xbbab97,'cement')
  box(p,x,3.622,z+.071,w,.017,.025,0x766853)
  for(let i=0;i<3;i++)box(p,x,3.749+.135*i,z+.075,w,.009,.014,0x907f6c,'cement')
 }
 seed=old
}
