// Street View source: Euston • red overhang (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=gepxU9kPzNbpQpQLM5mfgw&heading=137&pitch=0&fov=100
// Across from the end of the grey row, behind the maple at the drive.
// The two entrances sit at the outer corners under a shared gable.
{
 const p=euston,q=group(45.785,0,18.146,pi,p)
 const brick=0xb35348,butter=0xe6cda0,cream=0xf2ebdd,ink=0x302923,slate=0x5b5352
 const w=9.919,d=12.331
 house(q,w,d,5.526,4.921,brick,false,slate,.43)
 for(let y of [.563,3.55,6.57]){
  let width=y>6?8.008:10.023
  box(q,0,y,.087,width,.101,.196,butter)
  box(q,0,y+.106,.127,width,.067,.231,0xe8d9b9)
 }
 for(let s of [-1,1]){
  let rake=group(2.493*s,7.964,.358,0,q)
  rake.rotation.z=-s*.783
  box(rake,0,0,0,7.576,.242,.145,butter)
  box(rake,0,.143,.088,7.645,.098,.146,cream)
  box(q,s*4.917,2.804,.063,.159,5.444,.158,butter)
  let a=group(s*4.067,0,.045,0,q)
  box(a,0,1.95,.047,1.243,2.593,.158,butter)
  box(a,0,1.859,.128,1.064,2.353,.09,ink)
  box(a,0,1.253,.183,.763,.933,.051,0x2c2823)
  post(a,s*.389,1.682,.249,.046,.09,0xb3885c)
  if(s>0)for(let j=-1;j<=1;j++)box(a,j*.247,2.716,.196,.193,.241,.038,0xc3beb3,'glass')
  else for(let j=-1;j<=1;j++)box(a,j*.226,2.702,.199,.191,.379,.047,0x544b3d,'glass')
  lightFixture(a,-s*.894,2.968,.054)
  steps(a,0,.131,.623,1.317,3,.315,null,0x685648)
  const b=group(s*1.657,0,0,0,q)
  pane(b,0,2.427,.074,.756,1.489,1,cream)
  for(let j of [-1,1]){
   const x=j*.683
   box(b,x,2.416,.123,.425,1.623,.108,butter,'wood')
   for(let k=0;k<9;k++)box(b,x,1.718+.17*k,.196,.392,.061,.063,0xddc592,'wood')
  }
  box(b,0,3.214,.133,2.016,.117,.174,butter)
  box(b,0,1.619,.137,1.112,.093,.181,0xc9b691)
  const side=group(s*4.973,0,-d*.5,pi*.5*s,q)
  for(let [x,y,b] of [[-4.16,2.694,.971],[-1.863,5.331,.931],[1.743,5.267,.899],[2.611,2.631,1.051]])pane(side,x,y,.061,b,y>4?1.27:.91,1,cream)
  powerMeter(side,4.066,1.599,5.184)
  drain(side,5.987,5.619)
 }
 for(let x of [-2.667,.014,2.744]){
  pane(q,x,5.376,.021,.812,1.381,1,butter)
  box(q,x,6.134,.133,1.146,.107,.169,cream)
  box(q,x,4.572,.131,1.156,.137,.176,cream)
  for(let s of [-1,1])box(q,x+s*.477,5.348,.129,.113,1.601,.164,cream)
  box(q,x,5.663,.171,.026,.687,.025,cream)
 }
 box(q,0,8.343,.061,.592,.872,.155,butter)
 box(q,0,8.348,.171,.392,.688,.049,ink,'glass')
 face(q,[[-.396,8.729,.09],[.397,8.729,.09],[0,9.206,.09]],butter,'side')
 for(let s of [-1,1])beam(q,[s*.409,8.69,.159],[0,9.238,.153],.046,butter)
 box(q,0,8.307,.231,.51,.046,.038,butter)
 box(q,0,7.881,.152,.692,.088,.194,butter)
 for(let s of [-1,1])for(let j=0;j<10;j++){
  let z=1.197+j*.755,x=4.201*s-.032*j
  patch(q,x,z,1.245,.756,pick([0xa68c77,0xbba08b,0x927567]),'lot',.024)
 }
 apronLot(p,39.918,49.663,9.359,18.348,0xdbc09a,'lot',.021)
 onSite(p,39.512,12.843,(u,s)=>tree(u,s,14.137,9.663,0x4c662a,32,1.547,.662))
 for(let j=0;j<335;j++){
  const x=range(37.471,48.073),z=range(9.539,17.693),k=range(.036,.109)
  if((x-40)**2+(z-13)**2>60*r()+2)continue
  patch(p,x,z,k,k*1.394,pick([0x9d813b,0x995838,0x756636,0x845835]),'plain',.0332)
 }
 grove(p,[[35.727,21.484,9.93,4.173,0x47732a],[34.661,25.473,12.32,3.917,0x425a21],[45.024,33.792,8.483,3.396,0x53712e]])
 plant(p,35.041,26.187,4.133,10.632,0x647632)
 plant(p,37.748,23.202,1.714,2.554,0x43592a)
 plant(p,38.322,21.301,1.826,2.788,0x60652b)
 plant(p,37.415,23.807,1.271,2.624,0x4d612a)
 stackCones(p,53.119,14.157,2.677,7.542,0x455f28)
 plant(p,54.118,13.489,2.832,2.771,0x4f662a)
 shade(p,45.776,18.47,14.119,4.822)
}
