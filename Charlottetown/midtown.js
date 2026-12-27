// Street View source: Midtown Plaza (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=ouQlLmuFNy1OcvXfk6oqKg&heading=308&pitch=0&fov=79.98
// 39 Eden Street. Frontage on the long side of the car park.
{
 const p=eden,save=seed,red=0xd23443,slate=0x3e3e40,milk=0xf6f5ee
 seed=940305
 const block=unit(p,154.18,-8.317,20.11,40.69,5.76,0,0xf3eee3,0xe9e6e3)
 box(block,0,5.884,-20.297,20.304,.13,40.83,0xb63b43)
 box(block,0,3.458,-20.291,20.33,.093,40.98,red)
 box(block,-.71,1.78,.023,14.97,3.321,.189,slate,'tin')
 panels(block,-9.026,3.523,.394,2.197,6.738,red,2,6)
 for(let i of [1,-1]){
  const a=group(-9.025+i*1.098,0,-.099,i*pi*.5,block)
  panels(a,0,3.52,0,1.07,6.736,red,1,6)
 }
 panels(block,8.432,5.151,.263,3.475,3.376,0xe34a51,3,3)
 box(block,8.432,6.779,-1.991,3.474,.135,4.49,slate)
 arcade(block,8.369,.018,3.269,3,[],{high:3.412,head:2.372,wall:0xd5d5ce,transom:0xdddcd9,tint:0xadb1a9})
 sign(block,7.315,1.617,.199,1.039,1.74,'#efece9',(g,t)=>{
  t('DermaEnvy',.514,.548,.194,.995,'#464139','400')
  t('S K I N C A R E',.51,.799,.105,.931,'#423d3d')
 })
 for(let x of [-5.977,3.528])gooseneck(block,x,4.649,.073)
 apronLot(p,143.37,164.94,-5.87,-8.67,0x9b7c6f,'lot',.01879)
 apronLot(p,143.37,170.34,-2.414,-4.411,0xb4acab,'lot',.012)
 for(let [x,w,h,cl] of [[144.68,.94,.81,0x8b7742],[146.44,.73,.83,0x96ae3c],[148.68,.712,.67,0xadac8a],[151.27,1.148,1.8,0x915739],[153.2,.58,.585,0x709030],[156.077,.72,1.14,0x7b8d36],[156.97,1.11,1.82,0x865334],[159.56,.794,.838,0x876934],[162.19,.718,.677,0x96703c]]){
  plant(p,x,-6.94,w,h,cl)
  if(h>.76)onSite(p,x,-6.9,(u,s)=>{
   for(let j=0;j<25;j++)spray(u+range(-.68,.67)*w,h*range(.59,1.018),-s+range(.26,.59)*w,.113,.118,.119,pick([0xc66057,0xbc5746,0xe5ac96]))
  })
 }
 for(let [x,z,c,k] of [[148.43,-3.33,0x152132,2],[156.244,-3.15,0x161c21,2],[162.97,-3.15,0xacaeb1,3],[168.518,-3.305,0x303742,1]])park(p,x,z,-1.604,c,k)
 const side=group(164.232,0,-8.17,pi*.5,p)
 panels(side,2.267,5.121,.164,4.68,3.402,red,4,3)
 panels(side,4.107,1.807,.174,1.107,3.23,red,1,3)
 arcade(side,1.753,.021,3.47,3,[],{high:3.41,head:2.332,transom:0xcecfca,tint:0x4c5352})
 sign(side,1.584,1.585,.161,1.571,1.878,'#484847',(g,t)=>{
  let words=['MEDICAL','AESTHETICS','LASER HAIR','REMOVAL','SKINCARE','FACIALS','PEELS']
  for(let j=0;j<words.length;j++)t(words[j],.785,.161+.257*j,.168,1.463,'#f2f1eb')
 })
 sign(side,2.199,5.351,.281,3.635,1.396,'#bf2a38',(g,t)=>{
  t('MIDTOWN',1.843,.497,.632,3.357,'#432429'); t('MIDTOWN',1.783,.441,.632,3.357,'#ebe9e5')
  t('P L A Z A',2.34,1.035,.353,2.71,'#e7e5dd')
 })
 decal(side,.834,4.089,.239,.713,.56,'39','#bf2a38')
 decal(side,.834,3.695,.243,1.478,.329,'Eden Street','#bf2a38')
 box(side,22.28,1.728,.048,35.624,3.32,.184,slate,'tin')
 for(let [x,w,bg,col,text,doors,n] of [
  [7.26,4.661,'#f0efe9','#655f5c','DermaEnvy',[1],3],
  [13.33,5.104,'#323442','#f1d5b7','S P O T L I G H T',[1],3],
  [19.08,5.256,'#f2f1e8','#ab4338','Eat Thai Restaurant',[2],4],
  [29.88,5.615,'#642934','#fff5e8','MacAulay’s  BAKERY & DELI',[1],4]
 ]){
  const shop=arcade(side,x,.136,w,n,doors,{high:3.359,head:2.253,trim:0xc3c4bf})
  coldSign(side,x,4.414,.209,w*.892,.718,text,bg,col)
  if(x>17&&x<22)sign(shop,-1.957,1.411,.151,1.178,1.458,'#2b2a28',(g,t)=>{
    t('THAI',.595,.552,.406,1.08,'#dbd8d1')
    t('FOOD',.595,1.005,.382,1.08,'#ece6d9')
  })
  if(x<8)box(shop,0,.563,.211,3.817,.132,.191,0xd8b291)
 }
 gooseneck(side,24.36,4.29,.126)
 // Last bay projects towards the parking aisles and returns around both corners.
 let end=unit(side,39.93,4.216,13.31,12.178,5.89,0,0xf6f5ef,0xece9e8,[],'plain',0)
 for(let sign of [-1,1]){
  const wing=group(sign*6.648,0,-5.734,sign*pi/2,end)
  panels(end,sign*3.976,5.152,.154,5.496,3.421,red,4,3)
  box(end,sign*3.984,1.672,.013,5.448,3.348,.128,slate)
  arcade(end,sign*4.04,.118,5.093,4,[sign>0?1:2],{head:2.346,high:3.404,transom:0x595e57,tint:0xbbbcb5})
  panels(wing,-sign*4.712,5.144,.105,2.309,3.44,red,2,3)
  panels(wing,-sign*5.292,1.761,.195,1.163,3.298,red,1,3)
  if(sign===-1){panels(wing,-.94,5.122,.107,8.997,3.426,red,7,3);arcade(wing,-.24,.146,9.738,7,[1,5],{high:3.405,tint:0xa2adac});box(wing,.09,1.716,.347,1.154,3.396,.18,slate,"tin")}
 }
 box(end,0,1.794,.05,2.47,3.407,.165,slate,'tin')
 gooseneck(end,0,4.524,.08)
 let far=group(178.368,0,-62.2,pi*.5,p)
 unit(far,0,0,14.771,22.509,5.661,0,0xf8f3ec,red,[],'plain',0)
 for(let j of [-1,1]){
  arcade(far,j*3.372,.073,5.951,5,[2])
  coldSign(far,j*3.372,4.291,.076,4.849,.79,j<0?'Hearing':'DANCE  VIRTUOSA',j<0?'#126456':'#eaebe7',j<0?'#f1f1ea':'#724d47')
 }
 panels(far,6.744,3.125,.092,1.296,6.13,red,1,6)
 promenade(side,0,33.537,.16,1.907)
 promenade(end,-6.987,6.99,.19,1.504)
 apronLot(p,164.41,212.114,-2.811,-64.42,0xfff5e6,'lot',.0181)
 apronLot(p,189.66,205.05,-2.816,-63.051,0xfef0e7,'lot',.0192)
 for(let [x,z,a,c,k] of [
  [168.943,-14.711,-1.511,0xcb1625,0],[169.036,-29.08,1.638,0xe5e4de,1],
  [170.23,-32.33,-1.49,0x3c4041,1],[181.031,-14.214,3.219,white,4],
  [184.192,-14.051,3.118,0x393f45,1],[187.26,-14.241,3.17,0xce4931,1],
  [181.44,-20.35,.082,0xecece8,0],[190.63,-38.566,.141,0x253341,0],
  [193.86,-54.274,-.085,0xe4e2d9,1],[208.645,-14.865,1.532,0x1e498d,3],
  [208.789,-17.602,-1.561,0xa9aba7,1],[208.774,-20.551,-1.519,0x263243,0],
  [208.918,-33.483,1.519,0xe4e2df,5],[202.439,-53.127,.01,0xb24f42,1],
  [205.62,-53.196,.066,0x3f3942,0],[208.541,-53.41,3.236,0x973529,2]
 ])park(p,x,z,a,c,k)
 stallRow(p,168.986,-11.385,9,3.14,5.579,pi*.5)
 stallRow(p,179.524,-14.503,5,3.036,5.944)
 stallRow(p,179.524,-20.604,5,3.036,5.97)
 stallRow(p,208.56,-13.184,10,2.98,5.463,pi*.5)
 stallRow(p,179.524,-35.932,5,3.036,5.86)
 stallRow(p,179.524,-42.035,5,3.036,5.934)
 for(let x of [174.17,198.81]){
  patch(p,x,-28.455,.113,48.549,0xba9b48,'plain',.035)
  for(let z of [-8.242,-30.541]){
   egress(p,x-1.86,z)
   egress(p,x+1.86,z,pi)
  }
 }
 patch(p,188.696,-4.73,8.23,.623,0xd6d1c2,'plain',.046)
 for(let j=0;j<10;j++)box(p,182.73+1.88*j,.081,-5.393,1.867,.171,.323,0xdfddd1,'cement')
 parkingLight(p,187.831,-17.607,9.703)
 parkingLight(p,187.83,-39.177,9.703)
 // Angled markings at the corner of the sports building.
 let area=group(205.715,0,-9.307,.01,p)
 for(let x of [-1.992,1.992])patch(area,x,0,.128,6.267,white,'plain',.046)
 for(let z of [-3.107,3.107])patch(area,0,z,3.989,.112,white,'plain',.046)
 for(let j=-4;j<=6;j++){
  let z=j*.973,lo=Math.max(-1.96,(z-3.11)/.86),hi=Math.min(1.96,(z+3.11)/.86)
  if(hi>lo)ribbon(area,lo,z-.86*lo,hi,z-.86*hi,.113,0xeedfd5,'plain',.049)
 }
 seed=save
}
