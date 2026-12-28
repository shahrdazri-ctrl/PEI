// Street View source: Hose and open carton (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=u9Aa9FcwwDzDigtRnHisQg&heading=223&pitch=-7.5&fov=25.67
// High double loop and three longer loops over a loose upright.
// Wind each turn separately so there is clear air between the coils.
{
 const p=service
 entranceBoard(p,[-1.136,.488,1.679],[-1.018,1.959,1.662],.109,.087,0x917653)
 for(let y of [.735,1.542,1.755])post(p,-1.063,y,1.723,.009,.008,iron).rotation.x=pi/2
 const green=[0x217939,0x226537,0x2b9143,0x39a352,0x348048]
 function coil(x,y,z,r,h,tip,t,yaw,c){
  const path=[]
  for(let i=0;i<37;i++){
   const a=t-i*2*pi/36
   const u=z+r*Math.cos(a)*(1-.399*Math.sin(a))
   path.push(v(x+.041*Math.cos(a)+yaw*Math.sin(a)+.026*Math.sin(3*a),y+h*Math.sin(a),u))
  }
  const curve=new T.CatmullRomCurve3(path)
  part(p,new T.TubeGeometry(curve,46,.011,6,false),0,0,0,1,1,1,c)
  if(tip){
   const begin=path[36].toArray(),end=path[36].clone().add(v(.083,-.312,.054)).toArray()
   beam(p,begin,end,.012,c)
   const [x,y,z]=end
   beam(p,end,[x+.007,y-.065,z+.012],.023,0x977648)
   beam(p,[x+.007,y-.064,z+.012],[x+.009,y-.139,z+.017],.017,iron)
  }
 }
 coil(-1.005,1.121,1.731,.296,.534,false,2.37,-.12,green[0])
 coil(-.951,1.114,1.618,.304,.534,false,.94,-.089,green[2])
 coil(-.914,1.127,1.774,.267,.535,false,1.82,-.136,green[3])
 coil(-1.063,1.338,1.685,.193,.307,true,-.21,-.071,green[1])
 coil(-.918,1.431,1.647,.149,.234,false,1.133,-.046,green[4])
 // Sawtooth wire coming from the stair side of the corner.
 const clip=[-1.246,1.799,2.68]
 box(p,...clip,.065,.033,.084,iron)
 beam(p,clip,[-1.211,1.735,2.818],.008,soot)
 beam(p,[-1.211,1.735,2.818],[-.634,1.85,3.181],.005,soot)
 // Open carton with a dark X on the end facing Cumberland.
 const carton=group(-.842,.474,2.698,1.514,p)
 box(carton,0,.011,0,.337,.02,.62,0x6f513a,'wood')
 for(let s of [-1,1]){
  box(carton,s*.164,.161,.004,.011,.321,.63,0xa87750,'wood')
  box(carton,0,.159,s*.311,.326,.316,.009,0xa77b55,'wood')
  box(carton,0,.209,s*.299,.307,.204,.009,0x946944,'wood')
  box(carton,0,.164,.322,.019,.156,.006,0x34261e).rotation.z=s*.478
  box(carton,.114*s,.308,.321,.049,.012,.008,0xbba385)
 }
}
