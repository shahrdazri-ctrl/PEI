// Street View source: Five basement windows on the lower lawn (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=ioEcLOhlShb86gQw48_P3Q&heading=272&pitch=10&fov=54.27
// Grafton end of the west wing looking across the hollow in the lawn.
// Five narrow basement windows, then two pairs flanking a wider bank.
// The next wing across the hollow is a different masonry elevation.
{
 const p=group(223.347,1.2,346.458,pi/2,euston)
 const width=11.403
 const rows=upper=>[[2.222,1.341],[5.536,3.979,[1,1,2.019,1,1],
  upper?[0,0,0,0,0]:[.38,.64,1.61,.56,.645]],[8.814,1.381]]
 simmonsWall(p,0,width,4.335,13.963,[[5.373,2.637,rows(false)],[9.487,2.692,rows(true),true]])
 // Granite lintel across the lower group and a continuous belt above.
 // The foundation windows sit higher relative to the grass than
 // first estimated. The low views from Grafton show the sill edges
 // and the separate heights of the meeting rail and head.
 // The lower lintel ends against a narrow strip of dressed stone.
 const jamb=11.097
 simmonsBand(p,-.125,jamb,4.251,.386,.133)
 box(p,(jamb+width)*.5,4.251,.017,width-jamb,.386,.119,simmonsStone,'cement')
 box(p,-.046,3.969,.012,.166,.178,.051,simmonsStone,'cement')
 box(p,jamb-.103,2.711,.021,.206,2.692,.118,simmonsStone,'cement')
 box(p,.092,2.711,.019,.185,2.692,.084,simmonsStone,'cement')
 box(p,5.485,4.044,.024,11.216,.027,.103,0x897762)
 simmonsBand(p,0,width,8.638,.297)
 simmonsBand(p,-.055,width+.055,13.985,.163,.261)
 let prev=0
 for(const [left,right] of [[1.702,2.601],[3.491,4.463],[5.056,5.853],[6.594,7.351],[8.437,9.092]]){
  const w=right-left,x=left+w/2
  box(p,(prev+left)/2,2.666,-.139,left-prev,2.756,.278,0x8b513f,'faceBrick')
  prev=right
  box(p,x,1.952,-.14,w,1.328,.28,0x97513d,'faceBrick')
  box(p,x,3.35,-.23,w,1.401,.043,0x3b2e2a)
  part(p,plane,x,3.354,-.197,w,1.343,1,0x242429,'glass')
  for(const s of [-1,1]){
   box(p,x+s*(w/2-.035),3.354,-.087,.071,1.38,.19,simmonsTrim)
   box(p,x+s*(w/2-.077),3.354,-.142,.019,1.38,.079,0xcec9bc)
  }
  for(const y of [2.736,3.309,3.999])box(p,x,y,-.132,w,y===3.309?.087:.063,.109,simmonsTrim)
  for(const s of [-1,1])box(p,x+s*(w-.128)/6,3.654,-.164,.021,.679,.029,simmonsTrim)
  box(p,x,3.657,-.165,w,.019,.026,simmonsTrim)
  const lip=left<5?-.101:-.038
  box(p,x,2.677,lip,w+.057,.094,.241,simmonsStone,'cement')
  box(p,x,2.623,lip+.087,w+.023,.015,.041,0x978675)
 }
 box(p,(prev+width)/2,2.666,-.14,width-prev,2.756,.28,0x8b513f,'faceBrick')
 box(p,width/2,.081,-.147,width,2.414,.284,0xb79d87,'cement')
 box(p,width/2,13.753,-.61,width,.277,1.101,0x716a63)
 recordParcel(p,width/2,-.157,width,.317)
}
