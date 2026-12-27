// Street View source: Dairy Queen (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=QQ5d7200szsvC-WR26Ytdw&heading=244&pitch=1&fov=78.73
function dairyMark(p,x,y,z,w=2.548){
 let g=group(x,y,z,0,p)
 for(let k of [-1,1]){
  let a=group(0,k*.049*w,.073,0,g);a.rotation.z=.087
  const disc=post(a,0,0,0,.48*w,.128,k>0?0xd39032:0x1988b9)
  disc.rotation.x=pi*.5;disc.scale.z=.199*w
 }
 for(let [depth,rad,tone] of [[.149,.421,0xf6eee3],[.187,.389,0xb92b39]]){
  let b=part(g,new T.CylinderGeometry(1,1,.069,27),0,0,depth,w*rad,1,w*rad*.717,tone)
  b.rotation.x=pi*.5
 }
 sign(g,0,0,.228,.568*w,.35*w,'#b92b39',(c,t)=>t('DQ',w*.292,w*.188,w*.334,w*.531,'#faf9f3','italic 900'))
}
function grillChill(p,x,y,z,width=3.41){
 let h=width*.248
 box(p,x,y,z,width+.113,h+.102,.212,0x977861)
 sign(p,x,y,z+.116,width,h,'#332f2a',(g,t)=>{
  t('Grill',width*.229,h*.511,h*.743,width*.376,'#f5eee2','italic 600')
  t('&',width*.491,h*.485,h*.788,width*.213,'#bd353b','italic 700')
  t('Chill',width*.756,h*.536,h*.76,width*.42,'#f6f4ef','italic 600')
 })
}
{
 const p=eden,save=seed,sand=0xcca679,caramel=0xb6744f,concrete=0xab8d73,ink=0x3a4049
 seed=4819
 const d=unit(p,231.21,27.731,30.73,13.816,6.171,0,0xd4bd99,0xd5bb9c,[],'plain')
 box(d,0,.554,.023,30.716,.981,.127,0x97765b,'brick')
 box(d,-8.175,4.553,.154,13.765,3.293,.357,caramel)
 box(d,-8.106,6.287,.133,13.841,.171,.466,sand)
 for(let x of [-7.607,-2.16]){
  box(d,x,2.139,.351,1.512,4.261,.882,sand)
  box(d,x,.582,.352,1.547,1.113,.922,0x82604e,'brick')
 }
 box(d,-4.871,5.104,.418,5.512,1.491,.661,0xa48060,'brick')
 box(d,-4.871,5.943,.419,5.602,.216,.733,concrete)
 for(let [x,w,n,doors] of [[-12.922,3.176,3,[]],[-9.706,2.779,2,[0,1]],[-4.898,4.335,4,[]]]){
  arcade(d,x,.108,w,n,doors,{base:doors.length?.23:.954,high:3.685,head:doors.length?2.364:1.587,trim:ink,tint:0x263335,transom:0x464343})
  if(doors.length===0)box(d,x,.931,.319,w+.092,.119,.607,0x816354)
 }
 box(d,-8.253,3.831,.815,17.173,.939,1.991,ink)
 box(d,-8.247,3.404,.871,17.24,.147,2.026,0x87786c)
 for(let i=0;i<13;i++)box(d,-16.551+i*1.383,3.865,1.827,.013,.816,.035,0x292a2a)
 dairyMark(d,-12.644,5.553,.356,2.471)
 for(let x of [.203,1.91,3.439,7.125,10.113,13.052]){
  box(d,x,2.023,.083,1.113,1.491,.103,0x403931)
  box(d,x,2.016,.139,.987,1.363,.024,glass,'glass')
  if(x<4)sign(d,x,2.023,.181,.989,1.329,'#62302f',(g,t)=>{
   g.fillStyle=['#e8b764','#f5f0de','#93815f'][x<1?0:x<2?1:2]
   g.beginPath();g.arc(.481,.691,.308,0,tau);g.fill()
   t(x<1?'BLIZZARD':x<2?'TREATS':'DQ',.497,.188,.159,.889)
   t('DAIRY QUEEN',.497,1.187,.098,.817)
  })
  else gooseneck(d,x,2.989,.126)
 }
 for(let x of [3.617,9.785]){
  post(d,x,.552,.417,.328,1.16,0x373938)
  post(d,x,1.066,.417,.361,.204,0x25262b)
 }
 const corner=group(-15.368,0,-6.904,-pi*.5,d)
 box(corner,0,5.056,.072,13.816,2.621,.294,caramel)
 box(corner,0,3.844,.796,17.343,.829,1.998,ink)
 for(let i of [-1,1]){
  arcade(corner,i*3.935,.139,3.467,3,[],{base:.906,high:3.487,head:1.639,trim:0x303538})
  box(corner,i*3.951,.927,.281,3.497,.14,.538,0x8a725a)
 }
 box(corner,.07,3.721,.992,4.501,7.398,2.025,0xacb3b9,'brick')
 box(corner,.07,7.401,.99,4.748,.304,2.114,0xada08b)
 box(corner,.07,7.52,.991,4.881,.136,2.27,0xb2957c)
 dairyMark(corner,-4.635,5.617,.256,2.946)
 grillChill(corner,-.864,5.781,2.136)
 let south=group(0,0,-13.824,pi,d)
 box(south,0,4.969,.146,30.699,2.32,.336,caramel)
 box(south,0,3.873,.731,30.772,.864,1.727,ink)
 for(let u of [11.602])arcade(south,u,.116,3.477,3,[],{base:.921,high:3.384,head:1.411,trim:ink})
 dairyMark(south,12.148,5.473,.38)
 // INCLUDE dqSummer
 // Drive-through, curb, planted islands and directional paint.
 apronLot(p,208.37,255.099,5.554,27.843,0xe0cfbf,'lot',.0194)
 apronLot(p,208.37,215.937,27.69,46.125,0xddc8b1,'lot',.02)
 promenade(p,215.334,247.463,26.102,1.48,[],.148)
 promenade(p,245.969,247.229,27.293,14.226,[],.148)
 stallRow(p,216.52,22.859,10,2.927,5.792)
 stallRow(p,217.936,8.852,5,2.949,5.934)
 stallRow(p,239.22,8.852,5,2.883,5.934)
 for(let x of [216.153,232.749]){
  planter(p,x,8.943,1.144,6.204)
  parkingLight(p,x,11.427,7.648,pi*.5,false)
  patch(p,x+.763,8.916,.187,6.323,0xd2a437,'plain',.046)
  box(p,x+.695,.109,5.898,.21,.203,1.145,0xdab047)
 }
 for(let x of [218.414,221.847,235.646,238.228])egress(p,x,9.192,x<221||x>237?0:pi,2.997,x<230?0xe5e0d1:0xd7992e)
 park(p,222.697,8.897,3.209,0xe2e1d7,1)
 park(p,230.587,8.82,3.19,0xa1a9a6,1)
 park(p,246.007,22.876,-.068,0x26548d,1)
 park(p,242.969,22.763,3.183,0xedece5,0)
 // INCLUDE dqSign
 seed=save
}
