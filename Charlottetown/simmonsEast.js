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
 simmonsBand(p,-.028,width+.03,4.111,.447,.133)
 simmonsBand(p,0,width,8.638,.297)
 simmonsBand(p,-.055,width+.055,13.985,.163,.261)
 let prev=0
 for(let [i,left] of [1.76,3.516,5.106,6.651,8.501].entries()){
  const w=i===1?.98:.932,x=left+w/2
  box(p,(prev+left)/2,2.588,-.139,left-prev,2.6,.278,0x8b513f,'faceBrick')
  prev=left+w
  box(p,x,3.151,-.167,w,1.508,.042,0x3b2e2a)
  part(p,plane,x,3.202,-.104,w,1.36,1,0x242429,'glass')
  for(let s of [-1,1])box(p,x+s*(w/2-.032),3.204,-.058,.066,1.361,.106,simmonsTrim)
  for(let y of [2.546,3.233,3.855])box(p,x,y,-.055,w,.058,.094,simmonsTrim)
  for(let s of [-1,1])box(p,x+s*.153,3.554,-.069,.022,.622,.029,simmonsTrim)
  box(p,x,3.523,-.074,w,.019,.026,simmonsTrim)
  box(p,x,2.471,-.016,w+.099,.098,.211,simmonsStone,'cement')
 }
 box(p,(prev+width)/2,2.588,-.14,width-prev,2.6,.28,0x8b513f,'faceBrick')
 box(p,width/2,.081,-.147,width,2.414,.284,0xb79d87,'cement')
 box(p,width/2,13.753,-.61,width,.277,1.101,0x716a63)
 recordParcel(p,width/2,-.157,width,.317)
}
