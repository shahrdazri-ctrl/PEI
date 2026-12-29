// Street View source: Three transformer cans above Kent (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=a6ChVf4apMu3K73PCUOfLA&heading=208&pitch=26.3&fov=25.5
// Three transformer cans on a leaning timber in the Kent parking row.
// Use heights on the college datum relative to the pole foot. Follow
// the road at the sockets of the three stays and the delineator.
{
 const q=euston,p=group(0,-3.56,0,0,q)
 const metal=0x84837c,black=0x292728,steel=0x686866
 const mid=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t)
 const line=(a,b,r,c=black)=>beam(p,a,b,r,c)
 const top=[182.991,14.369,253.529],foot=[183.765,3.548,253.729]
 const pole=y=>mid(foot,top,(y-foot[1])/(top[1]-foot[1]))
 const axisTop=v(...top).sub(v(...foot))
 const log=part(p,new T.CylinderGeometry(.113,.173,axisTop.length(),16),...mid(foot,top,.5),1,1,1,0xbdb2a2,'barkpole')
 log.quaternion.setFromUnitVectors(v(0,1,0),axisTop.normalize())
 const loop=(a,b,t,r,h,c)=>line(mid(a,b,t-h*.5),mid(a,b,t+h*.5),r,c)
 for(const y of [4.54,6.43,7.828,8.549,8.822,9.19,9.612,10.953,11.492,12.044,13.55])
  line(pole(y-.013),pole(y+.013),.182-(y-3.55)*.0056,steel)
 // Only the conduit is in a concrete socket. The timber continues
 // alongside it into the asphalt. The two grey tubes end under hoods.
 post(p,183.918,3.92,253.68,.243,.736,0xa6987f,'cement')
 recordParcel(p,183.815,253.698,.599,.466,false,2)
 for(let s of [-1,1]){
  const a=[183.948,4.265,253.667+s*.068],b=[183.58,8.561,253.534+s*.068]
  line(a,b,.063,0xd1d0c9)
  for(let i of [.055,.497,.831,.951])loop(a,b,i,.068,.006,steel)
  const d=[183.664,8.656,b[2]-.086],e=[183.716,8.611,b[2]-.155]
  line(b,d,.089,0xc2c3bd)
  line(d,e,.091,0xb1b5ae)
  for(let j=0;j<2;j++)serviceLine(p,[e[0]+.028*j,e[1],e[2]],[183.49,9.149-.143*j,253.266-.097*j],.137,.015)
 }
 for(let y of [4.624,6.412,7.829,8.494]){
  const [x,,z]=pole(y)
  box(p,x+.131,y,z-.083,.153,.035,.273,metal)
 }
 // Flexible red post with circular reflector, steel shoe and two
 // alternating bands. Its footprint is separate from the concrete.
 const a=[183.558,3.623,253.201],b=[183.539,4.778,253.166]
 post(q,a[0],.061,a[2],.217,.049,black)
 line(a,mid(a,b,.902),.051,0xb14126)
 for(const [t,c] of [[.669,0x763629],[.73,0x8f7f70],[.802,0xe0ddcb],[.857,0xce4325]])
  loop(a,b,t,.058,.06,c)
 line(mid(a,b,.871),b,.024,0x9c3721)
 post(p,b[0],b[1]-.049,b[2],.054,.028,0xcc4124).rotation.x=pi/2
 recordParcel(p,a[0],a[2],.116,.116,false,2)
 // Map only the section below body height into the contact grid.
 // A car or a walker can pass under the remainder of each cable.
 function stay(a,b,start,end,col){
  line(a,b,.009,steel)
  line(mid(a,b,start),mid(a,b,end),.031,col)
  loop(a,b,start+.003,.035,.005,0x716657)
  loop(a,b,start*.573,.022,start*.75,0x3f3936)
  const [x,y,z]=a,dx=b[0]-x,dz=b[2]-z
  const base=group(x,0,z,-Math.atan2(dz,dx),q)
  const len=Math.hypot(dx,dz)*1.35/(b[1]-y)
  recordParcel(base,len*.5,0,len+.064,.071,false,2)
  const hook=[x+.054,y+.12,z]
  line(a,hook,.014,metal)
  line(hook,mid(a,b,start),.012,steel)
  line([x,y-.063,z],a,.031,0x8d6045)
  for(let i=0;i<6;i++){
   const t=i*pi/3
   patch(q,x+.064*Math.sin(t),z+.067*Math.cos(t),.081,.052,0x8c5d3b,'plain',.043).rotateZ(t)
  }
 }
 line(pole(13.304),[183.115,13.264,253.405],.024,steel)
 line(pole(13.022),[183.115,13.264,253.405],.018,steel)
 line(pole(13.244),pole(13.302),.139,steel)
 stay([189.689,3.603,254.037],[183.115,13.264,253.405],.016,.182,0xf2c940)
 stay([189.37,3.61,253.934],[183.387,9.14,253.61],.067,.529,0xeabe35)
 line([183.766,8.789,253.631],[184.719,7.909,253.682],.034,0xd3ae77)
 const tip=[183.379,9.654,255.27]
 line(pole(9.646),tip,.044,0x9a7456)
 line(pole(9.963),tip,.009,steel)
 line([183.379,9.586,255.27],[183.379,9.735,255.27],.031,metal)
 stay([183.485,3.65,255.941],tip,.039,.364,0xc9a05b)
 // Two offset timber crossarms, diagonal braces and three pairs of
 // hardware. The porcelain stacks point along Kent. The fused jumpers
 // bend down to three different points on the transformer lids.
 const curve=(a,b,c,d,r=.009,col=black,n=11)=>{
  const pt=t=>a.map((v,i)=>v*(1-t)**3+3*b[i]*t*(1-t)**2+3*c[i]*t*t*(1-t)+d[i]*t**3)
  for(let j=0;j<n;j++)line(pt(j/n),pt((j+1)/n),r,col)
 }
 for(let x of [183.312,182.959]){
  const arm=group(x,13.891,253.595,.048,p)
  box(arm,0,0,0,.121,.142,2.408,0x9d8f73,'wood')
  for(let z of [-1.017,-.548,0,.541,1.017]){
   post(arm,0,0,z,.019,.177,steel)
   post(arm,0,.083,z,.032,.009,black)
  }
  for(let dir of [-1,1])line(pole(13.502),[x+.027*dir,13.874,253.59+dir*.61],.021,steel)
 }
 for(let z of [252.578,253.61,254.619])
  line([182.841,13.893,z],[183.456,13.893,z],.019,steel)
 const tank=new T.CylinderGeometry(1,1,1,24)
 const bushingTops=[[183.484,12.558,252.926],[183.297,12.557,254.224],[182.726,12.528,253.448]]
 for(let [j,[x,z,y,r]] of [[183.371,252.809,12.243,.251],[183.451,254.325,12.194,.248],[182.545,253.519,12.133,.233]].entries()){
  const bot=11.404,angle=Math.atan2(x-183.178,z-253.581)
  const body=group(x,0,z,angle,p)
  const disk=(y,h,r,c)=>part(body,tank,0,y,0,r,h,r,c,'sheet')
  disk((y+bot)/2,y-bot,r,0xb5bdb1)
  disk(y,.032,r+.019,0xc7c9bb)
  disk(y-.024,.016,r+.014,metal)
  disk(bot,.036,r+.006,0x8d9085)
  disk(bot-.024,.02,r-.018,0x75776e)
  for(let i=0;i<6;i++){
   const bracket=group(0,y,0,i*pi/3,body)
   box(bracket,0,-.044,r+.011,.034,.113,.029,steel)
   box(bracket,0,-.065,r+.032,.047,.02,.035,metal)
  }
  // Two rails to the centre band and a vertical channel behind the pot.
  for(let h of [11.478,y-.187]){
   const [u,,v]=pole(h)
   box(body,0,h,-r-.044,.165,.097,.097,metal)
   box(body,0,h,-(Math.hypot(x-u,z-v)+r)/2,.078,.072,Math.hypot(x-u,z-v)-r,0x898f86)
   line(pole(h-.046),pole(h+.046),.163,metal)
  }
  box(body,0,11.789,-r-.077,.063,.713,.064,metal)
  // Pale identification panels are visible. The numbers vary in
  // legibility, so retain only the small red strokes.
  for(let yaw of [-.917,.38]){
   const tag=group(0,y-.276,0,yaw,body)
   box(tag,0,0,r,.175,.071,.012,0xd9d2ba)
   for(let k=-3;k<=3;k++)box(tag,.019*k,k%2*.006,r+.007,.009,.036,.004,0xb64e37)
  }
  const [u,h,vv]=bushingTops[j]
  post(p,u,(y+h)*.5,vv,.043,h-y,0x55545a)
  for(let k=0;k<5;k++)post(p,u,y+.037+.028*k,vv,.068-.003*k,.017,0x75756a)
  post(p,u,h-.009,vv,.035,.041,metal)
  const zc=[252.568,254.613,253.61][j],xb=182.895+.048*(zc-253.59)
  const start=[xb,13.89,zc],end=[xb-.511,13.875,zc+.006]
  line(start,end,.019,steel)
  for(let k=0;k<4;k++){
   loop(start,end,.19+k*.16,.042,.123,0x524e49)
   loop(start,end,.156+k*.16,.068,.047,0x8a8475)
  }
  const fuse=[xb-.027,13.48,zc+.082]
  line(start,fuse,.027,0x585553)
  loop(start,fuse,.641,.041,.38,steel)
  for(let k=0;k<4;k++)loop(start,fuse,.391+k*.101,.05,.034,0x898b7d)
  line(end,[xb-.75,13.877,zc+.012],.013,steel)
  curve([xb-.735,13.877,zc+.012],[xb-.75,13.356,zc-.044],[xb-.464,13.289,zc+.135],fuse,.007)
  curve(fuse,[xb+.157,13.115,zc+.148],[u+(j===2?-.18:.33),13.005,vv-.082],bushingTops[j],.007)
  // Secondary wires drop below the mount and turn back below the
  // bottom lip. The oblique view shows red and dark conductors.
  for(let sign of [-1,1]){
   const ax=angle+.721*sign,s=Math.sin(ax),c=Math.cos(ax)
   const eye=[x+s*(r+.036),y-.114,z+c*(r+.036)]
   line([x,y-.114,z],eye,.029,metal)
   const turn=[x+s*(r+.052),11.254,z+c*(r+.052)]
   const col=sign===1?0x66332b:0x272930
   curve(eye,[x+s*.382,y-.219,z+c*.382],[x+s*.366,11.38,z+c*.366],turn,.015,col,7)
   curve(turn,[x+s*r,11.067,z+c*r],[183.284,11.231,253.476+sign*.217],pole(11.096),.014,col,7)
  }
 }
 // Slack loops at the upper drop, two splice cases and the separate
 // tie on the southwest end of the building service.
 for(let j=0;j<3;j++){
  const z=253.258+j*.074
  const at=t=>[183.724+.231*Math.cos(t),10.941+.244*Math.sin(t),z+.026*Math.sin(t)]
  for(let k=0;k<18;k++)line(at(k*pi/9),at((k+1)*pi/9),.009)
  curve(at(.84),[183.79,11.593,z],[183.279,11.285,z],pole(11.294))
 }
 serviceLine(p,pole(10.953),[183.871,10.886,253.292],.099,.021)
 for(let y of [9.116,9.402,9.868,10.121]){
  const [x,,z]=pole(y)
  line([183.389,y,z+.021],[x,y,z],.021,steel)
 }
 const tap=[183.51,8.848,253.85]
 line(pole(8.793),tap,.033,steel)
 for(let h of [8.834,8.852,8.926])line([tap[0],h,tap[2]],pole(8.887),.018)
 for(let [a,b] of [[[184.291,9.084,253.668],[184.952,9.083,253.702]],
  [[182.423,9.091,253.829],[181.938,9.112,253.918]]]){
  line(a,b,.063,black)
  for(let t of [0,.138,.877,1])loop(a,b,t,.071,.035,iron)
  curve(pole(9.178),[a[0],8.918,a[2]],[b[0],9.268,b[2]],b,.019)
  curve(a,[a[0],8.713,a[2]],[b[0],8.697,b[2]],b,.011)
  line(pole(9.127),a,.018)
 }
 // Leaf litter and short shoots follow the back edge of the asphalt.
 for(let j of [-1,1]){
  const z=253.67+j*.067
  curve([183.58,8.561,z-.136],[183.86,8.552,z-.37],[183.629,9.235,z-.338],pole(9.115),.019)
 }
 const save=seed
 seed=183253
 for(let i=0;i<637;i++){
  const x=range(175.87,198.36),z=256.412+(x-180.5)*.0097-r()**4*.35
  patch(q,x,z,range(.024,.123),range(.013,.075),pick([0x674637,0x855633,0xc39868,0xd19165]),'plain',.045).rotateZ(r()*tau)
 }
 for(let j=0;j<24;j++){
  const x=range(183.72,184.103),z=range(253.393,253.51)
  beam(q,[x,.029,z],[x+range(-.043,.046),range(.05,.217),z+range(-.054,.026)],.007,pick([0x5f6332,0x696d34,0x414422]))
 }
 seed=save
}
