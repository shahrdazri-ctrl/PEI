// Street View source: Twin bays (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=G0MShgo3E7IdGos55_MpNQ&heading=335&pitch=6&fov=84.89
// The open lawns are different sizes. A white post and rail fence wraps
// the broad southern garden around Upper Prince. On the north is a small
// silver box trailer, the campaign boards and the old trestle barriers.
{
 let section=group(103.975,0,5.371,-.019,p)
 privacyPanels(section,0,0,0,6.346,1.523,0x979186)
 privacyPanels(section,6.24,0,-pi/2,12.65,1.479,0x998972)
 for(let j=0;j<=3;j++){
  let x=j*2.12
  post(section,x,.891,0,.074,1.765,0xe7e3de)
  if(j!==3){
   box(section,x+1.071,1.602,.009,2.112,.344,.06,0xf1e7db,'chain')
   box(section,x+1.069,1.773,.002,2.106,.058,.081,white)
  }
 }
 for(let x=104.625;x<110.189;x+=1.266)gardenFringe(p,[x-.311,5.102],[x+.409,5.299],.16,.279,87,[0x76843b,0x936441,0x6d8631])
 apronLot(p,110.457,114.985,4.676,26.557,0xb3a697,'lot')
 for(let j=0;j<3;j++)patch(p,112.795+j*.495,14.673,.083,18.59,0x7f756d,'washed',.027)
 park(p,112.625,15.052,.011,0xdfdfdf,1)
 const rails=(x,z,u,v,col=0xf2eddf,n=3)=>{
  let len=Math.hypot(u-x,v-z),f=group(x,0,z,Math.atan2(z-v,u-x),p)
  let k=Math.ceil(len/3.07)
  for(let i=0;i<=k;i++){
   let b=i*len/k
   box(f,b,.559,0,.121,1.144,.143,col,'wood')
   box(f,b,1.143,0,.129,.04,.155,col)
   if(i<k)for(let j=0;j<n;j++){
    let y=.246+j*.31
    box(f,b+len*.5/k,y,-.08,len/k-.019,.089,.037,col,'wood').rotation.z=range(-.016,.016)
   }
  }
  for(let j=0;j<k;j++){
   let t=j/k,h=(j+1)/k
   gardenFringe(p,[x+(u-x)*t,z+(v-z)*t],[x+(u-x)*h,z+(v-z)*h],.274,.182,176,[0x556222,0x849432,0x88772d])
  }
 }
 rails(115.436,5.288,115.476,12.913)
 rails(115.449,5.281,138.352,6.607)
 rails(138.349,6.589,138.402,14.328)
 rails(138.401,14.317,139.02,15.64)
 rails(139.025,15.644,138.943,19.618)
 plant(p,116.354,10.026,5.194,15.866,0x415927)
 plant(p,117.042,10.781,4.719,12.166,0x344c25)
 for(let [x,z,w,h,c] of [
  [117.337,17.954,2.176,3.478,0x496425],[130.644,10.21,2.194,3.913,0x658331],
  [133.449,8.757,3.727,6.724,0x66762f],[136.827,9.321,1.896,2.881,0x53712e],
  [135.375,14.915,3.33,7.955,0x798034],[134.299,16.339,2.518,4.426,0x50691f],
  [137.187,12.513,2.511,3.145,0x628139],[133.942,17.511,1.108,2.811,0x526127]
 ])plant(p,x,z,w,h,c)
 for(let [x,z] of [[119.434,16.834],[123.679,17.043],[128.587,16.752],[125.442,13.031]]){
  patch(p,x,z,3.413,1.557,0x6f4b2f,'lot',.016)
  for(let s of [-1,1])box(p,x,.072,z+s*.794,3.629,.164,.12,0x7e5e43,'wood')
  for(let s of [-1,1])box(p,x+s*1.758,.071,z,.125,.15,1.601,0x816349,'wood')
  gardenFringe(p,[x-1.43,z],[x+1.445,z],.514,.334,415,[0x607531,0x768b28,0x435b23])
 }
 for(let [x,z] of [[115.871,18.695],[119.62,19.23],[122.416,20.043],[124.643,19.394],[123.477,19.291],[127.314,19.459],[129.993,19.512]]){
  plant(p,x,z,range(1.5,2.16),range(1.617,2.943),pick([0x556828,0x738136,0x5a6f2a,0x665124]))
 }
 const rearShed=frontage(p,113.397,-19.636,5.411,5.27,2.897,1.811,0xafa48b,false,0x746a60,.15)
 box(rearShed,0,1.439,.067,5.403,2.76,.063,0xb0a487,'cedar')
 box(rearShed,.493,1.172,.103,2.875,2.166,.124,0x675444,'wood')
 for(let i=0;i<17;i++)box(rearShed,-.844+i*.166,1.186,.169,.147,2.153,.023,pick([0x90806b,0x8b7967,0x938374]),'wood')
 gableVent(rearShed,0,3.46,.559,0x777265)
 const lawn=(x,z,r,h,c)=>plant(p,x,z,r,h,c)
 lawn(112.79,-5.571,3.583,11.996,0x687f33)
 lawn(116.099,-5.79,4.1,15.934,0x364f23)
 lawn(119.358,-10.981,3.521,13.743,0x506b27)
 lawn(137.872,-3.874,5.499,14.678,0x475b24)
 lawn(137.497,-4.393,3.453,12.638,0x547528)
 lawn(124.212,-4.146,1.787,2.413,0x76732d)
 lawn(125.189,-4.329,1.433,2.624,0x804536)
 lawn(109.102,-6.382,1.181,2.139,0x834436)
 lawn(109.319,-7.661,1.363,1.929,0x596f29)
 for(let j=0;j<2;j++){
  const x=111.153+j*1.093
  serviceLine(p,[109.062,8.336,-2.969],[x,.178,-5.097],0,.018)
  beam(p,[109.062+.716*(x-109.062),2.494,-4.493],[x,.172,-5.094],.039,0xeabd32)
 }
 serviceLine(p,[109.042,7.876,-2.943],[104.492,6.222,-4.16],.593,.023)
 // Small enclosed single-axle trailer. Dark rubber trim, hinged back
 // panel and the smaller repeated lawn signs in front.
 let van=group(118.596,0,-5.462,-.194,p)
 box(van,0,1.414,0,1.712,1.947,3.889,0xeae8e2)
 box(van,0,2.416,0,1.775,.122,3.961,0x988f89)
 for(let x of [-.872,.872]){
  for(let z of [-1.924,1.924]){
   box(van,x,1.408,z,.055,1.989,.096,0x969293)
   box(van,x,2.391,z,.071,.068,.082,0xd4472a)
  }
  for(let r of [.378,.264,.097]){
   post(van,x+Math.sign(x)*(.068+.11*(1-r/.401)),.388,.211,r,.216,r>.36?0x211f21:r>.12?0xcac7be:0x767574).rotation.z=pi/2
  }
  box(van,x,.835,.217,.396,.086,1.052,0xaea9a1)
  box(van,x,1.675,.862,.069,1.172,1.778,0xa9392e)
  box(van,x+Math.sign(x)*.026,1.684,.854,.07,1.096,1.689,0xe8e1d8)
  for(let k=0;k<5;k++)box(van,x+Math.sign(x)*.066,1.796-k*.083,.914,.014,.019,1.391,0x82776d)
  beam(van,[x,.43,-1.911],[0,.402,-3.237],.053,iron)
 }
 box(van,0,1.423,1.969,1.317,1.611,.04,0xa3362c)
 box(van,0,1.419,1.996,1.211,1.504,.028,0xe7e3da)
 for(let y of [1.401,1.071,.831])box(van,0,y,2.015,.91,.023,.029,0x897f79)
 for(let x of [-.696,.738]){
  box(van,x,1.43,2.018,.049,1.577,.081,iron)
  box(van,x,.524,1.972,.115,.118,.091,0xbd3021)
  box(van,x,.613,2.073,.176,.037,.131,0x393738)
 }
 box(van,0,.447,1.959,1.782,.073,.088,iron)
 for(let i=-1;i<2;i++)box(van,i*.276,2.346,1.986,.15,.061,.034,0xa42e1e)
 recordParcel(van,0,0,1.829,3.889,false,2)
 shade(van,0,0,3.722,6.013)
 for(let j=0;j<4;j++){
  const b=group(117.247+1.312*j,0,-2.59+range(-.106,.037),range(-.699,.251),p)
  for(let s of [-1,1])post(b,s*.216,.224,0,.009,.434,0x88857c)
  box(b,0,.424,0,.718,.47,.021,0xf1efea)
  sign(b,0,.427,.017,.693,.437,'#f7f5ee',(g,t)=>{
   t('S    ve',.341,.109,.136,.371,'#282833')
   t('♥',.306,.115,.129,.14,'#b2242d')
   t('door-to-door',.344,.224,.097,.654,'#26242b')
   g.fillStyle='#b0abaa';g.fillRect(.186,.324,.343,.025)
  })
 }
 for(let [x,z,ry] of [[135.617,-2.516,-.089],[138.252,-2.752,.241],[138.934,7.756,1.645]]){
  let b=group(x,0,z,ry,p)
  box(b,0,.711,0,2.291,.108,.113,0xd5cfc2,'wood')
  for(let s of [-1,1]){
   for(let j of [-1,1])box(b,s*.903,.373,.017+.134*j,.091,.817,.074,0xccccbf).rotation.x=-j*.374
   for(let j of [0,1])box(b,s*(.48+.47*j),.716,.06,.279,.036,.011,0x9c4c36)
  }
 }
}
