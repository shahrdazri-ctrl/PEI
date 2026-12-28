// Street View source: Holland College pedestrian mall (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=lhKy8q9p0mlKd9aFH4RgQQ&heading=94&pitch=5&fov=74.91
// Partial elevation behind the pedestrian mall. Only the visible return
// is closed here. The back and connection to the next building are open.
{
 const p=group(312.16,1.2,298.24,-.065,euston)
 const brick=0x995c4e,trim=0xd6cbc0
 box(p,15.42,5.065,1.794,30.84,10.466,3.59,brick,'redBlock')
 box(p,.127,5.08,8.336,.254,10.449,16.67,brick,'redBlock')
 for(let [y,h,w] of [[1.651,.213,.119],[9.762,.441,.199],[10.176,.291,.367],[10.462,.138,.58]]){
  box(p,15.409,y,-.046,30.952,h,w,trim,'cement')
  box(p,-.004,y,8.279,w,h,16.63,trim,'cement')
 }
 for(let [x,w] of [[3.481,2.421],[10.197,2.14],[15.412,1.71],[20.917,1.781],[26.736,2.818]]){
  const q=group(x,0,-.027,pi,p)
  box(q,0,5.571,0,w,7.651,.117,0xc5b7a9,'cement')
  for(let y of [4.557,8.348]){
   box(q,0,y,.071,w-.093,1.934,.037,0x393c41,'glass')
   for(let i=1;i<4;i++)box(q,w*(i/4-.5),y,.103,.039,1.929,.049,trim)
   for(let j of [-1,0,1])box(q,0,y+j*.499,.106,w-.084,.046,.045,trim)
  }
  for(let i=1;i<4;i++)for(let y of [2.681,6.459])box(q,w*(i/4-.5),y,.067,.021,1.854,.024,0x9c8c7e)
 }
}
