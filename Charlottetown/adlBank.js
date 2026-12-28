// Street View source: Grass bank and detour (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=449yJrlrQRzhkB33Rik9rQ&heading=328.5&pitch=-14.5&fov=96.01
// Lift the grass to the underside of the corner windows. The sill is
// nearly level. The visible concrete ranges from a thin strip at the
// north end to about half a metre below the stone veneer on Fitzroy.
{
 const old=seed
 seed=215062
 const left=z=>163.607+.108*softstep(104,92,z)-.056*softstep(107,115,z)
 const curb=x=>115.102+.372*softstep(175,163,x)+.315*softstep(202,226,x)
 const faceZ=x=>111.519+.0115*(x-174.2)
 function height(x,z){
  const wx=x-left(z),fz=curb(x)-z
  const rise=.753+.168*softstep(102,92,z)-.057*softstep(169,177,x)-.177*softstep(180,189,x)+.039*softstep(189,199,x)-.159*softstep(199,208,x)+.117*softstep(210,218,x)-.106*softstep(221,228,x)
  const u=softstep(-.16,4.613,wx),v=softstep(-.198,3.884,fz)
  const verge=.099+.017*softstep(164,171,x)
  const edge=softstep(-.122,.227,wx)*softstep(-.081,.1,fz)
  let y=verge+(rise-verge)*(.67*u*v+.33*Math.min(u,v))
  // The edge of the triangular corner rises more gradually beside
  // the stepping stones than beside the wall.
  const strip=Math.min(1,Math.max(0,(x-163.64)*.206))
  const crossing=111.323+strip*(6.445-2.707*strip)
  const corner=softstep(169.239,167.846,x)*softstep(109.44,111.657,z)
  const path=softstep(1.569,.681,Math.abs(crossing-z))*corner
  y=y*(1-path)+path*(.144+.116*softstep(115.518,112,z)+.073*softstep(113,111,z))
  const patch=softstep(1.317,.958,Math.abs(x-180.086))*softstep(113.674,113.937,z)
  y=y*(1-patch)+patch*(.236-.073*(z-113.866))
  const grass=softstep(.26,1.37,Math.abs(x-180.086)-1.093)
  y+=.033*Math.sin(x*3.4-z*1.7)*Math.sin(z*2.873)*edge*grass*(1-path)
  // Fade only beyond the last observed piece of grass at each end.
  const toe=softstep(228.57,228.093,x+.54*softstep(112.46,115.32,z))
  const pad=softstep(1.475,1.28,Math.abs(x-208.235))*softstep(.788,.633,Math.abs(z-112.692))
  return .006+(y-.006)*edge*softstep(90.92,92.08,z)*toe*(1-pad)+pad*.365
 }
 gardenSurface(p,163.383,228.57,90.92,115.627,(x,z)=>{
  const path=Math.abs(x-180.088)-1.119
  const wallDistance=Math.abs(faceZ(x)-z)
  const gravel=softstep(.48,.058,wallDistance)*softstep(180.671,181.613,x)
  const foot=softstep(.131,-.129,path)*softstep(111.526,111.97,z)
  const dry=.09+.21*Math.sin(.96*x+1.42*z)**2+.203*Math.cos(x*1.521-z*.712)**4
  const drive=softstep(227.974,228.433,x+.54*softstep(112.46,115.32,z))
  return [height(x,z),Math.max(drive,gravel),foot,dry+.086*softstep(191,205,x)]
 },.161)
 // Walk from the steps runs over the top of the clipped lawn.
 const walk=(x,z)=>.251-.073*(z-113.87)-.005*(x-180.1)
 pathSlope(p,180.084,113.844,180.054,115.173,2.166,walk,'cement',0xb4a79f,2)
 const blades=[0x61742b,0x7c8b46,0x8c8f48,0x6d7d32,0x798e41]
 for(let i=0;i<2;i++){
  const x=i?181.219:178.959
  gardenFringe(p,[x,111.657],[x,115.11],.061,.079,380,blades,height)
 }
 for(let [a,b,n] of [[[168.162,92.298],[168.102,105.864],1180],[[163.781,93.067],[163.623,110.83],1230],
  [[174.234,111.661],[178.841,111.714],520],[[181.673,111.988],[188.693,112.153],724],
  [[168.45,115.268],[178.527,114.984],794],[[181.334,115.044],[188.891,114.993],616]]){
  gardenFringe(p,a,b,.075,.064,n,blades,height)
 }
 for(let i=0;i<326;i++){
  const x=range(181.284,188.795),z=faceZ(x)+range(.028,.345)
  patch(p,x,z,range(.019,.102),range(.016,.057),pick([0x918679,0x706963,0xb4a694,0x8c817b]),'lot',height(x,z)+.012).rotateZ(range(0,pi))
 }
 // Gravel along the new sill. Keep the concrete inspection cover clear.
 for(let i=0;i<1360;i++){
  const x=range(188.79,228.113),z=faceZ(x)+range(.095,.431)
  if(x>206.84&&x<209.62)continue
  patch(p,x,z,range(.015,.077),range(.018,.049),pick([0x848183,0x70717b,0xb4ada6,0x898588]),'lot',height(x,z)+.014).rotateZ(range(0,pi))
 }
 for(let [a,b] of [[188.76,206.783],[209.754,227.682]])
  gardenFringe(p,[a,faceZ(a)+.466],[b,faceZ(b)+.466],.127,.063,850,blades,height)
 gardenFringe(p,[188.94,114.973],[227.46,115.261],.074,.05,1650,blades,height)
 // Dark uplight west of the landing and the faded traffic cone behind
 // the timber pole. The detour plaque already lives in fitzroyLoading.
 const fixture=group(178.099,height(178.099,111.739),111.739,-.095,p)
 box(fixture,0,.033,0,.284,.055,.139,0x34343b)
 const light=group(0,.093,0,0,fixture)
 light.rotation.x=-1.847
 box(light,0,0,0,.304,.176,.085,0x1d2025)
 box(light,0,0,.045,.271,.148,.017,0x858787)
 box(light,0,0,.056,.228,.101,.014,0x50555e,'glass')
 for(let s of [-1,1])post(light,s*.154,0,0,.017,.014,0x9e9d97).rotation.z=pi/2
 const cone=group(173.599,height(173.599,114.941),114.941,-.189,p)
 box(cone,0,.024,0,.355,.044,.369,0x503c3a)
 const taper=y=>.151-.195*y
 for(const [a,b,c] of [[.038,.277,0xc47665],[.277,.392,0xebe8d6],[.392,.511,0xb46356],[.511,.549,0xf4ebdd]]){
  part(cone,new T.CylinderGeometry(taper(b),taper(a),(b-a),18),0,(a+b)/2,0,1,1,1,c)
 }
 post(cone,0,.55,0,.03,.008,0x784139)
 // INCLUDE adlDiagonal
 seed=old
}
