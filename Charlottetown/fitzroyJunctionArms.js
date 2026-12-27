// Street View source: Above the corner lamp (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=5HI3u9C_Cxo72sMcYzZ4OA&heading=203.5&pitch=33&fov=46.65
// The lowest arm reaches past the twin beams. The much shorter top
// arm points toward Fitzroy and ends over the sidewalk.
{
 const timber=0x89735e,metal=0x5d5b55
 const pole=group(303.233,9.887,131.171,.055,p)
 for(const [y,z,w] of [[0,-.081,2.463],[.84,.148,1.981],[.84,-.163,1.981]]){
  box(pole,0,y,z,w,.124,.116,timber,'barkpole').rotation.z=.028
  if(!y)continue
  for(let s of [-1,1])beam(pole,[0,.256,z],[s*.646,y-.04,z],.022,metal)
 }
 box(pole,-.034,2.018,-.747,.113,.135,1.999,timber,'barkpole').rotation.x=-.056
 beam(pole,[-.139,1.162,-.061],[-.096,1.996,-1.206],.02,metal)
 // A row of porcelain spools, with drops curling back to the
 // suspended clamps below the wood.
 function spool(x,y,z,a,b){
  const base=group(x,y,z,a,pole)
  base.rotation.x=b
  post(base,0,.129,0,.029,.337,metal)
  for(let j=0;j<5;j++)post(base,0,.081+j*.043,0,.061,.028,j%2?0x514e49:0x3e4544)
  return base.localToWorld(v(0,.329,0)).applyMatrix4(p.matrixWorld.clone().invert()).toArray()
 }
 for(let j=-1;j<=1;j++){
  const high=spool(j*.807,.906+j*.014,.092,0,.998)
  const low=spool(j*.963+.102,.067+j*.034,-.117,0,-.44)
  const nub=spool(j*.962+.113,-.053+j*.04,-.078,pi,2.8)
  const end=spool(-.04,2.068-.035*j,-.915-.698*j,0,0)
  const a=[high[0]-.029,high[1]+.143,high[2]+.39]
  beam(p,a,high,.014,metal)
  serviceLine(p,a,nub,.262,.011,0x403d37)
  serviceLine(p,high,end,.147,.011)
  serviceLine(p,low,nub,.141,.01)
  // Span from the pole next to the off-road vehicle.
  serviceLine(p,[272.819,10.334,128.812-j*1.068],end,.453,.013)
 }
 for(let [h,t,th] of [[6.506,5.821,.029],[7.34,6.209,.015],[8.414,7.91,.014],[10.033,9.763,.015]]){
  serviceLine(p,[272.819,h,128.812],at(t),.487,th,0x2c2e2a)
 }
 const lamp=group(303.216,7.79,131.1,2.842,p)
 box(lamp,0,.039,.1,.154,.517,.121,0x797972)
 const arm=[[.107,.033],[1.472,.728],[2.044,.999],[2.512,1.192],[2.844,1.288],[3.228,1.374]]
 for(let i=1;i<arm.length;i++){
  const [z,y]=arm[i-1],[u,h]=arm[i]
  beam(lamp,[0,y,z],[0,h,u],i===1?.061:.046,0xbab9ae)
 }
 const fixture=group(0,1.35,3.173,0,lamp)
 fixture.rotation.x=.079
 const lens=new T.SphereGeometry(1,16,8)
 part(fixture,lens,0,0,.021,.173,.092,.381,0x545b5d)
 part(fixture,lens,0,-.047,.023,.159,.061,.36,0x989791)
 box(fixture,0,-.098,.132,.197,.019,.239,0x656767)
 for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)box(fixture,a*.048,-.111,.128+b*.057,.029,.009,.033,0xfffccc,'lamp')
 luminaire(fixture,0,-.182,.108)
}
