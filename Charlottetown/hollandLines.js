// Street View source: Painted spaces behind the signs (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=u02XmDigVDjAihl4_MDQAQ&heading=329&pitch=-6.5&fov=70.89
// Four rows of worn paint. At the two drives, short white marks are
// square to the road. Their ends die into the grass at different depths.
{
 const yellow=[0xd9b461,0xcaa354,0xcba862,0xd2b166,0xd1b076]
 function stroke(x,z,u,t,pale=false,w=.095){
  const d=Math.hypot(u-x,t-z),n=Math.ceil(d/.372)
  const point=(f,a,y=.011)=>at(x+(u-x)*f+(t-z)*a/d,z+(t-z)*f-(u-x)*a/d,y)
  const c=pale?0xd2d4d0:pick(yellow)
  for(let j=0;j<n;j++){
   const a=j/n,b=(j+1)/n,x0=-w*.5+range(-.005,.003),x1=w*.5+range(-.005,.004)
   face(p,[point(a,x0),point(b,x0),point(b,x1),point(a,x1)],c,'plain')
   const count=pale?1:3
   for(let k=0;k<count;k++){
    const s=range(a,b),h=range(-w*.5,w*.5)
    let width=range(.005,.039),l=range(.007,.106)/d
    face(p,[point(s,h,.013),point(s+l,h-.009,.013),point(s+l,h+width,.013),point(s,h+width,.013)],
     pick([0x8a8782,0xa49379,0x9c9068,0xb9ac87]),'road')
   }
  }
 }
 const row=(a,b,entries,n,step,drift)=>{
  for(let [z,t,x=a(z),u=b(t)] of entries)stroke(x,z,u,t)
  const [start,other]=entries.at(-1)
  for(let i=1;i<=n;i++){
   const z=start-step*i+range(-.097,.079),t=other-step*i+range(-.102,.073)
   if(Math.min(z,t)>46.33)stroke(a(z)+drift*i,z,b(t)+drift*i,t)
  }
 }
 // The first three intervals on each side are visible from the street.
 // Continue their rhythm where the distant yellow ends merge together.
 row(z=>collegeLeft(z)+.109,z=>255.93+(111-z)*.006,[[111.648,108.647],[108.489,105.488],[105.376,102.335]],19,3.068,.003)
 row(z=>261.551+(110-z)*.007,z=>266.902+(110-z)*.004,[[108.615,111.534],[105.591,108.554],[102.513,105.424]],19,3.068,.002)
 row(z=>267.519+(110-z)*.004,z=>273.043+(110-z)*.006,
  [[108.602,112.296],[105.703,109.321],[102.846,106.509],[99.811,103.632]],18,3.025,.002)
 row(z=>283.762+(109-z)*.007,z=>278.569+(109-z)*.006,
  [[109.318,112.763,283.842,278.585],[106.276,109.474,283.568,278.598],
   [103.412,106.381,283.248,278.517],[100.204,103.078,283.199,278.748],
   [97.095,99.877,283.079,278.858],[94.365,96.966,282.622,278.804]],16,3.018,.001)
 stroke(255.934,108.659,255.845,112.014)
 stroke(261.541,108.619,261.629,112.147)
 for(let [x,z,t] of [[251.198,111.16,111.464],[252.197,110.658,111.433],[253.308,110.15,111.677],
  [254.145,109.662,111.789],[255.158,109.105,111.871],[262.195,108.99,112.098],[262.988,109.421,112.02],
  [263.907,109.926,111.962],[264.738,110.361,111.88],[265.623,110.851,111.832],
  [268.456,109.27,111.86],[269.455,109.884,111.96],[270.446,110.546,112.088],[271.365,111.322,112.162],
  [279.192,112.451,112.745],[280.411,111.526,112.57],[281.286,110.922,112.002],
  [282.173,110.362,112.221],[282.988,109.852,112.429]])
  stroke(x,z,x>282.9?282.772:x-.019,t,true,.109)
}
