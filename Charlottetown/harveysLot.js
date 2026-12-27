// Street View source: Harvey’s & Swiss Chalet (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=7TYDNAXyprFH7_2fyJuFMQ&heading=245&pitch=1&fov=66.87
// Looking west across University. Concrete lamp feet follow the lines
// between parking bays. The green strip curves back at both driveway cuts.
{
 const lead=0x323133, stripe=0xe1b55b,tar=0xb9a994
 apronLot(p,-124.814,-75.526,-50.426,-8.719,0xccbaaa,'washed',.0207)
 apronLot(p,-124.811,-75.444,-61.819,-49.674,0xbfae9e,'washed',.0196)
 apronLot(p,-123.837,-109.487,-49.696,-15.061,tar,'washed',.0233)
 stallRow(p,-96.496,-12.073,6,2.663,5.787,0,stripe)
 stallRow(p,-120.712,-12.119,6,2.701,5.747,0,stripe)
 for(let [x,c,k,a] of [[-81.994,0xbdb8ab,0,-.029],[-84.916,0xf0ece2,1,.043],[-89.921,0x33373e,1,.027],[-95.028,0x302f31,1,3.082],[-103.371,0xb4b4ac,3,.129]])park(p,x,-12.04,a,c,k)
 stallRow(p,-88.778,-26.771,4,2.636,6.201,0,stripe)
 stallRow(p,-103.921,-24.627,3,2.872,5.753,0,0xf1e3cc)
 // Accessible double bay, walkway hatch, raised curb and two permit posts
 for(let x of [-95.298,-92.544,-90.776])patch(p,x,-24.66,.111,5.773,0xf1e7d2,'plain',.043)
 for(let k=0;k<6;k++)ribbon(p,-92.464,-22.056-.842*k,-90.82,-22.847-.842*k,.092,0xebe4cd,'plain',.044)
 for(let x of [-93.741,-97.182]){
  patch(p,x,-23.313,1.228,1.283,0x4980ac,'plain',.047)
  const u=group(x,.053,-23.293,0,p)
  for(let j=0;j<10;j++){
   let a=2.877+j*.433,b=a+.453
   ribbon(u,-.071+.267*Math.cos(a),.1+.268*Math.sin(a),-.071+.267*Math.cos(b),.1+.268*Math.sin(b),.069,0xe6e1cf,'plain',0)
  }
  post(u,-.124,.002,-.347,.106,.009,0xf5eedc)
  pavedPath(u,[[-.131,-.219],[-.047,.063],[.217,.076],[.341,.317]],.079,0xf4ecdf,'plain',.003)
  permitSign(p,x,-27.792,0)
 }
 for(let x of [-80.619,-88.562,-96.536,-104.423,-112.499,-120.719]){
  rectangularLamp(p,x,-9.214,7.23,pi/2,lead)
 }
 for(let [x,z,h] of [[-84.126,-26.799,6.988],[-95.329,-28.045,7.078],[-106.295,-29.384,7.23],[-78.523,-27.711,6.986]]){
  rectangularLamp(p,x,z,h,-pi*.5,lead)
 }
 let postAd=group(-96.499,0,-9.198,.016,p)
 box(postAd,0,1.663,.11,.998,1.579,.093,lead)
 postAd.rotation.y=pi*.5
 burgerPanel(postAd,0,1.665,.162,.962,1.541)
 let rearAd=group(-88.56,0,-9.128,-pi*.5,p)
 box(rearAd,0,1.686,.041,1.086,1.437,.091,0xe1cda0)
 sign(rearAd,0,1.686,.098,1.064,1.405,'#b9733a',(g,t)=>{
  t('PICK UP',.536,.288,.247,.874)
  t('ORDER',.546,.681,.24,.982)
  t('HERE',.533,.972,.283,.947)
 })
 // The leaning yellow stay beside the refuse bin
 utility(p,-99.666,-9.081,10.785,false,false)
 for(let k of [0,.446,1.355])serviceLine(p,[-99.666,8.214+k,-9.081],[-105.691,8.27+k,10.146],.403,.023)
 serviceLine(p,[-99.607,8.476,-9.117],[-105.883,6.325,-29.384],.589,.017)
 beam(p,[-97.659,.121,-9.681],[-99.671,8.154,-9.114],.014,lead)
 beam(p,[-97.659,.121,-9.681],[-98.238,2.44,-9.508],.039,stripe)
 let bin=group(-101.453,0,-9.533,.123,p)
 box(bin,0,.613,0,1.451,1.151,.721,0x574e44,'cement')
 for(let x of [-.354,.354]){
  box(bin,x,1.224,0,.702,.177,.741,0x393936)
  box(bin,x,1.092,.368,.502,.143,.035,0x242323)
  box(bin,x,.651,.374,.558,.494,.04,0x423533)
 }
 box(bin,0,1.336,0,1.49,.067,.82,0x333234)
 // Two freestanding slatted wind screens and a stretched cloth canopy
 let t=group(-83.246,0,-30.037,0,p)
 apronLot(t,-3.691,4.824,-2.416,2.158,0x99928e,'cement',.121)
 for(let u of [-2.322,1.411]){
  for(let j of [-.627,.627])box(t,u+j,1.107,1.122,.119,1.982,.138,0x715340)
  for(let k=0;k<11;k++)box(t,u,.282+k*.16,1.122,1.314,.133,.055,pick([0xb38d68,0xae885b,0xb89875]))
 }
 for(let u of [-3.263,-.04,2.983])post(t,u,1.493,1.317,.029,2.825,lead)
 face(t,[[-3.262,2.926,1.312],[-.012,2.585,1.313],[-.29,2.92,-1.085]],0x2b3037)
 face(t,[[2.962,2.926,1.312],[-.012,2.585,1.313],[-.29,2.92,-1.085]],0x212327)
 for(let z of [-2.114,-.053,2.034])post(t,4.77,.657,z,.034,1.076,lead)
 for(let h of [.196,1.159]){
  box(t,4.77,h,-.038,.072,.056,4.201,lead)
  box(t,3.389,h,2.031,2.787,.056,.058,lead)
 }
 post(t,2.039,.677,2.031,.041,1.085,lead)
 // INCLUDE combinedSign
 // INCLUDE driveThrough
}
