// Street View source: Painted wall beside 240 (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=9ji-KmVbFna8zmuhnRvtxQ&heading=118&pitch=1&fov=33.43
// The paint is drawn in wall space from the angle looking into the
// passage. The three clusters are separate. Their fine lines are
// approximate where the bin and the deep angle hide the lower edge.
{
 const w=7.02,h=1.866
 sign(wall,2.096+w*.5,2.815-h*.5,.019,w,h,'rgba(0,0,0,0)',g=>{
  g.scale(.01,.01)
  g.lineJoin='round'
  g.lineCap='round'
  const path=(points,width=1.8,tone='#204686')=>{
   g.strokeStyle=tone
   g.lineWidth=width
   g.beginPath()
   g.moveTo(...points[0])
   for(let p of points.slice(1)){
    if(p.length===4)g.quadraticCurveTo(...p)
    else if(p.length===6)g.bezierCurveTo(...p)
    else g.lineTo(...p)
   }
   g.stroke()
  }
  const loop=(x,y,w,h,angle,width,tone)=>{
   g.strokeStyle=tone
   g.beginPath()
   g.lineWidth=width
   g.ellipse(x,y,w,h,angle,0,tau)
   g.stroke()
  }
  const mist='#4e7097',blue='#274d80',pale='#537ba4',deep='#153d77'
  for(let [x,y,rx,ry,a] of [[57,107,13,31,.47],[80,107,14,28,-.311],
   [90,98,11,24,.301],[114,83,21,13,-.381],[135,85,8,29,.223],
   [161,81,9,17,-.349],[181,74,14,17,.617],[202,68,9,22,-.49],
   [222,74,13,25,-.707],[243,62,12,18,.305]]){
   loop(x,y,rx,ry,a,2.63,mist)
   loop(x+.58,y+.37,rx-.35,ry-.59,a,1.22,blue)
  }
  path([[43,128],[70,103,79,111],[99,94,130,79],[105,57,111,108,139,111],
   [161,92,150,68,149,82],[159,94,190,89,204,75],[222,56,208,88,224,81],[256,57]],2,blue)
  path([[117,69],[132,71,152,58],[162,29,169,48,160,75],[188,68,210,50],[196,81]],1.73,pale)
  path([[73,141],[102,120,139,129],[123,139,116,135],[151,113,158,110]],1.883,blue)
  path([[232,165],[254,138,275,182,256,169],[257,128,248,107,240,159],
   [253,149,266,121,291,151],[269,137,244,125,241,145],[256,167,285,142,270,127]],3.2,deep)
  path([[242,170],[276,159,285,142],[273,154],[283,146]],3.4,blue)
  // The right-hand group has broad doubled strokes and a much finer
  // pale blue outline rising nearly to the underside of the windows.
  for(let [x,y,r,h,a] of [[335,113,18,38,-.391],[364,113,21,54,-.44],[399,93,21,59,-.396],
   [439,89,31,71,-.211],[490,86,29,57,-.315],[535,74,29,57,-.12],
   [565,69,16,61,-.219],[605,83,19,52,-.112]]){
   loop(x,y,r,h,a,3.34,pale)
   loop(x+2,y+.4,r*.726,h*.847,a,2.07,blue)
   path([[x-r*.91,y-8],[x-r*.46,y+h*.69,x+12,y+h*.81],[x+19,y+h*.923]],4.75,deep)
  }
  path([[296,107],[314,65,327,89,333,100],[343,116,365,165,375,155],
   [351,101,361,77,378,105],[418,169,436,167,436,137],[436,76,413,37,443,36],
   [507,31,488,108,523,122],[546,137,548,65,572,61],[553,97,596,122,615,130]],3.81,blue)
  path([[393,64],[369,51,399,22,429,51],[440,64,453,32,469,24],
   [450,59,468,36,496,35],[483,57,514,86,515,47],[507,19,539,9,539,59],
   [543,39,559,11,570,15],[576,38,549,85,576,78],[608,73,620,49,616,35]],2.53,deep)
  path([[619,117],[620,68,648,82,644,104],[649,57,665,59,682,69],
   [672,83,648,70,632,90],[650,98,678,98,660,112]],3.069,blue)
  for(let k=0;k<490;k++)g.clearRect(range(28,688),range(10,178),range(.221,2.108),range(.237,1.168))
 })
}
