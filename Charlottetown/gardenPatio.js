// Street View source: Garden with lattice (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=aU3Jhmgam2GrKcF9yMDGSg&heading=335&pitch=0&fov=100
// Paired ventilated gazebos with scalloped edges and drawn-back fabric.
function fabricCanopy(p,x,z,c){
 const q=group(x,0,z,0,p),W=1.508,F=0x423934,H=3.14
 const shade=0xe7d8cf
 for(let s of [-1,1])for(let t of [-1,1]){
  let a=s*1.317,d=t*1.311
  post(q,a,2.007,d,.034,2.207,F)
  box(q,a,1.009,d,.124,.073,.122,F)
  for(let j=0;j<7;j++){
   let h=1.081+j*.301
   beam(q,[a,h,d],[a-s*.161,h+.151,d],.011,0x3e3b36)
   beam(q,[a-s*.161,h+.151,d],[a,h+.302,d],.011,0x3e3b36)
  }
  post(q,a-s*.161,2.007,d,.016,2.207,F)
 }
 for(let j=0;j<4;j++){
  let section=group(0,0,0,j*pi*.5,q)
  box(section,0,H-.147,1.32,2.852,.067,.054,F)
  for(let n=0;n<12;n++){
   let i=n/12*2-1,u=(n+1)/12*2-1
   function layer(at,dep){
    const inset=.19+.81*dep
    let y=H+.44*(1-dep)-.046*Math.sin(pi*dep)*(1-at*at)
    return [W*at*inset,y,W*inset]
   }
   for(let k=0;k<4;k++)face(section,[layer(i,k/4),layer(i,(k+1)/4),layer(u,(k+1)/4),layer(u,k/4)],c)
   let drape=(v)=>.156+.028*Math.cos(v*6*pi)
   face(section,[[W*i,H,W],[W*i,H-drape(i),W],[W*u,H-drape(u),W],[W*u,H,W]],c)
  }
  face(section,[[-.431,3.602,.431],[.426,3.602,.431],[0,3.761,0]],c)
  box(section,0,3.561,.399,.887,.082,.044,c)
  box(section,0,3.519,.271,.559,.076,.044,F)
  if(j!==0)continue
  for(let s of [-1,1]){
   let k=group(.709*s,0,1.329,0,section)
   for(let t of [-1,1]){
    const steps=9
    function coord(u,v){
     let swing=.29+.71*Math.pow(Math.abs(v-.329)/.671,1.17)
     let x=t*(.037+swing*.519*u+.041*Math.cos(3.92*v)+Math.max(0,v-.326)*.164)
     let z=.068*Math.sin(t*u*pi*5.76+s*.483+v*.539)*swing-.015*Math.cos(v*8)
     return [x,.961+v*2.062-.073*Math.sin(u*pi)*Math.pow(v,4),z]
    }
    for(let j=0;j<steps;j++){
     for(let i=0;i<7;i++){
      if(i>2&&j%4===1)continue
      face(k,[coord(j/steps,i/7),coord((j+1)/steps,i/7),coord((j+1)/steps,(i+1)/7),coord(j/steps,(i+1)/7)],j%2?shade:0xf2eae2,'drape')
     }
    }
   }
   box(k,0,1.613,.051,.398,.094,.105,0xb4a38d)
   post(k,.07,2.742,.072,.008,.541,0x947362)
   post(k,.07,2.459,.072,.052,.082,0xbc6862)
  }
  box(section,0,2.915,1.353,2.874,.018,.019,F)
 }
 for(let i of [-1,1]){
  const chair=group(i*.604,1.043,.077,i*.182,q)
  for(let u of [-1,1]){
   for(let z of [-.235,.234])post(chair,u*.231,.229,z,.022,.457,F)
   post(chair,u*.231,.737,-.231,.018,.585,F)
   box(chair,u*.229,.661,0,.051,.041,.556,F)
  }
  box(chair,0,.449,0,.478,.071,.534,0x4d4845)
  box(chair,0,.741,-.223,.461,.573,.066,0x575054).rotation.x=-.172
 }
 post(q,0,1.772,.439,.434,.072,F)
 post(q,0,1.389,.439,.048,.767,F)
}
{
 const p=home(90.418,17.716,1,-.017),w=7.712,d=7.603,c=0xf4f1e9
 walls(p,w,d,3.919,c,.651)
 longRoof(group(-w*.5,0,-d*.5,-pi*.5,p),d,w,3.921,1.798,c,0xa5a6a7)
 chimney(p,.993,5.265,-4.261,1.486)
 let rear=group(-.179,0,-d+.045,0,p)
 house(rear,7.066,5.61,3.034,.729,c,true,0x918f8c,.642)
 for(let a of [-1,1]){
  let side=group(a*w*.5,0,-d*.5,a*pi*.5,p)
  for(let x of [-2.178,1.434]){
   pane(side,x,2.367,.046,.959,1.348)
   for(let s of [-1,1]){
    box(side,x+.696*s,2.367,.088,.228,1.539,.094,0x713d39)
    for(let j=0;j<20;j++)box(side,x+.696*s,1.686+.072*j,.146,.208,.026,.028,0x89514b)
   }
  }
  let addition=group(3.342*a,0,-d-2.627,a*pi*.5,p)
  pane(addition,-.951*a,2.122,.211,.877,1.087)
  for(let t of [-1,1])box(addition,-.951*a+.637*t,2.122,.331,.187,1.219,.071,0x6c3735)
  drain(p,3.773*a,3.935)
 }
 door(p,-3.083,.996,.036,0xe7e1dc,true)
 decal(p,-3.581,2.642,.12,.287,.236,'12','#ebe9e3','#373432')
 lampBox(p,-3.592,3.218)
 for(let x of [-1.978,2.014])pane(p,x,2.292,.031,2.031,1.43,2)
 const col=0x817160
 for(let n=0;n<52;n++)box(p,-3.728+n*.147,.423,2.917,.125,.779,.069,n%2?0x766152:0x605445,'wood')
 box(p,-.019,.823,1.451,7.711,.217,3.175,col,'wood')
 for(let i=0;i<22;i++)box(p,0,.956,.086+.136*i,7.862,.047,.131,pick([0x957c63,0x96806a,0x877462]),'wood')
 for(let x of [-3.727,-1.769,.071,1.753,3.736]){
  box(p,x,1.021,2.969,.134,2.016,.132,0x8e806c,'wood')
  box(p,x,2.031,2.969,.19,.067,.214,0x977e5d)
 }
 for(let side of [-1,1])for(let t=-22;t<=22;t++){
  let dx=t*.197,dy=side*.531
  let low=Math.max(-.52,dx-3.689),high=Math.min(.52,dx+3.689)
  if(high<=low)continue
  let u=(high+low)*.5
  let l=box(p,dx-u,1.438+side*u,2.989+.018*side,.059,(high-low)*1.41,.036,t%3?0x96816d:0x827665,'wood')
  l.rotation.z=side*pi*.25
 }
 for(let y of [.947,1.977])box(p,0,y,2.988,7.632,.119,.141,col,'wood')
 box(p,0,2.052,2.994,7.768,.039,.202,0xb79679)
 for(let j=0;j<5;j++){
  box(p,-3.976-.284*j,.823-j*.163,.961,.304,.166,1.327,0xbab7a6,'cement')
 }
 for(let z of [.405,1.461]){
  beam(p,[-3.826,1.744,z],[-5.328,.908,z],.027,iron)
  for(let i=0;i<5;i++)post(p,-3.9-i*.313,1.304-.174*i,z,.021,.875,iron)
 }
 fabricCanopy(p,-1.915,1.507,0xc59f98)
 fabricCanopy(p,1.634,1.508,0xbea18b)
 let bridge=group(12.036,.161,-90.141,.719)
 for(let z of [-.426,.426])box(bridge,0,0,z,1.989,.12,.107,0x88613e,'wood')
 for(let i=0;i<13;i++)box(bridge,-.917+i*.152,.109-.061*Math.cos(i*pi/6),0,.145,.055,1.115,i%2?0xbb8a5f:0xb97a49,'wood')
 forecourt(root,17.571,-97.306,20.951,3.741,0xbfb6aa)
}
