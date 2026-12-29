// Street View source: Four globe lamps leading to Performance Hall (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=1vfl4LcaEl0kWjY56IcIbw&heading=10.34&pitch=3.07&fov=37.73
// Four globe standards between the gate and Performance Hall. Two
// concrete bases stand well proud of the bank where the walk cuts in.
{
 const p=group(0,1.2,0,0,euston)
 const black=0x1d1e1e,seam=0x393637
 // Redrawn banners. The small print and faces don't resolve in the
 // panoramas. Keep the changes in colour and pose between the pairs.
 function cloth(style){
  return (g,text)=>{
   const red='#992f2d',paper='#ebd4bc',ink='#171821',gold='#d8b46d'
   const oval=(x,y,w,h,col)=>{
    g.fillStyle=col;g.beginPath();g.ellipse(x,y,w,h,0,0,pi*2);g.fill()
   }
   function shape(col,...a){
    g.beginPath();g.moveTo(a[0],a[1])
    for(let i=2;i<a.length;i+=2)g.lineTo(a[i],a[i+1])
    g.fillStyle=col;g.closePath();g.fill()
   }
   function band(col,x,y,w,h){g.fillStyle=col;g.fillRect(x,y,w,h)}
   if(style){
    band(red,0,0,.61,1.196)
    shape('#30191f',0,.218,.61,.15,.61,.789,0,.855)
    shape('#1e1920',0,.241,.37,.19,.23,.82,0,.864)
    band(paper,.043,.042,.065,.064)
    text('HOLLAND',.284,.064,.057,.322,paper)
    text('C O L L E G E',.266,.105,.026,.276,paper)
    const duet=style===2
    const jacket=duet?'#69738b':'#aa9174',face=duet?'#c2c7cf':'#dcac8a'
    oval(.223,.29,.045,.055,'#271927')
    oval(.244,.304,.034,.044,face)
    shape('#121521',.12,.485,.237,.505,.234,.786,.194,.795,.168,.587,.075,.796,.035,.797)
    shape(jacket,.096,.384,.191,.321,.237,.345,.215,.544,.058,.492)
    shape('#d0bda0',.206,.357,.234,.367,.279,.516,.331,.575,.31,.599,.235,.526)
    oval(.385,.275,.049,.06,'#472627')
    oval(.375,.297,.037,.049,face)
    for(let x of [.338,.409]){
     shape(face,x,.613,x+.038,.6,x+.011,.764,x-.021,.769)
     oval(x+.007,.764,.036,.015,ink)
    }
    shape('#b43345',.328,.377,.416,.376,.406,.46,.495,.614,.402,.626,.3,.635,.251,.609,.349,.459)
    shape('#e8cdb2',.305,.364,.346,.33,.402,.339,.447,.361,.421,.407,.35,.396)
    shape(face,.406,.35,.452,.367,.49,.44,.562,.45,.559,.469,.467,.462,.417,.412)
    if(duet){
     oval(.37,.419,.034,.042,'#e0d4c6')
     shape('#941e31',.31,.45,.41,.46,.483,.673,.28,.674)
    }
    text('FLORENCE SIMMONS',.305,.92,.069,.538,paper)
    text('PERFORMANCE HALL',.305,1.009,.069,.538,paper)
    for(let x of [.06,.267,.391,.45])band('#bb7969',x,1.122,.088,.008)
   }else{
    band(ink,0,0,.61,1.196)
    text('FLORENCE SIMMONS',.305,.112,.051,.548,paper)
    text('PERFORMANCE HALL',.305,.178,.049,.548,paper)
    band('#b2998a',.207,.254,.195,.006)
    const glow=g.createRadialGradient(.306,.556,.008,.306,.54,.333)
    for(const [t,col] of [[0,'#d6abb0'],[.28,'#5a4178'],[.69,'#b03b44'],[1,'#37182a']])glow.addColorStop(t,col)
    band(glow,0,.339,.61,.236)
    for(const x of [.018,.117,.455,.56]){
     shape('#4f1e3b',x,.342,x+.028,.342,x+.049,.573,x-.019,.573)
     oval(x,.53,.019,.039,'#d07952')
    }
    shape('#15151d',0,.574,.61,.532,.61,.617,0,.617)
    g.strokeStyle=gold;g.lineWidth=.005;g.beginPath();g.arc(.123,.701,.098,0,2*pi);g.stroke()
    for(let i=0;i<8;i++)band('#9e8658',.051+i*.019,.696,.016,.012)
    // Gold script between the stage and performers, too soft to read.
    for(let j=0;j<2;j++)for(let i=0;i<16-j*2;i++){
     const x=.249+i*.021+j*.022,y=.673+.077*j-.079*(x-.25)
     shape('#cab88f',x,y+.023,x+.011,y-.012-(i%4)*.005,x+.025,y-.009,x+.015,y+.021)
    }
    band('#8d3043',0,.848,.61,.348)
    for(let i=0;i<5;i++){
     const x=.061+i*.124,y=.907+i%2*.087,c=i%2?'#b76a72':'#cd9890'
     oval(x,y,.03,.046,c)
     shape(c,x-.054,y+.066,x,y+.035,x+.06,y+.075,x+.039,y+.197,x-.031,y+.184)
     band('#733244',x-.005,y+.05,.012,.067)
    }
   }
   for(let i=0;i<13;i++)band(i%2?'#fff6dd08':'#150c190f',.015+i*.046,0,.025,1.196)
   for(let y of [.011,1.174])band('#120d1888',0,y,.61,.008)
  }
 }
 function banner(q,s,style){
  for(let y of [1.836,3.032]){
   post(q,0,y,0,.069,.14,black)
   for(let h of [-.067,.067])post(q,0,y+h,0,.075,.018,0x978161)
   box(q,.076*s,y,0,.064,.067,.07,seam)
   beam(q,[s*.063,y,0],[s*.914,y,0],.014,black)
   box(q,.904*s,y,0,.023,.032,.032,0x665849)
  }
  const x=s*.468
  box(q,x,2.434,0,.61,1.196,.016,style?0x7c2a2c:0x342239)
  for(let side of [1,-1])sign(q,x,2.434,side*.011,.61,1.196,'#22191d',cloth(style),side===1?0:pi)
 }
 function warning(q){
  for(let y of [.939,1.077])post(q,0,y,0,.056,.015,0x887b64)
  box(q,0,1.008,.063,.247,.249,.019,0x8d8779)
  sign(q,0,1.008,.075,.24,.244,'#d6cdbc',(g,t)=>{
   g.fillStyle='#292321';g.fillRect(.01,.017,.22,.066)
   t('CAUTION',.12,.051,.058,.208,'#e8dfce')
   t('UNEVEN',.12,.132,.05,.193,'#261f21')
   t('SURFACES',.12,.19,.05,.209,'#261f21')
  })
 }
 function globe(q){
  const top=group(0,4.584,0,0,q)
  const r=.253
  part(top,new T.SphereGeometry(r,24,16),0,0,0,1,1,1,0xe8e2d3,'lamp')
  for(let h of [-.028,.023])
   part(top,new T.TorusGeometry(r+.005,.011,5,28),0,h,0,1,1,1,black).rotation.x=pi/2
  for(let i=0;i<4;i++){
   const a=group(0,0,0,i*pi/2+.404,top)
   part(a,new T.TorusGeometry(r+.004,.021,6,12,1.394),0,0,0,1,1,1,black).rotation.z=-1.435
   box(a,r,.001,0,.031,.081,.034,seam)
  }
  part(top,new T.CylinderGeometry(.131,.058,.073,20),0,-.258,0,1,1,1,black)
  post(top,0,-.297,0,.065,.028,seam)
  luminaire(top,0,0,0,false)
 }
 for(const [x,y,z,s,style] of [[171.649,3.867,304.215,1,1],[171.555,3.798,309.463,-1,0],
  [183.879,4.04,304.394,1,0],[183.807,3.981,309.818,-1,2]]){
  const q=group(x,y,z,-pi/2-.01445,p)
  const outer=x<180
  const drum=new T.CylinderGeometry(.207,.218,.671,20)
  drum.userData.wrapWidth=pi*.425
  part(q,drum,0,-.335,0,1,1,1,0x97856f,'cement')
  post(q,0,.02,0,.176,.05,black)
  post(q,0,.053,0,.16,.023,seam)
  part(q,new T.CylinderGeometry(.071,.148,.101,18),0,.108,0,1,1,1,black)
  post(q,0,.167,0,.08,.026,black)
  post(q,0,.203,0,.061,.057,seam)
  post(q,0,.244,0,.063,.021,black)
  for(let j=0;j<4;j++)post(q,.149*Math.sin(j*pi/2),.053,.149*Math.cos(j*pi/2),.009,.018,0x685d52)
  part(q,new T.CylinderGeometry(.042,.05,4.101,15),0,2.259,0,1,1,1,black)
  banner(q,s,style)
  globe(q)
  if(outer&&s<0)warning(q)
  recordParcel(q,0,0,outer?.398:.121,outer?.398:.121,false,2)
 }
}
