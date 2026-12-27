// Street View source: Dollar Store (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=ZwYML1hkbEILkoQ93dJy2Q&heading=197&pitch=0&fov=43.77
// The lower roof is set back beyond the Donation Centre. Model the shop
// windows individually, including the opaque posters flanking the entry.
{
 const f=group(-200.548,0,-122.966,.0037,p)
 const md=27.957,mw=56.529
 box(f,-mw/2,2.579,-md/2,mw,5.156,md,0xdbc1aa,'cement')
 box(f,-mw/2,4.077,-md/2,mw+.095,2.159,md+.294,0x406350,'tin')
 for(let h of [3.019,5.169])box(f,-mw/2,h,-md/2,mw+.174,.092,md+.326,0x405745)
 for(let i=0;i<37;i++)box(f,-.76-i*1.536,.064,1.189,1.523,.123,2.383,0xb7a58d,'cement')
 box(f,-mw/2,.102,2.406,mw,.122,.208,0xd1a456)
 for(let x of [-13.154,-35.7,-38.646,-46.81,-55.839]){
  box(f,x,1.547,.064,1.268,2.971,.139,0xbc9178,'cement')
  for(let y of [.689,1.574,2.487])box(f,x,y,.132,1.29,.018,.021,0xa47f67)
 }
 for(let [x,z] of [[-2.029,-16.611],[-15.159,-24.81],[-22.67,-7.842],[-38.367,-22.191],[-49.368,-18.745]])roofPack(f,x,5.131,z,2.312,.681,1.637)
 const pale=0xefe4cf
 function shopBoard(x,y,w,h){
  let b=group(x,y,.173,0,f)
  box(b,0,0,.147,w+.113,h+.097,.313,0x34342f)
  box(b,0,0,.315,w+.046,h+.032,.067,pale)
  return b
 }
 const bombay=shopBoard(-7.271,4.11,5.229,1.227)
 sign(bombay,0,0,.385,5.158,1.166,'#87231d',(g,t)=>{
   g.fillStyle='#e7c16e';g.fillRect(1.19,.922,3.802,.036)
   g.fillStyle='#fff6e7';g.fillRect(0,0,1.133,1.166)
   for(let i=0;i<16;i++){
    const a=i*pi/8
    g.beginPath();g.arc(.563+.364*Math.cos(a),.577+.368*Math.sin(a),.081,0,tau);g.fillStyle=i%2?'#893122':'#dd8b18';g.fill()
   }
   t('B',.566,.608,.486,.488,'#63241c','700')
   t('BOMBAY',2.244,.603,.545,1.979,'#fff4e1')
   t('Cuisine',4.115,.546,.737,1.777,'#ffe5c7','italic 600')
 })
 arcade(f,-6.918,.031,4.584,3,[],{high:2.99,head:2.101,trim:pale})
 arcade(f,-10.649,.031,1.09,1,[0],{high:2.977,head:2.133,trim:pale})
 for(let i of [-1,1]){
  const img=group(-6.924+1.503*i,.95,.258,0,f)
  sign(img,0,0,0,1.392,1.286,'#fbede1',(g,t)=>{
   g.fillStyle='#7d1e17';g.fillRect(.039,.063,1.314,.169)
   t('BOMBAY',.674,.166,.16,1.312,'#ffefe1')
   for(let j=0;j<4;j++){
    let x=.394+.579*(j%2),y=.481+.517*(j>>1)
    g.beginPath();g.arc(x,y,.245,0,tau);g.fillStyle='#d1b68a';g.fill()
    g.beginPath();g.arc(x,y,.209,0,tau);g.fillStyle=['#bd581f','#c88c43','#772317','#919532'][j];g.fill()
    for(let k=0;k<31;k++){
     g.beginPath();g.arc(x+.166*Math.cos(k*2.39)*k/30,y+.166*Math.sin(k*2.39)*k/30,.029,0,tau)
     g.fillStyle=['#773e1b','#e6b57c','#567334','#dd9736'][(j*k+2*k)%4];g.fill()
    }
   }
  })
 }
 const fromPond=o=>frontageVersion(o,'Pond Street')
 const dollar=fromPond(shopBoard(-22.941,4.201,7.919,1.607))
 sign(dollar,0,0,.358,7.827,1.552,'#bc3536',(g,t)=>{
   g.strokeStyle='#f4e4ce';g.lineWidth=.043;g.strokeRect(.062,.067,7.689,1.416)
   g.fillStyle='#fff8eb'
   g.beginPath()
   for(let [u,v] of [[0,-.487],[.113,-.263],[.243,-.325],[.201,-.067],[.367,-.167],[.392,-.037],[.53,-.056],[.452,.104],[.529,.155],[.214,.333],[.241,.427],[.049,.403],[.028,.508],[-.028,.508],[-.049,.403],[-.241,.427],[-.214,.333],[-.529,.155],[-.452,.104],[-.53,-.056],[-.392,-.037],[-.367,-.167],[-.201,-.067],[-.243,-.325],[-.113,-.263]])g.lineTo(1.98+u,.692+v)
   g.fill()
   t('DOLLAR STORE',4.467,.695,.816,3.972,'#fffcef','700')
   g.fillRect(1.112,1.236,5.594,.046)
 })
 const entry={high:3.008,head:2.089,trim:0xe9e4d7,tint:0x222a30,transom:0x25302f}
 arcade(f,-23.286,.069,6.342,6,[2,3],entry)
 arcade(f,-28.792,.065,3.313,3,[],entry)
 for(let s of [-1,1]){
  const card=fromPond(group(-23.291+s*.552,1.587,.298,0,f))
  box(card,0,0,-.013,.691,.901,.028,pale)
  decal(card,0,.22,.009,.656,.327,'WELCOME','#b23231')
  for(let j=0;j<4;j++)box(card,0,-.071-j*.089,.008,.373-j*.027,.023,.012,0x82624c)
 }
 for(let [x,w,n] of [[-32.809,3.588,4],[-17.001,4.363,5],[-39.229,1.023,1]]){
  arcade(f,x,.034,w,n,[],entry)
  for(let i=0;i<n;i++){
   let u=x+w*((i+.5)/n-.5)
   sign(fromPond(group(0,0,0,0,f)),u,1.533,.251,w/n-.067,2.678,'#f3e9da',(g,t)=>{
    let d=w/n-.067
    for(let j=0;j<3;j++){
     let q=j*.89
     g.save();g.beginPath();g.rect(.022,q+.021,d-.044,.852);g.clip()
     g.fillStyle=['#c95230','#537eb0','#dda338','#db8188','#88a843','#bfa871'][(i*2+j)%6];g.fillRect(0,q,d,.89)
     for(let k=0;k<19;k++){
      g.beginPath();g.arc(d*(1-k/19)+.223*Math.cos(k*3.76),q+.527+.34*Math.sin(k*.852+i),.031+.108*(k%5)/4,0,tau)
      g.fillStyle=['#b64338','#fff7dc','#efa350','#eee5ae','#cb6f49','#c8c7d7'][(j+k*5)%6];g.fill()
     }
     g.restore()
    }
   })
  }
 }
 // The small lettering of the two green light boxes cannot be resolved.
 for(let [x,w] of [[-43.443,6.212],[-51.973,6.47]]){
  const light=fromPond(shopBoard(x,4.159,w,.994))
  box(light,0,0,.367,w,.978,.036,0xb5cf63,'lamp')
  for(let j=0;j<19;j++)box(light,-w*.38+j*w*.042,0,.403,w*.021,.262+.148*Math.sin(j*3.41),.024,0xdfea9a)
  arcade(f,x,.061,4.611,4,[1,2],{high:2.981,head:2.161,trim:pale})
  for(let s of [-1,1])box(f,x+1.711*s,1.14,.285,1.089,1.943,.054,0xaaa68f)
 }
 // INCLUDE marketFront
 for(let x of [-1.368,-13.179,-35.96,-47.553,-55.876])plazaLight(f,x,2.823,.112)
 apronLot(p,-256.981,-199.035,-123.062,-114.939,0xb8a99a,'lot',.0226)
 apronLot(p,-259.998,-232.86,-116.114,-70.72,0xcab8a7,'road',.0222)
 const tall=[[-235.327,-77.481],[-253.276,-91.561]]
 for(let [x,z] of tall)parkingLight(p,x,z,10.878,0)
 for(let x of [-232.747,-238.366,-250.25,-255.833]){
  let dir=x===-232.747||x===-250.25
  stallRow(p,x,-73.581,12,3.093,5.465,pi/2,0xd8ae66)
  for(let j=0;j<12;j++){
   let z=-75.129-3.093*j
   if(j===1&&x>-244||j===5&&x<-244||r()<.51)continue
   park(p,x+range(-.131,.133),z+range(-.088,.092),(dir?1:-1)*1.571+(r()<.52?pi:0)+range(-.053,.066),pick([0xe2dfd6,0x343434,0x963348,0x19273a,0x888582,0xacb1b3]),pick([0,0,1,2,3]))
  }
 }
}
