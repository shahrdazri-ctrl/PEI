// Street View source: Directory by the grass verge (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=lhKy8q9p0mlKd9aFH4RgQQ&heading=120&pitch=2&fov=47.59
// Looking from Kent, the low directory stands just behind the first
// lamp. The metal case on the lawn points down the walk toward the lane.
{
 const p=euston,dark=0x242327
 for(let [x,z,h] of [[313.086,264.555,4.063],[315.377,284.356,4.724]]){
  const q=group(x,.086,z,0,p)
  post(q,0,.207,0,.238,.416,0xa69885,'cement')
  post(q,0,(h-.35)/2,0,.067,h-1.13,dark)
  for(let [y,r,d] of [[.489,.18,.168],[.768,.111,.619],[1.092,.135,.073],[1.163,.097,.085],
   [h-.819,.105,.108],[h-.751,.148,.057],[h-.169,.245,.064],[h-.093,.111,.089],[h-.031,.032,.055]])
   post(q,0,y,0,r,d,dark)
  part(q,new T.CylinderGeometry(.215,.098,.559,8),0,h-.464,0,1,1,1,0xf7e0b4,'lamp')
  part(q,new T.ConeGeometry(.239,.118,8),0,h-.092,0,1,1,1,dark)
  for(let j=0;j<8;j++){
   const a=j*pi/4
   beam(q,[.093*Math.cos(a),h-.761,.093*Math.sin(a)],[.237*Math.cos(a),h-.188,.237*Math.sin(a)],.014,dark)
  }
  recordParcel(q,0,0,.436,.436,false,2)
  luminaire(q,0,h-.445,0)
 }
 const plaque=group(312.797,0,266.207,pi-.037,p)
 box(plaque,0,.224,0,1.191,.529,.552,0xa08a6a,'cement')
 box(plaque,0,.506,0,1.223,.084,.581,0xc1b39b,'cement')
 box(plaque,0,1.476,0,.891,1.896,.126,0x342e2d,'sheet')
 for(let s of [-1,1])box(plaque,s*.423,1.493,.066,.017,1.844,.018,dark)
 // Only the heading is legible in the view along the walk.
 sign(plaque,0,1.486,.068,.826,1.835,'#2a2526',(g,text)=>{
  text('Holland College',.413,.496,.126,.748,'#d4a66b','normal')
  for(let i=0;i<12;i++){
   g.fillStyle=i%4?'#61514a':'#917454'
   g.fillRect(.085,.645+i*.087,i%4?.531:.659,i%4?.012:.019)
  }
 })
 recordParcel(plaque,0,0,1.191,.552,false,2)
 const cabinet=group(312.443,.087,287.717,-pi/2-.021,p)
 box(cabinet,0,.084,0,1.588,.14,.492,0x585045)
 box(cabinet,0,.575,0,1.579,.891,.509,0xaaa9a0,'sheet')
 for(let s of [-1,1]){
  box(cabinet,s*.793,.548,0,.042,.996,.559,0xcac9ba,'sheet')
  box(cabinet,s*.381,.559,.263,.744,.812,.031,0xbebeb7,'sheet')
  box(cabinet,s*.061,.642,.286,.017,.154,.034,iron)
 }
 box(cabinet,0,1.029,0,1.708,.065,.627,0xd6cdb7,'sheet')
 recordParcel(cabinet,0,0,1.634,.551,false,2)
}
