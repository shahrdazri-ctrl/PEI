// Street View source: Instant Imprints (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=prfNl4HBguJs1NJCdBz9pA&heading=245&pitch=0&fov=100
// Brick courtyard north of the vacant gravel lot. At the street the gables
// line up with the two doors, not the centre of the roof.
{
 const plaza=group(96.46,0,-15.62,0,p)
 const redBrick=0xc47765,tile=0x807e7c,eave=0x353536,soffit=4.214
 const depth=48.31
 box(plaza,0,2.108,-depth*.5,21.86,4.218,depth,redBrick,'redBlock')
 box(plaza,0,.236,-depth*.5,21.973,.361,depth+.068,0x8b8881,'cement')
 hip(plaza,21.865,depth,soffit,2.671,tile)
 metalSoffit(plaza,0,soffit,0,22.56,eave,.503)
 pediment(plaza,2.24,soffit,.182,5.362,2.284,10.091,redBrick,eave,tile)
 pediment(plaza,-5.518,soffit,.332,2.534,.998,4.106,redBrick,eave,tile)
 for(let j of [-1,1]){
  const a=group(10.97*j,0,-depth*.5,j*pi*.5,plaza)
  metalSoffit(a,0,soffit,0,depth+.653,eave,.384)
  box(a,0,.246,.027,depth,.474,.126,0x99857a,'cement')
  // Along the exposed south wall only the service doors punctuate the brick.
  for(let k=0;k<6;k++){
   let x=(k-2.5)*7.91
   if(k%2===0)pediment(a,x,soffit,.291,4.522,1.865,7.88,redBrick,eave,tile)
   if(j>0){
    arcade(a,x,.073,6.346,6,[2],{high:2.969,head:2.332,trim:0x282b2b,tint:0x1a2221})
    box(a,x,3.493,.127,6.636,.871,.231,k%2?0x51454c:0xe2dfd3)
    if(k===0)coldSign(a,x,3.545,.279,6.542,.712,'INSTANT IMPRINTS','#efefec','#bb3f37')
   }else if(k===0){
    coldSign(a,x,3.53,.143,6.885,.762,'Pizza & Donair Hub','#292c20','#f6ebc5')
   }else if(k===1)coldSign(a,x,3.53,.156,7.027,.747,'INSTANT IMPRINTS','#efefec','#ba3433')
   else door(a,x-.781,.093,.093,0x837268)
   gooseneck(a,x+2.447,3.98,.161)
   if(k%2===0){
    post(a,x+3.635,2.065,.15,.075,4.206,eave)
    beam(a,[x+3.635,.224,.15],[x+3.635,.126,.412],.076,eave)
   }
  }
  for(let u of [-24.731,-17.129])pediment(group(j*10.82,0,u,j*pi*.5,plaza),0,soffit,.327,7.543,3.294,9.421,redBrick,eave,tile)
 }
 for(let [u,z,w] of [[-1.448,-11.068,1.842],[1.461,-11.417,1.489],[.292,-15.623,1.784],[-.27,-23.303,1.261],[1.834,-27.671,1.394]])roofPack(plaza,u,6.842,z,w,.812,1.662,0x565d60)
 for(let j of [-1,1]){
  beam(plaza,[j*2.376,6.759,-11],[j*2.376,7.813,-11],.043,eave)
  beam(plaza,[j*2.376,7.813,-11],[j*2.376,7.813,-15.873],.043,eave)
  beam(plaza,[j*2.376,6.704,-15.873],[j*2.376,7.813,-15.873],.043,eave)
 }
 for(let j=0;j<6;j++)box(plaza,2.241,4.764+.079*j,.238,.431,.062,.115,eave)
 box(plaza,2.241,5.611,.202,.783,.425,.066,0xaf8370)
 const rim=0x231f21,options={high:2.986,base:.821,head:1.716,trim:rim,tint:0x1b2427,transom:0x1e292c}
 for(let [x,w,n] of [[-7.036,1.898,2],[-3.998,1.935,2],[-1.179,1.79,2],[8.415,3.135,3]])arcade(plaza,x,.018,w,n,[],options)
 for(let [x,n] of [[-5.518,1],[2.229,2]])arcade(plaza,x,.066,1.026*n,n,Array.from({length:n},(_,i)=>i),{high:2.939,head:2.33,trim:0xc0c0b6})
 coldSign(plaza,-5.869,3.576,.131,4.211,.837,'Pizza & Donair Hub','#20241c','#f5e3c1')
 coldSign(plaza,-3.369,3.574,.116,.734,.839,'HUB','#58962c','#fbf3dd')
 coldSign(plaza,7.12,3.581,.083,6.691,.81,'INSTANT IMPRINTS','#f6f2e8','#b32825')
 coldSign(plaza,-1.747,3.562,.146,2.324,.76,'PizzaDonairHub','#272421','#e2d5bb')
 box(plaza,.107,3.581,.16,1.372,.914,.186,eave)
 sign(plaza,.107,3.581,.257,1.248,.813,'#407727',(g,t)=>{
   for(let [i,word] of ['EAT IN','TAKE OUT','DELIVERY'].entries())t(word,.647,.154+i*.249,.197,1.136,'#eee0c9')
 })
 for(let [i,a] of ['PRINT','SIGNS','DESIGN'].entries())notice(plaza,7.387+i*1.041,1.886,.232,.89,1.865,a,['#293e65','#b8653a','#87486b'][i],'#ebe3d4')
 notice(plaza,-7.478,2.007,.239,.779,1.54,'PIZZA','#9e2a23','#f6d6a9')
 notice(plaza,-3.512,1.823,.238,.752,1.64,'OPEN','#d53722','#fff3cb')
 for(let j of [-8.102,.898,3.582,10.51])gooseneck(plaza,j,3.743,.101)
 for(let j of [0,1,2,3])luminaire(plaza,-8.228+5.488*j,3.722,1.22)
 // Uneven gravel gap beside Ladner's, yellow guard posts and bins.
 apronLot(p,51.815,85.711,-67.509,-10.618,0xffead4,'washed',.021)
 apronLot(p,80.013,111.941,-15.818,-9.231,0xb7b2aa,'lot',.024)
 apronLot(p,107.393,138.733,-67.319,-10.127,0xdacfc0,'lot',.023)
 apronLot(p,57.217,86.02,-12.611,-6.042,0xf7e4ca,'washed',.022)
 box(p,96.211,.099,-14.692,22.471,.123,2.012,0xc3b8aa,'cement')
 for(let j of [-1,1]){
  bollard(plaza,j*11.864,1.566,0xe0ac38,1.281)
  for(let i=0;i<5;i++)stallRow(plaza,j*13.742,-5.04-i*8.83,3,2.789,5.583,pi*.5,0xd5c6a2)
 }
 for(let [j,z,k,c] of [[1,0,1,0x3c3a41],[1,1,0,0x403637],[1,3,2,0xaaa6a1],[1,5,0,0xe4e3de],[1,8,1,0x255163],[1,10,1,0x7d4130],[-1,2,1,0x2e3540],[-1,3,0,0xb3ada5]]){
  park(plaza,j*14.233,-5.874-z*2.91,j*pi*.5+.014,c,k)
 }
 for(let k=0;k<3;k++){
  let x=60.491+2.293*k
  box(p,x,.812,-62.624,2.028,1.617,1.605,k?0x84282c:0x315981)
  box(p,x,1.704,-62.635,2.156,.144,1.736,0x414448).rotation.x=.073
 }
 twinPylon(p,110.771,-9.923,9.375,2.356,pi*.5,[
  [.908,'#232226','KIRKWOOD|M E W S','#efe4cb'],[1.039,'#262c1a','Pizza &|Donair Hub','#d4e685'],
  [1.032,'#eee7d9','INSTANT|IMPRINTS','#b32825'],[.739,'#e4e3d9','THE VAPOUR|TRAIL','#5b5963'],
  [.69,'#192326','TACO  BOYZ','#d5dfb9'],[.78,'#eee6df','ID','#497295'],[.815,'#662d54','campbell|HEARING','#e1d4df'],
  [.711,'#2f282e','Winning MEDICAL SPA','#dd5672'],[.726,'#a89e93','A E R U S','#fff'],
  [.824,'#daa247','LATIN|LOS ABUELOS','#3a272f'],[.314,'#25252a','LEASING INFO','#dddbc8']
 ],0x2e2c2d,1.018)
 const binside=group(74.241,0,-8.774,-pi*.5,p)
 for(let k=0;k<7;k++)box(binside,0,.092+k*.117,0,.969,.087,.914,0x746956)
 box(binside,0,1.063,0,1.022,.074,.976,0x504737)
 for(let s of [-1,1])box(binside,s*.422,.547,0,.078,1.012,.851,0x555651)
 utility(p,47.064,-43.229,8.58,false,false)
 utility(p,75.436,-9.718,10.962,true,false)
 for(let j=0;j<5;j++)serviceLine(p,[75.436,7.781+j*.326,-9.718],[47.064,6.122+j*.232,-43.229],.63,.022,0x302e28)
 for(let j=0;j<6;j++)plant(p,51.815+j*3.413,-68.027+range(-1,1),range(2,3.8),range(4.5,7.986),0x5d7341)
 walkLot(p,48.423,139,-63.775,-7.443)
}
