// Street View source: The dormer at Eden (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=m3cX-h_uFgtvgW7MHui4vQ&heading=245&pitch=2&fov=90.75
// 148. Wear and a pair of green wheel tracks break up the driveway.
{
 const sage=0x96a89d,top=0x85867d,trim=0xe8ece3
 const a=frontage(p,-61.28,14.53,11.197,9.961,3.889,1.068,sage,true,top,.423)
 for(let [x,y,w,h,n] of [[-3.523,2.583,1.249,1.301,2],[-.702,2.583,1.562,1.252,2],[3.917,2.338,2.133,1.764,2]]){
  pane(a,x,y,.035,w,h,n,trim)
  if(x<2)shutterPair(a,x,y,.062,w,h,0xcdd6ca)
 }
 box(a,3.921,2.56,.156,2.079,.052,.036,trim)
 door(a,1.663,.587,.126,0xaeafa4)
 steps(a,1.659,.126,.567,1.317,3,.296,0x76776d)
 borderPath(p,-62.927,13.45,-62.738,12.576,1.072,0xa19a8e)
 borderPath(p,-62.738,12.576,-69.793,12.422,.973,0x908d83)
 chimneypot(a,-.116,5.738,-5.852,.572,1.902,0x9f6753)
 for(let k of [-1,1]){
  let q=group(5.634*k,0,-4.952,k*pi/2,a)
  for(let f of [-3.071,2.475])pane(q,f,2.439,.03,.975,1.034)
  drain(a,k*5.584,3.893)
 }
 const bay=frontage(p,-69.67,14.75,5.592,7.824,3.365,.929,sage,true,0x929187,.228)
 serviceBay(bay,.832,.068,.084,2.717,2.614,0xd6dbda,1)
 for(let u of [-1.767,-1.117,.527,.92])container(bay,u,.585,0x515450)
 for(let j=0;j<7;j++)box(bay,.739,.179+.104*j,.803-j*.091,1.54,.091,.176,0x988575,'wood')
 let wall=group(-67.651,0,14.529,0,p)
 post(wall,2.945,2.502,-.373,.018,5.103,0x696353)
 for(let i=0;i<5;i++)box(wall,2.945,4.817-i*.123,-.384,.818-i*.089,.021,.013,iron)
 apronLot(p,-72.227,-69.083,5.623,14.761,0x968981,'washed',.026)
 for(let i=0;i<19;i++)plant(p,-70.596+range(-.262,.287),range(5.724,13.998),range(.096,.227),range(.116,.185),pick([0x59672c,0x808137,0x687231]))
 for(let x of [-68.636,-73.126])for(let j=0;j<21;j++)plant(p,x+range(-.266,.272),range(5.728,14.219),.267,range(.147,.376),0x78843a)
 const railgreen=0x416b55
 function greenWire(x,z,rot,l){
  let q=group(x,0,z,rot,p),n=Math.ceil(l/2.691)
  for(let j=0;j<=n;j++)post(q,j*l/n,.629,0,.035,1.279,railgreen)
  for(let h of [.079,1.199])beam(q,[0,h,0],[l,h,0],.032,railgreen)
  part(q,new T.PlaneGeometry(l,1.12),l*.5,.639,0,1,1,1,railgreen,'chain')
 }
 greenWire(-68.823,6.742,.006,18.671)
 greenWire(-73.718,6.726,-pi/2,19.686)
 greenWire(-74.003,7.177,-.361,2.303)
 greenWire(-50.159,6.648,-pi/2,17.353)
 for(let j=0;j<24;j++)plant(p,range(-65.593,-63.211),range(6.633,7.74),.604,range(.647,2.745),pick([0x647328,0x4d6122,0x61723e]))
 grove(p,[[-52.804,18.581,8.536,4.041,0x526033],[-53.022,22.12,9.128,3.473,0x4e6825],[-75.912,34.072,9.238,3.687,0x676b2f]])
 for(let i=0;i<40;i++){
  let z=6.928+.514*i
  plant(p,-74.297,z,.749,range(.823,1.204),0x4f5930)
 }
 apronLot(p,-98.581,-76.874,6.212,34.583,0xccb4a2,'washed',.024)
 apronLot(p,-93.923,-78.158,5.539,8.328,0xd2b89d,'washed',.027)
 borderPath(p,-91.339,23.716,-91.287,14.183,.119,0x766052)
 park(p,-79.479,18.085,pi-.037,0x9ba6ab)
 park(p,-86.148,31.612,pi-.049,0x526374,3)
 park(p,-89.042,31.62,-pi+.008,0x4e4c52)
 park(p,-94.975,13.321,pi*.485,0x6f7378)
 const shed=frontage(p,-78.415,25.432,4.911,5.895,2.975,1.149,0x555c65,false,0x806e5e)
 door(shed,-.963,.147,.083,0xe6dfd5)
 privacyPanels(p,-99.268,34.718,.026,22.62,1.856,0xaaa28d)
}

