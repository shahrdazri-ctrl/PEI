// Street View source: Shoes and clothes (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=ckr8acH97aWJq4Ox4kOiIw&heading=283.5&pitch=7.5&fov=34.57
// Sign over all three window bays. Red drop shadows, two matching
// shoe logos and small diagonal discount legends sit on a single
// weathered white panel. Repainted in vectors in display coordinates.
{
 const W=4.9,H=.641,b=group(-.26,3.92,.076,0,q)
 box(b,0,0,-.023,W+.028,H+.031,.083,aluminium)
 box(b,0,0,.009,W+.012,H+.009,.062,pearl)
 box(b,0,H*.5+.013,-.014,W+.053,.023,.143,gutter)
 box(b,0,-H*.5-.006,.002,W+.017,.024,.091,slate)
 function oval(g,x,y,w,h,col){
  g.fillStyle=col
  g.beginPath()
  g.ellipse(x,y,w,h,0,0,tau)
  g.fill()
 }
 function emblem(g,x){
  g.save()
  g.translate(x,.323)
  oval(g,0,0,.452,.292,'#ba6865')
  oval(g,0,0,.431,.279,'#294386')
  const ink='#faf7ee'
  g.fillStyle=ink
  g.beginPath()
  g.moveTo(-.232,-.153)
  g.bezierCurveTo(.026,-.294,-.03,-.062,-.173,.067)
  g.bezierCurveTo(-.369,.267,-.444,.07,-.266,-.047)
  g.bezierCurveTo(-.225,-.073,-.165,-.096,-.134,-.069)
  g.bezierCurveTo(-.065,-.189,-.123,-.194,-.232,-.153)
  g.fill()
  g.save()
  g.translate(-.211,.011)
  g.rotate(-.717)
  oval(g,0,0,.064,.026,'#294386')
  g.restore()
  g.transform(.807,0,-.106,1,0,0)
  g.font='bold italic .321px Arial'
  g.textAlign='center'
  g.textBaseline='middle'
  g.fillText('sics',.124,.058,.591)
  g.restore()
 }
 sign(b,0,0,.044,W,H,'#eae9e2',g=>{
  function type(s,y,h,width,shadow=true){
   g.save()
   g.font='bold '+h+'px Georgia, "Times New Roman", serif'
   g.textBaseline='middle'
   g.textAlign='center'
   g.translate(W/2,y)
   g.scale(width/Math.max(.01,g.measureText(s).width),1)
   if(shadow){
    g.fillStyle='#a0545e'
    g.fillText(s,.012,.009)
   }
   g.fillStyle='#263f7b'
   g.fillText(s,0,0)
   g.restore()
  }
  emblem(g,.523)
  emblem(g,W-.523)
  type('SHOES & CLOTHES',.127,.181,2.374,false)
  type('SALAM NEMTALLAH',.309,.144,1.674,false)
  type("HASHEM'S VARIETY",.506,.216,2.51)
  for(let s of [-1,1]){
   g.save()
   g.translate(W*.5+s*1.361,.193)
   g.rotate(-s*.537)
   g.fillStyle='#9b605c'
   g.font='bold .092px Arial'
   g.textAlign='center'
   g.textBaseline='middle'
   g.fillText('UP TO 40% OFF',0,0,.596)
   g.restore()
  }
  for(let i=0;i<125;i++)oval(g,range(.001,W-.001),range(.003,H-.002),range(.001,.011),range(.001,.006),'#75675d47')
 })
 for(let s of [-1,1])for(let t of [-1,1]){
  const x=s*(W*.5-.065),y=t*(H*.5-.053)
  post(b,x,y,.048,.011,.012,iron).rotation.x=pi/2
  box(b,x,y,.055,.012,.004,.003,zinc).rotation.z=.67
 }
 // Twin floods on adjustable elbows with two different aim angles.
 const lp=group(1.258,3.441,.116,0,q)
 box(lp,0,.038,-.047,.081,.192,.079,pearl)
 post(lp,0,0,-.017,.069,.117,gutter).rotation.x=pi/2
 for(let s of [-1,1]){
  const end=[s*.111,-.028,.067]
  beam(lp,[0,.007,.031],end,.021,gutter)
  const r=group(...end,s*.687,lp)
  r.rotation.order='YXZ'
  r.rotation.x=s<0?.398:.054
  post(r,0,0,.043,.034,.103,white).rotation.x=pi/2
  part(r,new T.CylinderGeometry(.067,.031,.141,18),0,0,.131,1,1,1,pearl).rotation.x=pi/2
  post(r,0,0,.199,.072,.023,aluminium).rotation.x=pi/2
  post(r,0,0,.213,.064,.014,slate).rotation.x=pi/2
  post(r,0,0,.221,.045,.011,0xb7c5c4,'glass').rotation.x=pi/2
  post(r,0,0,.227,.023,.015,0xf7ebca).rotation.x=pi/2
 }
}
