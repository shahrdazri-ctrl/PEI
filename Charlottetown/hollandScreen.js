// Street View source: Lattice behind the parking lamps (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=u02XmDigVDjAihl4_MDQAQ&heading=350&pitch=0&fov=26.07
// A second fence is visible above the low pickets. A pale new panel
// stops where the shrub begins. The taller grey fence has open lattice.
{
 function backing(x,z,end,width,h0,h1,tones,lattice){
  const L=end-z,owner=group(x,0,z,-pi*.5,p),panels=Math.ceil(L/width)
  const w=L/panels
  for(let j=0;j<panels;j++){
   const u=j*w,steps=Math.round(w/.149),top=h0+(h1-h0)*j/panels
   for(let i=0;i<steps;i++){
    const t=(i+.5)/steps
    const hi=top+(h1-h0)*t/panels+range(-.014,.015)
    box(owner,u+w*t,(hi+.398)/2,-.017,w/steps-.004,hi-.398,.047,pick(tones),'wood')
   }
   const n=lattice?.728:.159
   for(let k=0;k<2;k++){
    if(k&&j<panels-1)continue
    box(owner,u+w*k,(top+n+.412)/2,.008,.092,top+n-.412,.107,pick(tones),'wood')
   }
   for(let y of [.817,top-.076])box(owner,u+w*.5,y,.044,w,.121,.061,pick(tones),'wood')
   if(!lattice)continue
   box(owner,u+w*.5,top+.671,.01,w,.056,.087,0x625e5b,'wood')
   const height=.641,count=Math.round((w+height)/.191)
   for(let i=1;i<count;i++){
    const t=(w+height)*i/count-height
    const a=Math.max(0,t),b=Math.min(w,t+height),m=(a+b)/2
    if(b-a<.016)continue
    for(let s of [-1,1]){
     const up=s>0?m-t:height-m+t
     box(owner,u+m,top+up,.009*s,Math.SQRT2*(b-a),.029,.017,pick(tones),'wood').rotation.z=s*pi*.25
    }
   }
  }
 }
 backing(284.639,83.085,88.749,2.833,3.327,3.317,[0xa37a50,0xb08859,0x997346,0xaa8059],false)
 backing(284.257,91.445,100.923,2.383,3.571,3.614,[0x6f6b66,0x706e6a,0x78756d,0x7f7e78],true)
 // Silvery strip over the garage-side boards. Under it the darker
 // screen stops in front of the first joint in the garage roof.
 for(let i=0;i<34;i++){
  const x=283.99-.001*i,z=107.537+(i+.5)*.134
  box(p,x,2.52,z,.05,.682,.132,pick([0x5d5853,0x625c56,0x6b6561]),'wood')
 }
 box(p,283.881,2.552,109.796,.079,.032,4.52,0x9b9e9f,'sheet')
 // Only the painted peak and short white return show above the back
 // fence. Leave the hidden walls for views from the other side.
 const cap=group(280.465,0,43.368,-.017,p)
 face(cap,[[-1.175,2.072,0],[0,2.88,0],[1.149,2.072,0]],0x425465,'side')
 for(let s of [-1,1]){
  const end=[.889*s,2.429,.007]
  beam(cap,[0,2.882,.007],end,.059,0xe4e3d9)
  beam(cap,end,[1.149*s,1.91,.007],.056,0xefeee1)
 }
 box(p,281.991,2.205,43.564,.599,.256,.066,0xd2d3c6)
}
