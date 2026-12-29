// Street View source: Lanterns at 140 Weymouth Street (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=xmmVfwMzJnUThq_89F8_yw&heading=48&pitch=-8.8&fov=52.36
// Lanterns at the Weymouth entrance to Florence Simmons Performance
// Hall. Both are square in plan. The outer brick posts carry small
// stone balls, and sit closer to the road than the open passage.
{
 const black=0x282423,bronze=0x41382d,glass=0xc5bca8
 const p=group(0,1.2,0,0,euston)
 function lantern(base){
  const q=group(0,5.409,0,0,base)
  box(q,0,-.264,0,.566,.067,.566,black)
  box(q,0,-.216,0,.547,.035,.547,bronze)
  box(q,0,.224,0,.574,.037,.574,black)
  box(q,0,.247,0,.626,.029,.626,bronze)
  box(q,0,.277,0,.685,.033,.685,black)
  box(q,0,.302,0,.778,.026,.778,0x574c3e)
  const tip=[0,.535,0]
  for(let j=0;j<4;j++){
   const u=group(0,0,0,j*pi/2,q)
   const corner=[-.391,.315,.391]
   face(u,[corner,[.391,.315,.391],tip],j%2?0x5e584b:0x534b40,'sheet')
   beam(u,corner,tip,.009,0x6e6657)
   box(u,0,.315,.383,.787,.018,.027,0x726a5c)
   box(u,0,.003,.237,.445,.422,.018,glass,'lamp')
   box(u,-.236,0,.236,.064,.454,.064,black)
   box(u,-.236,0,.27,.033,.431,.009,bronze)
   for(let s of [-1,1])box(u,0,s*.204,.254,.443,.022,.023,black)
   // An eight-spoked grille is visible on the front and both returns.
   part(u,new T.TorusGeometry(.088,.009,5,24),0,0,.26,1,1,1,black)
   for(let i=0;i<8;i++){
    const a=i*pi/4,c=Math.cos(a),s=Math.sin(a),r=(i%2?.283:.205)
    beam(u,[.088*c,.088*s,.26],[r*c,r*s,.258],.0075,black)
   }
   for(let s of [-1,1])post(u,-.236,s*.151,.277,.007,.012,0x92816b).rotation.x=pi/2
  }
  post(q,0,.533,0,.021,.037,0x484239)
  luminaire(q,0,0,0)
 }
 function tablet(q,north){
  const y=north?4.616:4.593
  const w=.503,h=.357
  box(q,0,y,.322,.521,.376,.035,0x7d6951)
  sign(q,0,y,.341,w,h,'#221f20',g=>{
   const gold='#d0b78e'
   g.fillStyle=gold;g.strokeStyle=gold;g.lineWidth=.006
   g.strokeRect(.004,.004,w-.008,h-.008)
   g.textAlign='center';g.textBaseline='middle'
   if(north){
    g.font='bold .055px Georgia, serif'
    for(const [i,t] of ['FLORENCE','SIMMONS','PERFORMANCE','HALL'].entries())
     g.fillText(t,w/2,.088+.062*i,.447)
   }else{
    g.font='bold .239px Georgia, serif'
    g.fillText('140',w/2,.161,.419)
    g.font='bold .043px Georgia, serif'
    g.fillText('WEYMOUTH STREET',w/2,.285,.428)
   }
  })
 }
 for(const [x,z,s] of [[166.032,304.531,-1],[165.974,309.09,1]]){
  const q=group(x,0,z,-pi/2-.013,p),w=.617
  box(q,0,2.737,0,.632,.37,.632,0x8a7e70,'cement')
  box(q,0,3.92,0,w,2.052,w,s===1?0x793f31:0x814635,'faceBrick')
  recordParcel(q,0,0,w,w,false,2)
  // Square limestone coping with two rolled edges.
  for(let [y,b,h,c] of [[4.946,.649,.051,0xb0a595],[4.978,.711,.029,0x958a79],[5.011,.758,.044,0xb6aa99],
   [5.049,.794,.046,0xc1b6a9],[5.084,.761,.034,0xccc1b1],[5.107,.693,.024,0xaca193]])
   box(q,0,y,0,b,h,b,c,'cement')
  tablet(q,s<0)
  lantern(q)
  const t=group(s<0?163.647:163.563,0,s<0?301.462:312.127,-pi/2-.014,p)
  box(t,0,2.792,0,.429,.256,.505,0x817365,'cement')
  box(t,0,3.704,0,.405,1.638,.479,0x934f3e,'faceBrick')
  box(t,0,4.494,0,.559,.037,.578,0x83776a,'cement')
  box(t,0,4.548,0,.583,.087,.59,0xb5a99a,'cement')
  post(t,0,4.618,0,.091,.072,0x6f665e)
  const orb=new T.SphereGeometry(.151,22,15)
  orb.userData.wrapWidth=.302*pi
  orb.userData.wrapHeight=.151*pi
  part(t,orb,0,4.757,0,1,1,1,s<0?0xa69a87:0xc5bdaf,'cement')
  recordParcel(t,0,0,.405,.479,false,2)
 }
}
