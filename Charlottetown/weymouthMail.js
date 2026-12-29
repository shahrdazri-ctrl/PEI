// Street View source: Two community mailboxes south of the shelter (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=ZcG9Mq4i52_CFyQqvYmvNw&heading=18.25&pitch=-5.94&fov=28.46
// Two community mailboxes between the shelter and the parking post.
// The outgoing slot interrupts only the right column of the first bank.
// Parcel doors A and B differ in height. The corners of the rear sheets
// and low metal plinths are visible from the east along Kent.
{
 const save=seed,p=group(0,1.2,0,0,euston)
 seed=269724
 const datum=terrain.floor('weymouthMail.js')+1.2
 const ground=(x,z)=>terrain.at(...axis(euston,x,z))-datum
 const metal=0xa5a9aa,edge=0x737779,recess=0x484c53,dark=0x36383a
 function logo(g,x,y,r){
  g.save()
  g.translate(x,y);g.scale(r,r)
  g.fillStyle='#bb3327'
  g.beginPath();g.arc(0,0,.99,0,tau);g.fill()
  g.fillStyle='#f1f2e9'
  for(let k=0;k<3;k++)g.fillRect(-.86+.123*k,-.39+.215*k,1.157-.193*k,.079)
  g.beginPath();g.moveTo(-.562,-.48);g.lineTo(.777,-.48);g.lineTo(.18,.643)
  g.lineTo(.107,.192);g.lineTo(-.393,.182);g.lineTo(.313,-.254);g.fill()
  g.restore()
 }
 // Printed leafy pattern wraps around each shell. Use the same repeat
 // on the two rear panels. Blue service sticker on the exposed end.
 function wrap(q,side,sticker){
  const w=side?.468:.755,h=1.175
  sign(q,side*.385,.602,side?-.003:-.241,w,h,'#bfc5b5',(g,t)=>{
   g.save()
   g.scale(w,h)
   const shade=g.createLinearGradient(.016,.006,.939,.975)
   shade.addColorStop(0,'#83977c');shade.addColorStop(.408,'#d1cdb5')
   shade.addColorStop(.777,'#acb09a');shade.addColorStop(1,'#95aa94')
   g.fillStyle=shade;g.fillRect(0,0,1,1)
   for(let j=-1;j<17;j++){
    g.lineWidth=.025;g.strokeStyle=j%2?'#759986':'#608a73'
    g.beginPath();g.moveTo(j*.055-.4,1.13);g.lineTo(j*.055-.038,.804+.096*Math.sin(j*.41));g.stroke()
   }
   function leaf(x,y,s,theta,c){
    g.save();g.translate(x,y);g.rotate(theta);g.scale(s,s*.57)
    g.fillStyle=c;g.beginPath()
    for(const [a,b] of [[0,-1],[-.19,-.54],[-.392,-.743],[-.32,-.13],[-.67,-.514],[-.66,-.264],[-.955,-.274],[-.83,.035],[-.978,.114],[-.406,.456],[-.55,.681],[-.078,.572],[0,.921],[.065,.591],[.531,.64],[.432,.397],[.924,.101],[.788,-.037],[.916,-.321],[.617,-.215],[.576,-.458],[.319,-.121],[.401,-.72],[.21,-.544]])g.lineTo(a,b)
    g.fill();g.restore()
   }
   for(let j=0;j<61;j++){
    const x=r(),y=range(.053,.902)
    if(Math.sin(x*4.14+y*11.6)<-.4)continue
    leaf(x,y,range(.027,.11),range(-1.7,.63),pick(['#7a9373','#889e79','#b06051','#b77557','#efebda','#587f67']))
   }
   g.restore()
   if(side){
    logo(g,w*.51,.397,.093)
    if(sticker){
     g.fillStyle='#253b72';g.beginPath();g.roundRect(.074,.135,.215,.254,.026);g.fill()
     g.fillStyle='#94a8bf';g.beginPath();g.arc(.181,.242,.075,0,tau);g.fill()
     g.fillStyle='#e9ebef';g.fillRect(.09,.326,.176,.022)
     g.fillRect(.143,.153,.108,.014)
    }else{
     g.fillStyle='#777e7d';g.fillRect(.183,.061,.112,.071)
     g.fillStyle='#dee4d6';g.fillRect(.2,.065,.039,.065)
    }
   }
  },side?side*pi*.5:pi)
 }
 for(const [j,x,z,floor] of [[1,163.777,269.748,3.697],[2,163.754,270.606,3.685]]){
  // Short concrete pad extends towards the walk. Let the upper
  // surface follow the measured shoulder at its low end.
  const rim=[[x-.749,z-.278],[x-.749,z+.278],[x+.201,z+.278],[x+.201,z-.278]]
  const top=(x,z)=>[x,ground(x,z)+.014,z]
  const points=rim.map(a=>top(...a))
  face(p,points,0xb9afa2,'cement')
  for(let i=0;i<4;i++){
   const a=points[i],b=points[(i+1)%4]
   face(p,[a,b,[b[0],b[1]-.11,b[2]],[a[0],a[1]-.11,a[2]]],0x756f64,'cement')
  }
  const grass=[0x4a5a21,0x7a7c33,0x63571e,0x575d24]
  for(let k=0;k<4;k++)gardenFringe(p,rim[k],rim[(k+1)%4],.036,.066,87,grass,(x,z)=>ground(x,z)-.013)
  const foot=ground(x-.045,z)+.012
  box(p,x-.045,foot+.008,z,.259,.024,.324,edge)
  for(const dx of [-.087,.087])for(const dz of [-.133,.133])
   post(p,x-.045+dx,foot+.027,z+dz,.012,.024,0x716b5f)
  box(p,x-.042,(floor+foot)*.5,z,.18,floor-foot,.209,0x867e77,'sheet')
  box(p,x-.133,(floor+foot)*.5,z,.008,floor-foot,.174,metal)
  box(p,x-.026,floor-.011,z,.385,.033,.563,edge)
  const upright=group(x,floor,z,-pi*.5,p)
  const q=group(0,0,0,0,upright)
  q.rotation.z=j===1?-.027:-.04
  box(q,0,.597,0,.766,1.194,.476,edge,'sheet')
  box(q,0,.603,.237,.748,1.163,.017,recess)
  box(q,0,.012,0,.776,.024,.503,metal)
  box(q,0,1.224,.005,.801,.027,.53,edge,'sheet').rotation.x=-.112
  box(q,0,1.198,.242,.792,.087,.075,0xa62323)
  sign(q,0,1.198,.282,.785,.109,'#ac2327',(g,t)=>{
   t(String(j),.056,.055,.092,.079,'#f9f5ee')
   g.fillStyle='#732523';g.fillRect(0,.096,.782,.013)
   g.fillStyle='#1c335a';g.fillRect(.459,.016,.307,.065)
   for(let x of [.336,.486,.66])for(let y of [.032,.049,.066]){
    g.fillStyle=x===.336?'#d77d75':'#b8bbc9'
    g.fillRect(x,y,x===.336?.079:.071,.007)
   }
   logo(g,.609,.048,.031)
  })
  for(const side of [-1,1]){
   box(q,side*.381,.591,.236,.013,1.16,.044,metal)
   wrap(q,side,j===2&&side===1)
  }
  wrap(q,0,false)
  box(q,0,.573,.257,.022,1.104,.036,0x999d9f)
  for(let col=0;col<2;col++){
   const left=-.372+.383*col,mid=left+.181
   let y=1.134
   const lock=(h)=>{
    post(q,left+.044,h,.273,.019,.01,0x525458).rotation.x=pi*.5
    post(q,left+.044,h,.279,.012,.007,0xbfc0b8).rotation.x=pi*.5
    box(q,left+.044,h,.284,.004,.014,.004,dark)
   }
   for(let k=0;k<8;k++){
    if(col&&k===4){
     // The red slot and the shorter blank insert on bank 2
     // are above door 13. The fourth door on the left is taller.
     if(j===2){
      box(q,mid,y-.041,.257,.354,.082,.025,0x7e898e,'sheet')
      y-=.089
     }else{
      box(q,mid,y-.061,.257,.341,.123,.033,0xb62c28)
      box(q,mid,y-.019,.277,.308,.022,.009,0x4b2322)
      box(q,mid,y-.009,.296,.339,.021,.048,0x98201c).rotation.x=.153
      for(let t=0;t<3;t++)box(q,mid+.032,y-.064-t*.012,.276,.135,.004,.003,0xe2a499)
      lock(y-.082)
      y-=.135
     }
    }
    const height=k===3&&!col?.112:.083
    const h=y-.002-height*.5
    box(q,mid,h,.257,.354,height,.026,(k+col)%3?0x8d9499:0x848e94,'sheet')
    box(q,mid,h+height*.5-.002,.27,.35,.003,.004,0xa3a7aa)
    lock(h)
    const plate=col*8+k+1
    sign(q,left+.111,h,.272,.044,.041,'#d3d5cf',(g,t)=>{
     t(String(plate),.022,.021,.031,.035,'#54555c')
    })
    y-=height+.006
   }
   const h=(y+.03)*.5
   box(q,mid,h,.257,.354,y-.033,.027,0x8d959b,'sheet')
   lock(h+.022)
   box(q,mid+.063,.068,.273,.128,.006,.005,0x555656)
   sign(q,mid,.252,.273,.22,.05,'#202f53',(g,t)=>{
    t(col?'B':'A',.029,.026,.043,.035)
    for(let y of [.017,.027,.037]){
     g.fillStyle='#647993';g.fillRect(.069,y,.127,.004)
    }
   })
  }
  recordParcel(upright,j===1?.018:.027,.019,.809,.531,false,2)
 }
 // The channel tips towards Grafton. The metal edges run the
 // length of the post, with the perforations down the centre.
 const y=ground(163.021,273.806)
 const rail=group(163.021,y,273.806,-1.296,p)
 const sleeve=group(0,0,0,0,rail)
 sleeve.rotation.z=-.032
 const h=5.838-y
 box(sleeve,0,h*.5,0,.042,h+.083,.014,0x8e9191)
 for(const s of [-1,1])box(sleeve,s*.022,h*.5,-.01,.007,h+.083,.03,0xa0a2a4)
 for(let i=.028;i<h-.237;i+=.036)box(sleeve,0,i,.008,.012,.013,.003,0x414450)
 recordParcel(rail,.027,0,.092,.048,false,2)
 const board=group(0,5.713-y,.017,0,sleeve)
 box(board,0,0,0,.277,.294,.013,0xb2b5b3)
 sign(board,0,0,.009,.277,.294,'#e8e9e2',(g,t)=>{
  t('P',.138,.106,.137,.087,'#191824')
  g.strokeStyle='#bb2325';g.lineWidth=.015;g.beginPath();g.arc(.139,.106,.081,0,tau);g.stroke()
  g.beginPath();g.moveTo(.079,.046);g.lineTo(.198,.166);g.stroke()
  t('HERE TO CORNER',.14,.215,.022,.219,'#20212a')
  g.fillStyle='#282736';g.fillRect(.034,.235,.039,.03)
 })
 for(const t of [-.12,.124])post(board,0,t,.012,.006,.005,dark).rotation.x=pi/2
 for(const [x,z] of [[162.953,273.056],[163.136,273.321]]){
  for(let j=0;j<5;j++){
   const u=x+range(-.041,.041),w=z+range(-.025,.025)
   const o=box(p,u,ground(u,w)-.009,w,range(.034,.067),.017,.036,pick([0xf0f2ed,0xdbdee9,0xb6bacb]))
   o.rotation.set(range(-.74,.52),r()*pi,range(-.78,.71))
  }
 }
 seed=save
}
