// Street View source: Charger markings by the cable bracket (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=mgXfclKoknjb4NSnFklZUg&heading=317&pitch=-20&fov=100
// The asphalt in front of receiving opens into the painted recess.
// Connect it to the full width of the lane, up to the strip of lawn
// by the white door. Paint projects onto the same grade as each slab.
{
 const p=euston,ivory=0xd1ccc0,yellow=0xce9c50
 function fill(l,r,a,b,m,n,c){
  const w=(r-l)/m,d=(b-a)/n
  for(let j=0;j<n;j++)for(let i=0;i<m;i++)
   patch(p,l+(i+.5)*w,a+(j+.5)*d,w+.001,d+.001,c,'washed',.028)
  walkLot(p,l,r,a,b)
 }
 fill(283.798,304.065,318.635,336.238,18,15,0xcec3b4)
 fill(299.112,303.342,336.238,346.673,5,9,0xb1a9a1)
 // Joint ahead of the narrow side path. Continue the paving around
 // the rounded shoulder instead of cutting off the grass on the corner.
 for(let j=0;j<12;j++){
  const x=296.39+j*.227
  const d=2.706-Math.sqrt(Math.max(0,2.706**2-(x-296.39)**2))
  if(d>.002)fill(x,x+.227,336.238,336.238+d,1,1,0xb8ae9e)
 }
 function stripe(q,x,z,u,t,c=yellow,w=.085,y=.047){
  const dx=u-x,dz=t-z
  patch(group((x+u)/2,0,(z+t)/2,-Math.atan2(dz,dx),q),0,0,Math.hypot(dx,dz),w,c,'mark',y)
 }
 // The four divisions on the south wall leave a wider aisle at the
 // accessible bay. North and south markings end short of the through lane.
 for(let x of [286.591,289.458,292.192,296.372]){
  stripe(p,x,336.174,x-.023,333.869)
  stripe(p,x-.023,333.708,x-.048,330.592)
 }
 for(let x of [287.11,289.836,292.56,295.214]){
  stripe(p,x,318.954,x+.012,320.997)
  stripe(p,x+.012,321.052,x+.024,324.655)
 }
 for(let x of [291.229,293.931]){
  const a=group(x,0,321.821,.007,p)
  patch(a,0,0,1.36,1.319,0x688568,'mark',.047)
  for(let s of [-1,1]){
   for(let j=0;j<9;j++){
    const pt=k=>[s*(.283+.291*Math.sin(pi*k/10)),.524*Math.cos(pi*k/10)]
    stripe(a,...pt(j),...pt(j+1),ivory,.069,.056)
   }
  }
  stripe(a,-.331,-.046,.311,-.046,ivory,.162,.059)
  stripe(a,-.329,.083,.312,.083,ivory,.136,.059)
  for(let s of [-1,1]){
   stripe(a,s*.209,-.067,s*.129,-.282,ivory,.068,.059)
   stripe(a,s*.161,.081,s*.161,.242,ivory,.083,.059)
  }
  stripe(a,-.154,-.251,.145,-.251,ivory,.074,.059)
 }
 const q=group(294.392,0,332.654,pi,p)
 patch(q,0,0,1.464,1.424,0x66859d,'mark',.047)
 const at=t=>[Math.cos(t)*.379-.087,Math.sin(t)*.379+.146]
 for(let i=0;i<22;i++)stripe(q,...at(i*pi/15),...at((i+1)*pi/15),ivory,.078,.055)
 post(q,-.097,.057,-.493,.108,.008,ivory)
 for(let line of [[-.097,-.352,-.036,.065],[-.044,.05,.344,.05],[.32,.05,.476,.402],[.456,.4,.581,.343]])
  stripe(q,...line,ivory,.079,.056)
}
