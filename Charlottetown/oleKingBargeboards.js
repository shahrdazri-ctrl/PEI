// Street View source: Three scallops and the fretwork (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=aQogL9SSS7J5oYJes-ERHw&heading=344&pitch=15&fov=45.75
// Fretwork is cut all the way through the boards. The main peak
// has three scallops per side. The two narrow dormers each have
// one scallop and a curled tip below the pointed leaf at the peak.
{
 const p=euston,save=seed
 seed=3819163
 const q=group(98.883,0,183.083,0,p),blue=0x85a9c5
 function saw(x,y,z,s,large){
  const a=new T.Shape()
  const move=(x,y)=>a.moveTo(s*x,-y),line=(x,y)=>a.lineTo(s*x,-y)
  const arc=(x1,y1,x2,y2,x3,y3)=>a.bezierCurveTo(s*x1,-y1,s*x2,-y2,s*x3,-y3)
  function vent(u,t,w,h){
   const cut=new T.Path()
   cut.moveTo(s*u,-t)
   cut.lineTo(s*(u+w),-t-h*.76)
   cut.lineTo(s*(u+w*.149),-t-h)
   cut.closePath()
   a.holes.push(cut)
  }
  move(0,0)
  if(large){
   line(1.971,1.371)
   arc(2.027,1.606,1.852,1.797,1.724,1.517)
   arc(1.711,1.484,1.661,1.459,1.664,1.529)
   line(1.6,1.465)
   arc(1.671,1.269,1.201,.932,1.125,1.218)
   line(1.061,1.176)
   arc(1.184,.945,.711,.606,.619,.879)
   line(.55,.842)
   arc(.643,.578,.348,.471,.226,.481)
   arc(.083,.483,.037,.354,0,.22)
   line(0,0)
   function teardrop(x,y,w,h){
    const cut=new T.Path()
    cut.moveTo(s*x,-y)
    cut.bezierCurveTo(s*(x+w*.63),-y-h*.06,s*(x+w*.97),-y-h*.54,s*(x+w),-y-h)
    cut.bezierCurveTo(s*(x+w*.334),-y-h*.866,s*(x+w*.035),-y-h*.73,s*x,-y)
    a.holes.push(cut)
   }
   teardrop(.099,.177,.278,.193)
   teardrop(1.726,1.307,.188,.247)
   vent(.524,.484,.123,.101)
   vent(.998,.823,.143,.132)
   vent(1.48,1.164,.151,.147)
  }else{
   line(.739,.58)
   arc(.794,.777,.63,.886,.568,.716)
   arc(.493,.498,.358,.541,.323,.704)
   line(.278,.668)
   arc(.303,.51,.17,.516,.114,.433)
   arc(.048,.353,.047,.292,0,.231)
   line(0,0)
   vent(.106,.241,.123,.113)
   const o=new T.Path()
   o.absellipse(s*.656,-.645,.048,.074,0,tau,false,s*.326)
   a.holes.push(o)
  }
  const cut=new T.ExtrudeGeometry(a,{depth:.043,bevelEnabled:false,curveSegments:7,steps:1})
  part(q,cut,x,y,z,1,1,1,blue)
 }
 for(let s of [-1,1]){
  saw(0,7.355,.387,s,true)
  saw(-3.208,6.697,.099,s,false)
  saw(3.219,6.68,.114,s,false)
 }
 // Blue flower boxes with two square brackets under each one.
 const petal=new T.IcosahedronGeometry(1,0)
 for(let [x,h,z] of [[-2.532,1.516,.32],[0,4.251,.46],[2.532,1.518,.32]]){
  box(q,x,h,z,1.545,.163,.238,0x7293ae)
  box(q,x,h+.077,z,1.561,.037,.248,0x95b2c2)
  for(let s of [-1,1]){
   box(q,x+s*.388,h-.167,z-.135,.058,.303,.092,0x5d788f)
   beam(q,[x+s*.388,h-.258,z-.115],[x+s*.388,h-.08,z+.071],.021,0x7a90a2)
  }
  for(let j=0;j<38;j++){
   let pos=range(-.694,.694)
   part(q,petal,x+pos,h+.118,z+range(-.067,.071),.062,range(.031,.086),.051,pick([0xb76736,0xeaad47,0xe4dec7,0x91a13f,0x848932]))
  }
 }
 seed=save
}
