// Street View source: Upper Hill • blue with fretwork (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=s2Q7SlNTQbQNghN9-JAvdg&heading=65&pitch=0&fov=100
// Blue Victorian, offset two-storey three-sided bay and the little
// bracketed wood screen at the peak. A tree obscures the first approach.
{
 const cobalt=0x38618b,cream=0xf2ecd9,roofCol=0x4b4f55
 const q=frontage(p,-207.431,14.862,6.881,12.965,5.428,3.775,cobalt,false,roofCol,.392)
 pane(q,-1.656,5.166,.062,.872,1.519)
 pane(q,-.019,7.393,.063,.651,.856)
 for(let s of [-1,1])drain(q,s*3.419,5.439)
 let v=[[-.223,0],[.742,1.134],[1.986,1.134],[2.93,0]]
 for(let i=1;i<4;i++){
  let [x,z]=v[i-1],[u,t]=v[i],length=Math.hypot(x-u,z-t)
  let side=group((x+u)*.5,0,(z+t)*.5,Math.atan2(z-t,u-x),q)
  box(side,0,3.049,0,length,5.782,.191,cobalt,'side')
  box(side,0,.152,0,length,.304,.135,0x887968,'cement')
  for(let h of [2.138,5.056])pane(side,0,h,.122,i===2?.802:.688,1.509)
  for(let s of [-1,1])box(side,s*length*.5,3.168,.128,.156,5.845,.141,cream)
  for(let h of [.996,3.211,6.022])box(side,0,h,.124,length+.14,.124,.232,cream)
 }
 const crown=group(1.319,0,1.424,0,q)
 gable(crown,2.891,3.622,6.166,1.706,cobalt,roofCol)
 for(let i=-6;i<=6;i++){
  let l=1.279-Math.abs(i*.202)
  box(crown,i*.176,6.335+.498*l,.111,.058,l,.087,cream)
  post(crown,i*.176,6.298,.112,.06,.072,cream)
 }
 box(crown,0,6.372,.133,2.461,.126,.124,cream)
 for(let s of [-1,1])beam(crown,[s*1.297,6.265,.166],[0,7.727,.166],.076,cream)
 box(q,-.459,.271,.884,5.832,.191,1.785,0x73655c,'wood')
 box(q,-.465,3.029,.94,6.197,.211,1.966,cream)
 box(q,-.465,3.261,.976,6.308,.227,2.126,roofCol,'roof').rotation.x=.146
 entryGlass(q,-1.191,.379,.066,0x201e23,0x413e3b)
 pane(q,-2.466,2.054,.057,.757,1.234)
 box(q,-1.19,2.662,.067,1.183,.217,.098,0x24252a)
 lightFixture(q,-.435,2.354,.181)
 box(q,-.417,1.582,.178,.398,.147,.152,0x302b2e)
 box(q,-3.288,1.627,1.688,.121,2.688,.126,cream)
 for(let s of [-1,1])beam(q,[-3.288,2.469,1.705],[-3.288+s*.315,2.943,1.71],.05,cream)
 apartmentRail(q,-2.608,.384,1.567,1.282,0,cream)
 steps(q,-.976,1.737,.379,1.811,2,.285,null,0x80695a)
 planter(q,.09,1.517,.529,.532,0x95765c)
 container(q,-.429,.475,0x2e4862)
 const flank=group(3.441,0,-6.522,pi*.5,q)
 for(let [u,y] of [[-4.571,2.226],[-4.543,5.151],[-.894,2.271],[2.334,5.172]])pane(flank,u,y,.043,.767,1.461)
 chimneypot(q,3.562,8.238,-4.871,.526,8.206)
 let back=group(4.375,0,-9.886,pi*.5,q)
 walls(back,3.763,2.041,5.579,cobalt,.509)
 gable(back,3.799,3.725,5.639,2.221,cobalt,0x544b45)
 for(let y of [2.094,5.041])pane(back,0,y,.032,.943,1.631)
 gardenPickets(p,-211.413,23.008,-217.822,23.136,1.744,0x736552,.136)
 shade(q,0,1.179,9.599,4.448)
 apronLot(p,-208.441,-205.225,10.298,13.758,0xbeada1,'lot')
 for(let [x,z,h,w,c,n,g] of [[-203.251,11.422,14.795,5.245,0x375126,31,1.179],[-215.565,13.679,18.62,5.644,0x587625,27,1.491],[-220.388,12.197,17.173,5.166,0x465424,31,1.539]]){
  onSite(p,x,z,(u,s)=>tree(u,s,h,w,c,n,g,.561))
  for(let j=0;j<6;j++)plant(p,x+range(-.697,.742),z+range(-.676,.643),range(.589,1.032),range(.248,1.184),0x45652c)
 }
 plant(p,-202.993,12.019,2.162,2.422,0x32531f)
 plant(p,-202.814,12.063,2.235,4.19,0x3f631e)
 gardenFringe(p,[-211.257,12.473],[-219.584,12.174],.944,.499,744,[0x354321,0x53712d,0x57632a])
 for(let j=0;j<78;j++){
  let u=range(-219.922,-210.521),z=range(11.341,19.17)
  patch(p,u,z,range(.041,.138),range(.049,.103),pick([0x8a5625,0xb47338,0x888026]),'plain',.022).rotateZ(range(.158,2.727))
 }
}
