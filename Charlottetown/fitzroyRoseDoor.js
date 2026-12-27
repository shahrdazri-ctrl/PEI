// Street View source: Pink door at 186 (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=Er0tpWBgXwnqLdFV87N7JQ&heading=149&pitch=8&fov=82.46
// Deep blue clapboards, a pink glazed door and an offset enclosed porch.
// The sill widths and the asymmetrical thirds come from the closer view.
{
 const p=euston,q=group(32.72,0,136.34,pi,p),save=seed
 seed=3378011
 const w=7.61,d=8.214,h=6.832,blue=0x304966,top=0x3c3d46,black=0x252632,pink=0xaf5e83
 walls(q,w,d,h,blue,.511)
 hip(q,w+.299,d+.301,h,2.989,0x575856)
 for(let i=0;i<4;i++){
  const s=i%2?d:w,a=group([0,w*.5,0,-w*.5][i],0,[0,-d*.5,-d,-d*.5][i],i*pi*.5,q)
  for(let [y,b,t] of [[6.414,.079,.139],[6.569,.269,.087],[6.725,.082,.258],[6.824,.108,.317]])box(a,0,y,t*.5,s+t*2,b,t,0xe9ebea)
  for(let x=-s*.5+.03;x<s*.5;x+=.117)box(a,x,6.576,.103,.042,.122,.077,0xc4c5c3)
 }
 lowDormer(q,-.067,7.216,-.292,2.321,1.155,2.416,.718,white,top,a=>{
  for(let s of [-1,1]){
   pane(a,s*.427,.437,.065,.619,.637,1,black,true)
   box(a,s*.946,.446,.053,.146,.533,.074,blue,'side')
   for(let j=-1;j<=1;j++)box(a,s*.427+j*.168,.435,.184,.022,.571,.019,black)
   for(let j=-1;j<=1;j++)box(a,s*.427,.435+j*.167,.188,.582,.023,.024,black)
  }
 })
 for(let x of [-1.574,1.541]){
  pane(q,x,5.488,.063,1.081,1.59,1,white)
  box(q,x,5.482,.174,1.028,.052,.033,black)
  for(let s of [-1,1])box(q,x+s*.199,6.076,.179,.022,.325,.027,black)
  box(q,x,5.905,.18,1.071,.027,.031,black)
 }
 const side=group(-w*.5,0,0,-pi*.5,q)
 for(let x of [-3.177,-7.032])pane(side,x,5.37,.051,.954,1.692)
 pane(group(w*.5,0,0,pi*.5,q),5.722,5.284,.055,.906,1.639)
 drain(side,-6.711,h)
 powerMeter(q,-3.208,1.922,5.663)
 function darkSash(o,x,width,base=1.465,head=3.192){
  const y=(base+head)*.5,l=head-base
  box(o,x,y,.062,width+.115,l+.112,.133,white)
  box(o,x,y,.139,width,l,.079,black)
  for(let s of [-1,1])box(o,x,y+s*l*.239,.183,width-.116,l*.451,.021,s>0?0x44515c:0x33383e,'glass')
  box(o,x,y,.201,width-.037,.081,.036,black)
  drape(o,x,y,width-.103,l-.111,.111,0x504d4c,.134)
 }
 darkSash(q,-1.481,1.197)
 for(let x of [-2.476,-.496])darkSash(q,x,.673)
 const a=group(1.928,0,2.024,0,q)
 walls(a,3.544,2.09,3.367,blue,.409)
 hip(a,3.843,2.379,3.357,.866,top)
 for(let s of [-1,1]){
  box(a,s*1.698,2.01,.069,.192,2.735,.158,white)
  const cheek=group(s*1.774,0,0,s*pi*.5,a)
  for(let t of [.566,1.473])darkSash(cheek,s*t,.7)
 }
 darkSash(a,-1.002,.851)
 darkSash(a,1.067,1.074)
 box(a,0,1.904,.129,1.237,2.78,.18,white)
 box(a,0,2.957,.245,.87,.309,.081,0x1a2024,'glass')
 for(let s of [-1,1])box(a,s*.154,2.957,.27,.031,.329,.046,black)
 box(a,0,1.713,.244,.924,2.099,.068,pink)
 for(let j=0;j<4;j++)for(let i=-1;i<=1;i++)box(a,i*.247,1.587+j*.314,.286,.199,.258,.017,0x302c33,'glass')
 box(a,0,1.175,.304,.356,.168,.034,black)
 post(a,.358,1.479,.322,.033,.072,0x948165).rotation.x=pi*.5
 for(let i=0;i<3;i++){
  box(a,(i-1)*.246,.94,.287,.171,.236,.025,0x9e5477,'wood')
  sign(a,-.543,2.281-i*.149,.224,.147,.177,'#f2f0ec',(g,t)=>t('186'[i],.075,.09,.156,.132,'#383834','normal'))
 }
 lightFixture(a,-1.457,3.008,.19)
 box(a,0,.584,.258,1.761,.136,.543,0x615a51,'wood')
 steps(a,.082,.528,.651,1.346,3,.292,0,0x7e7266)
 for(let [x,y,z] of [[-.647,.654,.38],[-.906,.108,1.089]]){
  post(a,x,y+.167,z,.162,.339,0x845041)
  post(a,x,y+.315,z,.193,.057,0xa5664d)
  for(let j=0;j<14;j++){
   const t=j*2.404,r=.196*Math.sqrt((j+.25)/14)
   const b=[x+r*Math.sin(t),y+.668-r*.461,z+r*Math.cos(t)]
   beam(a,[x,y+.341,z],b,.011,0x455230)
   box(a,...b,.097,.065,.076,pick([0x885086,0x815d92,0x4c5c3a,0x69488a]))
  }
 }
 const bank=(x,z)=>.098+softstep(128.861,136.209,z)*.088
 gardenSurface(p,27.074,36.463,128.915,136.489,(x,z)=>[bank(x,z),.095+.037*Math.sin(x*2+z),0,0])
 pathSlope(p,30.742,133.044,30.551,128.841,.982,bank,'cement',0x948676,7)
 for(let [x,z,w,h,c] of [[34.529,135.493,.98,.802,0x64702e],[33.399,135.307,1.087,1.093,0x4d652b],[32.696,134.589,.758,1.158,0x556929],[28.889,133.587,1.097,2.489,0x32462b],[28.243,132.702,1.11,1.567,0x43542e]])plant(p,x,z,w,h,c)
 hydrangea(p,28.04,132.193,.827,.716,0x3a522b,[0xe2dcd0,0xabaf83,0xb5b9bb])
 gardenFringe(p,[32.403,134.36],[35.587,135.417],.428,.584,129,[0x627632,0x859133,0x87652b],bank)
 onSite(p,28.483,135.154,(x,s)=>tree(x,s,6.537,1.855,0x3c5d38,23,.664,.296))
 onSite(p,31.119,126.176,(x,s)=>tree(x,s,8.668,3.176,0x4e5e25,28,1.053,.164))
 const lane=group(38.082,0,128.913,-.018,p)
 patch(lane,0,7.251,3.182,14.501,0x686869,'road',.041)
 patch(lane,0,-1.977,3.18,3.955,0x726e6d,'road',.039)
 park(p,38.012,132.449,.025,0x1e232b,1)
 // The opposite side can be seen from the chapel entrance. The middle
 // sash has a tall lower light and stops below its two neighbours.
 const rear=group(32.72,0,136.34+d,0,p)
 function backLight(q,x,y,z,width,height,open=false){
  box(q,x,y,z+.067,width+.154,height+.178,.132,white)
  box(q,x,y,z+.131,width,height,.04,0x393a3b)
  for(let s of [-1,1]){
   box(q,x,y+s*height*.237,z+.153,width-.061,height*.469,.022,s<0?0x3f494d:0x55575c,'glass')
   if(!open)box(q,x,y+s*height*.239,z+.171,width-.106,height*.462,.013,s<0?0x81817d:0x64655f)
  }
  box(q,x,y,z+.183,width+.041,.054,.042,open?0x1f2427:0x82817d).rotation.z=open?.263:0
  box(q,x,y-height*.5-.084,z+.102,width+.202,.075,.227,0xeeeae1)
 }
 for(let x of [-1.467,2.022])backLight(rear,x,5.493,.017,.789,1.624)
 backLight(rear,-.186,4.983,.017,.656,2.193,true)
 for(let s of [-1,1])backLight(rear,1.552+s*.469,2.269,.031,.831,1.751,true)
 drain(rear,3.441,h)
 beam(rear,[2.558,3.203,.17],[3.452,3.203,.169],.046,white)
 beam(rear,[2.558,3.203,.17],[2.558,2.718,.18],.049,white)
 chimneypot(rear,-.279,10.395,-1.837,.399,2.763,0xc88257)
 const landing=group(-1.999,0,4.481,0,rear)
 walls(landing,3.593,4.494,3.087,blue,.514)
 hip(landing,3.753,4.44,3.077,1.248,top)
 box(landing,.023,1.692,.077,2.952,2.622,.115,0x212933)
 for(let u of [-1.46,-.017,1.375])box(landing,u,1.703,.139,.119,2.807,.137,white)
 for(let u of [-.754,.632]){
  pane(landing,u,1.94,.149,.968,1.761)
  box(landing,u,1.917,.276,.947,.067,.049,white)
 }
 // Blue storage wing. Its ridgeline runs towards the red end door.
 const storeRoom=group(29.678,0,157.042,0,p)
 house(storeRoom,6.003,2.143,2.552,.952,0x71939f,true,0x5c5d61,.442)
 const endDoor=group(3.013,0,-1.047,pi*.5,storeRoom)
 for(let k of [-1,1]){
  box(endDoor,k*.441,1.192,.051,.867,2.122,.088,0x924947,'wood')
  box(endDoor,k*.906,1.199,.121,.104,2.328,.128,white)
 }
 box(endDoor,0,2.351,.102,1.921,.115,.161,white)
 for(let y of [.412,1.874])box(storeRoom,0,y,.086,6.041,.074,.042,0x87373d)
 box(storeRoom,0,.239,.044,6.022,.409,.091,0xdee8e6,'cement')
 box(storeRoom,.943,1.773,.114,.755,.662,.064,0xe7e8df)
 for(let u of [.648,1.243])post(storeRoom,u,2.031,.15,.014,.012,iron).rotation.x=pi*.5
 gardenPickets(p,32.762,157.111,39.402,157.094,1.923,0x909891,.212)
 onSite(p,38.978,151.553,(u,s)=>tree(u,s,6.827,2.192,0x998c34,30,1.38,.237))
 plant(p,36.994,152.942,1.223,2.829,0x536329)
 seed=save
}
