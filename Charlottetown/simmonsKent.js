// Street View source: Five sash openings at the Kent end (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=ZcG9Mq4i52_CFyQqvYmvNw&heading=43&pitch=5.1&fov=42.16
// Kent end of the historic range. It has its own ten lights and a
// shallower canted bay than the opposite end on Grafton.
{
 const p=group(184.028,1.2,268.345,-pi/2-.009,euston)
 const foundation=0x655849
 function section(a,b,d,e,center,w,panes,lower,upper){
  const q=group(a,0,d,-Math.atan2(e-d,b-a),p)
  const length=Math.hypot(e-d,b-a)
  const u=(center-a)*length/(b-a)
  const up=d+e>.9?.084:d+e>.26?.042:0
  simmonsWall(q,0,length,4.352,13.893+up,
   [[5.444,2.634,[[u,w,panes,lower]]],[9.567,2.633,[[u,w,panes,upper]],true]])
  box(q,length/2,1.971,-.204,length,4.767,.419,foundation,'cement')
  simmonsBand(q,0,length,8.594,.288)
  if(up) simmonsBand(q,0,length,12.638+up,.274,.131)
  simmonsBand(q,-.032,length+.032,13.871+up,.164,.198)
  box(q,length/2,13.959+up,-.092,length+.061,.057,.398,0xc3c8c7)
  box(q,length/2,13.751+up,-.584,length,.148,1.242,0x7d7262)
  recordParcel(q,length/2,-.197,length,.41)
 }
 section(0,2.701,0,0,1.474,1.367,[1,1],[],[0,0])
 section(2.701,4.211,0,.609,3.646,.974,[1],[1.51],[0])
 section(4.211,6.067,.609,.609,5.193,1.409,[1,1],[],[0,.342])
 section(6.067,7.757,.609,0,6.795,.987,[1],[0],[.351])
 section(7.757,10.582,0,0,8.959,1.395,[1,1],[],[0,0])
 for(let x of [2.681,7.745]){
  simmonsPier(p,x,.593,4.377,13.917)
  box(p,x,12.637,.16,.613,.278,.061,0xa9a08f,'cement')
 }
 // The low light-coloured block turns the corner at the Kent lawn.
 box(p,.431,4.631,.018,.869,.594,.062,0xb9ab95,'cement')
 box(p,.40,4.66,.051,.641,.357,.009,0xb8ad9c,'cement')
 // Patch over the wall core behind the projecting pair of facets.
 box(p,5.228,8.926,-.452,10.351,9.653,.394,simmonsBrick,'faceBrick')
 box(p,5.094,13.603,-.752,10.191,.092,1.753,0x776959)
 // Faces south toward the hall. The single pair is in the shallow
 // offset beyond the drain, with no window through the blind arch.
 const q=group(183.931,1.2,278.923,-.004,euston)
 simmonsWall(q,0,7.76,4.327,13.897,[])
 box(q,3.88,1.988,-.224,7.76,4.691,.449,foundation,'cement')
 simmonsBand(q,0,7.76,8.58)
 simmonsBand(q,-.044,7.771,13.914,.17,.249)
 for(let i of [2.476,7.344])simmonsPier(q,i,.744,4.342,13.914)
 simmonsArch(q,4.894,1.613,8.699)
 recordParcel(q,3.892,-.174,7.794,.359)
 const n=group(7.569,0,.496,0,q)
 simmonsWall(n,0,2.82,4.318,13.87,[[5.411,2.634,[[1.049,1.398]]],[9.515,2.64,[[1.049,1.398]],true]])
 box(n,1.41,1.907,-.38,2.82,4.835,.765,foundation,'cement')
 box(n,1.41,8.913,-.595,2.816,9.471,.671,simmonsBrick,'faceBrick')
 simmonsBand(n,0,2.82,8.591)
 simmonsBand(n,0,2.82,13.885,.161,.242)
 box(n,.04,9.138,-.261,.096,9.652,.534,0xc1b39c,'cement')
 recordParcel(n,1.409,-.461,2.82,.928)
 const r=0x562e23
 for(let [a,b] of [[4.081,8.384],[8.792,13.852]])post(q,6.369,(a+b)/2,.042,.046,b-a,r)
 post(q,6.369,8.588,.096,.044,.426,r)
 for(let y of [4.572,5.927,7.525,8.387,8.787,10.876,12.353]){
  post(q,6.369,y,.06,.058,.047,iron)
  box(q,6.367,y,.012,.172,.035,.047,0x4f3734)
 }
 const pipe=0x252428
 post(q,1.437,4.243,.139,.115,.804,pipe)
 for(let h of [4.074,4.531])post(q,1.437,h,.139,.13,.046,iron)
 beam(q,[1.437,4.598,.139],[1.437,4.648,.087],.112,pipe)
 beam(q,[1.437,4.648,.087],[1.437,4.648,-.053],.107,pipe)
 post(q,1.674,4.233,.121,.037,.607,iron)
 recordParcel(q,1.437,.139,.257,.258,false,2)
}
