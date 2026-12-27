// Street View source: Three meters at the corner (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=MyGhnbGPXUgig7nyU27Vlg&heading=124&pitch=4&fov=56.25
// Number 165 faces Cumberland. Both end gables and the stair
// elevation are visible from Fitzroy and the lane at 161. Datum in
// the Fitzroy frame, east wall turned slightly toward the intersection.
{
 const before=seed
 seed=165421
 const q=group(292.064,0,138.001,pi+.0117,euston)
 const half=4.547,depth=12.307,height=6.163,ridge=8.237,reach=5.105
 const street=group(-half,0,0,-pi*.5,q)
 const stairs=group(half,0,0,pi*.5,q)
 const back=group(0,0,-depth,pi,q)
 const siding=0x8697a7,white=0xf3f3ec,pearl=0xdfe4e2,aluminium=0xbec6cb
 const iron=0x44494e,coal=0x252b2d,slate=0x596069,zinc=0x919ca4,trim=0xdfe3e5
 const roof=0x5d6061,brass=0xaa9161,base=.637
 box(q,0,.329,-depth*.5,half*2-.045,.882,depth-.043,0x877e73,'cement')
 box(q,0,(height+base)*.5,-depth*.5,half*2,height-base,depth,siding,'side')
 for(let gable of [q,back]){
  // The plank courses on the end walls continue to the ridge.
  // Keep vertices near the overhang for the narrow shadow there.
  for(let y=0;y<6;y++)for(let x=-6;x<6;x++){
   const at=(i,j)=>[half*(6-i)*j/36,height-.009+(ridge-height)*i/6,.002]
   const a=[at(y,x),at(y,x+1),at(y+1,x+1)]
   if(y!==5)a.push(at(y+1,x))
   face(gable,a,siding,'side')
  }
  for(let s of [-1,1]){
   box(gable,s*(half-.049),3.46,-.039,.168,5.734,.174,white)
   box(gable,s*(half-.13),3.44,.041,.023,5.66,.033,aluminium)
  }
  const vent=group(0,7.839,.056,0,gable)
  box(vent,0,0,0,.376,.354,.096,pearl)
  box(vent,0,0,.057,.317,.296,.028,slate)
  for(let k=-3;k<=3;k++){
   box(vent,0,.041*k,.083,.321,.022,.047,trim).rotation.x=.481
  }
  box(vent,0,.169,.059,.393,.028,.116,white)
 }
 // Butt joints, staggered between courses, and the thin starter at grade.
 for(let wall of [q,back]){
  box(wall,0,.683,.015,9,.042,.041,0x798491)
  for(let i=6;i<=60;i++){
   const y=(i+.5)*2.05/16
   const width=Math.min(half-.171,(ridge-y-.225)*reach/(ridge-height))
   for(let x=-width+range(.181,3.233);x<width;x+=range(2.661,3.91)){
    box(wall,x,y,.005,.007,.122,.009,pick([0x61717b,0x657785,0x748091]))
   }
  }
 }
 // INCLUDE fitzroyCornerRoof
 // INCLUDE cumberland165Windows
 // INCLUDE cumberland165Porch
 // INCLUDE cumberland165Doors
 // INCLUDE cumberland165Pumps
 // INCLUDE fitzroyCornerPump
 // INCLUDE fitzroyCornerPower
 // INCLUDE fitzroyCornerSashes
 // INCLUDE fitzroyCornerStairs
 shade(q,0,-depth*.5,half*2+2.728,depth+2.821)
 seed=before
}
// INCLUDE cumberland165Ground
// INCLUDE cumberland165Bins
// INCLUDE cumberland165Planting
// INCLUDE fitzroyLaneShed
// INCLUDE fitzroyLaneTrees
