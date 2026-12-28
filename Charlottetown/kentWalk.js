// Street View source: Holland College pedestrian mall (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=lhKy8q9p0mlKd9aFH4RgQQ&heading=94&pitch=5&fov=74.91
{
 const p=euston,save=seed
 seed=308954
 for(let j=0;j<21;j++)for(let i=0;i<5;i++)patch(p,304.85+i*1.48,263.84+j*1.52,1.469,1.507,0xd1c3ae,'cement',.089)
 // Carry the walk up to the plinths and along the base of the
 // brick wall. Keep the patch of grass by the service cabinet.
 for(let j=0;j<6;j++)for(let i=0;i<2;i++)patch(p,312.179+i*1.532,271.439+j*1.527,1.518,1.516,0xbba995,'cement',.082)
 for(let j=0;j<10;j++)for(let i=0;i<22;i++){
  const x=312.184+i*1.408,z=283.762+j*1.51+.029*(x-312.184)
  if(j>1&&j<8&&i<6)continue
  patch(p,x,z,1.402,1.504,j<8?0xbba995:0xc8b8a4,'cement',.091)
 }
 for(let j=0;j<2;j++)for(let i=0;i<3;i++)patch(p,312.179+i*1.532,280.602+j*1.528,1.518,1.516,0xbba995,'cement',.082)
 for(let j=0;j<3;j++)for(let i=0;i<5;i++)patch(p,304.85+i*1.48,295.76+j*1.52,1.469,1.507,0xd1c3ae,'cement',.094)
 walkLot(p,304.1,342.773,282.871,299.721)
 walkLot(p,290.871,306.372,278.938,281.719)
 onSite(p,314.067,261.107,(u,s)=>tree(u,s,7.42,2.399,0x566328,23,.79))
 // The rail follows the slope, turns along the narrow landing and
 // then bends back across it to the top of the blockwork.
 const stair=group(315.519,0,266.858,1.177,p)
 const grey=0x94928c
 for(let i=0;i<10;i++){
  const x=.595+i*.461,h=.231+i*.139
  box(stair,x,h/2,.657,.465,h,1.526,0xd6c6ac,'cement')
  box(stair,x-.211,h-.032,.657,.067,.064,1.545,0xc4b499,'cement')
 }
 box(stair,5.793,.741,.657,1.657,1.482,1.526,0xcaba9e,'cement')
 for(let x of [.594,2.814,4.989,6.521]){
  const y=.205+Math.min(x,4.989)*.258
  beam(stair,[x,y-.16,0],[x,y+.909,0],.022,grey)
  post(stair,x,y-.008,0,.047,.064,iron)
 }
 for(let h of [.503,.903]){
  const at=(x,z=0)=>[x,.205+Math.min(x,4.989)*.258+h,z]
  beam(stair,at(0),at(4.989),.024,grey)
  beam(stair,at(4.989),at(6.521),.024,grey)
  beam(stair,at(6.521),at(6.521,1.197),.024,grey)
 }
 beam(stair,[0,.708,0],[0,1.108,0],.024,grey)
 post(stair,6.521,1.923,1.197,.025,.954,grey)
 for(let i=0;i<2;i++){
  const x=5.95+i*.921
  for(let j=0;j<3;j++)box(stair,x,.433+j*.57,1.167,.906,.565,.624,0x97806e,'cement')
  box(stair,x,1.911,1.167,.902,.208,.765,i%2?0xb9a88e:0xb09d80,'cement')
 }
 seed=save
}
