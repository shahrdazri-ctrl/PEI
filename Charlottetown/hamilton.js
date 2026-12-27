// Street View source: Hamilton Gray (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=lFNF5IpUO2we4FdLlDik3A&heading=296&pitch=15&fov=100
// 33 Pond. Frame the main wall in its own axes. The strip of cream siding
// continues around both ends while the three dark recesses break the parapet.
function casements(p,x,y,z,w,h,n=2,trim=0x282a2c,open=-1){
 const a=group(x,y,z,0,p),step=w/n
 box(a,0,0,.025,w+.127,h+.135,.157,trim)
 for(let j=0;j<n;j++){
  let q=group(-w*.5+j*step,0,.103,j===open?-.372:0,a)
  box(q,step*.5,0,.02,step-.047,h,.064,trim)
  box(q,step*.5,0,.062,step-.141,h-.114,.028,pick([0x778381,0x85908c,0x485153,0x687678]),'glass')
  box(q,step*.5,h*.444,.077,step-.132,.043,.014,0xa39f95)
  box(q,step*.5,-h*.453,.104,step-.052,.046,.053,0x343537)
 }
 box(a,0,-h/2-.076,.117,w+.182,.043,.195,trim)
}
function pendant(p,x,y,z){
 let a=group(x,y,z,0,p)
 post(a,0,0,.072,.101,.123,iron).rotation.x=1.571
 for(let i=0;i<9;i++){
  let pt=t=>[0,.338*Math.sin(t*pi)-.069*t,.129+.419*t]
  beam(a,pt(i/9),pt((i+1)/9),.021,iron)
 }
 let shade=group(0,-.099,.539,0,a)
 shade.rotation.x=.512
 post(shade,0,.061,0,.067,.174,0x1e2023)
 part(shade,new T.CylinderGeometry(.065,.158,.142,12),0,-.071,0,1,1,1,0x181b1e)
 post(shade,0,-.146,0,.127,.026,0xffe8c3,'lamp')
 luminaire(a,0,-.284,.461)
}
{
 const p=summerW,save=seed
 seed=35337388
 const a=group(-160.407,0,60.251,.0421,p)
 const w=41.848,d=18.977,ash=0x524f52,cream=0xf2ede3,black=0x212328,whiteY=0xe7e2d7
 box(a,-9.103,2.289,-d/2,23.642,4.58,d,cream,'side')
 box(a,11.811,2.289,-(d+6.671)/2,18.226,4.58,d-6.671,cream,'side')
 box(a,11.812,4.081,-3.331,18.224,1.046,6.739,cream)
 box(a,11.809,2.529,-6.641,18.224,3.122,.148,0xa39a88)
 box(a,2.799,2.529,-3.336,.169,3.123,6.793,0xa39a88)
 box(a,0,.492,-d/2,w+.085,.987,d+.088,0xb9a895,'cement')
 box(a,0,9.182,-(d+1.521)/2,w,9.303,d-1.521,cream,'side')
 box(a,0,13.889,-d*.5-.799,w+.141,.159,d-1.419,0xe2ded6)
 for(let [left,right,col,mat] of [[-20.924,-15.621,ash,'side'],[-12.443,-7.019,cream,'tin'],[-7.019,2.815,ash,'side'],[5.591,11.913,cream,'side'],[14.519,20.924,cream,'side']]){
  const cx=(left+right)/2
  box(a,cx,9.205,-.731,right-left,9.339,1.596,col,mat)
  box(a,cx,13.897,-.739,right-left+.023,.135,1.823,col===ash?0x37373a:0xdedacf)
  for(let s of [left,right])box(a,s,9.238,.096,.093,9.284,.088,col===ash?0x3d3d40:0xeae7dd)
 }
 box(a,0,4.53,-.734,w+.07,.311,1.687,whiteY)
 for(let [x,n] of [[-18.166,2],[-10.784,3],[-5.419,2],[-2.026,2],[1.231,2],[7.165,2],[10.194,2],[16.069,2],[19.051,2]]){
  for(let y of [6.269,9.189,12.056])casements(a,x,y,.068,n===3?2.63:1.733,1.214,n,black,r()<.231?0:-1)
 }
 // Three recessed stacks, short returns and crossed metal rails
 for(let [l,u,col] of [[-15.623,-12.441,ash],[2.807,5.602,cream],[11.903,14.528,cream]]){
  let cap=group((l+u)/2,0,0,0,a),width=u-l
  for(let level=0;level<3;level++){
   let y=4.638+2.912*level
   arcade(cap,0,-1.52,1.963,2,[1],{base:y+.115,high:y+2.376,head:2.169,trim:0x25272b,tint:0x404b51})
   box(cap,0,y+.041,-.417,width+.059,.2,2.226,whiteY)
   box(cap,0,y+.036,.654,width+.124,.283,.174,0xe2dfd6)
   for(let s of [-1,1]){
    const q=group(s*(width/2-.106),y,.583,0,cap)
    post(q,0,.693,0,.036,1.127,black)
    box(q,0,1.195,-.281,.056,.07,.684,black)
    for(let k=0;k<5;k++)post(q,0,.676,-.148*k,.014,1.054,black)
    const x=-s*(width*.5-.104)
    for(let k of [-1,1])beam(q,[0,.687-.453*k,0],[x,.687+.453*k,.006],.016,0x272828)
   }
   for(let h of [y+.219,y+1.229])box(cap,0,h,.578,width-.123,.062,.058,black)
   post(cap,0,y+.694,.583,.032,1.063,black)
   if(level===2){
    box(cap,0,13.514,-.605,width+.009,.154,1.84,whiteY)
    box(cap,0,13.613,-.6,width+.041,.064,1.877,col)
   }
   lightFixture(cap,-1.103,y+1.828,-1.518)
  }
 }
 for(let x of [-6.604,-3.791,.432,2.333,3.163,6.033,9.711,15.801,18.74]){
  let h=x<4?7.678:7.74
  box(a,x,h,.107,.166,.152,.125,whiteY)
  if(x===-6.604||x===9.711||x===18.74)plazaLight(a,x,h,.173)
 }
 for(let x of [-19.913,-14.814,-2.332,.134,13.895])plazaLight(a,x,4.223,.111)
 for(let j=0;j<2;j++){
  let x=2.111+.104*j
  post(a,x,8.496,.159,.045,10.829,black)
  box(a,.779,3.731+.073*j,.151,2.876,.079,.105,black)
  for(let i=0;i<11;i++)post(a,x,3.964+.948*i,.161,.057,.046,0x827a72)
 }
 // Raised storefront plinth, two pairs of white barn-pattern infill
 // panels, four picture windows and the three goose-neck lamps.
 const front=group(0,0,.119,0,a)
 for(let [l,u] of [[2.698,5.734],[8.353,8.846],[11.49,14.832],[17.492,17.953],[20.623,20.934]])box(front,(l+u)/2,2.339,-.016,u-l,3.217,.173,0xf7f4ee)
 box(front,11.834,3.617,-.011,18.182,.363,.167,whiteY)
 box(front,11.834,1.007,-.011,18.182,.174,.167,whiteY)
 for(let x of [4.177,13.19]){
  let f=group(x,2.312,.079,0,front)
  box(f,0,0,0,2.322,2.816,.089,cream,'tin')
  for(let s of [-1,1]){
   box(f,s*1.113,0,.049,.074,2.736,.087,white)
   box(f,0,0,.054,.083,3.398,.068,white).rotation.z=s*.682
  }
 }
 for(let x of [7.041,10.172,16.159,19.289]){
  arcade(front,x,.071,2.64,2,[],{base:1.102,high:3.469,head:2.374,trim:black,seeThrough:true,tint:0x414d42})
  box(front,x,1.089,.212,2.774,.086,.276,0xe6e0d4)
 }
 box(front,11.896,4.074,.094,18.069,.661,.274,0xebe9e1)
 for(let x of [16.036,17.749,19.458])pendant(front,x,4.568,.17)
 channelLetters(front,17.591,4.037,.237,3.773,.449,'cottage industry','#202226','500',2)
 const east=group(w/2,0,0,pi/2,a)
 for(let [x,width,colour] of [[3.348,6.728,cream],[10.022,6.645,ash],[16.158,5.744,cream]]){
  box(east,x,9.147,.011,width,9.441,.095,colour,'side')
 }
 for(let y of [6.339,9.202,12.064]){
  casements(east,4.339,y,.047,1.81,1.287,2)
  for(let x of [9.841,15.935])casements(east,x,y,.062,.816,1.307,1)
 }
 box(east,3.261,3.965,-.128,6.811,.946,.411,0xf2efe8)
 for(let x of [.135,6.417])box(east,x,2.168,-.122,.524,3.284,.406,0xece6e0)
 arcade(east,3.211,.119,5.761,6,[2,3],{base:.964,high:3.538,head:2.024,trim:black,push:true,seeThrough:true})
 for(let x of [1.727,3.273,4.748])pendant(east,x,4.576,.147)
 channelLetters(east,3.269,4.023,.193,4.223,.631,'cottage industry','#212327','600',3)
 plazaDoor(east,15.67,.044,.751,0x303338)
 box(east,8.963,2.337,.048,.853,1.05,.053,0xd7d3c7)
 box(east,10.41,2.114,.047,1.112,1.699,.042,0xe1ded6)
 // Western parking entrance, utilities, and the second address sign
 const west=group(-w/2,0,0,-pi*.5,a)
 box(west,-5.214,9.214,0,10.397,9.272,.11,ash,'side')
 box(west,-5.17,2.757,.031,10.458,3.698,.112,whiteY,'tin')
 for(let y of [6.297,9.218,12.081]){
  casements(west,-3.44,y,.067,1.676,1.218)
  casements(west,-14.492,y,.067,1.632,1.208)
 }
 plazaDoor(west,-6.618,.111,.167,0xb6af9e)
 for(let x of [-16.125,-13.031]){
  serviceBay(west,x,.127,.084,3.027,3.331,0xe5e5e1,0)
  for(let s of [-1,1])beam(west,[x+s*1.461,3.166,.256],[x+s*1.461,3.728,1.266],.056,white)
 }
 slopeAwning(west,-14.506,4.365,.28,8.664,.705,1.291,0x5e5f63)
 channelLetters(west,-.894,3.681,.133,1.129,.519,'33','#202023','bold')
 channelLetters(west,-3.586,3.082,.133,6.147,.541,'Hamilton Gray Apts','#202023','bold')
 channelLetters(a,-20.018,3.663,.113,1.028,.727,'33','#252325','bold')
 const garage=group(-12.419,0,.125,0,a)
 box(garage,0,1.915,-.031,4.361,3.103,.122,0xf2f0e8)
 serviceBay(garage,0,.511,.056,3.997,2.912,0xe9e7e0,0)
 for(let x of [-1.179,.008,1.187])box(garage,x,1.956,.179,.95,.319,.029,0x252323,'glass')
 box(garage,0,3.216,.173,4.021,1.029,.071,0xe5e3df)
 for(let j=0;j<3;j++)box(garage,0,2.826+.241*j,.205,4.009,.014,.013,0xaaa89b)
 const fire=plazaDoor(a,-9.579,.073,.516,0xe9e7df)
 box(fire,0,2.588,.094,1.261,1.105,.126,0x413f3b)
 for(let j=0;j<9;j++)box(fire,0,2.119+j*.119,.16,1.202,.051,.062,0x9d9992)
 for(let x of [.732,1.741])plazaDoor(a,x,.083,1.057,0xebe9e1)
 post(a,-.691,1.689,.119,.115,.206,0xb23a3a).rotation.x=1.571
 for(let x of [-19.433,-19.094,-18.336,-18.01]){
  post(a,x,.532,.134,.051,1.027,0x98988c)
  box(a,x,.814,.198,.211,.471,.167,0xb7b4ae)
 }
 for(let x of [-8.115,.07,11.904])roofPack(a,x,13.944,-11.517,2.527,.722,1.745)
 // INCLUDE hamiltonDisplay
 // INCLUDE hamiltonGarden
 seed=save
}
