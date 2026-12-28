// Street View source: Roof box outside the college mailboxes (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=ifgyJaTM-vsE-hBpCA65ng&heading=288&pitch=-17&fov=73.76
// The service drive divides the south row of parked cars. Keep the gap
// in front of the truck bay on the other side, even at the end of the
// crossover. Measurements are to the near wheels, not the centreline.
{
 const p=euston
 const row=[
  [386.862,242.651,-.006,0xeceef2,1],
  [394.067,242.654,-.027,0x24252c,1],
  [400.418,242.75,.013,0xedece9,0],
  [406.084,242.878,.014,0x58595c,1],
  [383.849,252.115,-.042,0x19212c,0],
  [389.287,252.442,-.034,0x25366f,3],
  [394.199,252.758,-.041,0x202536,0],
  [415.462,253.569,-.019,0x4b4e54,7],
  [421.106,253.676,.029,0x5d6167,3],
  [427.204,253.917,-.027,0x19386c,0],
  [433.688,253.953,.035,0xaba9a4,0],
  [440.354,253.95,.015,0x454c55,2]
 ]
 for(let [x,z,a,c,k] of row){
  const q=park(p,x,z,pi/2+a,c,k)
  if(x===386.862){
   // Roof rails, transverse clamps and the tapered shell of the box.
   const {panel,cord}=bodyPanels(q)
   for(let s of [-1,1]){
    box(q,s*.562,1.742,-.621,.074,.076,1.839,0x242424)
    box(q,0,1.815,-.657+s*.53,1.289,.061,.093,iron)
    for(let i of [-1,1])box(q,.274*i,1.853,-.657+s*.53,.101,.078,.126,0x242425)
   }
   const edge=t=>Math.sign(Math.cos(t))*Math.pow(Math.abs(Math.cos(t)),.69)
   const at=(a,t)=>{
    const b=1-.385*Math.pow(Math.max(0,t-.41)*1.695,2)-.105*Math.pow(1-t,5)
    return [.432*Math.sin(a)*b,2.02+.224*Math.cos(a)*b-.067*t,-.621-.924*edge(t*pi)]
   }
   for(let j=0;j<2;j++){
    const point=(u,t)=>at((u+j)*pi,t)
    panel(12,18,point,0x22242c,'sheet',true)
    for(let end of [0,1]){
     panel(12,2,(u,v)=>{
      const [x,y,z]=point(u,end)
      return [x*v,2.02-.067*end+v*(y-2.02+.067*end),z+(end?.163:-.072)*(1-v*v)]
     },0x24272b,'sheet')
    }
    cord(u=>at(pi*(j+(j?.424:.576)),u),16,.014,0x474752)
    for(let t of [.29,.45]){
     const [x,y,z]=at(pi*(j+.5),t)
     box(q,x,y-.037,z,.031,.061,.147,0x3d4047)
     box(q,x*1.046,y-.035,z,.013,.016,.085,0xbaafa1)
    }
   }
  }
  if(x===440.354){
   // Red replacement bed panels contrast with the steel grey cab.
   const {panel,cord}=bodyPanels(q)
   for(let s of [-1,1]){
    const edge=(u,t)=>{
     const z=-2.695+1.69*u,delta=z+1.782
     const arc=Math.sqrt(Math.max(0,.492**2-delta**2))
     const hem=.487+.897*arc
     const y=hem+(1.247-hem)*t
     const x=1.011-.017*(z/2.854)**2+.032*Math.max(0,1-Math.abs(delta)*1.66)
     return [s*(x-.019+.047*Math.sin(pi*(y-.28)*.89)),y,z]
    }
    panel(52,7,edge,0x803638,'sheet',s>0)
    cord(t=>edge(t,0),52,.023,0x6b292b)
    box(q,s*.982,1.258,-1.848,.094,.066,1.734,iron)
   }
  }
 }
}
