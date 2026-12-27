// Street View source: Swiss Chalet patio (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=kLK-rmxorsL5rIZeAtZcTQ&heading=206&pitch=4&fov=100
{
 // The restaurant patio side visible through the parking lot belongs to
 // the building on Eden. Complete the back of that same shell.
 let g=group(194.97,0,31.91,0,eden)
 for(let s of [-1,1])box(g,5.541*s,1.666,-3.736,1.678,3.233,7.49,0x998477,'tin')
 box(g,0,4.135,-.466,13.427,1.575,1.227,0x2f3035,'tin')
 box(g,0,3.327,-.399,13.528,.119,1.221,0x272729)
 for(let x of [-6.303,-4.494,-1.943,.223,6.251])box(g,x,1.829,.229,.158,3.108,.221,0x46362a)
 arcade(g,.002,.045,12.433,8,[1],{base:.243,high:3.081,head:2.041,trim:0x473a2f})
 sign(g,-2.834,2.023,.339,1.144,1.369,'#5391b5',(c,t)=>{
  c.fillStyle='#e6e6d1';c.beginPath();c.ellipse(.598,.578,.471,.164,-.363,0,tau);c.fill()
  t('WELCOME',.553,.183,.152,.972)
 })
 sign(g,1.148,1.71,.351,1.19,1.138,'#c6b09c',(g,t)=>{
  g.strokeStyle='#a2252a';g.lineWidth=.071
  for(let i=0;i<5;i++){g.beginPath();g.moveTo(.193+.207*i,.011);g.lineTo(.963-.198*i,1.131);g.stroke()}
  g.strokeRect(.092,.053,1.029,1.035)
 })
 channelLetters(g,.016,3.827,.178,2.436,.295,'BUEN AMIGO','#d98650','900',4)
 sign(g,.017,4.402,.191,1.433,.714,'#303032',(g,t)=>{
  g.fillStyle='#d58b51';g.beginPath();g.ellipse(.701,.437,.519,.171,0,0,pi);g.fill()
  g.fillRect(.163,.392,1.077,.051)
  g.strokeStyle='#da8e5b';g.lineWidth=.028
  for(let j=0;j<3;j++){
   let x=.436+.191*j
   g.beginPath();g.moveTo(x,.32);g.bezierCurveTo(x+.176,.19,x-.14,.116,x+.076,.043);g.stroke()
  }
 })
 apronLot(p,-77.298,-57.843,-38.467,-5.215,0xc4b6a6,'washed',.024)
 apronLot(p,-81.083,-76.279,-28.854,-5.312,0xdac0a3,'lot',.025)
 for(let i=0;i<26;i++){
  let x=range(-80.892,-76.49),z=range(-25.766,-5.467)
  plant(p,x,z,range(.064,.225),range(.076,.222),0x6d7135)
 }
 park(p,-78.293,-15.42,.046,0x9e2726,0)
 let a=group(-73.671,0,-9.251,pi*.5,p)
 post(a,0,.571,0,.432,1.057,0xafa896,'cement')
 for(let k of [-1,1])box(a,k*.774,2.294,0,.118,3.535,.112,0x88837a)
 box(a,0,2.863,0,1.691,2.154,.211,0x989794)
 box(a,0,2.881,.109,1.543,2.067,.047,0xbbbaa9)
 for(let [x,z,rad,ht,c] of [[-82.11,-23.139,2.273,5.894,0x8c793c],[-83.481,-29.562,2.871,6.761,0x496430],[-77.615,-28.787,2.084,4.034,0x445b36],[-86.322,-24.481,2.568,5.175,0x334935]])plant(p,x,z,rad,ht,c)
}
