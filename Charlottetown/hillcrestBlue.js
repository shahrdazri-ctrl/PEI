// Street View source: White picket fence (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=JxgsQgkYOJAuHVP2cghDcg&heading=65&pitch=0&fov=100
// Two directions of observation. The front of the navy house is on Upper
// Hillsborough. The three canted bay windows and meters are along Hillcrest.
{
 const blue=0x376086,red=0x7b3930,cream=0xebdfb6,slate=0x5f5243
 let q=group(74.129,0,7.582,pi,p)
 const w=8.631,d=8.814
 const body=(wall,width,depth)=>{
  box(wall,0,.44,-depth*.5,width,.864,depth,0x5f6770,'cement')
  box(wall,0,3.97,-depth*.5,width,6.255,depth,blue,'cedar')
  for(let x of [-width*.5,width*.5])for(let z of [0,-depth])box(wall,x,3.989,z,.101,6.209,.097,cream)
  for(let [y,h,edge,c] of [[.91,.108,.139,cream],[.996,.042,.118,red],[3.766,.081,.107,cream],[3.845,.058,.096,red],[6.776,.167,.135,cream],[6.898,.061,.194,red],[6.989,.104,.354,cream],[7.112,.164,.721,0xe7dfc9]])box(wall,0,y,-depth*.5,width+edge,h,depth+edge,c)
  hip(wall,width+.274,depth+.136,7.186,2.166,slate)
 }
 body(q,w,d)
 let bay=group(-1.512,0,.651,0,q)
 const L=[[-2.306,-.697],[-.826,0],[.831,0],[2.329,-.697]]
 for(let j=1;j<L.length;j++){
  let [x,z]=L[j-1],[u,t]=L[j],len=Math.hypot(u-x,t-z)
  let h=group((x+u)*.5,0,(z+t)*.5,Math.atan2(z-t,u-x),bay)
  box(h,0,.514,0,len,.917,.087,0x586773,'cement')
  box(h,0,2.239,0,len,2.571,.081,blue,'cedar')
  for(let [v,c] of [[.99,cream],[1.072,red],[3.433,red],[3.555,cream],[3.642,cream]])box(h,0,v,.053,len+.067,.074,.126,c)
  pane(h,0,2.491,.096,.826,1.669,1,cream)
  face(bay,[[x,3.691,z+.077],[u,3.691,t+.077],[0,4.006,-.756]],slate,'roof')
 }
 pane(bay,0,.692,.119,.859,.37,2,cream)
 pane(q,-1.492,5.562,.093,.856,1.657,1,cream)
 meterRail(q,3.618,1.949,3,6.813)
 heatPump(q,2.705,1.016,.124)
 for(let x of [2.812,3.458])post(q,x,2.493,.113,.047,2.328,0xbfb8a1)
 const rear=group(-4.381,0,-4.303,-pi/2,q)
 for(let x of [-2.094,2.843])pane(rear,x,5.733,.088,.842,1.391,1,cream)
 for(let x of [-2.713,2.309])pane(rear,x,2.476,.099,1.383,1.043,2,cream)
 chimneypot(q,-3.313,9.823,-3.212,.574,2.179,0x874c3c)
 let wall=group(69.811,0,11.982,-pi*.5,p)
 pane(wall,-2.923,2.47,.137,1.713,1.358,2,cream)
 pane(wall,-2.961,5.331,.11,1.127,1.477,1,cream)
 const front=group(67.717,0,12.989,-pi*.5,p)
 body(front,5.841,2.226)
 for(let x of [-1.919,.851]){
  pane(front,x,5.692,.093,1.807,.949,2,cream)
  pane(front,x,2.751,.088,1.357,1.442,2,cream)
 }
 entryGlass(front,-.749,1.028,.114,0x7e5843)
 steps(front,-.746,.097,1.022,1.429,5,.321,iron)
 borderPath(p,63.327,13.273,66.922,12.146,1.061,0x9c886c)
 let south=group(72.719,0,16.398,0,p)
 for(let x of [-2.866,1.072,4.352])pane(south,x,5.314,.091,.718,1.427,1,cream)
 box(south,.736,.532,.264,8.549,.739,.635,0x3d4c51,'cement')
 let addition=group(81.045,0,8.856,pi,p)
 walls(addition,5.238,7.491,3.547,0x395d75,.341)
 hip(addition,5.224,7.536,3.616,.977,0x5c5a4c)
 for(let x of [-1.741,1.28])pane(addition,x,2.054,.131,.956,1.165,1,cream)
 let back=group(-2.663,0,-3.727,-pi*.5,addition)
 for(let x of [-1.916,1.371])pane(back,x,2.519,.119,1.024,.834)
 privacyPanels(p,83.735,8.941,-pi*.5,6.679,2.347,0x426579)
 // Irregular picket heights and an opening opposite the front stair.
 const pickets=(x,z,u,h)=>gardenPickets(p,x,z,u,h,1.033,0xebeade,.181)
 pickets(63.371,3.626,86.118,3.626)
 pickets(63.371,3.626,63.412,12.845)
 pickets(63.412,14.031,63.493,19.097)
 pickets(63.493,19.097,84.721,19.104)
 pickets(86.118,3.626,86.114,6.067)
 pickets(84.29,3.636,84.296,5.57)
 for(let x of [84.791,85.632])container(p,x,4.164,x<85?0x3b523b:0x384049)
 permitSign(p,72.632,3.431,pi)
 permitSign(p,63.238,18.754,-pi*.5)
 grove(p,[[64.077,5.621,12.127,4.415,0x3c5321],[69.589,4.798,11.21,4.163,0x465831],[66.758,10.331,4.214,1.433,0x763620],[65.333,11.399,3.942,1.243,0x83913f],[64.938,16.997,5.007,2.228,0x733126],[81.537,5.725,3.803,1.791,0x7a582b],[78.764,5.378,3.122,.974,0x4c4f24]])
 for(let [x,z] of [[64.081,5.638],[69.579,4.784]]){
  beam(p,[x,.043,z],[x-.21,2.172,z-.132],.206,0x615040)
  for(let s of [-1,1]){
   beam(p,[x-.131,1.275,z-.083],[x+1.387*s,6.477,z+.427],.148,0x605643)
   const loc=[x+1.621*s,5.221,z+1.791]
   beam(p,[x+s*.576,3.714,z+.128],loc,.082,0x53493d)
   for(let j=0;j<9;j++){
    let tip=[loc[0]+range(-.861,.897),loc[1]+range(.214,1.452),loc[2]+range(-.783,.811)]
    beam(p,loc,tip,.031,0x53493d)
    const [X,Z]=axis(p,tip[0],tip[2]);spray(X,tip[1],Z,.77,.793,.673,pick([0x4a6027,0x5a6924,0x3e541e]))
   }
  }
 }
 for(let i=0;i<13;i++)plant(p,72.807+.669*i,range(5.686,6.613),range(.473,.87),range(.516,1.056),pick([0x486020,0x523b24,0x7e763d,0x495826]))
 for(let i=0;i<9;i++)plant(p,78.796+.69*i,range(4.626,5.824),range(.855,1.183),range(1.026,2.628),pick([0x5d6c2f,0x8a763e,0x812f28,0x5b6c26]))
 gardenFringe(p,[65.27,5.488],[78.525,5.176],.638,.371,789,[0x626934,0x7c882d,0x6e8a31])
}
