// Street View source: Hipped roof and cream porch (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=w2dzW5XH8DJ0ciGrWjytvg&heading=31&pitch=6&fov=86.08
// A shallow porch and a hipped roof with one open casement. The two
// driveways leave only a narrow strip of paving at the foot of the steps.
{
 const p=hillsborough,q=group(-44.411,0,13.937,pi,p)
 const w=9.023,d=10.46,creamWall=0xe6d8b8,ivory=0xf1ede1,shingle=0x484746
 const ink=0x221f24,soil=0x795646,pine=0xb98b68,concrete=0x987966
 const saved=seed
 seed=780252
 walls(q,w,d,7.207,creamWall,.672)
 hip(q,w,d,7.247,1.97,shingle)
 box(q,0,7.003,.077,9.081,.091,.185,ivory)
 const cap=group(.046,0,-1.047,0,q)
 box(cap,0,7.906,-1.032,2.052,1.29,2.179,creamWall,'side')
 hip(cap,2.161,2.116,8.727,.497,0x515053)
 pane(cap,.514,8.067,.107,.846,.639,1,ivory)
 box(cap,-.445,8.067,.107,.94,.802,.085,ivory)
 box(cap,-.465,8.061,.157,.82,.686,.051,ink)
 const frame=group(-.051,0,.161,.791,cap)
 pane(frame,-.371,8.087,.06,.679,.647,1,ivory)
 for(let k of [-1,1])box(frame,-.372+k*.349,8.072,.177,.056,.719,.066,ivory)
 for(let x of [-2.688,.041,2.704]){
  for(let y of [5.622,...(Math.abs(x)>.1?[2.587]:[])]){
   pane(q,x,y,.036,.941,y>4?1.487:1.709,1,ivory)
   for(let k of [-1,1])box(q,x+k*.547,y,.091,.078,y>4?1.677:1.938,.104,ivory)
   box(q,x,y+(y>4?.827:.938),.12,1.159,.092,.149,ivory)
  }
 }
 // The lower right blind is pulled half-way across the window.
 face(q,[[2.244,3.352,.179],[3.151,3.352,.179],[3.151,2.732,.179],[2.725,2.886,.179],[2.314,3.189,.179]],0xe8dfd2)
 for(let k of [-1,1]){
  let a=group(k*w*.5,0,-d*.5,pi*.5*k,q)
  for(let x of [-2.992,-.494,3.365]){
   if(k>0&&x<1)continue
   pane(a,x,2.46,.077,.777,1.367)
   pane(a,x,5.509,.083,.824,1.277)
  }
  if(k>0){
   box(a,-2.753,3.898,.762,4.579,.185,1.463,0x674937,'wood')
   for(let i=0;i<29;i++)post(a,-4.972+i*.152,4.478,1.449,.017,1.068,ink)
   box(a,-2.779,5.022,1.461,4.621,.067,.059,ink)
   entryGlass(a,-3.593,4.005,.054,ivory)
   heatPump(a,-3.099,2.66,.038)
   for(let j of [-1,1]){
    box(a,-2.737+j*2.117,1.963,1.361,.164,3.941,.167,0x806649,'wood')
    box(a,-2.737+j*2.117,4.384,1.361,.091,1.257,.091,ink)
   }
   plankGuard(a,-.511,3.997,.733,1.424,pi*.5,ink)
  }
 }
 powerMeter(q,-4.033,4.801,6.743)
 powerMeter(q,-3.866,1.417,4.819)
 drain(q,-4.41,7.288)
 const porch=group(-.134,0,.041,0,q)
 box(porch,0,.462,.693,3.284,.954,1.433,0x785239,'wood')
 for(let j=0;j<23;j++)box(porch,-1.526+.141*j,.497,1.393,.127,.934,.065,0x946945,'wood')
 box(porch,0,2.318,.64,2.866,2.708,1.143,creamWall,'side')
 box(porch,0,2.349,1.237,2.451,2.517,.089,ivory)
 for(let k of [-1,1]){
  pane(porch,.88*k,2.526,1.318,.561,1.994,1,ink)
  box(porch,k*.881,2.879,1.514,.492,.022,.011,ivory)
  const a=group(k*1.437,0,.631,k*pi*.5,porch)
  pane(a,0,2.493,.069,.812,1.974,1,ink)
  for(let [y,rad,b] of [[1.126,.142,.297],[2.33,.104,2.4],[3.492,.138,.21],[3.663,.166,.111]])post(porch,k*1.489,y,1.428,rad,b,ivory)
  box(porch,1.492*k,1.218,1.41,.334,.538,.327,ivory)
 }
 box(porch,0,2.391,1.301,1.172,2.424,.083,ink)
 box(porch,0,2.228,1.375,.951,2.181,.097,ivory)
 box(porch,0,2.217,1.463,.81,2.047,.109,ink)
 box(porch,0,2.242,1.547,.639,1.887,.086,0x383e41,'glass')
 for(let j of [-1,1])box(porch,j*.117,2.265,1.604,.023,1.865,.028,ivory)
 for(let j=0;j<8;j++)box(porch,0,1.415+j*.237,1.613,.646,.026,.018,ivory)
 post(porch,.371,2.117,1.628,.036,.067,0xb69762)
 box(porch,0,3.589,1.365,.795,.367,.07,0x45494a,'glass')
 box(porch,0,3.761,.808,3.846,.189,1.956,ivory)
 box(porch,0,3.893,.861,3.988,.105,2.072,0x8c8e89,'tin').rotation.x=.05
 for(let x of [-1.729,1.729])box(porch,x,3.76,.89,.134,.277,2.124,ivory)
 steps(porch,0,1.521,1.066,1.871,5,.277,ink,pine)
 for(let s of [-1,1]){
  for(let j of [1.481,2.598])box(porch,.882*s,j>2?.755:1.556,j,.089,1.116,.089,ink)
  const side=group(.88*s,0,2.147,0,porch)
  for(let j of [1.296,1.495,1.692])beam(side,[.001,j,-.582],[.001,j-.561,.532],.016,ink)
  for(let j=0;j<10;j++)plant(q,1.11*s,2.316+j*.316,.199,range(.193,.372),pick([0x806535,0x596426,0x4f5929]))
 }
 apronLot(q,-4.376,4.62,0,5.781,0x9e8d7e,'road',.0212)
 apronLot(q,4.514,6.436,-12.943,5.792,0x947b66,'lot',.0229)
 apronLot(q,-4.866,-4.488,-6.311,5.838,0xa38471,'lot',.0231)
 borderPath(q,0,2.922,-.141,5.679,1.521,concrete,.034)
 for(let k of [-1,1]){
  ribbon(q,k*1.061,2.862,k*1.2,5.687,.54,soil,'lot',.037)
  gardenFringe(q,[k*.988,2.861],[k*1.17,5.678],.34,.176,138,[0x52632a,0x7c7339,0x705627])
 }
 park(p,-47.178,10.766,-.08,0xd5d4cc,3)
 serviceLine(p,[-47.412,7.538,-5.746],[-40.397,6.742,13.851],.483)
 serviceLine(p,[-47.412,6.466,-5.746],[-40.431,4.732,13.898],.556)
 shade(q,0,-3.248,14.773,17.175)
 seed=saved
}
