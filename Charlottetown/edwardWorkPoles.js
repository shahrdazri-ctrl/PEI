// Street View source: Three hangers over the park (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=PlBbzK7OAWwsXyCVbaf7Rg&heading=111&pitch=18&fov=40.61
// The three primary wires drop from separate porcelain hangers to a
// common arm on the next pole. Keep the lower cable runs independent.
{
 const p=euston
 const poles=[[467.455,271.368,13.007],[466.665,304.328,11.804],[465.571,337.425,11.531]]
 const steel=0x82888b,clamp=0x555355
 const ground=(i,y,t=0)=>[poles[i][0]+t,y,poles[i][1]]
 const bracket=(x,z,h,s)=>{
  const foot=[x,h, z]
  beam(p,foot,[x+s*.426,h+.094,z],.028,steel)
  for(let i=0;i<5;i++)post(p,x+s*.394,h+.128+i*.027,z,.062,.019,clamp)
  return [x+s*.394,h+.267,z]
 }
 function light(x,z,reach,y,dz){
  const head=t=>[x+reach*t,y-.82*(1-t)**2.84,z+dz*t]
  for(let j=0;j<9;j++)beam(p,head(j/9),head((j+1)/9),.034,steel)
  post(p,x,y-.811,z,.157,.204,clamp)
  const q=group(...head(1),Math.atan2(-dz,reach),p)
  box(q,0,-.007,0,.652,.077,.243,0x616967)
  box(q,0,.046,0,.527,.044,.217,0x858c8b)
  post(q,0,.1,0,.043,.081,clamp)
  box(q,0,-.062,0,.461,.043,.204,0xefebd4,'lamp')
  luminaire(q,0,-.118,0)
 }
 for(let [i,[x,z,h]] of poles.entries()){
  utility(p,x,z,h)
  recordParcel(p,x,z,.281,.281,false,2)
  if(!i)continue
  box(p,x-.57,h-.207,z,1.58,.081,.1,steel)
  beam(p,[x-.101,h-.493,z],[x-1.018,h-.219,z],.019,clamp)
  for(let y of [h-1.58,h-1.03]){
   box(p,x-.149,y,z,.127,.288,.133,clamp)
   post(p,x-.246,y+.108,z,.044,.316,steel)
  }
 }
 for(let [j,h] of [12.55,11.58,10.59].entries()){
  const pin=bracket(...poles[0].slice(0,2),h-.199,1)
  const west=bracket(453.078,260.766,h-.493,1)
  for(let [x,y,z] of [pin,west]){
   beam(p,[x,y,z],[x+.049,y-.395,z-.088],.041,clamp)
   beam(p,[x,y-.27,z],[x+.127,y-.21,z-.138],.014,steel)
  }
  // Loop each lead back over its strain fitting.
  for(let [x,y,z] of [pin,west]){
   const trace=t=>[x-.397*t,y+.29*Math.sin(t*pi),z-.143*Math.sin(pi*t)]
   for(let i=0;i<7;i++)beam(p,trace(i/7),trace((i+1)/7),.013,clamp)
  }
  serviceLine(p,pin,west,.482,.013)
  for(let k of [1,2]){
   const [x,z,top]=poles[k],u=x-.602*j
   for(let i=0;i<4;i++)post(p,u,top-.141+i*.042,z,.049,.036,clamp)
   const end=[u,top+.02,z]
   serviceLine(p,k===1?pin:ground(1,poles[1][2]+.02,-.602*j),end,.86+.052*j,.013)
  }
 }
 for(let [i,y] of [6.71,7.231,8.864].entries()){
  const point=ground(0,y)
  serviceLine(p,[453.078,y-.262,260.766],point,i===2?.49:.805,i===2?.011:.024)
  serviceLine(p,point,ground(1,y-.38),.867,i===2?.011:.022)
  serviceLine(p,ground(1,y-.38),ground(2,y-.65),1.034,i===2?.011:.021)
 }
 // White riser and the loop below the hood near the residence.
 post(p,453.183,3.916,260.637,.063,7.796,0xb6b5af)
 for(let i=0;i<6;i++)post(p,453.183,1.31*i+.622,260.637,.069,.046,clamp)
 for(let j=0;j<2;j++){
  const pt=t=>[453.39+.235*Math.sin(t),7.76+.301*Math.cos(t),260.627+j*.044]
  for(let i=0;i<16;i++)beam(p,pt(i*pi/8),pt((i+1)*pi/8),.017,iron)
 }
 for(let x of [453.582,466.785]){
  const z=x<455?261.146:270.867
  const base=x<455?[453.078,6.469,260.766]:ground(0,6.711)
  beam(p,base,[x,6.405,z],.043,clamp)
  box(p,x,6.405,z,.385,.267,.255,0x4f4c47)
  serviceLine(p,[x-.131,6.61,z],[x+.291,6.69,z+.314],.428,.019)
 }
 light(466.665,304.328,-2.237,9.115,-.137)
 light(453.078,260.766,1.085,9.66,-1.331)
}
