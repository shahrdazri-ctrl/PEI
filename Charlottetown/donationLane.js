// Street View source: Donation Centre (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=tO25uPvv0BZ_CQND82bxWg&heading=182&pitch=3&fov=96.32
{
 const plaza=summerW
 // A long taper beside Pond, with three staked saplings and a bin enclosure
 apronLot(plaza,-153.46,-113.827,69.012,81.267,0xbbaea2,'washed',.0212)
 apronLot(plaza,-152.596,-116.081,75.184,79.27,0x99955e,'grass',.093)
 for(let [x,z,h] of [[-122.964,74.98,4.946],[-129.091,75.266,4.11],[-134.827,75.42,4.156]]){
  const f=group(x,0,z,range(-.3,.3),plaza)
  post(f,0,.107,0,.793,.042,0x403828,'lot')
  post(f,0,h*.383,0,.064,h*.761,0x69533e,'wood')
  for(let v of [-1,1]){
   post(f,v*.648,.631,0,.021,1.147,0x313031)
   beam(f,[v*.648,.944,0],[0,1.11,0],.012,0x353832)
  }
  for(let j=0;j<17;j++){
   let t=j/17,a=j*2.39,len=(1.05-.52*t)*range(.711,1.433)
   let u=Math.cos(a)*len,v=Math.sin(a)*len,y=(.437+.426*t)*h
   beam(f,[0,y-.752,0],[u,y,v],.018,0x6f5848)
   beam(f,[u*.6,y-.291,v*.6],[u*1.131,y+.26,v*.989],.012,0x5e5138)
   onSite(f,u,v,(x,s)=>sprigColumn(x,s,y,.42,.415,pick([0xa0973e,0x6f793c,0x898e39,0xb6a146])))
  }
 }
 const enclosure=group(-149.676,0,76.821,-.013,plaza)
 box(enclosure,0,.113,0,4.116,.198,3.988,0xbfaf9b,'cement')
 for(let j of [0,1,2]){
  const f=group(0,0,0,pi*.5*j,enclosure)
  box(f,0,1.241,-1.818,3.733,2.216,.054,0x234b35,'tin')
  for(let h of [.251,1.432,2.316])box(f,0,h,-1.826,3.832,.068,.107,0x17372b)
  for(let x of [-1.856,-.112,1.833])post(f,x,1.282,-1.829,.067,2.339,0x234e3a)
 }
 box(enclosure,-1.857,.676,0,.078,1.038,3.636,0x274331,'tin')
 box(enclosure,.174,1.109,.017,2.902,1.752,2.173,0x294438)
 for(let [x,z,r] of [[-117.651,74.887,1.221],[-151.453,74.341,.347],[-163.711,76.334,-.182]]){
  const f=group(x,0,z,r,plaza)
  post(f,0,.461,0,.029,.844,0x292627)
  const pt=(i,s=0)=>{
   let t=i/16
   return [.428*t-.232*Math.sin(t*pi)+.175*t*t-s*(.642+.041*Math.cos(t*pi)-.612*Math.pow(t,12)),.991+3.529*t-.227*s*Math.sin(t*pi),.063*Math.sin(4.227*t+3*s)]
  }
  beam(f,[0,.437,0],pt(0),.018,0x34332e)
  for(let k=0;k<16;k++){
   face(f,[pt(k,1),pt(k+1,1),pt(k+1),pt(k)],0xc0d570)
   beam(f,pt(k),pt(k+1),.016,0x303028)
  }
  let message=group(-.262,2.672,.018,0,f);message.rotation.z=1.395
  channelLetters(message,0,.041,.066,2.147,.274,'DONATE HERE','#f5f3db','800',4)
 }
 for(let [x,z,c] of [[-149.91,73.562,0x827c4f],[-118.135,72.752,0x757645]]){
  for(let j=0;j<7;j++)plant(plaza,x+.512*j,z+range(-.3,.29),.167,.137,c)
 }
 // Rear green wing, observed through the service-lane opening
 const store=group(-155.611,0,93.316,pi+.029,plaza),ww=45.621
 box(store,ww/2,3.513,-12.189,ww,7.036,24.378,0xd3bca2,'cement')
 for(let [start,end,y] of [[0,31.211,3.121],[31.211,38.439,5.017],[38.439,ww,3.121]]){
  box(store,(start+end)/2,(7.131+y)/2,-.123,end-start,7.131-y,.448,green,'tin')
  box(store,(start+end)*.5,y,.102,end-start,.081,.074,cap)
 }
 box(store,ww-.102,5.118,-12.163,.268,4.009,24.434,green,'tin')
 box(store,ww/2,7.143,-12.186,ww+.241,.12,24.553,cap)
 for(let j of [8.432,14.462,23.741,29.823,44.809])box(store,j,1.584,.015,1.362,3.103,.068,0xc6a78f,'cement')
 for(let [x,z] of [[16.751,-9.526],[23.614,-21.572],[36.218,-15.454],[40.841,-7.916]])roofPack(store,x,7.176,z,2.051,.651,1.319)
 box(store,4.733,1.84,.097,9.44,3.514,.204,0x619043,'block')
 donationPanel(store,4.773,4.104,.352,9.527,1.19,2)
 metalSoffit(store,4.717,3.567,.324,9.759,0x325330,1.383)
 for(let x of [6.344,7.377]){
  let a=plazaDoor(store,x,.147,.092,0xb2b5bd)
  box(a,0,1.318,.124,.239,.728,.038,0x384141,'glass')
 }
 notice(store,4.971,1.728,.237,1.093,.862,'DONATIONS','#292c2d','#f7f2e3')
 notice(store,8.687,1.991,.217,.879,1.22,'HOURS','#f8f6e8','#2f382c')
 donationPanel(group(0,0,-d,pi,shop),6.447,5.221,.111,11.748,1.323,1)
 // Low join at the inside corner. No front visibility of the rear roof.
 box(store,-2.199,1.421,-4.499,4.423,2.842,8.959,0xae9775,'cement')
 box(store,-2.148,3.234,.309,4.414,.155,3.945,0x4b4943,'roof').rotation.x=.301
 for(let j of [0,1]){
  let x=j?21.074:12.355
  arcade(store,x,.013,3.44,3,[0],{base:.136,high:3.089,head:1.981,trim:0xc1c0b9,tint:0x334142})
  box(store,x-1.139,.109,.24,1.582,.151,.758,0xbfb5a0,'cement')
  if(j){
   coldSign(store,x,4.082,.113,3.941,.603,'Nails  &  Spa','#e8e6e5','#994767')
  }else sign(store,x,3.501,.147,3.137,.67,'#ece9df',(g,t)=>{
   t('PC',.54,.363,.539,.698,'#345882')
   t('Progressive',1.913,.244,.196,1.819,'#425272')
   t('Conservative',1.918,.447,.192,1.846,'#415771')
  })
 }
 arcade(store,25.531,.002,1.484,1,[],{base:.545,high:3.068,head:1.61,trim:0xbcbdbc})
 serviceBay(store,33.015,.068,.011,3.383,4.332,0xc2c4c6,2)
 sign(store,33.04,1.829,.186,1.485,.516,'#a13732',(g,t)=>{
  t('LOADING DOOR',.74,.146,.191,1.36);t('DO NOT BLOCK',.74,.379,.202,1.374)
 })
 plazaDoor(store,37.424,.043,.104)
 for(let x of [9.859,14.672,15.497,18.3,24.013,27.221,29.262,30.253,35.36,38.471,44.462])notice(store,x,2.003,.105,.337,.535,'NO PARKING','#aa4237','#eadcca')
 for(let k=0;k<3;k++)box(store,39.883+1.463*k,1.925,.097,1.398,2.171,.064,k?0x254d77:0x909eb2)
 channelLetters(store,41.444,2.473,.131,2.466,.33,'Make Your','#fdf7ec','bold',5)
 channelLetters(store,41.464,2.09,.132,2.725,.388,'Statement','#fdf7ec','bold',5)
 for(let x of [0,2.453,4.885]){
  let a=group(x,0,1.821,0,store)
  box(a,0,.533,0,1.914,.721,.913,0x44533a)
  for(let s of [-1,1])for(let z of [-.291,.291])post(a,.757*s,.155,z,.107,.116,0x252622).rotation.z=1.571
  box(a,0,.604,.461,1.729,.491,.064,0xafd842)
 }
 const coneShape=new T.CylinderGeometry(.043,.183,.806,11)
 for(let [x,z] of [[-3.388,1.496],[-3.399,4.97],[-3.344,8.081],[-3.361,11.038],[-3.325,13.084],[-3.351,15.809],[-1.258,2.231],[1.043,3.485],[3.254,3.614],[5.482,3.671],[8.266,.486],[8.793,.567],[13.582,5.063],[14.043,4.92],[-.772,6.792]]){
  box(store,x,.081,z,.426,.087,.427,0x374326)
  part(store,coneShape,x,.514,z,1,1,1,0xa8ed27)
 }
 const trailer=group(29.514,0,3.061,-.049,store),metal=0xaaa69b
 box(trailer,0,.519,0,1.891,.174,4.106,0x686253)
 for(let s of [-1,1]){
  for(let z of [-.933,-.272])post(trailer,s*.96,.381,z,.331,.212,0x312f2c).rotation.z=pi/2
  for(let i=0;i<5;i++)box(trailer,s*.884,.778,-1.97+i*.997,.057,.541,.068,metal)
  box(trailer,s*.876,1.047,0,.073,.065,4.099,metal)
  beam(trailer,[s*.882,.467,2.013],[0,.456,3.721],.067,metal)
 }
 for(let j=0;j<6;j++)box(trailer,0,.733+.137*j,-1.977,1.818,.091,.073,metal)
 for(let x of [-.676,-.221,.263,.606])box(trailer,x,.661,.384,.314,.117,3.116,0xb08f6b,'wood')
 post(trailer,0,.264,3.147,.041,.488,metal)
 apronLot(plaza,-225.493,-151.439,72.418,96.299,0xddcabc,'washed',.0237)
 apronLot(store,-3.989,29.19,-.151,5.369,0x8e8781,'lot',.026)
 stallRow(store,27.53,2.968,9,2.868,5.732,0,0xe4b349)
 for(let x of [-151.687,-183.052,-198.674]){
  for(let j=0;j<4;j++){
   let chain=[[x+range(-7,4),76.557+range(.23,8.678)]]
   for(let k=0;k<17;k++)chain.push([chain[k][0]+range(-.184,.295),chain[k][1]+range(-.271,.513)])
   pavedPath(plaza,chain,.029,0x584d44,'plain',.028)
  }
 }
 // INCLUDE fastsigns
 park(plaza,-181.056,78.623,pi-.238,0xf3f4ed,3)
}
