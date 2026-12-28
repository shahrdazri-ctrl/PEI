// Street View source: Roll-up door and second blue stripe (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=SYhIuyoFsfW3aXtt19BUaA&heading=51&pitch=0&fov=84.69
// Local X runs south along the wall from the high rib to the roll-up door.
{
 const q=group(177.91,0,49.29,-pi/2+.028,euston)
 const pale=0xe1e6eb,blue=0x203d73,trim=0x999eaa
 box(q,14.472,3.044,-5.459,28.969,6.709,10.579,0x958c87)
 box(q,11.804,1.002,-.075,23.632,1.78,.155,0x283149,'cement')
 box(q,11.804,4.151,-.085,23.621,4.617,.168,pale,'paintedBrick')
 box(q,11.804,6.403,-.042,23.621,.184,.123,0xc43c40)
 box(q,11.804,6.586,-.042,23.621,.187,.136,pale)
 box(q,11.804,7.059,-.039,23.621,.832,.149,blue,'sheet')
 for(let x=.043;x<23.61;x+=.113)box(q,x,7.073,.037,.025,.83,.039,0x294780,'sheet')
 box(q,11.819,7.48,-.021,23.657,.074,.191,0x213762)
 box(q,-.637,4.583,-1.225,1.337,8.239,2.609,pale,'sheet')
 for(let j=0;j<13;j++)box(q,-1.283+j*.104,4.713,.097,.021,7.966,.061,trim)
 box(q,-.632,8.707,-1.207,1.391,.074,2.68,pale)
 box(q,13.336,5.768,.092,.368,.268,.196,0x44404b)
 box(q,13.336,5.731,.192,.302,.133,.049,0xc4bda8)
 box(q,11.011,4.56,.03,.536,.202,.054,0x913139)
 box(q,11.011,4.477,.065,.537,.064,.025,pale)
 // The adjacent door has three inset lights in a single sectional leaf.
 const d=group(26.469,0,.009,0,q)
 box(d,0,5.663,-.042,5.763,1.447,.183,pale,'sheet')
 for(let j=0;j<48;j++)box(d,-2.796+j*.119,5.663,.056,.021,1.447,.041,0xc5ccd6)
 for(let [x,w] of [[-2.306,1.174],[2.206,.918]])box(d,x,2.817,-.042,w,4.317,.187,pale,'sheet')
 box(d,0,2.794,-.072,3.56,4.205,.086,0x343642)
 for(let i=0;i<8;i++){
  const y=1.134+(i+.5)*.464
  box(d,0,y,-.022,3.449,.457,.089,0xc2cfde,'sheet')
  for(let x of [-1.043,1.043])box(d,x,y,.029,1.326,.013,.015,trim)
 }
 for(let x of [-1.043,0,1.043]){
  box(d,x,2.31,.038,.827,.331,.036,0x494951)
  box(d,x,2.31,.062,.726,.257,.023,0x383e4d,'glass')
 }
 box(d,0,4.934,.053,3.524,.056,.261,trim)
 // The brick return steps in behind the edge of the door surround.
 box(q,28.871,3.53,-.147,.656,5.914,.452,pale,'paintedBrick')
 box(q,14.477,6.394,-5.447,28.969,.122,10.637,0x828080,'roof')
}