// 145, the brick block on Eden. Roof openings lie just above each
// weatherboard panel. The lower centre notch shelters the double entry.
{
 const size=18.31,d=16.71,col=0xc47159,tan=0xa2968e
 const a=unit(p,-80.43,-13.4,size,d,5.04,0,col,col,[[-.82,.796,2.25]],'redBlock')
 const dormers=[[-6.814,.911,1.194],[-3.301,1.932,1.228],[-.066,.856,1.159],[3.154,1.857,1.193],[6.888,.908,1.127]]
 skirtRoof(a,size,d,5.286,1.901,.637,1.35,tan,[dormers,[[-1.14,.987,1.153],[2.147,.918,1.157]],dormers,[[-4.391,1.106,1.142],[-2.161,.846,1.169]]])
 box(a,-.041,2.726,.52,3.58,.95,1.086,tan,'roof')
 box(a,-.038,2.255,.582,3.587,.086,1.011,0x8d7565)
 box(a,0,1.132,-.618,1.714,2.272,.117,0x633a35)
 door(a,.051,.115,-.521,0x692523,true)
 for(let s of [-1,1]){
  box(a,s*.814,1.155,-.323,.093,2.245,.68,col,'redBlock')
  pane(a,s*.631,1.379,-.484,.183,1.167,1,0x9d907b)
  box(a,s*4.351,1.746,.018,5.131,3.063,.132,0xe6deca,'side')
  for(let [x,w,n] of [[3.127,1.796,2],[6.461,.826,1]])pane(a,s*x,1.495,.141,w,1.201,n)
  let e=group(s*9.167,0,-d*.5,s*pi*.5,a)
  box(e,.467,1.833,.021,4.423,3.158,.098,0xf2e7d5,'side')
  pane(e,-1.182,1.625,.096,.768,.896)
  if(s>0){
   box(e,2.123,1.162,.129,1.018,2.143,.164,0xebebea)
   box(e,2.117,1.159,.224,.899,2.053,.067,0xdddeda)
   for(let x of [1.913,2.328])for(let y of [.679,1.616])box(e,x,y,.258,.346,.768,.021,0xe8e7e4)
   post(e,1.772,1.091,.289,.044,.06,0x8b753a).rotation.x=pi*.5
   box(e,2.959,2.859,.223,.102,1.779,.108,0xdededa)
   for(let y of [1.537,2.363])box(e,1.215,y,.161,.188,.217,.224,0xbebcb6)
   post(e,1.235,2.695,.164,.019,1.204,0x525858)
   gooseneck(e,3.971,2.59,.097)
   for(let k=0;k<3;k++)box(e,1.378,1.479,.118+k*.023,.058,2.743,.097,0x918c80)
   let tank=group(3.744,0,.748,0,e)
   tank.scale.set(.726,.939,.974)
   post(tank,0,1.568,.038,.059,.243,0x827861)
   box(tank,0,1.678,.059,.331,.055,.138,0x745742)
   post(tank,0,.877,0,.597,2.037,0xe0e2df).rotation.z=pi*.5
   for(let x of [-1.012,1.012])part(tank,new T.SphereGeometry(.589,10,6),x,.867,0,.322,1,1,0xe0e2df)
   for(let u of [-.476,.476])box(tank,u,.25,0,.099,.467,.117,iron)
  }else lightFixture(e,3.731,2.793,.061)
 }
 const rear=group(0,0,-d-.048,pi,a)
 for(let s of [-1,1]){
  box(rear,s*4.727,1.746,.018,5.211,3.163,.137,0xd6d3ca,'side')
  for(let [x,w,n] of [[3.301,1.797,2],[6.615,.866,1]])pane(rear,s*x,1.464,.141,w,1.209,n)
  box(rear,s*9.095,1.674,.031,.079,3.308,.081,0x8b6352)
 }
 for(let x of [-5.83,1.55,5.786])post(a,x,6.043,-6.941,.048,.873,0x777773)
 borderPath(p,-80.43,-13.46,-80.443,-4.688,1.221,0xbaa49b)
 grove(p,[[-73.916,-7.418,3.64,1.118,0x739537],[-83.563,-7.925,3.533,.924,0x7b9039],[-88.781,-34.52,6.774,2.81,0x59602a]])
 permitSign(p,-76.382,-5.717)
}

