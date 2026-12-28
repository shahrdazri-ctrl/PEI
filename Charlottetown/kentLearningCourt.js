// Street View source: Three bays beside Early Learning (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=mgXfclKoknjb4NSnFklZUg&heading=171&pitch=5&fov=100
// Inside the recess. The end wall has three narrow stacks. On the
// long wall the lower lights are split across eight
// openings. Keep the two wide upper groups clear of the duct.
{
 const end=group(294.217,1.2,336.282,pi+.011,euston)
 const long=group(283.881,1.2,336.397,pi*.5+.011,euston)
 const clay=0xa96450,trim=0xede9db,lime=0xc4af93,cement=0x9d8773
 // Follow the exposed edges and the coping at the inside turn.
 // Depth behind the recess is only known as far as the garage return.
 const w=12.041,d=11.263
 function mass(p,w,d){
  box(p,w*.5,5.555,-d*.5,w,13.74,d,clay,'redBlock')
  box(p,w*.5,12.403,-d*.5,w+.136,.19,d+.129,0xc6beb0,'sheet')
  box(p,w*.5,12.494,-d*.5,w-.271,.055,d-.28,0x706861,'roof')
 }
 mass(group(.143,0,0,0,end),w,d)
 mass(long,17.682,2.218)
 for(let [p,width] of [[end,10.351],[long,17.613]]){
  const count=Math.round(width/1.137)
  box(p,width/2,-.605,.051,width,1.658,.13,cement,'cement')
  for(let i=0;i<count;i++)for(let [y,h] of [[2.717,.412],[7.091,.194]]){
   box(p,(i+.5)*width/count,y,.054,width/count-.012,h,.147,i%4===1?0xb49e83:lime,'cement')
  }
 }
 box(end,1.602,5.532,.08,.747,13.796,.218,lime,'cement')
 box(end,1.602,12.073,.204,.483,.478,.04,0xb9a184)
 post(end,1.602,12.073,.24,.191,.047,0xbaa487).rotation.x=pi/2
 function opening(p,x,y,w,type,blind){
  const a=group(x,y,0,0,p)
  const h=type===0?1.747:2.612
  const cuts=type===0||type===1?[-.5,.5]:type===2?[-.5,0,.5]:[-.5,-1/3,-1/6,1/6,1/3,.5]
  box(a,0,h/2,.051,w+.114,h+.087,.078,0x4a302a)
  for(let i=1;i<cuts.length;i++){
   const u=(cuts[i]+cuts[i-1])*w/2,b=(cuts[i]-cuts[i-1])*w
   part(a,plane,u,h/2,.108,b,h,1,i===3?0x536872:0x303e49,'glass')
   const drop=blind[i-1]*h
   box(a,u,h-drop/2,.128,b-.048,drop,.017,i===3?0x889697:0x788488)
   for(let j=1;j<drop/.118;j++)box(a,u,h-j*.118,.14,b-.061,.014,.011,0x647379)
   const bars=type===0?3:(type===3&&i!==3?1:2)
   for(let j=1;j<bars;j++)box(a,u+b*(j/bars-.5),h*.708,.153,.015,h*.571,.013,0xbcbbaa)
  }
  for(let k of cuts)box(a,w*k,h/2,.173,.066,h,.07,trim)
  for(let t of [0,.391,1])box(a,0,h*t,.177,w+.035,.064,.075,trim)
  for(let t of [.61,.81])box(a,0,h*t,.15,w,.016,.015,0xc8c4b7)
  box(a,0,-.074,.111,w+.185,.119,.229,lime,'cement')
  for(let j=0;j<Math.ceil(w/.104);j++)box(a,-w*.5+(j+.5)*w/Math.ceil(w/.104),h+.134,.071,w/Math.ceil(w/.104)-.008,.191,.058,j%3?0x9f604c:0x91513e)
 }
 for(let [x,l,b] of [[3.383,.114,.66],[6.238,.63,.117],[9.101,.463,.41]]){
  opening(end,x,.297,1.136,0,[l])
  opening(end,x,3.919,1.275,2,[b,b*.85])
  opening(end,x,8.071,1.271,2,[.61,b])
 }
 for(let [x,s] of [[1.036,.221],[2.657,.14],[4.784,.552],[7.571,.125],[9.076,.177],[10.649,.071],[13.442,.061],[16.326,.662]]){
  opening(long,x,.291,x<3?.881:1.112,0,[s])
 }
 for(let y of [3.921,8.073]){
  for(let [x,type,f] of [[1.036,1,.274],[2.657,1,.43],[4.799,2,.155]]){
   opening(long,x,y,type===1?.879:1.276,type,[f,f+.19])
  }
  opening(long,9.133,y,4.084,3,[.51,.627,y<5?.86:.55,.538,.392])
  opening(long,14.891,y,4.173,3,[.21,.527,.58,.449,.342])
 }
 box(long,8.886,7.547,.217,.319,.248,.184,iron)
 box(long,8.886,7.489,.315,.227,.061,.041,trim)
 luminaire(long,8.886,7.451,.339)
 // Flush wall notices and the black-headed service conduit.
 for(let [p,x] of [[long,6.212],[long,14.802],[end,4.795]]){
  box(p,x,.681,.131,.658,.423,.041,trim)
  sign(p,x,.681,.155,.647,.411,'#ebe6dc',(g,t)=>{
   t('NO PARKING',.324,.086,.086,.578,'#29262a','bold')
   t('PICK-UP & DROP OFF',.324,.186,.057,.592,'#262427')
   t('ONLY',.324,.251,.056,.33,'#262427')
   g.fillStyle='#a93427'
   g.fillRect(.055,.304,.54,.041)
  })
 }
 box(end,.379,.62,.14,.368,.47,.044,trim)
 decal(end,.379,.637,.166,.317,.406,'♿','#315f73','#e6e4d4')
 post(long,3.767,.27,.189,.024,2.339,0x9d9687)
 box(long,3.767,1.397,.177,.321,.178,.142,0x474542)
 // The rectangular duct rises through the inside corner. Keep the
 // folded elbow below the lowest seam and the arched cap above the wall.
 const duct=group(16.97,0,.549,-pi/4,long)
 box(duct,0,7.589,0,1.023,9.804,.881,0x8d9091,'sheet')
 for(let j=0;j<=7;j++)box(duct,0,2.876+1.322*j,0,1.049,.039,.91,0x666769)
 box(duct,0,2.047,.019,1.143,.814,.98,0x797f83,'sheet')
 box(duct,0,2.445,.288,1.142,.635,.547,0x939597,'sheet').rotation.x=-pi/4
 for(let j=0;j<14;j++){
  const a=(j+.5)*pi/14
  box(duct,Math.cos(a)*.646,12.452+Math.sin(a)*.646,.07,.154,.045,.892,0x92959a,'sheet').rotation.z=a-pi/2
 }
 box(long,17.213,1.167,.439,.265,.359,.216,0x818585)
 post(long,17.211,1.638,.38,.026,.596,0x827e79)
}
