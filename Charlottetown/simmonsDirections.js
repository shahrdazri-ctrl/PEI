// Street View source: Route 2 east and west below the college lawn (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=FhUciymOJuDeyF9zhVIFGw&heading=256&pitch=4&fov=27.44
// Two posts at the east end of the bank and a single truck sign on
// the other side of the stairs. Viewed by traffic going west on Grafton.
{
 const metal=0x9a9c97,black='#232430',paper='#f3f2e9',blue='#154cca'
 const east=group(222.093,1.2,357.316,1.527,euston)
 const west=group(190.398,1.2,357.529,1.524,euston)
 function rail(p,u,bottom,top){
  box(p,u,(bottom+top)/2,0,.045,top-bottom,.027,metal)
  for(let side of [-1,1])box(p,u+.023*side,(bottom+top)/2,-.016,.009,top-bottom,.029,0xbfc2bd)
  for(let i=bottom+.062;i<top;i+=.044)
   for(let d of [-.014,.014])box(p,u,i,d,.013,.014,.002,iron)
  recordParcel(p,u,0,.058,.047,false,2)
 }
 function plate(p,x,y,w,h,draw,back=paper,edge=black){
  box(p,x,y,.031,w,h,.018,metal)
  sign(p,x,y,.042,w,h,back,(g,t)=>{
   g.lineWidth=.01;g.strokeStyle=edge
   g.beginPath();g.roundRect(.012,.012,w-.024,h-.024,.028);g.stroke()
   draw(g,t)
  })
 }
 function polygon(g,pts,col){
  g.fillStyle=col
  g.beginPath()
  for(const [x,y] of pts)g.lineTo(x,y)
  g.closePath();g.fill()
 }
 function arrow(g,x,y,w,h,a,c){
  g.save()
  g.translate(x,y);g.rotate(a);g.scale(w,h)
  polygon(g,[[-.5,-.217],[.033,-.217],[.033,-.5],[.5,0],[.033,.5],[.033,.217],[-.5,.217]],c)
  g.restore()
 }
 // Keep the lower corners of the shields open. White shapes on the
 // green field stand in for the small silhouettes of the island trees.
 function marker(x){
  const p=group(x,4.966,0,0,east),r=.211
  const shape=[[-r,0,.022],[r,0,.022]]
  for(let j=0;j<=20;j++){
   const a=pi*j/20
   shape.push([r*Math.cos(a),-.348-r*Math.sin(a),.022])
  }
  face(p,shape,metal)
  sign(p,0,-.28,.033,.422,.56,'rgba(0,0,0,0)',(g,t)=>{
   const green='#25896b'
   g.beginPath();g.roundRect(0,0,.422,.56,[.039,.039,.208,.208]);g.clip()
   g.fillStyle=paper;g.fillRect(0,0,.422,.56)
   g.fillStyle=green;g.fillRect(0,0,.422,.183)
   g.strokeStyle=green;g.lineWidth=.009
   g.beginPath();g.roundRect(.013,.013,.396,.53,[.031,.031,.196,.196]);g.stroke()
   for(let [u,r] of [[.082,.038],[.137,.042],[.192,.038],[.303,.065]]){
    g.fillStyle=paper;g.fillRect(u-.006,.117,.012,.083)
    g.beginPath();g.arc(u,.119,r,0,2*pi);g.fill()
    for(let j=0;j<9;j++){
     g.beginPath();g.arc(u+.88*r*Math.sin(2*pi*j/9),.119+.951*r*Math.cos(2*pi*j/9),r*.34,0,2*pi);g.fill()
    }
   }
   t('2',.211,.346,.241,.14,black)
   g.fillStyle='#686c70';g.beginPath();g.arc(.211,.495,.008,0,2*pi);g.fill()
  })
 }
 for(let s of [-1,1]){
  const x=s*.217
  rail(east,x,.816,4.954)
  marker(x)
  plate(east,x,4.243,.423,.305,g=>arrow(g,.212,.152,.271,.16,s<0?0:-pi/2,black))
  plate(east,x,3.968,.422,.219,(g,t)=>t(s<0?'EAST':'WEST',.211,.116,.136,.241,black))
 }
 for(let y of [4.049,4.376,4.861])box(east,0,y,-.042,.739,.026,.025,metal)
 plate(east,-.217,3.532,.563,.595,(g,t)=>t('?',.279,.334,.62,.363,paper),blue,paper)
 plate(east,-.217,3.069,.567,.284,g=>arrow(g,.283,.142,.395,.176,pi,paper),blue,paper)
 rail(west,0,1.56,4.906)
 plate(west,0,4.659,.559,.599,g=>{
  g.strokeStyle='#14855a';g.lineWidth=.04
  g.beginPath();g.arc(.28,.298,.226,0,2*pi);g.stroke()
  g.fillStyle=black;g.fillRect(.201,.197,.225,.146)
  polygon(g,[[.108,.334],[.108,.29],[.142,.289],[.156,.228],[.192,.228],[.192,.324],[.432,.324],[.432,.355],[.108,.355]],black)
  for(let u of [.158,.372]){g.beginPath();g.arc(u,.355,.03,0,2*pi);g.fill()}
 })
 plate(west,0,4.127,.553,.436,g=>{
  arrow(g,.224,.217,.35,.153,-pi/2,black)
  g.strokeStyle=black;g.lineWidth=.055
  g.beginPath();g.moveTo(.224,.341);g.quadraticCurveTo(.265,.251,.352,.245);g.stroke()
  arrow(g,.395,.245,.187,.144,0,black)
 })
}
