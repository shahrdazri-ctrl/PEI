// Street View source: Gaudet’s Auto Body (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=CBR7XZ2Lxm2X5oxtz1o4Hg&heading=153&pitch=0&fov=96.32
{
 // Gaudet's. Gable seen from both 4 and 6 Eden. Keep the right service bay open.
 const garage=group(69.72,0,11.69,pi,p)
 const c=0x786661,slate=0x545976, ink='#263758',badge='#24548a'
 const w=15.78,d=16.75,h=3.46
 box(garage,0,1.71,-d+.104,w,h,.205,c)
 box(garage,0,.034,-d/2,w,.077,d,0x787473,'cement')
 for(let side of [-1,1]){
  box(garage,side*7.83,1.748,-d*.5,.166,h,d,c)
  box(garage,side*7.83,.178,-d*.5,.189,.356,d,0x746f6b)
  box(garage,side*7.88,1.78,-.069,.106,h,.263,0x665955)
  drain(garage,side*7.78,h)
 }
 box(garage,-1.99,1.76,-.109,11.8,h,.225,c)
 box(garage,7.33,1.754,-.109,1.012,h,.225,c)
 box(garage,5.364,3.109,-.108,3.046,.733,.222,c)
 box(garage,0,3.337,.009,w+.1,.194,.128,0x5c4943)
 gable(garage,w,d,h,3.35,slate,0x9e9588)
 // A boxed jamb, side runners, raised sectional door, compressor, storage and service hose.
 for(let x of [3.98,6.84]){
  box(garage,x,1.42,.003,.127,2.84,.153,0x423b38)
  box(garage,x,2.65,-1.841,.071,.079,3.75,0x928d84)
 }
 box(garage,5.43,2.773,-1.56,2.79,.138,3.12,0x938d89)
 for(let j=0;j<6;j++)box(garage,5.43,2.681,-j*.52,2.78,.036,.055,iron)
 box(garage,5.43,1.57,-5.63,4.47,3.24,.13,0x433f3b)
 box(garage,3.02,1.57,-3.02,.159,3.24,5.32,0x3c3431)
 post(garage,6.19,.62,-1.99,.262,1.24,0x495956)
 for(let j=0;j<2;j++)post(garage,6.19,.19+.78*j,-1.99,.27,.068,0xd0cca7)
 post(garage,6.19,1.331,-1.99,.069,.21,iron)
 box(garage,4.09,.58,-3.19,1.39,1.16,.824,0x6d241e)
 for(let k=0;k<5;k++)box(garage,4.09,.258+k*.189,-2.765,1.33,.038,.062,0x8f8b84)
 box(garage,6.36,1.07,-3.21,.199,2.14,.235,iron)
 beam(garage,[6.36,1.71,-3.21],[6.94,2.35,-3.57],.038,0x9c9284)
 for(let k=0;k<4;k++){
  post(garage,5.82,.198+k*.31,-4.56,.454,.292,0x242729)
  post(garage,5.82,.185+k*.31,-4.56,.457,.019,0x35393b)
 }
 for(let d of [-.55,.47])post(garage,5.41+d,.348,-.35,.217,.651,0xe1daca)
 for(let k=0;k<3;k++){
  let pt=t=>[7.01+.245*k+.761*Math.cos(t),.121+.08*k+.073*Math.sin(t),.936+.453*Math.sin(t)]
  for(let j=0;j<18;j++)beam(garage,pt(j*tau/18),pt((j+1)*tau/18),.016,0xab7427)
 }
 let doorBay=serviceBay(garage,.318,0,.014,2.97,2.79,0xe6e7eb,2)
 decal(doorBay,0,2.463,.159,2.69,.216,'APPRAISAL CENTRE','#d5d6da','#283d69')
 sign(garage,-5.18,2.849,.119,4.13,.634,'#dbdedc',(g,txt)=>{
  g.fillStyle=badge;g.fillRect(1.924,0,2.26,.634)
  txt('/// CSN',.97,.251,.413,1.83,badge,'italic 900')
  txt('COLLISION CENTRE',.97,.503,.132,1.61,ink,'italic 600')
  txt('GAUDET’S',3.003,.341,.38,2.058,'#f8f7eb','italic 800')
 })
 sign(garage,-2.52,2.886,.139,.944,.99,'#dfdddc',(g,txt)=>{
  txt('CSN',.473,.17,.178,.743,badge,'italic 900')
  g.fillStyle=badge;g.fillRect(.051,.268,.841,.23)
  txt('Gaudet’s',.473,.387,.166,.7)
  txt('COLLISION',.471,.622,.09,.691,ink)
  txt('REPAIR',.471,.757,.113,.751,ink)
 })
 for(let x of [-6.71,-4.415]){
  let isDoor=x< -6
  let y=isDoor?1.28:1.91
  box(garage,x,y,.045,1.129,isDoor?2.23:1.164,.104,0xcccaca)
  box(garage,x,y,.112,.999,isDoor?2.04:1.027,.045,0x30404b,'glass')
  box(garage,x,isDoor?1.294:1.933,.166,isDoor?.96:.079,isDoor?.089:1.04,.065,white)
 }
 box(garage,-6.69,.115,.31,1.175,.24,.677,0xc1aa64)
 box(garage,-6.38,1.18,.188,.058,.26,.051,iron)
 decal(garage,-4.163,2.082,.2,.401,.235,'OPEN','#183642','#fd6447')
 post(garage,-1.39,1.82,3.16,.042,3.64,0x9a9a94)
 box(garage,-1.39,3.04,3.16,.13,1.22,1.31,0x9ea0a3)
 for(let i of [-1,1]){
  sign(garage,-1.39+i*.073,3.04,3.16,1.27,1.17,'#e8e8e3',(g,txt)=>{
   txt('CSN',.635,.268,.39,1.068,ink,'italic 900')
   txt('COLLISION CENTRE',.635,.561,.112,1.163,ink)
   g.fillStyle=badge;g.fillRect(0,.677,1.27,.521)
   txt('GAUDET’S',.635,.931,.226,1.16,'#fff','italic 700')
  },pi*.5*i)
 }
 let wall=group(7.92,0,-d*.5,pi*.5,garage)
 door(wall,2.65,.12,0,0xe7e1d6)
 for(let x of [-4.51,-.99])pane(wall,x,2.16,0,.866,1.132)
 for(let k=0;k<4;k++)container(p,61.29,13.64+k*.82)
 shade(garage,0,-7.2,23.5,24)
 apronLot(p,61.93,90.26,5.4,25.26,0xf1e9db,'lot',.023)
 apronLot(p,61.93,74.25,5.47,11.84,0x8d8583,'road',.025)
 for(let i=0;i<=5;i++)patch(p,67.29+i*2.887,8.63,.127,4.99,0xeae7db,'plain',.043)
 patch(p,74.38,11.11,14.65,.113,0xf2f0e8,'plain',.048)
 park(p,71.92,8.57,pi+.012,0x8b2727,0)
 park(p,68.74,8.52,-.016,0xe7e9e9,1)
 for(let [z,c,k] of [[8.79,0xb93231,1],[11.63,0xe7e5de,0],[15.05,0x666968,1],[22.36,0x27252d,0]])park(p,85.62,z,-pi/2+.042,c,k)
 fence(p,89.09,5.91,89.09,26.76,1.68,0x988366)
 post(p,78.76,2.83,24.87,.683,5.66,0xd2d2cc)
}
