// Street View source: Blue shingles at Kent and Weymouth (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=xPLBOgiXJfvN8pT-6eYSyA&heading=306&pitch=6&fov=88.24
// Paired dormers on the blue corner house. The flue visible from Kent
// is the one behind the Weymouth dormer. Heights use the campus datum.
function marineSash(p,x,y,w,h,split=0,shade=0){
 const q=group(x,y,0,0,p),trim=0xeee9df,red=0x8a352a
 box(q,0,0,.034,w,h,.079,trim)
 box(q,0,0,.082,w-.126,h-.147,.028,red)
 const a=w-.221,b=h-.261
 part(q,plane,0,0,.098,a,b,1,shade===2?0x867967:shade===1?0x989892:0x393638,'glass')
 if(shade===1){
  for(let j=0;j<15;j++)box(q,0,b*(.478-j*.047),.104,a,.014,.009,0xb4afa5)
 }else if(shade===2){
  for(let i=0;i<14;i++)box(q,(i-6.5)*a/14,0,.104,a/14,b,.008,i%2?0x797368:0x655f54)
 }
 if(split!==1)box(q,0,.006,.119,a+.043,.048,.041,red)
 if(split)box(q,0,0,.121,.042,b,.038,red)
 box(q,0,h/2,.059,w+.055,.043,.146,trim)
 box(q,0,-h/2,.078,w+.048,.059,.165,trim)
}
{
 const p=group(172.984,1.2,232.447,0,euston)
 const w=9.808,d=7.954,blue=0x204477,trim=0xece9df,cap=0x59585a
 const west=group(-w/2,0,-d/2,-pi/2,p),drive=group(0,0,-d,pi,p)
 box(p,0,1.71,-d/2,w-.035,6.083,d-.036,0x8792a8,'cement')
 box(p,0,7.625,-d/2,w,5.76,d,blue,'cedar')
 for(let [q,width] of [[p,w],[west,d],[drive,w],[group(w/2,0,-d/2,pi/2,p),d]]){
  for(let [y,h,l] of [[5.189,.149,.092],[7.999,.081,.067],[10.334,.094,.091]]){
   box(q,0,y,l/2,width+.019,h,l,trim)
  }
  for(let s of [-1,1])box(q,s*(width/2-.049),7.593,.026,.107,5.732,.056,trim)
 }
 hip(group(0,0,.36,0,p),w+.577,d+.72,10.562,3.615,cap)
 for(let s of [-1,1]){
  box(p,0,10.518,-d/2+s*(d/2+.634),w+1.175,.114,.124,trim)
  box(p,s*(w/2+.554),10.518,-d/2,.128,.119,d+1.294,trim)
 }
 // The two dormer cheeks terminate inside the main hip.
 for(let q of [p,west]){
  const window=group(q===p?-.022:-.071,0,.084,0,q)
  box(window,0,11.963,-1.659,1.844,1.775,3.317,0xc9cfd4,'side')
  hip(group(0,0,.103,0,window),1.975,2.982,12.852,.607,cap)
  for(let s of [-1,1])marineSash(window,s*.392,11.992,.796,1.264,0,q===p?1:0)
  box(window,0,11.172,.031,1.88,.153,.124,trim)
 }
 box(p,.382,14.121,-3.531,.648,2.346,.738,0xa04d34,'redBlock')
 box(p,.382,15.282,-3.531,.705,.102,.787,0x93422f,'redBlock')
 marineSash(p,-3.056,7.277,1.146,1.012,1)
 marineSash(p,-.528,9.477,.995,1.649,0,1)
 for(let k=0;k<10;k++)box(p,-.528,8.943+k*.092,.142,.729,.086,.018,k%2?0xd4d0c8:0xdcd9d3)
 for(let x of [-.648,-.409])box(p,x,8.816,.122,.02,.213,.019,trim)
 marineSash(p,3.074,9.534,.917,1.696)
 marineSash(west,-2.181,9.412,.984,1.697)
 marineSash(drive,3.118,7.046,.879,.899,1)
 marineSash(drive,.996,8.791,.851,.816,1)
 for(let s of [-1,1]){
  marineSash(drive,-2.358+s*.367,6.645,.769,1.35)
  marineSash(drive,-1.354+s*.478,9.476,.758,1.402)
 }
 // Separate mitred cheeks. The shorter bay has its own cap, while
 // the Weymouth bay runs up to the main soffit.
 for(let [wall,x,tall] of [[p,.712,false],[west,1.631,true]]){
  const q=group(x,0,0,0,wall),a=tall?2.176:1.806,b=tall?.726:.678
  const depth=tall?.724:.669,h=tall?10.373:7.988
  const lip=[[-a,0],[-b,depth],[b,depth],[a,0]]
  recordParcel(q,0,depth/2,b*2,depth,false,2)
  for(let i=0;i<3;i++){
   const [x,z]=lip[i],[u,v]=lip[i+1],len=Math.hypot(u-x,v-z)
   const r=group((x+u)/2,0,(z+v)/2,-Math.atan2(v-z,u-x),q)
   box(r,0,2.171,-.079,len,6.02,.158,0x81879a,'cement')
   box(r,0,(h+5.22)/2,-.074,len,h-5.22,.148,blue,'cedar')
   box(r,0,5.198,.022,len+.054,.147,.081,trim)
   box(r,0,7.979,.054,len+.056,.098,.116,trim)
   for(let s of [-1,1])box(r,s*(len/2-.021),(h+5.269)/2,.029,.066,h-5.269,.072,trim)
   marineSash(r,0,tall?6.71:6.808,i===1?1.151:.989,tall?1.913:1.83,0,tall?0:2)
   if(tall)marineSash(r,0,9.402,i===1?1.096:.968,1.708,0,i===1?1:0)
   else face(q,[[x*1.096,8.034,z*1.166],[u*1.096,8.034,v*1.166],[u*.527,8.623,-.025],[x*.527,8.623,-.025]],cap,'roof')
   if(i===1){
    box(r,0,4.904,.015,1.082,.492,.074,0x45423b)
    for(let t of [-1,1])box(r,t*.236,4.904,.062,.434,.367,.027,0x5b4d43,'wood')
   }
  }
 }
 // Two condensers stand on open galvanized frames. The line set from
 // the right unit runs left, above the fan of the nearer machine.
 for(let x of [-3.999,-2.328]){
  const g=group(x,5.5,.006,0,p)
  box(g,0,0,.238,.933,.753,.457,0xd8d2c2)
  post(g,-.093,0,.476,.311,.037,0x454741).rotation.x=pi/2
  for(let k=-8;k<=8;k++){
   let t=k*.034
   box(g,-.093,t,.503,2*Math.sqrt(.301**2-t*t),.013,.019,0xa6a59a)
  }
  for(let s of [-1,1]){
   for(let z of [.077,.445])box(g,s*.389,-.875,z,.051,1.011,.047,0xb9b6a8)
   for(let y of [-.405,-.934])box(g,0,y,.454,.867,.05,.052,0xc5c2af)
  }
  box(g,.332,.199,.477,.152,.066,.011,0x8e998c)
  recordParcel(g,0,.242,.934,.493,false,2)
 }
 for(let path of [[[-4.467,7.741],[-4.467,6.326],[-4.387,6.234],[-2.037,6.234],[-1.951,6.14],[-1.951,5.875]],
  [[-4.714,10.396],[-4.714,4.751]],[[4.861,10.38],[4.861,4.476]]]){
  for(let j=1;j<path.length;j++)beam(p,[...path[j-1],.164],[...path[j],.164],.044,trim)
 }
 for(let x of [4.29,4.534]){
  box(p,x,6.206,.107,.219,.33,.17,0x656661)
  post(p,x,6.25,.205,.078,.092,0xa1a79f).rotation.x=pi/2
  post(p,x,5.547,.091,.017,.981,iron)
 }
 post(p,4.412,8.27,.114,.027,3.869,iron)
}
