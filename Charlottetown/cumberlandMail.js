// Street View source: Three cabinets on Cumberland (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=V37RFBgLScsTbujTYYhsyA&heading=49.5&pitch=-12.5&fov=30.61
// The three banks stand on their own angled plinths. Unit 1 has
// a red slot interrupting the right-hand row, units 2 and 3 do not.
{
 const front=group(315.134,0,140.444,-pi*.5-.009,p)
 const gray=0xb6b2a8,porcelain=0xc2c3c1,black=0x343638,side=0xc1bfb7
 function roundel(g,x,y,r){
  g.fillStyle='#bf302d';g.beginPath();g.arc(x,y,r,0,tau);g.fill()
  g.fillStyle='#f6f6ee'
  for(let k=-1;k<=1;k++){
   g.beginPath();g.moveTo(x-r*.62,y+k*r*.199)
   g.lineTo(x+r*.54-Math.abs(k)*r*.273,y+k*r*.199)
   g.lineTo(x-r*.62,y+r*(k*.199+.117));g.fill()
  }
  g.beginPath();g.moveTo(x-r*.5,y-r*.54);g.lineTo(x+r*.601,y)
  g.lineTo(x-r*.48,y+r*.601);g.lineTo(x-r*.148,y+r*.302)
  g.lineTo(x+r*.249,y);g.lineTo(x-r*.148,y-r*.286);g.fill()
 }
 for(let n=0;n<3;n++){
  const q=group((n-1)*.882,-n*.004,0,0,front)
  box(q,0,.113,-.229,.839,.052,.552,0xbcb4a4,'cement')
  const base=new T.CylinderGeometry(.393,.469,.244,4,1,false,pi*.25)
  part(q,base,0,.247,-.224,1,1,.526,0xb3aa9b,'cement')
  box(q,0,1.002,-.23,.778,1.286,.434,side)
  box(q,0,.973,-.006,.748,1.179,.022,0x76756e)
  for(let j of [-1,0,1])box(q,j*.368,.976,.015,.019,1.223,.042,0xbab9b0)
  box(q,0,1.584,.008,.778,.112,.063,gray)
  sign(q,0,1.586,.041,.77,.104,'#ba302b',(g,t)=>{
   t(String(n+1),.054,.055,.081,.056,'#eeeae5')
   g.fillStyle='#1b2a4d';g.fillRect(.453,.015,.29,.077)
   for(let i=0;i<3;i++){
    g.fillStyle='#ddd0c3';g.fillRect(.339,.036+.017*i,.091,.005)
   }
   for(let [x,y,label] of [[.51,.038,'CANADA'],[.505,.072,'POST'],[.685,.038,'POSTES'],[.689,.072,'CANADA']])t(label,x,y,.022,.097,'#eeeeee')
   roundel(g,.597,.054,.034)
  })
  const lock=(x,y)=>{
   for(let [rad,z,c] of [[.019,.036,0x655e57],[.013,.044,0xada79d]]){
    post(q,x,y,z,rad,.009,c).rotation.x=pi*.5
   }
   box(q,x,y,.05,.003,.016,.005,black)
  }
  for(let column=0;column<2;column++){
   const x=column?.183:-.183
   const rows=column?9:8
   const height=.091
   for(let k=0;k<rows;k++){
    const y=1.525-(k+.5)*height,slot=column===1&&k===4&&n===0
    box(q,x,y,.018,.344,height-.005,.031,slot?0xb32823:pick([porcelain,0xb6b7b6,0xb9bcb9,0xbcbdbe]))
    lock(x-.139,y-.009)
    if(slot){
     box(q,x,y+.029,.038,.334,.013,.011,0x6b3530)
     box(q,x,y+.037,.05,.341,.009,.047,0xc8c4b9)
     for(let j=0;j<3;j++)box(q,x+.039,y+.008-j*.013,.035,.156-j*.018,.004,.003,0xe6d7c5)
    }else{
     const ordinal=k+1+column*8-(n===0&&column&&k>4?1:0)
     sign(q,x-.067,y-.004,.035,.058,.044,'#d8d6cc',(g,t)=>t(String(ordinal),.028,.024,.036,.05,'#9b9a90'))
    }
   }
   const top=1.524-height*rows,y=(top+.409)*.5
   box(q,x,y,.018,.344,top-.409,.032,0xbdbdba)
   lock(x-.139,.619)
   sign(q,x+.016,.641,.037,.215,.047,'#192244',(g,t)=>{
    t(column?'B':'A',.023,.025,.043,.037)
    for(let i=0;i<3;i++){
     g.fillStyle='#c3c1bc';g.fillRect(.054,.01+.012*i,.144-i*.012,.004)
    }
   })
  }
  for(let s of [-1,1]){
   const sidePanel=group(s*.392,1.001,-.229,s*pi*.5,q)
   sign(sidePanel,0,0,.001,.425,1.263,'#d1cfc2',g=>{
    g.save();g.beginPath();g.rect(0,0,.425,1.263);g.clip()
    for(let j=-18;j<18;j++){
     g.fillStyle='#879277';g.beginPath()
     for(let k=0;k<=14;k++)g.lineTo(j*.025+.416-.027*k+.18*Math.cos(k*.55),.092*k)
     for(let k=14;k>=0;k--)g.lineTo(j*.025+.435-.027*k+.18*Math.cos(k*.55),.092*k)
     g.fill()
    }
    for(let k=0;k<52;k++){
     g.save();g.translate(range(0,.425),range(.019,1.24));g.rotate(range(-pi,pi))
     const s=range(.011,.048)
     g.fillStyle=pick(['#993f32','#b46751','#e5d8c7','#c8b59f'])
     g.beginPath()
     for(let j=0;j<12;j++){
      const a=tau*j/12,r=j%2?s*.45:s
      g.lineTo(r*Math.cos(a),r*Math.sin(a))
     }
     g.fill();g.restore()
    }
    g.restore();roundel(g,.219,.505,.103)
   })
  }
 }
 // The punched galvanized post sits just beyond the concrete edge.
 const placard=group(315.49,0,138.938,-pi*.5-.046,p)
 box(placard,0,1.39,0,.054,2.577,.036,0x868680)
 for(let k=0;k<65;k++)box(placard,0,.165+.032*k,.019,.014,.014,.002,0x34322e)
 box(placard,0,2.393,0,.29,.456,.057,gray)
 sign(placard,0,2.393,.032,.281,.447,'#e5e6dc',(g,t)=>{
  g.strokeStyle='#393e3c';g.lineWidth=.007
  g.beginPath();g.roundRect(.007,.007,.267,.433,.027);g.stroke()
  t('P',.141,.123,.156,.107,'#242429')
  g.strokeStyle='#b2242a';g.lineWidth=.018;g.beginPath();g.arc(.141,.125,.095,0,tau);g.stroke()
  g.beginPath();g.moveTo(.072,.056);g.lineTo(.21,.194);g.stroke()
  t('Here to Corner',.141,.315,.022,.205,'#28282b')
 })
}
