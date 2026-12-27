// Street View source: Iron scrolls at 184 (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=CzKRq_y4fJ1f3BL4F-FYSg&heading=10&pitch=-4&fov=36.35
// Concrete flights below a weathered landing. Each slender railing
// panel has two inward scrolls and a pair of low horizontal rails.
{
 const p=weymouth,save=seed
 seed=400157
 const q=group(-150.993,0,12.728,pi,p)
 const wall=0x999287,black=0x252528,frost=0xc0b9a6
 const top=1.157,drop=.174,tread=.258
 box(q,0,.583,.237,1.484,1.167,.782,wall,'cement')
 box(q,0,1.178,.217,1.536,.068,.826,0xb3ab99,'cement')
 box(q,0,1.237,.061,1.044,.111,.211,0x473634,'wood')
 for(let i=0;i<5;i++){
  const y=top-(i+1)*drop,z=.762+i*tread
  box(q,0,y*.5,z,1.463,y,tread+.013,wall,'cement')
  box(q,0,y-.007,z+.015,1.49,.051,tread+.013,0xaba192,'cement')
  box(q,0,y-.039,z+.153,1.438,.013,.011,0x706961)
 }
 const at=z=>1.209-Math.min(1,Math.max(0,(z-.595)/1.523))*1.023
 for(let s of [-1,1]){
  const side=group(.744*s,0,0,s*pi*.5,q)
  // Areas of flaking brown paint and exposed concrete at the landing.
  for(let j=0;j<64;j++){
   const z=range(.013,.62),y=range(.17,1.098)
   if(Math.sin(z*6+y*3)+Math.sin(y*10-z*3)<.145)continue
   const rr=range(.045,.117)
   const outline=[]
   for(let i=0;i<8;i++){
    const a=tau*i/8,radius=rr*range(.443,1.392)
    outline.push([-z*s+radius*Math.cos(a),y+radius*Math.sin(a),.002+j*.00008])
   }
   face(side,outline,pick([0x503b2e,0x574137,0x755648]))
  }
  const x=s*.691
  const spiral=(z,y,t)=>{
   const at=k=>{
    const theta=k*1.72*tau/18-pi*.5
    return [x,y+(1-.041*k)*.117*t*Math.sin(theta),z+(1-.039*k)*.081*t*Math.cos(theta)]
   }
   for(let i=0;i<18;i++)beam(q,at(i),at(i+1),.0088,black)
   return at(0)
  }
  for(let z of [.105,.602,1.125,1.602,2.063]){
   const y=at(z)
   post(q,x,y+.417,z,.018,.945,black)
   post(q,x,y+.029,z,.035,.054,black)
   if(z<=.602){
    post(q,x,y+.917,z,.022,.092,black)
    post(q,x,y+.978,z,.032,.058,black)
   }
  }
  for(let [a,b] of [[.105,.602],[.602,1.125],[1.125,1.602],[1.602,2.063]]){
   for(let y of [.173,.802,.878])beam(q,[x,at(a)+y,a],[x,at(b)+y,b],y>.862?.026:.013,black)
   const z=(a+b)*.5,y=at(z)+.501
   const g=spiral(z+.043,y+.152,1),h=spiral(z-.043,y-.152,-1)
   beam(q,g,h,.011,black)
   for(let u of [-.111,.111])beam(q,[x,at(z+u)+.168,z+u],[x,at(z+u)+.802,z+u],.009,black)
  }
  post(q,x,.337,2.064,.021,.341,black)
 }
 const walk=(x,z)=>.121+.033*softstep(9.496,10.874,z)
 pathSlope(p,-150.914,9.473,-151.008,10.858,1.371,walk,'cement',frost,3)
 seed=save
}
