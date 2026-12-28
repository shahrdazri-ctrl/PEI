// Street View source: Vice President’s Office at 281 Kent (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=d5RVZ5ILx9rAiNPJSFc4sA&heading=315&pitch=6&fov=86.65
// The first two pairs of lights return on the east wall. The west
// entrance and gallery sit outside that masonry rectangle.
{
 const p=group(233.936,1.2,231.08,.01,euston),w=10.418,d=10.915
 const brick=0xa66353,sill=0xd3be9e,sand=0xb78062,clad=0xbdb6a9
 box(p,0,1.728,-d/2,w-.071,5.891,d-.067,0x85695b,'cement')
 box(p,0,7.989,-d/2,w,6.826,d,brick,'redBlock')
 box(p,0,4.782,-d/2,w+.058,.256,d+.061,0x8a4637,'redBlock')
 box(p,0,11.246,-d/2,w+.153,.207,d+.155,sand,'redBlock')
 const east=group(w/2,0,-d/2,pi/2,p)
 for(let x of [0,-w]){
  face(east,[[-d/2,11.357,x],[d/2,11.357,x],[0,16.559,x]],brick,'redBlock')
  for(let s of [-1,1]){
   const q=group(s*d/4,13.947,x+(x?-.184:.184),0,east)
   q.rotation.z=-s*.762
   box(q,0,0,0,7.981,.235,.434,white)
  }
 }
 for(let s of [-1,1]){
  box(p,0,13.908,-d*.5+s*2.827,w+.753,.194,8.012,0x89837b,'roof').rotation.x=s*.757
  box(p,0,11.243,-d*.5+s*5.761,w+.696,.158,.141,white)
  box(p,s*5.108,8.043,.057,.186,6.852,.192,0x915344,'redBlock')
  post(p,s*4.902,7.73,.072,.047,7.158,0x643e2f)
 }
 box(p,0,16.619,-5.447,w+.815,.129,.159,stone)
 for(let x of [-2.819,2.552])chimneypot(p,x,x<0?17.53:17.695,-5.365,.593,2.619,0xa8634c)
 function lights(q,x,a,b,width,n=2){
  const u=group(x,a,0,0,q),h=b-a
  box(u,0,h*.5,.079,width+.136,h+.061,.113,0x4c342d)
  for(let j=0;j<n;j++){
   const g=group(width*((j+.5)/n-.5),0,.094,0,u)
   kentLight(g,0,0,h,width/n-.028,1,2,0x282728)
   for(let i=0;i<4;i++)box(g,0,h*(.755+i*.048),.113,width/n-.176,.021,.022,0xb4aea0)
  }
  box(u,0,-.062,.113,width+.217,.132,.293,sill,'cement')
  const at=t=>[width*t*.531,h+.163*(1-t*t)]
  for(let j=0;j<13;j++){
   const [x1,y1]=at(j*2/13-1),[x2,y2]=at((j+1)*2/13-1)
   const mid=group((x1+x2)/2,(y1+y2)/2,.172,0,u)
   mid.rotation.z=Math.atan2(y2-y1,x2-x1)
   box(mid,0,.04,0,Math.hypot(x2-x1,y2-y1)-.004,.206,.152,j===6?0xf7edd9:0xe4d2b8)
   box(mid,0,.249,-.063,Math.hypot(x2-x1,y2-y1)-.005,.181,.139,sand,'redBlock')
  }
 }
 for(let x of [-3.064,2.474]){
  lights(p,x,5.39,7.323,1.727)
  lights(p,x,8.977,10.606,1.673)
 }
 lights(east,.032,12.603,14.014,1.01,1)
 lights(east,2.266,5.21,7.4,1.416)
 kentLight(east,-.709,6.224,7.01,.72,1,2)
 for(let h of [5.796,6.04])box(east,-.595,h,.149,.216,.186,.23,stone)
 const dormer=group(-.582,0,-.509,0,p)
 box(dormer,0,12.739,-1.136,2.836,1.681,2.347,clad,'cedar')
 for(let x of [-.953,0,.953])kentLight(dormer,x,12.129,13.439,.879,2,3)
 box(dormer,0,13.716,-1.113,3.352,.191,2.907,0x746d65,'roof').rotation.x=-.065
 box(dormer,0,13.606,.362,3.413,.12,.119,white)
 // Wrapped sun porch with two chamfered front lights and five side lights.
 const porch=group(226.57,1.2,231.723,.009,euston)
 const wall=(x,z,angle,width,n)=>{
  const q=group(x,0,z,angle,porch)
  box(q,0,1.733,-.067,width,5.845,.136,0x9e9285,'cement')
  box(q,0,6.312,-.083,width,3.289,.156,clad,'side')
  for(let s of [-1,1])box(q,s*(width/2-.058),6.341,.029,.122,3.352,.119,white)
  for(let y of [4.734,5.487,7.857,7.969,8.118])box(q,0,y,.046,width+.084,.111,.161,y===7.969?sill:white)
  if(n)for(let j=0;j<n;j++)kentLight(q,width*((j+.5)/n-.5),5.579,7.29,(width-.203)/n-.058,1,2)
 }
 box(porch,1.859,3.271,-3.577,.929,8.955,5.908,clad,"side")
 wall(0,0,0,1.368,0)
 for(let s of [-1,1]){
  wall(s*1.053,-.322,s*.705,.994,1)
  wall(s*1.429,-3.674,s*pi/2,6.087,5)
 }
 box(porch,0,8.076,-3.662,3.169,.119,6.243,0x80786d,'roof')
 box(porch,0,8.093,-.283,1.623,.12,.724,0x80786d,'roof')
 for(let s of [-1,1])face(porch,[[s*.754,8.161,.034],[s*1.599,8.161,-.596],[s*.754,8.161,-.596]],0x80786d,'roof')
 recordParcel(porch,0,-3.675,2.886,6.073)
 box(porch,0,5.978,.05,1.17,2.196,.121,white)
 box(porch,0,5.987,.12,.956,2.089,.067,0x231f21)
 kentLight(porch,0,5.959,6.919,.657,1,1)
 part(porch,plane,0,6.426,.201,.562,.822,1,0x21191b,'glass')
 box(porch,.384,5.829,.179,.113,.186,.081,stone)
 decal(porch,0,7.111,.116,.299,.144,'281','#e8e3d5','#292022')
 post(porch,0,7.625,.163,.044,.222,iron)
 post(porch,0,7.51,.176,.139,.083,iron)
 post(porch,0,7.427,.176,.081,.091,0xffe9c2,'lamp')
 kentStoop(porch,0,.109,1.444,4.939,4.006,5,.242,0x756752)
 for(let x of [-5.319,-5.004,-4.867])post(p,x,7.587,.138,.043,6.552,0x5f4034)
 box(p,-5.136,6.072,.147,.328,.528,.269,0x827c72)
 post(p,-5.136,6.115,.316,.128,.109,stone).rotation.x=pi/2
 // The attic escape is visible over the porch from the west drive.
 const escape=group(-w/2,0,-d/2,-pi/2,p),steel=0x382f2d
 box(escape,.834,12.67,.198,.91,2.195,.13,white)
 box(escape,.834,12.664,.285,.794,2.096,.073,0x684638)
 for(let [x,y,z] of [[.887,11.601,1.091],[-2.741,8.354,1.091]]){
  box(escape,x,y,z,1.421,.114,2.143,steel)
  for(let j=-4;j<=4;j++)post(escape,x+j*.166,y+.474,2.119,.021,.966,steel)
  beam(escape,[x-.712,y+.973,2.119],[x+.712,y+.973,2.119],.039,steel)
  for(let s of [-1,1])beam(escape,[x+.648*s,y-.03,1.983],[x+.648*s,y-1.701,.031],.053,steel)
 }
 for(let i=0;i<17;i++){
  const x=.449-i*.178,y=11.423-i*.184
  box(escape,x,y,1.588,.201,.057,1.051,steel)
  for(let z of [1.09,2.08])post(escape,x,y+.438,z,.017,.961,steel)
 }
 for(let z of [1.09,2.08])for(let y of [-.083,.948])beam(escape,[.622,11.626+y,z],[-2.594,8.329+y,z],.044,steel)
}
