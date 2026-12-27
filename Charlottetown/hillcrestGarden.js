// Street View source: White picket fence (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=JxgsQgkYOJAuHVP2cghDcg&heading=65&pitch=0&fov=100
// Hip garage at the end of the picket fence, on a shared asphalt apron.
// Room for the low strip of grass between the bins and the tyre tracks.
{
 let q=group(90.915,0,12.975,pi,p)
 walls(q,5.756,6.667,2.763,0xe3e1d2,.162)
 hip(q,5.929,6.711,2.764,1.843,0x685847)
 serviceBay(q,0,.085,.078,5.009,2.226,0xf0efea,0)
 for(let x of [-1.634,1.602])box(q,x,1.233,.186,.168,.036,.036,0x7c7e7a)
 apronLot(p,86.917,94.123,2.744,13.643,0xa79e94,'road')
 park(p,88.98,8.007,-2.883,0x99262a,1)
 grove(p,[[88.457,17.923,12.754,4.047,0x35552c],[91.825,20.901,9.992,3.419,0x41572e],[86.899,11.988,3.811,1.617,0x586a23],[84.845,16.554,9.142,2.347,0x374829]])
 permitSign(p,94.01,3.191,pi-.089)
 let m=group(103.925,0,7.394,pi,p)
 const chalk=0xf1efe6,shale=0x47504e
 walls(m,9.911,11.398,4.431,chalk,1.253)
 gable(m,10.334,11.524,4.478,3.569,chalk,0x735744)
 box(m,0,.814,.031,9.932,.877,.083,0xa59486,'cement')
 for(let [x,y,w,h] of [[.034,6.191,.877,.777],[-1.108,3.622,1.013,.626],[3.021,3.11,1.173,1.769]]){
  pane(m,x,y,.083,w,h,1,white,true)
  shutterPair(m,x,y,.081,w,h,shale)
 }
 pane(m,-1.163,.948,.849,.728,.537,2)
 box(m,-1.124,.931,.383,1.031,.687,.771,0x79726a,'cement')
 for(let i of [-1,1])beam(m,[i*4.964,.629,.106],[i*4.955,4.39,.107],.055,0xd6d1c2)
 beam(m,[-4.917,.641,.094],[-6.787,.523,.831],.071,0xd6d3cd)
 box(m,-1.941,2.544,.132,.197,.294,.117,0x7f796e)
 post(m,-1.718,3.312,.151,.023,4.301,0x6c604f)
 serviceLine(m,[-1.718,5.334,.141],[-4.748,6.664,12.967],.283)
 let side=group(4.979,0,-5.637,pi*.5,m)
 pane(side,-2.567,2.746,.092,.928,1.346)
 let rear=group(98.881,0,16.269,pi,p)
 walls(rear,5.652,6.223,4.717,chalk,.487)
 gable(group(-2.827,0,-3.115,-pi*.5,rear),6.251,5.773,4.686,1.444,chalk,0x665851)
 entryGlass(rear,-.655,.783,.128,white)
 pane(rear,.638,2.733,.088,1.152,1.018)
 steps(rear,-.681,.019,.792,1.336,4,.273,iron)
 // The short retaining wall has large aggregate showing on both
 // faces and a continuous uneven line of pale round stones across the top.
 box(p,101.786,.252,3.39,15.408,.48,.387,0x99806c,'cement')
 let stoneGeo=new T.DodecahedronGeometry(.94,0)
 for(let j=0;j<3;j++)for(let x=94.178;x<109.356;){
  let w=range(.137,.426)
  let stone=part(p,stoneGeo,x+w*.5,.126+.164*j+range(-.046,.051),3.228,.598*w,.128,.158,pick(j===2?[0xc6bbb2,0xa49583,0xb59d84,0x958873,0xcabaaa]:[0x8e705b,0x816859,0xb49275,0x6a5d50]),'cement')
  stone.rotation.z=range(-.41,.325)
  x+=w
 }
 const slope=(x,z)=>{
  let f=T.MathUtils.smoothstep(x,93.818,94.896)*T.MathUtils.smoothstep(-x,-110.482,-109.451)
  let bank=T.MathUtils.smoothstep(z,3.32,3.676)*f
  return [.022+(.429+.217*T.MathUtils.smoothstep(z,3.672,7.418))*bank*(1-.567*T.MathUtils.smoothstep(z,11.786,18.337)),.014,0,.077]
 }
 gardenSurface(p,94.128,110.634,3.353,18.341,slope,.251)
 for(let x=99.244;x<108.114;x+=.846)pathSlope(p,x,7.099,x+.866,7.139,1.009,(u,t)=>slope(u,t)[0], 'lot',0x725340,4)
 let garden=group(0,.552,0,0,p)
 plant(garden,98.702,4.912,1.247,2.198,0x526330)
 plant(garden,100.773,6.665,.643,1.782,0x50732d)
 gardenFringe(p,[94.582,6.128],[95.479,7.822],.527,2.628,1996,[0x596723,0x889336,0x989739,0xa37636,0x6e7229],(x,z)=>slope(x,z)[0])
 gardenFringe(p,[94.426,3.141],[109.518,3.112],.083,.167,529,[0x616125,0x6f772f,0x5d7135])
 for(let x of [96.052,96.923]){
  let a=group(x,.518,6.995,0,p)
  box(a,0,.289,0,.441,.562,.447,0x685443,'wood')
  for(let k=0;k<6;k++)post(a,0,.627+k*.063,0,.126+k*.016,.079,0xcbd249)
  for(let j=0;j<5;j++)plant(a,range(-.16,.16),range(-.12,.18),.189,1.277,pick([0x786d2c,0x54651f,0x965c21]))
 }
}
