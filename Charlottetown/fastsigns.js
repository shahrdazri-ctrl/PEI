// Street View source: 420 Queen (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=hK0_aUoS3scJpO7M6Nns3g&heading=65&pitch=1&fov=72.26
{
 const signs=group(50.216,0,47.037,pi+.004)
 const trim=0xe0c2a1
 // Queen-facing end of the workshop, with a raised centre parapet.
 box(signs,-.111,5.138,-.074,24.356,4.025,.409,green,'tin')
 box(signs,-.017,3.832,.179,14.612,7.664,.899,trim,'cement')
 box(signs,.024,7.652,.342,14.907,.141,1.027,0x685446)
 box(signs,.019,7.166,.631,14.566,.045,.055,0xbfa685)
 box(signs,0,4.022,.652,14.514,.079,.101,0x83725e)
 for(let x of [-7.247,7.247]){
  box(signs,x,3.879,.615,.168,7.531,.225,0xcfa783,'cement')
  box(signs,x,.258,.512,.267,.391,.416,0xb08c70,'cement')
 }
 for(let x of [-11.822,11.812])box(signs,x,1.599,-.005,.919,3.096,.112,0xb18e73,'cement')
 arcade(signs,0,.607,11.683,11,[0,10],{base:.175,high:4.037,head:2.181,trim:0xaaa296})
 for(let x of [-5.304,5.304]){
  channelLetters(signs,x,2.873,.829,.826,.354,'420','#f1eee4','700',2)
  box(signs,x,1.442,.882,.417,.124,.036,0x57974f)
 }
 // Window vinyl, timber-coloured overhang, blue circular sign
 for(let j=0;j<7;j++)box(signs,-4.613+1.508*j,1.921,.843,1.456,2.439,.049,j<3?0x254976:j===3?0x244279:0x52799b)
 for(let [j,s] of ['Make Your','Statement'].entries())channelLetters(signs,-1.648,2.432-.497*j,.871,2.453,.417,s,'#fbfbf4','700')
 channelLetters(signs,-1.629,1.423,.87,2.279,.487,'BOLD','#5984b3','900')
 for(let j=0;j<14;j++){
  const b=group(.337+j*.301,0,.899,0,signs)
  box(b,0,.802,.004,.27,.667,.063,pick([0x529941,0x73942c,0x688332,0x286297,0xe0ae3b,0xe0bfa3]))
  box(b,0,2.823,.006,.289,.394,.084,pick([0x7a9436,0x346127,0x315885,0xad964f,0x4d5d8a]))
 }
 decal(signs,2.442,3.688,.934,4.347,.608,'YOUR NEIGHBOURHOOD PET SUPPLY','#244089')
 box(signs,3.471,5.021,.719,5.771,1.041,.232,0x534541)
 decal(signs,3.434,5.032,.844,5.584,.927,'          BLUE RIBBON','#f4f3ec','#1c488a')
 post(signs,1.891,5.011,.948,.911,.248,0x1e4184).rotation.x=pi/2
 channelLetters(signs,1.888,5.015,1.078,.944,.938,'B','#f7f6ef','italic 700')
 function boardLogo(base,x,y,z,w,h,bg,rot=0){
  let b=group(x,y,z,rot,base)
  if(bg)sign(b,0,0,.042,w,h,bg,(g,t)=>{
   t('FAST',w*.272,h*.447,h*.543,w*.356,'#be3234','italic 900')
   t('SIGNS',w*.663,h*.447,h*.542,w*.434,'#24416d','italic 900')
   t('Make Your Statement',w*.507,h*.824,h*.087,w*.669,'#303342')
  })
  else{
   channelLetters(b,-1.354,.02,.06,2.222,.801,'FAST','#b5323b','italic 900',1)
   channelLetters(b,1.079,.02,.059,2.647,.798,'SIGNS','#234780','italic 900',1)
  }
 }
 boardLogo(signs,-3.671,5.011,.681,5.086,.991,null)
 for(let i=-8;i<9;i++)box(signs,1.521*i,.079,1.302,1.517,.152,1.55,0xcdb99f,'cement')
 box(signs,0,.132,2.077,25.965,.131,.146,0xeeb83f)
 stallRow(signs,-12.662,4.766,9,2.831,5.163,0,0xd6ac5d)
 park(signs,-10.914,4.784,2.924,0xf2eee1,1)
 park(signs,-7.632,7.827,.165,0x282a2b,1)
 const f=group(74.733,0,40.191,pi+.048)
 post(f,0,2.479,0,.198,4.944,0x6a6e66)
 box(f,0,4.981,0,4.664,1.852,.512,0x40464b)
 for(let s of [-1,1])boardLogo(f,0,4.972,s*.258,4.54,1.693,'#f7f2e7',s<0?pi:0)
 // Loading lane and the asphalt shared by the two end walls
 apronLot(street,24.377,65.766,17.429,46.911,0xd2c2b6,'washed',.0164)
 box(root,32.935,2.811,79.376,10.576,5.571,33.804,0xd8bd9f,'cement')
 box(root,33.14,4.717,62.481,10.547,1.943,.281,green,'tin')
 let rack=group(30.788,0,62.315,pi)
 serviceBay(rack,0,.119,.134,3.372,3.351,0xc6b6ae)
 for(let x of [-1.874,1.893])post(rack,x,.676,.337,.086,1.227,0xeaa526)
 apronLot(root,10.169,40.79,37.028,62.476,0xb59e87,'washed',.0186)
}
