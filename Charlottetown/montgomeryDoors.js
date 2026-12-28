// Street View source: Montgomery Hall main entrance (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=sJF83Z_9uYOV7juVWIPkMg&heading=329&pitch=0&fov=48.09
// The low link steps out from the hall at an oblique entrance. The
// colonnade beyond it faces across the lawn towards Cumberland Street.
{
 const p=euston,brick=0xb86349,metal=0xc8c7bd,cream=0xf0ede2
 function entry(x,z,a,width,base,top){
  const q=group(x,0,z,a,p),w=width/4
  box(q,0,(top+base)/2,-.218,width,top-base,.302,0x303339)
  for(let j=0;j<4;j++){
   const u=w*(j-1.5)
   part(q,plane,u,(base+top)/2,-.054,w-.039,top-base-.05,1,0x504d40,'displayGlass')
   box(q,u,base+.268,-.023,w-.049,.46,.035,0x755f4c,'sheet')
   box(q,u,base+1,.014,w,.067,.071,metal)
   if(j===1||j===2){
    const off=u+Math.sign(u)*(w*-.5+.143)
    beam(q,[off,base+.91,.087],[off,base+1.36,.087],.017,iron)
    for(let y of [.962,1.302])box(q,off,base+y,.053,.026,.023,.078,iron)
    decal(q,u,base+1.539,.009,.22,.114,'PUSH','#e2dbcf','#252627')
   }
  }
  for(let j=-2;j<=2;j++)box(q,j*w,(base+top)/2,0,.067,top-base,.107,metal)
  for(let y of [base+.029,base+2.102,top])box(q,0,y,.006,width,.066,.114,metal)
  box(q,0,top+.131,.16,width+.42,.195,1.146,cream,'sheet')
  box(q,0,top+.037,.67,width+.433,.039,.134,0x888784)
  for(let j of [-1,1])post(q,j*w,top+.016,.45,.102,.037,white,'lamp')
 }
 box(p,361.796,2.056,210.791,19.332,4.059,5.354,brick,'faceBrick')
 box(p,361.806,4.087,210.848,19.64,.168,5.624,cream,'sheet')
 box(p,361.806,3.961,213.556,19.64,.067,.123,0x877f78)
 entry(351.357,210.588,-1.16,3.687,.872,3.674)
 box(p,349.951,2.072,208.426,1.28,4.05,.819,brick,'faceBrick')
 box(p,348.727,1.265,208.894,3.797,.797,.25,brick,'faceBrick')
 box(p,348.727,1.674,208.894,3.88,.097,.296,0xd7c5ad)
 box(p,346.964,1.239,208.906,.389,.88,.38,brick,'faceBrick')
 box(p,350.753,3.906,210.23,3.238,.214,4.573,metal)
 // The eastern glazed entry and its stepped approach are in kentAdultEntry.
 box(p,368.12,1.352,213.503,1.011,.655,.121,0xb5886c,'sheet')
 box(p,368.12,1.352,213.572,.931,.574,.036,0x946d5c)
 box(p,371.051,3.829,213.667,.103,.117,.166,iron)
}
