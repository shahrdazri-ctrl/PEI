// Street View source: Auto Electric (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=MxondxdXVrXjIRRw3RGi6g&heading=151&pitch=-1&fov=100
{
 const blue=0x485f87, dark=0x283650
 const left=unit(p,138.92,13.98,15.16,21.45,5.1,.596,blue,dark,[[3.1,6.21,3.61]])
 const right=unit(p,156.14,14.23,18.13,21.24,4.91,1.11,0x4a638a,0x344661,[[-7.44,-3.9,3.3],[-1.12,1.994,2.72]])
 const cove=(q,x,w,h,depth)=>{
  for(let s of [-1,1]){
   box(q,x+s*w*.5,h*.5,.036,.148,h,.158,0x303540)
   box(q,x+s*(w*.5+.157),h*.5,-depth*.5,.16,h+.536,depth,0x393733)
   for(let j=0;j<5;j++){
    box(q,x+s*(w*.5-.134),.207+j*.553,-depth*.684,.318,.068,3.22,0xa19685)
    for(let k=0;k<5;k++)box(q,x+s*(w*.5-.15),.398+j*.553,-depth*.684+k*.585-1.34,.18,.273,.291,pick([0x737777,0x4c4946,0xaeaa8d,0x553031,0x42352a]))
   }
   box(q,x+s*(w*.5-.283),1.45,-depth*.41,.189,2.89,.208,0x633d26)
   post(q,x+s*(w*.5-.282),.441,-1.21,.181,.882,0x695a4c)
  }
  box(q,x,h+.03,-.127,w+.21,.176,.261,0x30313b)
  box(q,x,h-.048,-1.68,w,.101,3.33,0x403f41)
  box(q,x,h*.5,-depth,w+.13,h+.079,.187,0x282929)
  box(q,x,h-.343,-depth*.54,.173,.092,1.66,0xf5e3b2)
  box(q,x,.5,-depth+.671,1.61,.966,.602,0x5a2724)
  for(let k=0;k<5;k++)box(q,x,.229+k*.146,-depth+.989,1.52,.026,.036,0xa4978e)
 }
 cove(left,4.648,3.12,3.61,8.63)
 serviceBay(left,.177,.07,.038,3.56,4.08,0x463f40,0)
 door(left,2.551,.037,0,0x4d4744,true)
 cove(right,-5.67,3.54,3.3,8.69)
 cove(right,.438,3.118,2.72,6.82)
 park(left,4.713,-4.01,pi,0x49515b,0)
 park(right,-5.69,-3.97,pi,0x777772,1)
 door(right,4.57,.084,0,0x433c3b,true)
 pane(right,6.88,1.992,.16,1.17,.81,2,iron)
 sign(right,4.556,2.974,.084,1.671,.979,'#edeee5',(g,txt)=>{
  g.fillStyle='#26446d';g.fillRect(.24,.092,1.19,.55)
  txt('Dave’s',.84,.279,.278,.934,'#e6e0cc','italic 800')
  txt('Auto Electric',.84,.536,.149,1.126,'#f4f5ef','italic 800')
  txt('Customer Entrance',.84,.825,.136,1.595,'#192536')
 })
 for(let k of [-1,1]){
  let pipe=group(k*7.492,0,.164,0,left)
  post(pipe,0,2.57,0,.056,5.14,0x293b51)
  gooseneck(left,5.26*k,4.66)
 }
 apronLot(p,129.87,166.5,5.19,33.04,0xb9b1ab,'road',.025)
 apronLot(p,166.52,182.04,5.36,37.71,0xc6b599,'cement')
 fence(p,129.04,5.24,129.04,25.75,1.71,0x99846b)
 let signboard=group(129.32,0,9.57,pi*.643,p)
 for(let i of [-1,1])post(signboard,i*1.543,2.365,0,.098,4.73,0x282725)
 box(signboard,0,4.65,0,3.72,3.46,.276,0x232529)
 for(let i of [-1,1]){
  sign(signboard,0,4.65,i*.147,3.596,3.366,'#262930',(g,txt)=>{
   g.fillStyle='#2e4771';g.fillRect(.608,.362,2.383,1.17)
   txt('Dave’s',1.803,.73,.507,2.04,'#eee6cb','italic 700')
   txt('Auto Electric',1.803,1.201,.264,2.32,'#f8f1da','italic 700')
   txt('COMPLETE AUTO REPAIR',1.803,1.952,.198,2.791)
   g.fillStyle='#d5d7cf';g.fillRect(.183,2.184,3.222,.041)
   for(let [k,t] of ['ALTERNATORS • STARTERS','POWER WINDOWS   /   SERVICE','FRONT END  /  BRAKES'].entries())txt(t,1.803,2.448+k*.276,.147,3.181,'#dfddda')
  },i>0?0:pi)
 }
 // Utility containers, air line and service lane at the fence.
 for(let k=0;k<3;k++)container(p,128.27,6.64+.736*k,k?0x3a4141:0x415238)
 box(p,131.92,.721,12.57,1.638,1.428,1.477,0x2a5399)
 box(p,131.92,1.477,12.57,1.691,.14,1.53,0x18376c)
 decal(group(131.92,0,11.82,pi,p),0,.767,.047,1.031,.402,'WASTE','#a03631')
 for(let i=0;i<3;i++)post(p,130.4,.18,8.79+i*.834,.21,.671,0x31302f).rotation.x=pi*.5
 // Placements read across the Eden Street panoramas, in order from the fence.
 const row=[
  [127.11,11.31,0x93312e,3,.026],[128.12,3.11,0xb03023,2,1.571],
  [137.94,9.78,0x52545c,2,.088],[141.48,9.75,0x2e363f,2,-.048],[144.63,9.81,0x223341,2,.019],
  [147.87,9.76,white,0,3.11],[150.57,9.68,0x303031,1,3.16],[153.39,9.67,0x293034,1,.099],
  [161.08,9.47,0x343537,1,3.196],[164.817,10.493,0x272b37,0,.04],[167.79,6.979,0xe1e5e7,5,1.471],
  [170.023,11.872,0x998570,2,-.061],[174.07,15.82,0x81838a,5,3.14],[177.55,8.93,0x4b5254,0,3.69],
  [180.51,14.1,0xe9e7dc,2,2.066],[170.27,26.71,0x7e3125,2,2.973],[174.91,27.73,0x34352e,1,3.1],
  [187.05,9.62,0x363638,2,2.869],[190.33,10.23,0x303846,0,2.737]
 ]
 for(let [x,z,c,k,a] of row)park(p,x,z,a,c,k)
 let store=unit(p,194.97,19.49,9.43,12.42,3.22,.164,0xf1eadb,0xc6bfb0)
 door(store,.346,.09,0,white)
 pane(store,2.771,2.337,0,.892,.483)
 heatPump(store,2.675,1)
 box(store,0,3.338,-8.71,9.59,1.12,5.47,0x8a2a28)
 for(let j of [-1.09,1.79])post(store,j,3.865,-1.94,.169,1.517,0x737476)
 apronLot(p,186.07,203.21,5.5,20.34,0xc6b7ab,'lot')
 post(p,205.36,4.33,16.74,.796,8.66,0xe0dedd)
 post(p,205.36,8.696,16.74,.696,.201,0xcccfc9)
 unit(p,205.26,10.29,3.437,3.093,2.28,.38,0xebebe6,0xd0d1ce)
 for(let [x,z,col] of [[182.59,7.46,0xa3672a],[201.69,18.3,0x7e532b],[203.05,14.46,0xad7134],[207.72,18.79,0x67912f],[202.68,10.61,0x473e39]]){
  let dumpster=group(x,0,z,x<200?2.943:2.65,p)
  box(dumpster,0,.728,0,2.267,1.378,1.455,col)
  box(dumpster,0,1.506,0,2.34,.207,1.561,0x27282c).rotation.x=.303
  for(let j=-7;j<=7;j++)box(dumpster,j*.148,1.607,0,.055,.065,1.523,0x484c50).rotation.x=.303
  for(let j of [-1,1])box(dumpster,1.182*j,.851,0,.161,.181,1.343,col)
  box(dumpster,0,.835,.749,.517,.223,.039,white)
 }
 powerRun(p,[[124.07,5.41,11.06,null],[145.32,5.819,11.343,true,true],[184.71,5.93,11.137,true],[201.79,6.189,10.86,false,true]],[6.317,6.818,7.22,9.149,10.48],.487)
 powerRun(p,[[124.12,-4.74,11.24,null],[151.966,-4.642],[191.49,-4.87]],[6.455,7.101,9.69],.573)
 grate(p,175.42,3.41)
 permitSign(p,200.74,5.59,pi)
 grove(p,[[184.87,6.83,2.73,1.966],[200.24,7.22,2.23,1.96],[188.3,23.29,7.37,3.419],[178.45,33.67,9.217,4.25]])
}
