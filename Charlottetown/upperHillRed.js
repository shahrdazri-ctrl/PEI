// Street View source: Red cottage (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=9dpHLGHN1QYAgJAsWg81xg&heading=247&pitch=5&fov=100
// No. 23. The long shed dormer has its own rows of shorter shingles.
// Scallops run along the shallow entry canopies on both neighbouring houses.
function scallopPorch(q,x,h,w,d,tone,edge,roofing){
 const canopy=group(x,h,0,0,q),slope=w*.204
 gable(group(0,0,d-.291,0,canopy),w-.188,d,.007,slope,tone,roofing)
 box(canopy,0,-.038,d,w,.119,.074,0xf0e8d9)
 const n=Math.ceil(w/.197),r=w/(2*n)
 const arc=new T.CylinderGeometry(1,1,1,12)
 for(let k=0;k<n;k++)part(canopy,arc,-w/2+r*(1+2*k),-.074,d,r,.046,r*.741,0xf0e8d9).rotation.x=pi*.5
 for(let s of [-1,1]){
  box(canopy,s*(w*.5-.126),-.442,.133,.085,.946,.187,edge)
  beam(canopy,[s*(w*.5-.126),-.888,.117],[s*(w*.5-.135),-.088,d*.873],.051,edge)
 }
 box(canopy,0,slope*.489,d-.231,.064,slope,.062,edge)
}
{
 const q=group(-295.162,0,.986,0,p)
 const red=0xaa4945,barn=0xa44541,edge=0xd4b49f,shingle=0x76584b
 const w=9.641,d=8.617
 walls(q,w,d,3.813,red,.391)
 gable(group(-w/2,0,-d/2,-pi/2,q),d,w,3.81,2.934,barn,shingle)
 for(let k of [-1,1]){
  const side=group(k*w/2,0,-d*.5,k*pi*.5,q)
  box(side,0,2.43,.084,d,2.85,.197,red,'side')
  pane(side,-.044,4.722,.066,.879,1.29,1,edge)
  if(k>0){
   pane(side,-1.77,1.772,.143,1.14,.731)
   box(side,-1.783,2.749,.684,2.221,.134,1.42,0x87746c,'roof').rotation.x=.28
   for(let s of [-1,1])beam(side,[s*.776-1.784,1.993,.095],[s*.776-1.784,2.677,1.162],.047,0x9a8275)
  }
  drain(q,k*4.797,3.838)
 }
 const upper=group(0,0,-.466,0,q)
 box(upper,0,4.782,-1.327,9.397,1.951,2.713,barn,'cedar')
 let canopy=group(0,6.229,-1.963,0,upper)
 canopy.rotation.x=.211
 box(canopy,0,0,0,9.854,.172,4.625,0x675342,'roof')
 box(canopy,0,-.019,2.289,9.961,.189,.126,0xdecdb4)
 for(let x of [-4.732,4.732]){
  face(upper,[[x,5.836,.018],[x,6.667,-3.848],[x,3.863,-.083]],red,'side')
  box(upper,x,4.958,.047,.102,1.643,.116,0xb79f8e)
  beam(upper,[x,4.33,.036],[x,3.887,.49],.046,0x9b9281)
 }
 for(let x of [-2.838,-.076,2.692])pane(upper,x,4.947,.097,.753,.956)
 box(upper,2.682,4.615,.336,.639,.382,.512,0xd1c4b4)
 for(let i=0;i<8;i++)box(upper,2.685,4.498+i*.034,.601,.494,.016,.016,0x504d46)
 // Worn flecks in the top course and below the sill.
 for(let [cx,cy] of [[-3.466,5.448],[-.477,4.27],[.292,4.21],[1.104,5.455]]){
  for(let j=0;j<13;j++)box(upper,cx+range(-.279,.216),cy+range(-.064,.09),.04,range(.018,.071),range(.032,.095),.017,pick([0xd9af8f,0xdabfb4,0xc1866c]))
 }
 box(q,0,3.646,.173,9.967,.211,.312,0x8a5a47)
 box(q,0,3.746,.218,10.132,.099,.333,0x6c5246)
 pane(q,-2.441,2.168,.11,.936,1.714)
 pane(q,2.626,1.941,.097,1.839,1.11)
 drape(q,2.65,1.934,1.785,1.124,.198,0xa69d8b,.35)
 door(q,.02,.655,.094,0xece6da,true)
 box(q,.02,1.812,.261,.688,1.425,.055,0x414047,'glass')
 box(q,.02,1.735,.296,.701,.046,.026,0xd2cbbd)
 lightFixture(q,-.772,2.27,.114)
 box(q,-1.115,1.942,.124,.497,.161,.113,white)
 sign(q,-1.115,1.943,.188,.479,.151,'#eddecc',(g,t)=>t('23',.24,.078,.126,.35,'#393433'))
 scallopPorch(q,.013,3.191,2.208,.989,barn,barn,red)
 steps(q,0,.146,.619,1.426,4,.304,null,0x946042)
 for(let s of [-1,1]){
  beam(q,[s*.727,.029,1.254],[s*.727,.842,1.25],.017,iron)
  beam(q,[s*.727,.669,.178],[s*.727,1.317,.18],.018,iron)
  beam(q,[s*.727,1.299,.179],[s*.727,.837,1.261],.018,iron)
 }
 apronLot(q,-4.753,4.723,.083,1.553,0x845e46,'lot')
 for(let [x,z,w,h,c] of [[-3.644,.534,.713,.826,0x60743c],[-2.73,.769,.784,.993,0x9f4239],[-1.253,.898,.639,1.156,0x708536],[1.294,.826,.64,.755,0x478031],[2.65,.549,.951,.845,0x8a9b41],[3.959,.672,1.353,1.759,0x9fa14f],[5.446,.538,1.722,1.919,0xaaba7e]])plant(q,x,z,w,h,c)
 floweringBorder(q,[[1.82,.17],[3.389,.186]],1.301,.235,0x78422e,[0xc44824,0xdd7924,0xd2542d])
 gardenFringe(q,[-4.291,1.49],[-1.181,1.507],.273,.417,293,[0x5f7132,0x4b712b,0x899535])
 apronLot(p,-290.275,-285.167,-16.284,3.895,0x998576,'lot')
 plant(p,-286.197,-2.116,1.876,2.74,0x59752d)
 grove(p,[[-285.719,-4.993,7.154,2.068,0x829531],[-294.883,-17.389,10.855,4.187,0x576425]])
 const antenna=group(-4.819,0,-4.121,0,q)
 for(let s of [-1,1])post(antenna,s*.097,4.323,0,.02,8.645,0x8f9695)
 for(let i=0;i<18;i++)beam(antenna,[-.102,3.411+i*.28,0],[.102,3.411+i*.28,0],.014,0x9d9790)
 beam(antenna,[0,7.995,0],[0,9.781,0],.011,iron)
 beam(antenna,[-.813,9.031,.122],[.869,9.33,-.211],.016,iron)
}
