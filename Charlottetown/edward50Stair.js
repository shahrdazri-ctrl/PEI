// Street View source: Concrete treads beside the bins (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=iagQpc-OGIrr7oBNRPQ4vQ&heading=30&pitch=-8&fov=26.89
// Five concrete levels and one taller threshold. The ironwork leans
// over the middle tread and leaves the adjoining blacktop clear.
{
 const p=group(2.342,0,0,0,fifty),ironwork=0x544440
 function level(l,r,back,front,y,c){
  box(p,(l+r)/2,(y-1.971)/2,(front+back)/2,r-l,y+1.971,front-back,c,'cement')
  box(p,(l+r)/2,y-.023,front+.012,r-l+.008,.045,.036,0xb4a38e,'cement')
  bluePad(p,l,r,back,front,y)
 }
 level(-.727,.735,.029,1.075,-.952,0xb4a691)
 for(let i=0;i<4;i++)level(-.727,.735,1.075+.271*i,1.346+.271*i,-1.141-.191*i,i%2?0x918474:0x998e81)
 for(let i=0;i<2;i++)box(p,.624,-1.45-.191*i,1.86+.275*i,.192,.199,.276,0x817669,'cement')
 for(let s of [-1,1]){
  const q=group(.679*s,0,0,0,p)
  function bar(a,b,r=.012){beam(q,[0,...a],[0,...b],r,ironwork)}
  const top=z=>-.147-Math.max(0,z-1.084)*.723
  for(let z of [.16,1.084,1.774]){
   bar([top(z)-.841,z],[top(z),z],.017)
   box(q,0,top(z)-.809,z,.069,.026,.073,ironwork)
  }
  for(let h of [0,.711]){
   bar([top(.16)-h,.16],[top(1.084)-h,1.084],.016)
   bar([top(1.084)-h,1.084],[top(1.774)-h,1.774],.016)
  }
  for(let z of [.424,.644,.862,1.291,1.534])bar([top(z)-.706,z],[top(z),z])
  for(let z of [.294,1.674])for(let k=0;k<3;k++){
   const u=top(z)-.137-k*.212
   const pt=t=>[u+Math.sin(t)*.096,z+.081*Math.cos(t)]
   for(let j=0;j<13;j++)bar(pt(.39*j),pt(.39*(j+1)),.007)
   bar(pt(5.07),[u-.041,z+.014],.007)
  }
 }
 for(let s of [-1,1])recordParcel(p,s*.679,1.105,.082,2.116,false,2)
}
