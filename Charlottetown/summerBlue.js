// Blue house at Upper Prince. The street-facing gable windows are on
// Summer, but the green doors and broad steps face the other direction.
{
 const p=upperPrince,save=seed
 seed=1385015
 const slate=0x616f85,trim=0xf1eee4,grey=0x656668,grass=0x90913a
 const t=frontage(p,-142.828,13.606,9.286,6.506,6.449,2.587,slate,true,grey,.393)
 // Section of roof above the back rooms and the small rear entrance.
 const rear=group(-.154,0,-6.535,0,t)
 walls(rear,9.014,3.645,6.395,slate,.408)
 gable(group(-4.497,0,-1.639,-pi*.5,rear),4.848,9.044,6.368,.889,slate,grey)
 const wing=group(4.171,0,-6.423,0,t)
 walls(wing,3.19,3.699,3.176,slate,.627)
 hip(wing,3.191,3.692,3.174,.741,grey)
 door(wing,.481,.697,.113,grass)
 steps(wing,.474,.172,.701,1.587,4,.276,null,0xbbab9b)
 for(let x of [-.342,1.309]){
  pane(wing,x,2.023,.095,.364,1.536)
  box(wing,x+.15,1.977,.141,.104,2.117,.133,trim)
 }
 // Light dividing band runs around all visible blue walls.
 box(t,0,3.924,.054,9.361,.106,.089,trim)
 for(let x of [-2.16,1.927]){
  pane(t,x,5.588,.094,1.028,1.352,1,trim,true)
  pane(t,x,2.851,.104,1.855,1.333,2,trim,true)
  drape(t,x,2.853,1.842,1.258,.127,0xd0c5ae,.196)
 }
 for(let k of [-1,1]){
  let e=group(k*4.681,0,-3.231,k*pi*.5,t)
  box(e,0,3.923,.073,6.471,.106,.093,trim)
  for(let x of [-1.083,1.116])pane(e,x,5.64,.097,1.063,1.42,1,trim,true)
  pane(e,-.144,3.094,.089,1.548,.943,2,trim,true)
  pane(e,.741*(-k)+1.027*(-k),3.092,.098,.432,.875,1,trim)
  gableVent(e,0,8.148,.586,white)
  drain(e,2.813,6.321)
  let e2=group(k*4.535-.154,0,-8.312,k*pi*.5,t)
  pane(e2,0,3.216,.081,1.084,.566,2,trim,true)
  pane(e2,.11,5.598,.085,1.011,1.362,1,trim,true)
  box(e2,0,3.981,.053,3.638,.106,.084,trim)
  if(k<0){
   heatPump(e,-2.533,1.843,.196)
   for(let x of [-2.031,-1.941])post(e,x,3.476,.101,.032,5.879,0xa7aeab)
   for(let h of [4.193,5.267,6.585])beam(e,[-2.09,h,.12],[.05,h+.115,.146],.012,iron)
  }
  if(k>0)for(let h of [1.33,1.936])pane(e2,-.011,h,.089,.947,.453)
 }
 for(let x of [-4.493,4.513])drain(t,x,6.459)
 chimneypot(t,.841,8.805,-3.363,.487,1.182,0x847367)
 const proj=group(-3.771,0,3.789,0,t)
 walls(proj,3.688,3.823,3.759,slate,.296)
 gable(proj,3.757,3.902,3.762,1.947,slate,0x75787a)
 pane(proj,-.035,2.528,.114,1.501,1.214,2,trim,true)
 gableVent(proj,0,4.813,.336)
 let flank=group(1.878,0,-1.69,pi*.5,proj)
 let wreath=group(.03,2.418,.103,0,flank)
 for(let i=0;i<17;i++){
  let a=i*tau/17
  part(wreath,new T.IcosahedronGeometry(1,0),.34*Math.cos(a),.34*Math.sin(a),0,.082,.073,.064,pick([0x816051,0x916047,0xbc7947]))
 }
 const entry=group(-.447,0,1.864,0,t)
 gable(entry,2.845,3.19,3.39,1.171,slate,0x686962)
 box(entry,0,3.286,-.889,2.894,.173,2.057,trim)
 for(let k of [-1,1]){
  box(entry,k*1.249,2.053,.061,.146,2.736,.147,trim)
  box(entry,k*1.249,.949,.067,.201,.498,.223,white)
  pane(t,-.447+k*.751,2.349,.089,.463,1.377,1,trim)
 }
 wallLantern(t,.457,3.213,.191)
 door(t,-.447,.784,.139,grass)
 box(t,-.447,2.012,.249,.921,1.631,.054,grass)
 pane(t,-.447,2.565,.261,.554,.391,3,trim)
 box(t,-.438,1.421,.281,.843,.839,.041,0xa4a346)
 for(let j=0;j<26;j++){
  let a=tau*j/26
  part(t,new T.IcosahedronGeometry(.84,0),-.453+.202*Math.cos(a),2.363+.211*Math.sin(a),.408,.073,.074,.057,pick([0x813725,0xab5230,0xb66837]))
 }
 box(entry,0,.396,-.879,2.594,.735,1.973,0xaf9587,'redBlock')
 steps(entry,0,.112,.738,2.449,4,.292,0x42484d,0xb6a494)
 for(let x of [-1.187,1.192])post(entry,x,.558,1.195,.163,.498,0x493e35)
 // The short curving walk and a dark openwork globe in a bed of mulch.
 let path=[[-142.381,10.358],[-143.123,9.337],[-144.032,8.208],[-145.179,7.288],[-146.017,6.884],[-146.939,6.765],[-147.819,6.738]]
 pavedPath(p,path,1.13,0xbb957b,'redBlock',.032)
 apronLot(p,-153.574,-147.709,5.346,17.873,0xa39182,'lot',.021)
 apronLot(p,-154.14,-147.576,16.998,26.449,0xaea199,'washed',.022)
 let sphere=group(-146.431,.974,8.631,0,p)
 part(sphere,new T.CylinderGeometry(1,1,.058,19),0,-.925,0,1.125,1,1.019,0x5c4334,'lot')
 post(sphere,0,-.58,0,.042,.758,iron)
 for(let n=0;n<9;n++){
  let a=group(0,0,0,n*.987,sphere)
  a.rotation.x=range(-1.488,1.488)
  const pt=i=>[.439*Math.sin(i*pi/10),.436*Math.cos(i*pi/10),0]
  for(let i=0;i<20;i++)beam(a,pt(i),pt(i+1),.013,0x383637)
 }
 const pumpkin=(q,x,y,z,r)=>{
  for(let j=0;j<9;j++){
   let a=j*tau/9
   part(q,new T.IcosahedronGeometry(1,1),x+r*.5*Math.sin(a),y+r*.807,z+r*.509*Math.cos(a),r*.505,r*.768,r*.602,pick([0xd57827,0xc66624,0xbd5521]))
  }
  post(q,x,y+r*1.569,z,r*.106,r*.315,0x6e522d)
 }
 for(let [x,y,z,r] of [[-1.133,.048,.592,.222],[-.778,.029,.868,.116]])pumpkin(proj,x,y,z,r)
 for(let s of [-1,1])pumpkin(entry,s*.884,.757,-.333,.187)
 pumpkin(wing,1.113,.732,.182,.145)
 for(let i=0;i<12;i++)plant(p,-145.98+i*.237,12.834,.297,.437,0x516624)
 floweringBorder(p,[[-146.568,12.633],[-144.279,12.572]],.371,.276,0x657627,[0xefe8d3,0xe8e7be])
 for(let i=0;i<13;i++){
  let a=i*2.39
  plant(p,-146.431+Math.cos(a)*.778,8.63+Math.sin(a)*.503,.207,.274,0x475929)
 }
 gardenPickets(p,-155.891,5.681,-155.733,23.849,.98,0xe7dfce,.162)
 gardenPickets(p,-155.769,24.164,-148.067,24.192,1.014,0xeaeadb,.159)
 gardenFringe(p,[-154.783,6.283],[-154.891,22.62],.744,.532,911,[0x546932,0x8d9a56,0x6c793b])
 plant(p,-154.35,8.59,3.921,9.317,0x4c6d31)
 plant(p,-154.596,10.134,4.648,12.112,0x446129)
 plant(p,-154.719,15.884,2.692,8.912,0x4d6e25)
 seed=save
}
