// Street View source: Fitzroy • taxi (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=aL2fu4qqy1p2h6EBMjz-iQ&heading=317&pitch=0&fov=100
// 205 Fitzroy. The sign, car, steps, cylinders and their raised checkerboard
// bases are separate objects. The forecourt connects to the side lane on the east.
{
 const save=seed,p=euston,q=group(93.734,0,107.137,0,p)
 seed=1205929
 const coral=0xbb5b4d,beige=0xe1ddd4,black=0x14191f,slate=0x424956
 const w=6.538,d=9.727,y=3.427
 apronLot(p,90.171,102.328,86.671,114.993,0x9e9390,'lane',.052)
 box(q,0,.347,-d*.5,w,.679,d,0xe4e2d9,'cement')
 box(q,0,2.031,-d*.5,w,2.812,d,0x7e675b,'cedar')
 box(q,0,2.031,.017,w,2.838,.161,coral,'tin')
 for(let s of [-1,1]){
  const wall=group(s*w*.5,0,0,s*pi*.5,q)
  box(wall,0,2.051,0,.1,2.904,.181,beige)
  if(s>0){
   box(wall,d*.5,2.031,.021,d,2.801,.145,coral,'tin')
   pane(wall,1.989,2.177,.097,2.706,1.436,3,beige)
   pane(wall,6.403,2.26,.097,1.173,1.354,2,beige)
   box(wall,4.803,1.65,.104,.959,2.161,.161,beige)
   entryGlass(wall,4.803,.619,.147,0xb55545)
   steps(wall,4.813,.26,.657,1.377,3,.26,0,0x9c7553)
   powerMeter(wall,.377,1.666,3.457)
  }else{
   for(let x of [-2.495,-5.561])pane(wall,x,2.154,0,1.432,1.18,2,beige)
   heatPump(wall,-6.951,2.128,.151)
  }
  box(wall,s*d*.5,3.349,.374,d+.936,.169,.184,beige)
  beam(wall,[s*.487,.176,.188],[s*.487,3.156,.188],.053,beige)
  beam(wall,[s*.487,3.156,.188],[s*.487,3.377,.38],.049,beige)
 }
 pediment(q,0,3.424,.108,7.108,1.212,10.105,coral,beige,slate,'tin',.087,'tin')
 chimneypot(q,-2.217,4.881,-3.461,.498,1.365,0x84533b)
 // Deep black door with the red street number, paper notices and a two-pane slider.
 box(q,.143,1.926,.132,1.088,2.613,.108,beige)
 box(q,.143,1.92,.206,.985,2.504,.054,black)
 box(q,.143,1.835,.253,.854,2.14,.041,0x1f2d37,'glass')
 box(q,.143,.757,.291,.861,.108,.052,0x74756c)
 decal(q,.143,2.847,.288,.807,.319,'205','#23212a','#ef4647')
 for(let [x,h,b] of [[-.085,2.045,.206],[.295,2.178,.229]])box(q,x,h,.291,b,.295,.007,0xd4d5cf)
 sign(q,.169,1.978,.299,.288,.398,'#cacfd8',g=>{
  g.fillStyle='#434c7c'
  for(let j=0;j<8;j++)for(let i=0;i<6;i++)if((i+j)%2)g.fillRect(i*.048,j*.049,.047,.049)
 })
 beam(q,[-.264,1.481,.338],[-.264,1.871,.338],.018,beige)
 const sash=group(1.991,2.534,.134,0,q)
 box(sash,0,0,0,2.362,1.535,.103,beige)
 for(let dx of [-.553,.553]){
  box(sash,dx,0,.073,1.048,1.394,.061,0x354344,'glass')
  for(let j=0;j<26;j++)box(sash,dx,.648-j*.05,.106,1.051,.019,.021,0x738183)
 }
 const frame=group(-1.924,2.781,.177,0,q)
 box(frame,0,0,.081,2.129,.729,.236,0x28252c)
 sign(frame,0,0,.211,2.035,.627,'#eeeee4',(g,t)=>{
  t('City',.522,.243,.399,.948,'#3450a0','italic bold')
  t('TAXI',1.481,.234,.325,.898,'#3257ab','italic bold')
  t('902-892-6567',1.369,.515,.165,1.207,'#2b4489','italic bold')
  for(let j=0;j<3;j++)for(let i=0;i<12;i++){
   g.fillStyle=(i+j)%2?'#262a45':'#eee9df'
   g.fillRect(.027+i*.059,.419+j*.056,.06,.056)
  }
 })
 // Pole slopes over the walkway. The cloth hangs away from the bracket.
 beam(q,[.139,3.659,.191],[-.036,4.823,1.012],.024,0xd5bf92)
 post(q,-.036,4.824,1.012,.051,.077,0xd49b4b)
 const flag=group(-.292,4.306,1.168,.783,q)
 flag.rotation.z=.86;flag.rotation.x=.106
 mapleFlag(flag,1.108,.496)
 for(let x of [-2.831,-2.409,.155]){
  const fixture=group(x,x>-.15?3.684:3.515,.202,0,q)
  box(fixture,0,0,0,.161,.144,.179,iron)
  post(fixture,0,-.04,.126,.063,.117,0xdce2e1).rotation.x=1.173
  luminaire(fixture,0,0,.231)
 }
 // Alternate individual square tiles along both risers and the short returns.
 function checker(x,z,width,height,depth,n,count){
  const a=group(x,.047,z,0,q)
  box(a,0,height*.5,0,width,height,depth,0xdeddd8,'cement')
  for(let j=0;j<count;j++)for(let i=0;i<n;i++)if((j+i)%2===0){
   box(a,width*((i+.5)/n-.5),height*(j+.5)/count,depth*.5+.009,width/n,height/count,.018,black)
  }
  for(let s of [-1,1]){
   const m=Math.max(1,Math.round(depth*n/width))
   for(let j=0;j<count;j++)for(let i=0;i<m;i++)if((j+i)%2){
    box(a,(width*.5+.008)*s,height*(j+.5)/count,depth*((i+.5)/m-.5),.017,height/count,depth/m,black)
   }
  }
  box(a,0,height+.006,0,width+.023,.048,depth+.025,0x828482,'cement')
 }
 checker(-2.434,1.165,1.841,.297,2.164,13,2)
 checker(1.083,.426,4.208,.526,.819,32,4)
 checker(.151,1.027,1.292,.362,.384,10,3)
 checker(.151,1.375,1.292,.181,.312,10,2)
 for(let x of [-2.911,-2.127]){
  post(q,x,.913,1.372,.358,1.089,0xdbdcda)
  post(q,x,1.456,1.372,.287,.117,0xe3e2de)
  post(q,x,1.592,1.372,.173,.158,0xe3e3df)
  box(q,x,1.597,1.541,.127,.059,.025,0x403d36)
  box(q,x+.034,1.314,1.733,.195,.063,.011,0xc89289)
 }
 post(q,2.518,.817,.551,.144,.387,0x695548)
 hydrangea(group(0,.944,0,0,q),2.518,.551,.294,.249,0x555828,[0xce571f,0xd37733])
 const pole=group(91.341,0,113.412,.265,p)
 box(pole,0,.161,0,.657,.211,.637,black)
 box(pole,0,.322,0,.419,.184,.441,black)
 post(pole,0,3.175,0,.082,5.941,black)
 beam(pole,[0,4.877,0],[1.618,5.438,0],.069,black)
 beam(pole,[0,5.811,0],[1.271,5.309,0],.02,black)
 box(pole,1.478,5.417,0,.397,.096,.241,0x222432).rotation.z=.289
 luminaire(pole,1.52,5.356,.003)
 park(p,95.768,111.282,.011,0x182a4e,0)
 park(p,100.56,92.384,-.063,0x212931,2)
 for(let j=0;j<3;j++)container(p,98.031,87.692+j*.755)
 walkLot(p,90.249,102.363,86.711,115.092)
 seed=save
}
