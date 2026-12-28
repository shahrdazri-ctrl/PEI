// Street View source: Red door at 164 Weymouth (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=qv_eLVwS3C2z354eQLXz9g&heading=39&pitch=-7&fov=57.22
// Closed porch and the returned eave between the shingled gables.
function weymouthRedDoor(q,x,sill,height,c){
 const g=group(x,sill,.019,0,q),cream=0xe9e6d8
 box(g,0,height/2,.022,1.102,height+.19,.116,cream)
 box(g,0,height/2,.106,.928,height,.071,c,'wood')
 for(let s of [-1,1]){
  box(g,s*.216,.313,.158,.364,.531,.032,0x622325)
  box(g,s*.216,.313,.178,.296,.457,.027,c)
 }
 const a=height-.889
 box(g,0,.718+a*.5,.148,.741,a+.076,.051,0x531f25)
 part(g,plane,0,.718+a*.5,.181,.661,a,1,0x553332,'glass')
 for(let s of [-1,1])box(g,.114*s,.718+a*.5,.19,.017,a,.025,0x714137)
 box(g,0,.694+a*.73,.194,.676,.021,.016,0x744b32)
 for(let y of [.81,.937])post(g,.386,y,.213,.037,.117,0x99754c).rotation.x=pi/2
}
{
 const p=group(167.19,1.2,205.652,-pi/2,euston)
 const trim=0xeceadf,grey=0x9daec3,roofing=0x413f43
 // The triple sash sits well behind the porch drip. A shallow hip
 // covers the joint to the narrower, steeper shingled gable.
 const upper=group(.37,0,-1.663,0,p)
 for(let x of [-.689,0,.689])weymouthSash(upper,x,10.163,.698,1.476)
 hip(group(.445,0,-1.531,0,p),3.936,4.706,11.291,2.394,roofing)
 box(upper,0,11.11,.138,3.592,.158,.424,trim)
 const w=4.829
 box(p,.89,1.826,-.841,w,6.581,1.683,0x4c5360,'cement')
 recordParcel(p,.89,-.845,w,1.682,false,2)
 box(p,.89,6.512,-.832,w,2.841,1.664,grey,'side')
 for(let [x,u] of [[-1.478,.127],[3.246,.132],[-.661,.404]])box(p,x,6.536,.041,u,2.774,.126,trim)
 for(let [y,t,d,c] of [[5.128,.122,.098,trim],[7.862,.142,.183,trim],[7.967,.062,.233,trim],[8.084,.105,.251,roofing]])
  box(p,.886,y,.038,w+.16,t,d,c)
 face(p,[[-1.69,8.132,.169],[3.464,8.132,.169],[3.468,9.07,-1.691],[-1.617,9.07,-1.691]],roofing,'roof')
 for(let x of [-1.681,3.431]){
  face(p,[[x,8.128,.151],[x,8.128,-1.694],[x,9.068,-1.694]],grey,'side')
  beam(p,[x,8.119,.137],[x,9.063,-1.712],.064,trim)
 }
 post(p,3.108,6.48,.167,.047,2.824,trim)
 post(p,-1.332,10.103,-1.395,.057,1.972,trim)
 beam(p,[-1.332,9.127,-1.395],[-1.598,8.058,.151],.051,trim)
 weymouthRedDoor(p,0,5.142,1.621,0x802731)
 for(let x of [1.026,1.815,2.603])weymouthSash(p,x,6.361,.799,1.59,'sheer')
 decal(p,-.668,5.806,.116,.381,.223,'164','#eee9d8','#322e2b')
 box(p,-.678,6.217,.151,.333,.503,.098,0x474438)
 for(let j=0;j<4;j++){
  let y=5.125-.187*j,z=.238+j*.298
  box(p,0,y-.104,z,1.445,.202,.316,0x706056,'wood')
  box(p,0,y-.016,z,1.499,.057,.324,j?0x786354:0xcac2ae,'wood')
 }
 for(let s of [-1,1]){
  const x=.719*s
  for(let j=0;j<6;j++)post(p,x,5.428-j*.118,.322+.184*j,.017,.728,iron)
  beam(p,[x,5.8,.315],[x,5.217,1.261],.026,iron)
  beam(p,[x,5.805,.102],[x,5.805,.315],.026,iron)
 }
 for(let [x,y,z,c] of [[-.56,5.16,.309,0xcb6a1e],[-.876,4.406,1.301,0x9a2540]]){
  post(p,x,y+.169,z,.167,.339,0x504844)
  post(p,x,y+.343,z,.207,.072,0x62534a)
  for(let j=0;j<17;j++){
   const a=j*2.399,b=.046+.009*j
   post(p,x+b*Math.cos(a),y+.532-b,z+b*Math.sin(a),.046,.139,c)
  }
 }
}
