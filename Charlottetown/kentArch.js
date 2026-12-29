// Street View source: Arched entrance on Kent Street (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=gaF74KWUsjM4V8kPWWZ1kw&heading=145&pitch=4&fov=70.74
// The west range has ten paired window axes on each floor. Six to the
// east of the entry and four to the west. The two outer arches are blind.
{
 const p=group(204.04,1.2,268.55,pi-.009,euston)
 const clay=0x915e4e,stone=0xdbcbb9,ash=0x938577,frame=0xe1dbcd
 // Behind the blind end the south wall steps in to clear the low
 // paired windows on Weymouth. Keep the deeper roof over the lobby.
 // The western window reveals and the guard are in simmonsWell.
 for(const [a,b,d,setback] of [[-24.8515,2.32,12.794,0],[2.32,9.286,12.794,.321],
  [9.286,10.919,10.176,.321],[10.919,19.677,10.176,0]]){
  const w=b-a,x=(a+b)*.5
  box(p,x,6.273,-(d+setback)/2,w,14.969,d-setback,clay,'faceBrick')
  box(p,x,13.779,-d/2,w+.003,.146,d+.093,0xada99f)
  box(p,x,1.031,-d/2,w+.002,4.456,d+.047,0xada495,'cement')
  recordParcel(p,x,-d/2,w,d)
 }
 // Keep the Kent face behind the cornerstone and out of the side reveals.
 box(p,19.836,8.791,-.119,.337,9.916,.238,clay,'faceBrick')
 box(p,19.836,13.779,-.213,.34,.146,.502,0xada99f)
 box(p,19.856,4.606,.042,.342,.605,.104,0xb9ab95,'cement')
 box(p,15.465,3.726,.002,9.094,1.182,.056,0x6a5c50,'cement')
 for(let j=0;j<41;j++)box(p,-24.317+j*1.096,8.536,.036,1.083,.251,.134,j<24?ash:0xc0ae95,'cement')
 function paired(q,x,y,z,w=1.406,h=2.673){
  const a=group(x,y,z,0,q)
  box(a,0,0,.017,w+.165,h+.136,.096,0x3d302f)
  box(a,0,0,.082,w,h,.042,y<8?0x22282f:0x25364c,'glass')
  for(let j of [-1,0,1]){
   box(a,w*j/2,0,.148,.069,h,.101,frame)
   box(a,0,j*h/2,.142,w,.064,.087,frame)
  }
  for(let j of [-1,1])box(a,j*w/4,h*.25,.134,.022,h*.5,.042,frame)
  box(a,0,h*.23,.136,w,.017,.041,frame)
  box(a,0,-h/2-.041,.112,w+.154,.084,.207,stone,'cement')
  box(a,0,h/2+.124,.054,w+.209,.243,.081,0xa16a58,'redBlock')
  for(let j=-4;j<=4;j++)box(a,w*j*.115,h/2+.133,.099,.012,.211,.013,0xc6a58f)
 }
 for(let x of [-14.381,-12.475,-10.548,-7.667,-5.712,-3.759]){
  paired(p,x,6.574,0)
  paired(p,x,10.655,0)
 }
 // Return into the open gap beside the lower Kent wing.
 const end=group(-24.85,0,0,-pi/2,p)
 for(let y of [6.56,10.652]){
  for(let x of [-1.268,-7.916])paired(end,x,y,0,1.24)
  for(let x of [-3.035,-4.592,-6.149])paired(end,x,y,0,1.507)
 }
 for(let i=0;i<5;i++)paired(end,-1.1-i*1.749,3.226,0,1.032,1.235)
 for(let y of [4.066,8.547])box(end,-4.88,y,.048,9.746,.258,.131,ash,'cement')
 function voussoirs(q,y,r,R,z,color){
  for(let i=0;i<32;i++){
   const at=(a,b)=>[Math.cos(a)*b,y+Math.sin(a)*b,z]
   const a=i*pi/32,b=(i+1)*pi/32-.002
   face(q,[at(a,r),at(a,R),at(b,R),at(b,r)],color,'cement')
   beam(q,at(a,r),at(b,r),.027,ash)
  }
 }
 for(let [x,s] of [[-20.374,-1],[15.44,1]]){
  const q=group(x,0,0,0,p)
  if(s>0){
   // The shadow line in the arched recess continues down both jambs.
   for(const u of [-2.423,2.46]){
    for(let j=0;j<10;j++){
     const lo=4.311+j*.96
     box(q,u,lo+.474,.079,.816,.957,.193,[0xb4a593,0xc4b5a2,0xbda996][j%3],'cement')
    }
    for(let [y,h,d] of [[12.91,.092,.225],[13.024,.146,.26],[13.11,.035,.236],[13.826,.159,.252]])
     box(q,u,y,d/2,.857,h,d,ash,'cement')
    for(let [r,z,c] of [[.228,.184,0xaa9b88],[.204,.196,0xbcac98]])
     post(q,u,13.441,z,r,.032,c,'cement').rotation.x=pi/2
   }
   for(let u of [-1.6,1.6])box(q,u,6.42,.037,.047,4.39,.124,0x552b22)
   voussoirs(q,8.672,1.612,1.808,.104,0x864537)
   for(let k=0;k<40;k++){
    const t=(k+.5)*pi/40
    const a=r=>[Math.cos(t)*r,8.672+Math.sin(t)*r,.107]
    beam(q,a(1.629),a(1.804),.005,0xc9987f)
   }
   for(let j=0;j<3;j++)box(q,0,11.726+j*.05,.18,1.049-j*.035,.049,.221,ash,'cement')
   box(q,0,11.572,.168,.156,.427,.186,stone,'cement')
   for(let [rx,ry,z,c] of [[.331,.467,.151,ash],[.288,.42,.189,stone],[.231,.362,.215,0xb8ac9b]]){
    const disc=post(q,0,12.388,z,rx,.097,c,'cement')
    disc.scale.z=ry
    disc.rotation.x=pi/2
   }
   for(let i of [-1,1]){
    beam(q,[i*.509,11.872,.194],[i*.254,12.124,.198],.083,stone)
    for(let z of [0,.061])for(let t of [0,1]){
     const R=t?.069:.086
     post(q,i*(z?.432:.221),z?11.872:12.61,.234+t*.044,R,.076,t?ash:stone,'cement').rotation.x=pi/2
    }
   }
   box(q,.721,11.248,.176,.339,.197,.319,0x382b2a)
   box(q,.721,11.214,.348,.255,.14,.072,0xffca74,'lamp')
   luminaire(q,.721,11.101,.41)
   continue
  }
  for(let u of [-2.423,2.423]){
   box(q,u,8.747,.067,.906,10.097,.18,0xa79989,'cement')
   for(let j=0;j<10;j++)box(q,u,4.292+j*.939,.154,.899,.926,.075,j%3?0xae9d8e:0xb6a391,'cement')
   box(q,u,12.747,.19,.927,.178,.138,ash)
  }
  voussoirs(q,8.478,1.842,2.014,.112,0x754535)
  for(let u of [-1.89,1.89])box(q,u,6.269,.071,.153,4.469,.121,0x663e32,'redBlock')
  // Carved crest. Relief outline only, lettering is unresolved.
  box(q,0,11.846,.12,1.092,.23,.18,ash,'cement')
  box(q,0,12.123,.168,.611,.59,.24,stone,'cement')
  for(let [r,z,c] of [[.322,.195,stone],[.245,.231,ash],[.172,.264,0xb6a490]])post(q,0,12.381,z,r,.144,c).rotation.x=pi/2
  for(let k of [-1,1])beam(q,[k*.542,11.903,.238],[k*.274,12.133,.231],.064,stone)
  box(q,s*.881,11.373,.147,.351,.243,.298,iron)
  box(q,s*.881,11.321,.308,.248,.13,.089,0x65584f)
 }
 // Elbow and iron downpipe beside the arch.
 post(p,12.248,4.29,.23,.103,.709,iron)
 post(p,12.248,4.564,.23,.129,.058,0x292629)
 beam(p,[12.248,4.61,.23],[12.167,4.646,.204],.102,iron)
 beam(p,[12.167,4.646,.204],[12.05,4.646,.033],.099,iron)
 for(const u of [10.867,13.766,17.041]){
  const h=u>11?8.613:13.739
  post(p,u,4.027+(h-4.027)/2,.084,.037,h-4.027,0x633b2e)
  for(let y=4.27;y<h;y+=1.537)post(p,u,y,.089,.047,.048,0x412f28)
 }
 const stake=group(183.22,1.2,264.229,0,euston)
 post(stake,0,3.957,0,.175,.032,iron)
 post(stake,0,4.52,0,.042,1.152,0xb43324)
 for(let y of [4.737,4.955])post(stake,0,y,0,.043,.116,white)
 recordParcel(stake,0,0,.084,.084,false,2)
 // Projected entry, shallow pitched cap and radial stone surround.
 box(p,0,8.753,.098,4.673,9.958,.26,clay,'redBlock')
 face(p,[[-2.339,13.551,.225],[2.339,13.551,.225],[0,14.438,.225]],clay,'redBlock')
 for(let s of [-1,1]){
  const q=group(1.17*s,14.056,.138,0,p)
  q.rotation.z=-s*.304
  box(q,0,0,0,2.494,.154,.496,ash,'cement')
 }
 const arch=group(0,0,.242,0,p)
 voussoirs(arch,11.391,.631,1.531,.156,stone)
 for(let i=0;i<24;i++){
  const at=j=>[.638*Math.cos(j*pi/24),11.391+.638*Math.sin(j*pi/24),.077]
  face(arch,[[0,11.39,.077],at(i),at(i+1)],0x283752,'glass')
 }
 for(let s of [-1,1]){
  box(arch,s*1.083,10.036,.068,.899,2.754,.171,stone,'cement')
  box(arch,s*1.151,9.622,.177,.481,1.913,.057,0x222f40,'glass')
  box(arch,s*1.151,9.577,.213,.481,.048,.066,frame)
 }
 box(arch,0,9.981,.064,1.263,2.847,.074,0x2a3c55,'glass')
 for(let j=-2;j<=2;j++)box(arch,j*.314,10.22,.151,.029,3.121,.047,frame)
 for(let y of [9.011,9.494,10.057,10.753,11.411,11.77])box(arch,0,y,.16,1.241,.041,.053,frame)
 box(arch,0,8.581,.137,3.181,.138,.434,stone,'cement')
 face(arch,[[-.162,7.417,.171],[.162,7.417,.171],[.259,8.579,.171],[-.259,8.579,.171]],ash,'cement')
 box(arch,0,5.976,.065,2.194,2.899,.188,0x373334)
 for(let s of [-1,1]){
  box(arch,s*1.064,5.971,.151,.156,2.984,.31,stone,'cement')
  box(arch,s*.415,5.573,.156,.776,2.093,.065,0x202b36,'glass')
  for(let y of [4.565,5.528,6.598])box(arch,s*.417,y,.212,.826,.091,.1,frame)
  for(let x of [.039,.823])box(arch,s*x,5.565,.217,.073,2.132,.086,frame)
  box(arch,s*.124,5.512,.296,.033,.346,.097,iron)
  for(let t of [-1,1])beam(arch,[s*.396,6.636,.214],[s*.788,7.083,.214],.014,frame)
 }
 for(let y of [7.124,7.349])box(arch,0,y,.207,2.276,.118,.299,stone,'cement')
 for(let j=0;j<20;j++){
  const loop=i=>[.215*Math.sin(pi*i/10),6.869+.215*Math.cos(pi*i/10),.224]
  beam(arch,loop(j),loop(j+1),.017,frame)
 }
 const mail=group(-1.154,4.389,.995,0,p)
 box(mail,0,.353,0,.567,.699,.478,0x534e51)
 box(mail,0,1.031,0,.598,.688,.511,0x9c2427)
 box(mail,0,1.34,.038,.611,.101,.531,0xb12f33)
 box(mail,0,1.259,.261,.446,.063,.015,0x372b2c)
 post(mail,0,1.095,.264,.079,.015,white).rotation.x=pi*.5
}
