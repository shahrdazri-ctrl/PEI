// Street View source: Sign under the east dormer (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=u9Aa9FcwwDzDigtRnHisQg&heading=243&pitch=8.5&fov=25.97
// Hand-painted lettering on the long sign below the dormer in the
// Cumberland view. The blue field ends just before the store name.
// The far end has lost more paint than the edge under the window.
{
 const signBoard=group(-1.204,4.318,-2.23,pi/2,service)
 box(signBoard,0,0,-.054,2.45,.621,.106,0x74797a)
 for(let s of [-1,1]){
  box(signBoard,1.205*s,0,-.012,.019,.619,.031,zinc)
  box(signBoard,0,s*.299,-.011,2.436,.018,.038,slate)
 }
 sign(signBoard,0,0,.003,2.402,.591,'#dadad5',g=>{
  const fade=g.createLinearGradient(0,0,2.39,.524)
  fade.addColorStop(0,'#dddcd5')
  fade.addColorStop(.44,'#dedbd3')
  fade.addColorStop(.89,'#c8c8c6')
  fade.addColorStop(1,'#9c9e9b')
  g.fillStyle=fade;g.fillRect(0,0,2.402,.591)
  g.fillStyle='#b63639';g.fillRect(.012,.007,.398,.519)
  g.fillStyle='#267acd';g.fillRect(.401,.008,.419,.524)
  g.fillStyle='#e5e0d7';g.beginPath()
  g.arc(.407,.268,.32,0,2*pi);g.fill()
  for(let s of [-1,1]){
   g.save();g.translate(.404,.261);g.scale(s,s)
   g.fillStyle=s===1?'#bc2734':'#0c2b77'
   g.beginPath();g.moveTo(-.222,-.137)
   g.bezierCurveTo(-.139,-.32,.134,-.323,.231,-.134)
   g.bezierCurveTo(.08,-.18,-.055,-.083,-.222,-.137)
   g.fill();g.restore()
  }
  g.fillStyle='#12327a';g.textAlign='center';g.textBaseline='middle'
  g.font='900 .201px Arial';g.fillText('PEPSI',.399,.272,.567)
  g.fillStyle='#16171c'
  g.textAlign='left'
  g.font='bold .304px Georgia, "Times New Roman", serif'
  g.fillText("Hashem’s",.891,.156,1.337)
  g.fillText('Grocery',.883,.414,1.177)
  for(let i=0;i<1150;i++){
   const r=range(.006,.028),x=range(0,1),y=range(.004,.59)
   g.fillStyle=pick(['rgba(71,63,53,.09)','rgba(109,100,98,.11)','rgba(233,235,230,.21)'])
   g.fillRect(i%3?2.398-.246*x*x:2.395*x,y,r*.78,r)
  }
 })
 for(let x of [-1.179,1.174])for(let y of [-.273,.273]){
  post(signBoard,x,y,.011,.014,.019,0x4b4c4a).rotation.x=pi/2
  box(signBoard,x,y-.017,.006,.012,.043,.005,0x7f6956)
 }
 const pipe=(a,b)=>entranceBoard(service,a,b,.089,.081,pearl,'plain')
 const A=[-.899,5.077,-.259],B=[1.498,3.229,-.129]
 pipe([-.899,5.185,-.259],A)
 pipe(A,B)
 pipe(B,[1.622,3.229,-.12])
 box(service,1.619,3.228,-.12,.018,.067,.075,iron)
 for(let d of [.03,.762,.96]){
  const pt=t=>A.map((a,i)=>a+(B[i]-a)*t)
  entranceBoard(service,pt(d-.004),pt(d+.004),.101,.093,aluminium,'plain')
 }
 box(service,-1.251,4.952,.284,.124,.075,.147,soot)
 for(let s of [-1,1]){
  post(service,-1.165,4.946,.282+s*.052,.032,.093,iron).rotation.z=1.391
  post(service,-1.117,4.936,.282+s*.052,.023,.006,slate).rotation.z=1.391
 }
 // Clusters of brown leaf litter caught below the downpipe.
 for(let n=0;n<4;n++){
  const z=range(-3.86,-.539),x=range(-.912,1.455)
  for(let i=0;i<18;i++){
   const X=x+range(-.161,.155),Z=z+range(-.44,.44),y=3.955-(X+1.386)*.2418+.009
   const leaf=group(X,y,Z,0,service)
   leaf.rotation.z=-.236
   box(leaf,0,.002,0,range(.016,.046),.006,range(.037,.077),
    pick([0x786045,0x6d5236,0x937545,0x9b6e37])).rotation.y=range(-1.32,1.4)
  }
 }
}
