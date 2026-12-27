// Street View source: Value Village (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=ZavQwMY59_ZnJZGC5kikkA&heading=209&pitch=2&fov=65.49
// Parking in front of the store. Rows run east-west, with a full
// access lane separating the two facing lines nearest Pond.
{
 const yellow=0xe0ae56
 apronLot(p,-233.141,-142.482,-116.861,-64.752,0xc5b6a9,'washed',.0219)
 apronLot(p,-222.468,-141.112,-107.118,-70.638,0xd2c6ba,'road',.0228)
 apronLot(p,-229.172,-141.358,-115.146,-107.11,0xc5b6b2,'lot',.023)
 for(let [x,z,a] of [[-163.32,-88.91,.129],[-198.51,-87.19,0],[-214.3,-99.63,1.53]]){
  let f=group(x,0,z,a,p)
  post(f,0,.522,0,.398,1.026,0xe5b32e,'cement')
  post(f,0,1.034,0,.207,.147,0x34322b)
  post(f,0,6.234,0,.087,10.704,0x494749)
  for(let s of [-1,1]){
   box(f,s*.418,11.488,0,.82,.105,.162,0x323031)
   box(f,s*.681,11.576,0,.727,.251,.546,0x393837)
   box(f,s*.67,11.424,0,.598,.065,.482,0xebead8,'lamp')
  }
  luminaire(f,0,11.369,0,false)
 }
 for(let [x,z] of [[-142.49,-82.47],[-142.717,-89.272],[-142.789,-95.721],[-143.351,-101.827]]){
  columnFir(p,x,z,range(.427,.576),range(3.443,4.091),pick([0x96892e,0x8d8429,0x6e7d2e]))
  for(let s of [-1,1])post(p,x,.661,z+s*.417,.018,1.129,0x36362a)
 }
 stallRow(p,-146.681,-77.826,10,2.864,5.469,pi/2,yellow)
 for(let [z,c,t] of [[-79.38,0xe4dfd2,0],[-96.473,0xab2d31,3],[-99.267,0x282d34,1],[-102.125,0xa2a8a2,0],[-105.064,0xcecec8,0]]){
  park(p,-146.898+range(-.094,.088),z,1.557+range(-.028,.028),c,t)
 }
 // The planting peninsula wraps around the end of the last space.
 for(let z of [-76.938,-107.361]){
  const arm=group(-148.235,0,z,0,p)
  patch(arm,0,0,6.289,1.462,0x93985a,'grass',.111)
  for(let s of [-1,1]){
   box(arm,0,.091,s*.738,6.286,.124,.122,0xd3bda8,'cement')
   for(let k=0;k<10;k++){
    let a=k*pi*.1,b=a+pi*.1
    let pt=u=>[s*(3.127+.743*Math.sin(u)),.122,.742*Math.cos(u)]
    face(arm,[pt(a),pt(b),[s*3.12,.114,0]],0x979155,'grass')
    beam(arm,pt(a),pt(b),.059,0xc7b396)
   }
  }
 }
 const paint=[0x252f3c,0x373b42,0x403e3b,0xe8e4d8,0xbbbcb7,0x7e2b33,0x464c49,0x1d3d59]
 for(let row of [-159.816,-165.472,-177.873,-183.541,-195.481,-201.416,-214.617,-220.313]){
  const isFront=row===-159.816||row===-177.873||row===-195.481||row===-214.617
  let z0=row<-208?-71.125:-75.787,n=row<-208?12:10
  stallRow(p,row,z0,n,3.067,5.526,pi/2,yellow)
  patch(p,row+(isFront?-2.751:2.751),z0-3.067*n/2,.111,3.067*n,yellow,'plain',.042)
  for(let j=0;j<n;j++){
   let x=row+range(-.114,.154),z=z0-3.067*(.5+j)+range(-.137,.142)
   if(row===-214.617&&j===9||row===-195.481&&j===3||row===-165.472&&(j===4||j===3))continue
   if(j===4&&(row===-159.816||row===-201.416))continue
   let kind=pick([0,0,1,1,1,2,3,4]),col=pick(paint),rot=(isFront?1:-1)*1.571+(r()<.236?pi:0)
   if(row===-159.816){
    if([6,9].includes(j))continue
    kind=[2,4,0,1,0,4,1,1,2,0][j]
    col=[0xf5f3ea,0xa9aeb1,0x9e2329,0x373d41,0x565859,0xe1e1df,0xf1eadd,0x47484c,0xa4a398,0x333534][j]
    rot=j===0||j===8?pi/2:-pi/2
   }else if(r()<(row< -208?.57:.36))continue
   park(p,x,z,rot+range(-.043,.043),col,kind)
  }
 }
 // Low tubular stands in front of the display glass
 for(let t=0;t<10;t++){
  let x=-27.013-1.979*t
  for(let s of [-1,1]){
   beam(shop,[x+s*.661,.082,2.681],[x+s*.382,1.091,2.66],.03,0xb64a36)
   beam(shop,[x+s*.66,.508,2.681],[x+s*.382,.893,2.94],.022,0xb54a39)
  }
  beam(shop,[x-.382,1.085,2.661],[x+.382,1.085,2.661],.037,0xa95343)
  beam(shop,[x-.681,.388,2.649],[x+.681,.388,2.649],.019,0x514a3e)
 }
 for(let i=0;i<6;i++){
  let trolley=group(-24.856-i*.297,0,2.739,pi/2,shop)
  for(let s of [-1,1]){
   for(let k of [-1,1])post(trolley,s*.247,.137,k*.32,.088,.048,0x302e28).rotation.z=pi/2
   beam(trolley,[s*.237,.209,-.341],[s*.237,.209,.395],.022,0x9a9da0)
   beam(trolley,[s*.237,.205,-.337],[s*.257,.979,-.501],.02,0xc3bbab)
   for(let j=0;j<5;j++)beam(trolley,[s*.197,.481+j*.089,.351],[s*.253,.476+j*.089,-.303],.013,0xaaa59a)
   for(let j=0;j<6;j++)beam(trolley,[s*.216,.474,.351-.13*j],[s*.226,.816,.349-.13*j],.013,0xaaa697)
  }
  beam(trolley,[-.298,.97,-.503],[.3,.97,-.503],.031,0xa1362a)
 }
 for(let i=0;i<12;i++){
  const chain=[[-154.883-5.32*i,-98.827+range(-3,4)]]
  for(let j=0;j<14;j++)chain.push([chain[j][0]+range(-.45,.717),chain[j][1]+range(-.582,.624)])
  pavedPath(p,chain,.029,0x605141,'plain',.039)
 }
}
