// Street View source: The first pair of utility spans (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=mtQiKptAGa2ezlKZN68r3g&heading=44&pitch=-13&fov=100
// Two different runs along the one-way section. The pole beside the
// off-road vehicle has a strapped white pipe and a small no-parking sign.
{
 const near=[234.661,8.116,10.652,true,true]
 const far=[272.819,8.312,10.712,true]
 // The last span ends at the leaning pole in fitzroyJunctionPole.
 const row=[[205.785,7.871,10.752,null],near,far]
 powerRun(p,row,[6.604,7.438,8.512,10.131],.452,-1)
 powerRun(p,[[207.582,-4.376,8.833,null],[235.217,-4.924,8.704],[251.318,-4.694,8.919],[283.284,-4.727,8.881]],[8.168,8.308,8.941,9.117,10.41],.375)
 for(let [x,z,h] of [near,far]){
  const top=group(x,h-.656,z,0,p)
  box(top,0,.044,0,.155,.153,2.336,0x94816b,'barkpole')
  for(let j of [-1,1]){
   beam(top,[0,-.686,0],[0,.023,j*.768],.022,0x5c5a52)
   post(top,0,.19,j*1.068,.059,.156,0x383f4c)
   for(let y of [.156,.203,.239])post(top,0,y,j*1.068,.085,.024,0x48505a)
  }
 }
 for(let k=1;k<row.length;k++){
  const [x,z,h]=row[k-1],[u,t,g]=row[k]
  for(let j of [-1,1])serviceLine(p,[x,h-.378,z+j*1.068],[u,g-.378,t+j*1.068],.372,.013)
 }
 const postside=group(far[0],0,far[1],pi+.442,p)
 post(postside,.174,1.753,.076,.047,3.487,0xe6e8e3)
 post(postside,.174,5.042,.076,.026,3.153,0x393733)
 for(let h of [.402,1.291,2.055,2.44,3.362]){
  beam(postside,[-.113,h,.138],[.189,h,.128],.012,0x8f8988)
 }
 box(postside,.175,1.767,.11,.213,.27,.136,0x868883)
 box(postside,.173,1.764,.193,.177,.249,.028,0xa3a8a6)
 box(postside,-.052,1.754,.164,.212,.343,.032,0xb7b9b3)
 sign(postside,-.052,1.754,.182,.205,.339,'#e9eee4',(g,t)=>{
  t('P',.104,.156,.176,.103,'#242327')
  g.strokeStyle='#a52126';g.lineWidth=.022
  g.beginPath();g.arc(.103,.143,.091,0,tau);g.stroke()
  g.beginPath();g.moveTo(.037,.073);g.lineTo(.168,.211);g.stroke()
  t('←',.102,.284,.081,.129,'#28272b')
 })
 for(let y of [2.434,2.508,2.742])box(postside,-.039,y,.15,.114,.043,.019,0xb49c43)
}
