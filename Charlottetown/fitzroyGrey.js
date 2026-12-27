// Street View source: Fitzroy • grey fourplex (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=Er0tpWBgXwnqLdFV87N7JQ&heading=137&pitch=0&fov=100
// Two rows of divided sash windows and a split-level stair between
// them. The side panels, inner panels and centre use three siding widths.
{
 const p=euston,q=group(48.417,0,137.055,pi,p),save=seed
 seed=78301
 const w=15.66,d=12.67,h=4.629,blue=0x68717c,slate=0x39414c,porcelain=0xebece6
 box(q,0,.113,-d*.5,w,.226,d,0x888789,'cement')
 box(q,0,(h+.219)*.5,-d*.5,w,h-.218,d,slate,'tin')
 box(q,0,2.396,.029,5.684,4.418,.104,blue,'side')
 hip(group(0,0,.31,0,q),w+.517,d+.638,h,1.961,0x87888e)
 box(q,0,h-.114,.382,w+.941,.137,.428,0xc4c4bf)
 chimneypot(q,-.264,6.645,-3.184,.309,1.721,0x835647)
 for(let x of [-1.167,1.072])post(q,x,6.124,-4.288,.043,.921,iron)
 for(let i of [-1,1]){
  drain(q,i*7.711,h)
  box(q,i*4.443,2.367,.054,3.236,4.213,.082,blue,'tin')
  for(let y of [1.033,3.668]){
   const a=group(i*4.444,y,.113,0,q)
   for(let j of [-1,1])pane(a,j*1.232,0,.038,.543,1.166,1,porcelain)
   box(a,0,0,.092,1.867,1.326,.153,porcelain)
   box(a,0,0,.184,1.653,1.18,.058,0x4b585f,'glass')
   drape(a,0,0,1.642,1.179,.123,y<2?0xbebbb7:i<0?0x909487:0xac9986,y<2?.274:.184)
   if(y<2)for(let j=-6;j<=6;j++)box(a,j*.114,0,.224,.065,1.166,.025,j%2?0x939393:0xa5a7aa)
  }
  const cheek=group(i*w*.5,0,0,i*pi*.5,q)
  for(let x of [3.39,8.954]){
   for(let y of [1.061,3.593])pane(cheek,i*x,y,.067,1.069,1.082,2)
   if(x<4)heatPump(cheek,i*2.348,3.779,.121)
  }
  for(let j of [0,1])container(q,i*(1.72+j*.741),.769,i>0?0x282e39:0x374839)
 }
 pane(q,0,3.988,.116,1.953,.736,3)
 box(q,0,1.863,.124,2.079,2.265,.171,porcelain)
 for(let i of [-1,0,1]){
  let x=i*.688
  box(q,x,1.899,.219,i===0?.697:.417,1.996,.054,0x273037,'glass')
  if(i)box(q,x,1.34,.251,.411,.031,.025,porcelain)
  else beam(q,[x+.26,1.622,.346],[x+.26,2.286,.346],.027,0xbab6ac)
 }
 decal(q,0,3.171,.174,.481,.176,'188','#56616c','#13191c')
 lightFixture(q,1.224,1.817,.113)
 box(q,0,.424,.712,2.379,.848,1.017,0x949088,'cement')
 steps(q,0,1.164,.867,2.334,4,.301,0x5f6465)
 const lawn=(x,z)=>.089+.199*softstep(128.947,137.037,z)*softstep(56.981,54.119,x)*softstep(39.783,41.039,x)
 gardenSurface(p,39.764,56.813,128.899,137.102,(x,z)=>[lawn(x,z),.073+.04*Math.cos(x*1.988+z),0,0])
 pathSlope(p,48.404,134.754,49.511,128.882,1.054,lawn,'cement',0xc6bda9,6)
 // Tied bags at either side of the stairs, visible in the summer views.
 for(let [x,z] of [[2.884,1.048],[-2.681,1.135],[-3.045,.949]]){
  const a=group(x,.247,z,range(-.4,.4),q)
  for(let j=0;j<6;j++){
   const s=group(0,0,0,j*pi/3,a)
   box(s,0,.227,.109,.366,.365,.32,pick([0x376593,0x476898,0x446094])).rotation.x=range(-.51,.077)
   box(s,0,.434,.091,.166,.216,.119,0x4e7293).rotation.x=-.429
  }
  post(a,0,.516,0,.084,.079,0xd2d7d3)
 }
 const binGroup=group(0,.201,0,0,q)
 for(let s of [-1,1])container(binGroup,s*1.211,.648,0x343b44)
 patch(p,58.427,140.001,3.55,22.427,0x676362,'road',.038)
 for(let x of [57.05,57.752])container(p,x,139.522,0x264977)
 for(let z of [131.423,135.154,141.99])pavedPath(p,[[56.78,z],[57.24,z+.312],[57.847,z+.276],[58.139,z+.517],[58.631,z+.618],[59.194,z+.437]],.023,0x343331,'plain',.047)
 // The paired windows on the back are wider than the ones on either
 // side. The white surround continues down both sides of the glass door.
 const back=group(48.417,0,137.055+d,0,p)
 box(back,0,2.365,.023,15.615,4.392,.095,0xa19d92,'side')
 box(back,0,4.557,.378,16.526,.156,.379,porcelain)
 for(let k of [-1,1]){
  drain(back,k*7.737,h)
  for(let u of [2.887,6.306])for(let y of [.985,3.561]){
   const a=group(k*u,y,.105,0,back)
   box(a,0,0,.063,2.014,1.322,.123,porcelain)
   for(let j of [-1,1])for(let s of [-1,1]){
    box(a,j*.459,s*.293,.137,.855,.525,.053,0x414445,'glass')
    if(y<2)box(a,j*.459,s*.293+.214,.166,.857,.042,.026,0x737574)
   }
   box(a,0,-.677,.124,2.067,.075,.176,porcelain)
  }
 }
 box(back,0,3.978,.116,1.991,.795,.134,porcelain)
 for(let k of [-1,0,1])box(back,k*.608,3.989,.197,.48,.594,.052,0x44484c,'glass')
 box(back,0,1.923,.133,1.943,2.356,.209,porcelain)
 box(back,0,1.922,.262,1.593,2.146,.109,0x232524)
 box(back,.062,1.892,.33,1.136,2.106,.058,0xe8e7e0)
 for(let k of [-1,1]){
  box(back,.065,1.887+.481*k,.369,.837,.884,.062,0x303536,'glass')
  box(back,k*.915,1.952,.303,.143,2.303,.187,porcelain)
 }
 box(back,-.505,1.957,.447,.381,.089,.136,0xb8a990)
 box(back,-.254,2.126,.41,.228,.102,.051,white)
 lightFixture(back,-1.444,2.336,.221)
 steps(back,0,.409,.835,2.062,4,.264,0x4d4743)
 box(back,0,.421,.219,2.064,.841,.448,0x908c81,'cement')
 trailBike(back,-1.359,1.413,1.312,0x903e44,.162,-.108)
 const shed=group(40.596,0,157.132,0,p)
 house(shed,2.274,2.962,2.422,.891,0xe7e7de,false,0x706d62,.221)
 box(shed,0,1.338,.079,1.202,1.938,.097,0x934b48,'wood')
 box(shed,0,1.222,.144,.851,1.434,.054,0xeae7e0)
 post(shed,.313,1.403,.199,.047,.061,iron).rotation.x=pi*.5
 seed=save
}
