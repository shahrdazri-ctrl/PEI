// Street View source: Grey shingles at 317 Kent (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=g0WZlDWuHw2jodmGtx2vNQ&heading=308&pitch=3&fov=63.43
// The tall grey section at 317 and the shed above the six panel door.
// Euston heights here are relative to the Montgomery Hall datum.
// The verge hides the top few centimetres of the attic wall.
{
 const p=group(0,1.2,0,0,euston),ash=0xdedcd5,trim=0xf4f1e6,tile=0x898466
 const x=404.822,z=233.683,w=8.18,d=10.534
 box(p,x,-.957,z-d/2,w+.021,.476,d,0xb18567,'cement')
 box(p,x,1.776,z-d/2,w,5.016,d,ash,'cedar')
 for(let [f,s] of [[z,1],[z-d,-1]]){
  face(p,[[x-s*w/2,4.266,f],[x+s*w/2,4.266,f],[x,6.64,f]],ash,'cedar')
  for(let a of [-1,1]){
   box(p,x+a*4.045,1.783,f+s*.011,.123,5.048,.073,trim)
   const rake=group(x+a*2.277,5.324,f+s*.409,0,p)
   rake.rotation.z=-a*.548
   box(rake,0,0,0,5.387,.195,.102,trim)
   box(rake,0,-.081,-s*.196,5.318,.047,.453,0xe6e0ce,'sheet')
  }
 }
 for(let a of [-1,1]){
  const q=group(x+a*2.271,5.418,z-d/2,0,p)
  q.rotation.z=-a*.548
  box(q,0,0,0,5.33,.068,d+.818,tile,'roof')
  box(p,x+a*4.493,3.939,z-d/2,.141,.207,d+.878,trim)
  box(p,x+a*4.561,3.997,z-d/2,.07,.054,d+.927,trim)
  box(p,x+a*4.302,3.877,z-d/2,.485,.057,d+.81,0xcac8bd,'sheet')
  for(let k=0;k<13;k++)box(p,x+a*4.487,3.939,z+.21-k*.913,.198,.136,.024,0xd5d2c6)
 }
 box(p,x,6.813,z-d/2,.187,.073,d+.806,0x67634d)
 box(p,403.026,6.298,223.353,.528,2.161,.412,0xac5840,'redBlock')
 box(p,403.026,7.385,223.353,.587,.092,.466,0x996351,'brick')
 box(p,403.026,7.436,223.353,.371,.033,.268,0x4a3931)
 const vent=group(401.924,5.004,227.833,0,p)
 vent.rotation.z=.548
 box(vent,0,0,0,.326,.071,.328,iron)
 box(vent,0,.065,0,.359,.061,.356,0x969485)
 // The upper pair has almost black frames. Each shade has its own
 // drop, including the white curtains drawn at the sides of the shed.
 function sash(q,x,y,w,h,count,dark,shades,curtain=false){
  const mid=y+h/2,pane=(w-.182-(count-1)*.068)/count
  box(q,x,mid,.042,w,h,.082,trim)
  box(q,x,mid,.087,w-.147,h-.154,.027,dark?0x353336:0xeceae3)
  for(let j=0;j<count;j++){
   const u=x+(j-(count-1)*.5)*(pane+.068),shade=shades[j]
   box(q,u,mid,.108,pane,h-.228,.022,curtain?0x222126:0x46433e)
   if(shade<.95){
    const bottom=y+.112
    box(q,u,bottom+.207*h,.121,pane-.019,.414*h,.015,curtain?0x746959:dark?0x625e55:0x908c84)
    if(!dark&&!curtain)for(let k=0;k<12;k++)box(q,u,bottom+.051*k,.131,pane-.024,.007,.013,0x686660)
   }
   if(y>5)for(let k=-1;k<=1;k++)box(q,u+.128*k,mid+.153,.131,.016,.316,.014,0xa79670)
   if(shade){
    const l=(h-.247)*shade,top=y+h-.116
    box(q,u,top-.5*l,.124,pane-.017,l,.015,dark?0xaa9e88:shade>.95?0xa99771:0xdedace)
    for(let i=.044;i<l;i+=.041)box(q,u,top-i,.136,pane-.023,.008,.008,dark?0x625949:shade>.95?0x71624a:0x938c7d)
   }
   if(curtain)for(let s of [-1,1]){
    const f=group(u+s*(pane/2-.076),mid+.21,.136,0,q)
    f.rotation.z=s*.099
    for(let k=-2;k<=2;k++)box(f,k*.026,0,.007*(k%2),.031,h-.71,.013,k%2?0xcec3a9:trim)
   }
   part(q,plane,u,mid,.152,pane,h-.228,1,shade?0x969187:0x596577,'displayGlass')
   if(w<1.36||count>1)box(q,u,mid+.02,.165,pane+.028,.053,.043,dark?0x423d38:trim)
  }
  box(q,x,y+.017,.092,w+.021,.046,.183,trim)
 }
 const front=group(0,0,z,0,p)
 sash(front,403.965,2.714,1.621,1.548,2,true,[.879,.53])
 sash(front,407.476,2.709,.908,1.591,1,true,[.366],true)
 sash(front,404.858,5.103,.706,.911,1,true,[.118])
 for(let j=0;j<4;j++)box(front,404.86,6.162+j*.044,.059,.225-.022*j,.019,.054,0x746c62)
 sash(front,405.333,.046,1.676,1.608,1,false,[1])
 sash(front,407.548,.226,.993,1.464,1,false,[.51])
 const west=group(400.731,0,0,-pi/2,p)
 for(let [u,y,w,h] of [[229.694,2.727,.821,1.217],[228.295,2.727,.693,1.217],[225.03,3.087,.791,.85],[229.175,.271,1.03,1.422],[228.237,.333,.669,1.074]])
  sash(west,u,y,w,h,1,false,[.44])
 box(west,226.99,1.016,.079,.53,.747,.226,0x96948a)
 for(let y of [.801,1.301,1.691])box(west,226.85,y,.141,.527,.042,.037,0x69665d)
 const east=group(408.912,0,0,pi/2,p)
 box(east,-228.198,3.217,.052,1.037,1.471,.117,0x363831)
 for(let i=0;i<=3;i++)box(east,-228.709+i*.34,3.217,.137,.043,1.497,.061,trim)
 for(let i=0;i<=6;i++)box(east,-228.198,2.498+i*.24,.14,1.04,.032,.054,trim)
 box(east,-228.198,2.483,.158,1.155,.094,.314,0x9d9788)
 // The side extension returns behind the concrete landing.
 box(p,410.573,-.971,231.307,3.322,.468,4.747,0xb38368,'cement')
 box(p,410.573,.447,231.307,3.315,2.474,4.747,ash,'cedar')
 for(let Z of [233.684,228.938])face(p,[[408.903,1.676,Z],[412.231,1.676,Z],[408.903,2.521,Z]],ash,'cedar')
 const shed=group(410.641,2.196,231.411,0,p)
 shed.rotation.z=-.24
 box(shed,0,0,0,3.692,.113,5.162,0x78755c,'roof')
 box(shed,0,-.051,2.573,3.739,.184,.129,trim)
 box(p,412.404,1.699,231.42,.143,.218,5.21,trim)
 for(let x of [408.924,412.169])box(front,x,.424,.054,.125,2.581,.08,trim)
 sash(front,410.078,.236,1.047,1.444,1,false,[0],true)
 for(let i=0;i<8;i++)box(front,409.271,1.903+i*.049,.074,.331,.021,.077,0x928c7f)
 box(front,409.848,1.92,.115,.371,.124,.195,0xb4aea1)
 post(front,408.972,.523,.112,.05,2.524,trim)
 beam(front,[408.972,-.707,.112],[411.383,-1.042,.121],.053,trim)
}
