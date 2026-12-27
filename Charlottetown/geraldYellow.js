// Street View source: Yellow Gerald (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=ORERuFKQow34tTs8bVLo6g&heading=155&pitch=0&fov=100
// Ochre house with bracketed eaves, two window boxes and a small
// window-mounted air conditioner. The landing opens to the side.
{
 const butter=0xeac286,soffit=0xdbd6cd,blue=0x536172
 const q=frontage(p,100.582,5.849,5.612,10.349,4.735,3.047,butter,false,0x606062,.731)
 function trimmed(x,y,b,h,boxBelow){
  pane(q,x,y,.055,b,h,1,soffit)
  for(let s of [-1,1])box(q,x+s*(b*.5+.057),y,.141,.118,h+.203,.087,soffit,'wood')
  box(q,x,y+h*.5+.104,.139,b+.253,.126,.159,0xd0cdc5)
  box(q,x,y+h*.5+.199,.155,b+.496,.062,.205,white)
  box(q,x,y+h*.5-.262,.156,b,.411,.021,0xbebeb8)
  if(boxBelow){
   box(q,x,y-h*.5-.202,.157,1.041,.214,.406,blue,'wood')
   for(let j of [-1,1])box(q,x+j*.352,y-h*.5-.321,.178,.088,.277,.151,0x3d3936).rotation.x=-.619
  }
 }
 for(let x of [.021,1.694])trimmed(x,2.162,.733,1.538,true)
 for(let x of [-.738,.686])trimmed(x,5.002,.723,1.452,false)
 box(q,.731,4.668,.316,.473,.446,.487,0x918d87)
 for(let j=-4;j<5;j++)box(q,.728,4.669+.039*j,.563,.396,.021,.041,0x595c5a)
 gableVent(q,0,6.671,.379,soffit)
 for(let s of [1,-1]){
  for(let j=1;j<7;j++){
   let x=j*.426*s,y=7.637-j*.46
   box(q,x,y,.196,.071,.314,.384,soffit)
   beam(q,[x,y-.324,.082],[x,y-.08,.31],.047,0xbfb6a8)
  }
  drain(q,s*2.841,4.776)
  const end=group(s*2.82,0,-5.161,s*pi/2,q)
  if(s===1)pane(end,-.755,4.196,.137,.373,.53)
  pane(end,-1.146*s,2.806,.116,.812,1.466)
  if(s<0)shutterPair(end,-1.148*s,2.807,.184,.871,1.483,blue)
  const dorm=group(-2.512*s,0,.014,0,end)
  box(dorm,0,4.776,-.997,3.04,2.658,1.978,butter,'side')
  box(dorm,0,6.277,-.833,3.46,.154,2.112,0x565352,'roof').rotation.x=.174
  box(dorm,0,6.096,.194,3.482,.148,.144,white)
  pane(dorm,.086,5.451,.052,.519,1.023)
 }
 meterRail(group(-2.851,0,-.337,-pi/2,q),-.44,2.167,1,4.79)
 chimneypot(q,1.229,7.295,-4.091,.551,1.74)
 door(q,-1.829,.974,.082,0xeeeae2,true)
 box(q,-1.829,2.196,.217,.73,.892,.023,0xefece7)
 for(let j of [-1,1])box(q,-1.828+.121*j,2.694,.238,.028,.449,.026,white)
 box(q,-1.017,2.226,.158,.389,.18,.193,0x302b29)
 wallLantern(q,-2.48,2.913,.113)
 box(q,-1.822,3.266,.174,1.384,.105,.276,white)
 const a=group(-1.842,.109,.014,0,q)
 box(a,0,.419,.459,1.717,.803,1.006,0x9e8460,'wood')
 for(let j=0;j<19;j++)box(a,(j-9)*.088,.476,.963,.067,.659,.047,0x83745e,'wood')
 for(let j=-5;j<=5;j++)box(a,j*.154,1.227,.922,.042,.767,.044,0x5f503d,'wood')
 for(let y of [.938,1.649])box(a,0,y,.92,1.774,.076,.109,0x70604d,'wood')
 for(let j of [-1,1])box(a,j*.859,1.188,.932,.098,1.019,.097,0x60533e,'wood')
 steps(group(-.88,.082,.469,-pi/2,a),0,0,.759,.958,4,.261,null,0x937e5c)
 gardenFringe(p,[97.671,5.16],[101.028,5.259],.287,.421,316,[0x5c7324,0x6f8437,0x939941])
 for(let x of [97.849,101.459,104.572,105.84])plant(p,x,5.142,.629,.63,0x446627)
 const tail=group(0,0,-10.279,0,q)
 walls(tail,6.247,6.445,3.812,butter,.497)
 gable(tail,6.247,6.444,3.81,1.782,butter,0x565353)
 for(let s of [-1,1]){
  let b=group(s*3.148,0,-3.186,s*pi/2,tail)
  for(let u of [-1,1]){
   pane(b,1.056*u,2.332,.091,.954,1.257)
   shutterPair(b,1.056*u,2.334,.142,.963,1.279,blue)
  }
 }
 serviceLine(p,[109.034,7.14,-2.955],[103.315,5.331,6.121],.381,.012)
 serviceLine(p,[109.034,7.089,-2.952],[103.36,5.113,6.131],.302,.023)
 serviceLine(p,[109.034,7.251,-2.954],[102.02,5.402,5.784],.445,.014)
 // Rear drive shared with the red-roof house. The level change is visible
 // in the edge of its brick foundation.
 const height=(x,z)=>.116+.469*T.MathUtils.smoothstep(z,4.061,15.086)
 gardenSurface(p,87.944,97.669,4.223,26.571,(x,z)=>[height(x,z),0,T.MathUtils.smoothstep(-x,-95.327,-93.644),.196],.338)
 pathSlope(p,91.587,4.067,91.914,22.376,6.442,height,'washed',0xc3ada3,14)
 for(let x of [90.152,93.419])park(group(0,.578,0,0,p),x,18.647,3.119,x>92?0x37383b:0x202226,x>92?0:1)
 for(let i=0;i<10;i++){
  let x=range(94.821,97.668),z=range(5.089,13.921)
  onSite(p,x,z,(u,v)=>sprigColumn(u,v,.41+height(x,z),1.144,1.134,pick([0x576b27,0x737a27,0x5c5c1e])))
 }
 gardenFringe(p,[95.133,4.743],[97.184,4.751],.422,.523,421,[0x6a8527,0x627630,0x969545],height)
 privacyPanels(p,87.484,22.205,.034,11.015,1.978,0x9d9786)
 plant(p,89.987,25.248,5.374,12.554,0x304729)
 plant(p,94.855,23.571,3.741,10.246,0x425825)
}