// The two buildings either side of 142 are quite different in depth and
// glazing. Two layers of mullions, sheet infill and staggered lower windows.
{
 const charcoal=0x423d3c,trim=0x939392,h=4.614,d=21.187,w=18.194
 const a=unit(p,-107.91,10.47,w,d,h,0,0x907d70,charcoal,[[-.963,.961,3.059]],'redBlock')
 hip(a,w+.044,d,h+.157,1.11,0x826f67)
 for(let s of [-1,1]){
  let side=group(s*w/2,0,-d/2,s*pi/2,a)
  for(let [x,dw] of [[s*-6.71,.927],[s*-3.088,1.922]])windowStack(a,x,dw,.849,3.902,1.11,1.253,trim,0xded3ae,2)
  for(let x of [-5.676,-1.376,1.096,5.832])windowStack(side,x,.934,.877,3.817,1.142,1.332,trim,0xdbceac,2)
  if(s<0)door(side,-.188,.047,.101,white)
  for(let z of [.016,-d])post(a,s*9.104,2.451,z,.074,4.754,trim)
  box(a,s*.931,1.622,-.754,.19,3.119,1.634,0x6f605d,'redBlock')
 }
 box(a,0,1.687,-1.436,1.941,2.896,.088,0x382b21)
 box(a,0,1.852,-1.367,1.697,2.595,.082,0x353b41,'glass')
 for(let x of [-.808,0,.808])box(a,x,1.767,-1.304,.05,2.662,.051,trim)
 box(a,0,1.638,-1.32,1.728,.078,.059,trim)
 box(a,0,3.077,.598,3.25,.119,1.613,charcoal)
 metalSoffit(a,0,3.029,.943,3.19,0x6e6256,.507)
 box(a,0,.237,.387,2.22,.432,3.231,0x969188,'cement')
 steps(a,0,1.976,.356,2.147,2,.292,null)
 borderPath(p,-107.94,8.085,-107.991,5.67,1.231,0xd2c6bb)
 notice(a,.865,.831,1.815,.387,.592,'NOTICE','#475065','#efeeed')
 for(let j=0;j<14;j++)plant(p,range(-106.357,-102.05),range(9.13,10.136),.414,range(.351,.617),0x3d542b)
 grove(p,[[-112.08,6.801,12.604,5.784,0x556529],[-98.652,31.276,8.486,4.057,0x4c5a32],[-104.839,34.367,12.564,4.415,0x465631],[-121.041,15.388,7.55,2.184,0x788627]])
 for(let [x,z,n,dx,dz] of [[-105.323,6.253,23,.484,0],[-121.064,6.622,18,.405,.013],[-121.203,6.899,33,0,.55]]){
  for(let j=0;j<n;j++)plant(p,x+dx*j+range(-.141,.141),z+dz*j+range(-.081,.081),.696,range(.914,1.224),pick([0x3f5232,0x364724,0x3a4b25]))
 }
 const bw=18.112,bd=9.922,bh=4.741,clay=0xb66455
 const b=unit(p,-106.871,-26.89,bw,bd,bh,0,clay,0xd2c9b9,[],'redBlock')
 const endWall=group(-bw/2,0,-bd/2,-pi/2,b)
 gable(endWall,bd,bw,bh+.044,2.718,clay,0x9b9da1)
 for(let m of endWall.children)if(m.userData.m==='side')m.userData.m='redBlock'
 box(endWall,.664,3.443,.074,1.156,6.602,.169,0xe9e4d6,'side')
 pane(endWall,.672,3.687,.146,.941,1.29,1,0xecece2)
 pane(endWall,.672,.816,.146,.971,1.016,1,0xecece2)
 gooseneck(endWall,.892,5.145,.174)
 post(endWall,-.47,2.178,.121,.043,4.138,0x919292)
 box(endWall,-.461,1.491,.125,.216,.306,.207,0x757872)
 chimneypot(b,-4.662,7.84,-6.843,.526,1.321)
 
 let back=group(0,0,-bd-.085,pi,b)
 for(let u of [-6.988,-3.976,-.882,2.336,5.806])windowStack(back,u,.967,.839,3.862,1.049,1.398,0xcac8c1,0xe8e3d3)
 for(let t of [-bw/2,bw/2])post(b,t,2.396,.052,.07,4.786,0xd3cfc5)
 for(let x of [-4.27,-1.127,1.859,4.84,7.802])windowStack(b,x,.923,.871,4.05,.979,1.147,0xc7c5bb,0xf1eee7)
 // Projecting canopy and recessed entry at the corner facing Summer.
 let v=group(-7.968,0,1.957,0,b)
 const fill=group(-.156,0,.221,0,v)
 box(fill,0,1.477,-.189,3.015,2.925,.479,0xf0eddf)
 box(fill,.07,1.423,.075,2.705,2.576,.121,0x293538,'glass')
 for(let u of [-1.221,.002,1.383])box(fill,u,1.499,.15,.096,2.8,.118,white)
 for(let y of [.19,1.39,2.696])box(fill,.077,y,.18,2.691,.081,.079,white)
 box(fill,.089,.103,.282,2.979,.139,1.11,0xc4bbb2,'cement')
 for(let u of [-1.436,1.413]){
  post(fill,u,1.614,.287,.058,3.325,0xe9e8dc)
  box(fill,u,4.04,-1.506,.101,.144,4.832,white).rotation.x=.392
 }
 box(fill,.432,4.177,-1.521,4.466,.128,5.092,0xa5a4a3,'roof').rotation.x=.412
 box(fill,.432,3.158,.762,4.507,.149,.195,white)
 // The glass entrance stops short of the end wall and sits under open eaves.
 box(fill,-1.487,1.436,-.21,.186,2.813,.451,clay,'redBlock')
 box(fill,0,.108,-.397,3.443,.193,2.331,0xc2b8ae,'cement')
 for(let j of [-1,1]){
  post(fill,1.771,1.514,j*.656,.045,3.025,iron)
  beam(fill,[1.781,.996,j*.636],[1.781,.996,j*1.931],.024,iron)
 }
 box(fill,-1.436,3.699,-1.379,.081,.109,4.743,white).rotation.x=.41
 for(let [x,w] of [[-3.764,2.389],[-1.169,2.094],[3.097,3.79]]){
  for(let k=0;k<w/.479;k++)plant(endWall,x-w*.5+.241+k*.478,.787,.74,1.271+range(-.073,.063),pick([0x434d24,0x424c23,0x526130]))
 }
 // Stalls end just in front of the brick flower border and the shelter.
 apronLot(p,-125.538,-94.411,-26.95,-4.237,0xc0b099,'washed',.025)
 apronLot(p,-125.643,-117.232,-38.332,-17.725,0xb9ac99,'washed',.026)
 apronLot(p,-97.943,-90.679,-38.746,-17.725,0x97867a,'lot',.027)
 borderPath(p,-114.836,-24.14,-114.943,-16.104,1.081,0xcfbdb0)
 for(let i=0;i<9;i++){
  let x=-119.273+2.691*i
  patch(p,x,-7.771,.091,5.593,0xdab668,'plain',.036)
  if(i<8)patch(p,x,-18.698,.081,4.17,0xdab668,'plain',.037)
 }
 ribbon(p,-119.231,-39.361,-119.232,-25.36,.097,0xddb366,'plain',.036)
 for(let j=0;j<5;j++){
  let z=-37.014+j*2.829
  patch(p,-122.527,z,6.667,.088,0xd8b36e,'plain',.036)
 }
 patch(p,-122.746,-36.23,3.274,1.717,0xafa190,'washed',.033)
 for(let i=0;i<6;i++)patch(p,-112.58+2.787*i,-24.449,.088,5.22,0xe0dcba,'plain',.043)
 park(p,-106.923,-7.931,.037,0x24282c,3)
 park(p,-116.666,3.023,-pi*.488,0xc8c8c8,0)
 hydrant(p,-119.548,-6.454)
 for(let [x,z] of [[-120.233,-6.312],[-118.814,-6.36],[-119.542,-7.212]]){
  bollard(p,x,z,0xa92c23,1.337)
  post(p,x,1.111,z,.083,.443,0x25664b)
 }
 for(let s of [-1,1]){
  box(p,-123.613,.937,-5.919+.289*s,1.278,.071,.718,0x414548,'roof').rotation.x=.371*s
  for(let x of [-124.147,-123.076])post(p,x,.497,-5.934+.349*s,.045,.994,0x777771)
 }
 for(let j=0;j<4;j++)box(p,-123.604,.164+j*.148,-5.904,1.155,.126,.809,0x7b7664,'wood')
}
