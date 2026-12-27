// Street View source: Jack’s Pizza (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=r6YJKukm4jLmseT88spRdg&heading=65&pitch=4&fov=65.49
// Shops at 330 and 332. The centre of each signboard was measured from
// successive University views. The windows sit back under a shared soffit.
{
 const p=university,save=seed
 seed=778471
 const a=group(-204.068,.764,31.872,pi+.0191,p)
 const red=0xa06544,grey=0x7a878d,tin=0xe9e8db,light=0xece8dd,dark=0x282b2b
 const w=48.622,d=13.082
 box(a,w/2,2.018,-d/2,w,5.615,d,grey,'side')
 box(a,w/2,5.241,-1.604,w,.869,3.211,grey,'side')
 box(a,w/2,4.831,-d/2,w+.037,.156,d+.056,0x657274)
 box(a,w/2,2.686,-d*.5,w-.211,.284,d-.081,red)
 box(a,w/2,-.415,-d*.5,w+.058,.87,d+.221,0xb7a591,'cement')
 for(let x of [.32,47.826])box(a,x,2.236,.098,.715,5.087,.261,red,'brick')
 for(let i=0;i<14;i++){
  const x=1.108+3.567*i
  box(a,x,4.704,.112,.042,1.837,.137,0xa3abaa)
  box(a,x,4.095,.097,.033,2.474,.086,0xa3abaa)
 }
 for(let [x,z] of [[5.293,-11.776],[17.491,-8.473],[28.233,-11.752],[46.339,-11.081]])roofPack(a,x,4.887,z,2.883,.667,1.871)
 function barnLamp(f,x,y,z){
  let q=group(x,y,z,0,f)
  box(q,0,0,0,.091,.169,.046,dark)
  beam(q,[0,0,.012],[0,.068,.392],.016,dark)
  beam(q,[0,.068,.392],[0,.029,.479],.016,dark)
  post(q,0,-.025,.48,.057,.104,dark)
  for(let j=0;j<5;j++)post(q,0,-.078-.024*j,.48,.067+.022*j,.031,dark)
  post(q,0,-.196,.48,.129,.019,0xf4ecdb,'lamp')
  luminaire(q,0,-.248,.478)
 }
 function storefront(f,x,y,z,b,t,lamps){
  let q=group(x,y,z,0,f)
  box(q,0,-.516*t,-.541,b,t,1.088,tin,'side')
  for(let side of [-1,1])box(q,side*(b*.5-.013),-t*.505,.015,.096,t+.008,.113,light)
  box(q,0,0,-.437,b+.133,.149,1.123,0xdbd9cd)
  box(q,0,-t-.089,-.502,b+.031,.094,1.106,0x756557,'wood')
  for(let u of lamps){
   barnLamp(q,u,-.512,.055)
   post(q,u,-t-.142,-.384,.091,.027,0xffefd6,'lamp')
  }
  return q
 }
 function coin(q,x,y,r,label){
  let f=group(x,y,.137,0,q)
  post(f,0,0,-.035,r+.033,.107,0x333434).rotation.x=pi*.5
  post(f,0,0,.021,r,.021,label===0?0xf1eee3:label===1?0xb64038:0xebebdf).rotation.x=pi*.5
  if(label===0){
   channelLetters(f,0,.062,.047,r*1.732,r*.672,'Jack’s','#7e3124','italic 600')
   channelLetters(f,0,-.263,.048,r*1.033,r*.248,'PIZZA','#345344','700')
  }else if(label===1){
   for(let [j,t] of ['Canadian','& Chinese','Restaurant'].entries())channelLetters(f,0,(1-j)*r*.338,.047,r*1.692,r*.394,t,'#ffefe4','600')
  }else{
   for(let [j,t] of ['OUTER','LIMIT','SPORTS'].entries()){
    if(j===1)box(f,0,.001,.046,r*2.149,r*.46,.038,0x343739)
    channelLetters(f,0,(1-j)*r*.547,.078,r*(j===1?1.831:1.367),r*.399,t,j===1?'#eae8da':'#2b292b','900',4)
   }
  }
 }
 const first=storefront(a,3.434,6.247,.899,6.671,3.005,[-2.081,-.254,1.691])
 coin(first,-1.948,-1.69,.629,0)
 channelLetters(first,.968,-1.467,.138,3.571,.852,'PIZZA','#8f332d','italic 900',4)
 box(first,.954,-2.267,.051,3.217,.424,.108,0x2c583d)
 channelLetters(first,.923,-2.276,.137,2.89,.334,'628-8888  ♥  We Deliver','#fff9ed','italic 600')
 const frame={trim:0xc4c3be,base:.132,high:2.945,head:2.133,tint:0x303534,transom:0x353630}
 arcade(a,1.207,.066,.986,1,[0],frame)
 arcade(a,3.522,.059,3.623,4,[],{...frame,base:.417,head:2.439})
 arcade(a,8.176,.059,4.591,5,[],{...frame,base:.417,head:2.439})
 box(a,5.378,.248,.164,10.304,.301,.189,grey,'side')
 decal(a,1.207,1.525,.351,.635,.182,'Jack’s','#842c27','#fff9de')
 decal(a,4.091,2.404,.313,.439,.197,'OPEN','#5b2f29','#d9624c')
 const second=storefront(a,19.025,6.216,.914,8.873,3.024,[-2.742,-1.013,2.217,3.714])
 channelLetters(second,-2.136,-1.199,.151,1.892,.638,'Jane’s','#cc4739','900')
 channelLetters(second,-2.228,-1.691,.151,3.027,.653,'Dumplings','#bd413a','800')
 coin(second,.503,-1.513,.47,1)
 arcade(a,16.242,.064,6.512,5,[3],frame)
 for(let j of [0,1]){
  const card=group(13.656,1.018+1.32*j,.309,0,a)
  sign(card,0,0,.028,1.266,1.273,j?'#436483':'#ddad3f',(g,t)=>{
   g.fillStyle='#d1c9aa';g.beginPath();g.ellipse(.677,.863,.58,.281,-.133,0,tau);g.fill()
   for(let i=0;i<8;i++){
    let x=.363+.61*(i%3)/2,y=.651+.175*(i>>1)
    g.fillStyle=i%3?'#e1bc83':'#96623c';g.beginPath();g.ellipse(x,y,.161,.082,i*.74,0,tau);g.fill()
   }
   t(j?'Jane’s':'DUMPLINGS',.604,.223,.216,1.127,'#fff9ee','800')
  })
 }
 plazaDoor(a,21.997,.071,.137,0xe1dfd6)
 box(a,21.277,1.529,.123,.693,2.693,.095,light)
 const club=storefront(a,32.535,6.238,.877,6.192,3.088,[-.59,.79])
 arcade(a,29.266,.053,8.804,7,[0],frame)
 for(let u of [31.759,32.969])decal(a,u,1.517,.296,1.196,1.764,'APEX','#524039','#b8b6b1')
 decal(a,28.818,2.131,.277,.497,.189,'OPEN','#182831','#57cda7')
 function clubLogo(q,x,y,k=1){
  let b=group(x,y,.114,0,q)
  b.scale.setScalar(k)
  let arc=sign(b,0,.374,.007,4.512,1.242,'rgba(0,0,0,0)',g=>{
   g.fillStyle='#24201e';g.textBaseline='middle';g.font='bold .49px Georgia';g.textAlign='center'
   let str='King of Clubs'
   for(let j=0;j<str.length;j++){
    const u=(j-6)*.261
    g.save();g.translate(2.251+u,.389+.154*u*u);g.rotate(.283*u);g.fillText(str[j],0,0,.46);g.restore()
   }
  })
  if(arc)arc.material.alphaTest=.45
  channelLetters(b,0,-.453,.012,1.682,.676,'Golf','#2a2623','900')
 }
 clubLogo(club,-.474,-1.547,1.026)
 for(let x of [10.831,26.486]){
  box(a,x,3.257,.469,8.859,.381,1.155,0x885435,'wood')
  box(a,x,3.453,.427,8.982,.043,1.332,0xb29377)
 }
 const delivery=group(-.013,-.667,0,-pi/2,a)
 box(delivery,-1.385,2.912,.103,2.768,5.991,.219,0x925f44,'brick')
 plazaDoor(delivery,-9.32,.044,.056,0xc5c8c8)
 box(delivery,-8.645,.941,.153,.724,1.794,.054,0x272727)
 box(delivery,-12.778,.762,.448,.974,.771,.764,0xbbb8a8)
 for(let x of [-13.034,-12.492])post(delivery,x,.243,.436,.044,.411,0x737275)
 post(delivery,-12.779,.772,.841,.302,.056,0x787a7b).rotation.x=pi/2
 for(let i=0;i<6;i++)box(delivery,-12.792,.548+.083*i,.883,.551,.018,.027,0x9f9a96)
 for(let x of [-11.21,-10.741])box(delivery,x,1.581,.118,.378,.547,.08,0xcfcac2)
 for(let points of [[[-12.947,.411,.211],[-12.947,2.629,.211]],[[-12.947,2.629,.21],[-4.919,2.629,.21]],[[-11.131,2.624,.239],[-11.131,2.227,.239]]])beam(delivery,...points,.047,light)
 for(let j=0;j<4;j++)box(delivery,-1.387,.079+j*.18,1.123-.221*j,2.872,.16,.251,0xb1a593,'cement')
 for(let [y,r] of [[.878,.079],[1.055,.033]]){
  beam(a,[.356,y-.675,-13.206],[46.192,y-.675,-13.206],r,0x242727)
  beam(a,[.356,y-.675,-13.206],[.125,-.654,-13.789],r,0x272928)
 }
 for(let x of [2.914,12.493,18.621,37.671])box(a,x,3.328,-13.117,.472,.627,.141,0xf3efe6)
 // INCLUDE clubFront
 // INCLUDE jacksLot
 seed=save
}
