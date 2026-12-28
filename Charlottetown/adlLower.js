// Street View source: Lower windows on Fitzroy (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=fu_tZQHcU5OhViY7VJsBnA&heading=300.5&pitch=1.5&fov=90.7
// Lower wing. The measured increase in sill height nearly cancels
// the fall along Fitzroy. Keep both four-light banks on the same level.
{
 const p=group(198.957,0,111.739,-.012,euston)
 const end=29.218
 // The short exposed red face above the step has a white brick quoin.
 const ret=group(9.955,0,.006,pi/2,front)
 box(ret,2.658,5.96,-.057,4.934,1.188,.103,0x903844,'sheet')
 box(ret,.104,6.083,-.05,.227,.872,.172,paint,'paintedBrick')
 for(let j=0;j<46;j++)box(ret,.283+j*.105,6.082,-.002,.018,.867,.021,0xb64a4b)
 cap(ret,0,5.162,6.552)
 // The opaque backing closes the view to the depth of the door wall.
 // Its hidden roof surface is approximate. Keep the reveals free.
 box(p,end/2-.22,2.596,-7.932,end-.462,5.521,15.068,0x737477)
 box(p,end/2-.22,5.344,-7.841,end-.464,.132,15.116,0x888988,'roof')
 recordParcel(p,end/2,-.171,end,.509)
 box(p,end/2,.265,-.184,end,.846,.318,base,'cement')
 function brick(a,b,bottom,top){
  box(p,(a+b)/2,(bottom+top)/2,-.211,b-a,top-bottom,.422,paint,'paintedBrick')
 }
 brick(0,14.505,4.794,5.612)
 brick(4.796,9.715,.682,4.794)
 cap(p,0,14.516,5.764)
 const rails=[.703,1.776,2.924,3.574,4.791]
 bank(p,.026,4.817,rails,[[3,3,0],[2.965,3.55,0x3b4751],
  [2.964,3.549,0x255980],[1.985,2.895,0x356b9a]],false)
 box(p,4.216,3.238,-.088,1.097,.597,.026,0xb9bcaf)
 for(let j=0;j<12;j++)box(p,4.216,2.989+j*.046,-.064,1.091,.009,.012,0x919b94)
 box(p,1.819,3.23,-.053,1.081,.557,.013,0x344053)
 for(let i of [1,3]){
  const x=.026+(i+.5)*1.198
  for(let s of [-1,1]){
   box(p,x+.531*s,3.249,.051,.039,.575,.04,al)
   box(p,x,3.246+.273*s,.053,1.079,.035,.038,shadow)
  }
 }
 // Pale horizontal lamp with a dark underside.
 box(p,8.45,4.472,.064,.204,.135,.136,shadow)
 box(p,8.45,4.491,.127,.231,.114,.118,edge)
 box(p,8.45,4.422,.141,.213,.025,.079,seal)
 condenser(p,7.581,1.365,8.762,3.339)
 for(let k of [-1,1])
  box(p,7.581+k*.316,.751,.304,.042,.447,.047,shadow)
 // Worn concrete cover with its rectangular inset grate. Its far edge
 // is partly hidden by the pole, so follow the visible near edge.
 const slab=group(208.235,0,112.692,.028,euston)
 box(slab,0,.324,0,2.636,.237,1.314,0x75645d,'cement')
 box(slab,0,.45,0,2.613,.026,1.289,0x90847b,'cement')
 box(slab,.102,.464,0,.91,.016,.489,0x352823)
 for(let j=0;j<15;j++)box(slab,-.309+j*.059,.476,0,.037,.016,.472,0x583d36)
 for(let z of [-.247,.247])box(slab,.102,.476,z,.943,.025,.037,0x58443e)
 for(let x of [-.354,.558])box(slab,x,.476,0,.032,.024,.491,0x604841)
 // INCLUDE adlBrick
}
