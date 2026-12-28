// Street View source: Green gable on Orlebar (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=hEqQ1pNihU5BsI3VmWJkhg&heading=287&pitch=13&fov=100
// Narrow green gable with the single upper light. West balcony
// and diagonal lattice are visible above the little paved spur.
// Depth beyond the balcony is occluded by the tree and the gambrel.
{
 const save=seed
 seed=130987
 const q=group(-377.271,0,595.323,-.039),w=4.779,d=10.699,h=6.876
 const spruce=0x507066,woodwork=0x847564,trim=0xf2f1e6
 house(q,w,d,h,1.058,spruce,false,0x686767,.391)
 for(let s of [-1,1])box(q,s*(w/2-.092),3.624,.067,.217,6.574,.109,trim)
 box(q,0,.455,.067,w,.107,.087,trim)
 pane(q,.02,5.111,.087,.779,1.25)
 box(q,.022,7.293,.09,.246,.253,.051,trim)
 for(let j=-2;j<=2;j++)box(q,.022,7.296+.035*j,.124,.199,.017,.036,0x888780)
 pane(q,-.524,2.014,.093,.943,1.047)
 for(let i of [-1,1])box(q,-.524+i*.16,2.014,.229,.029,1.015,.032,trim)
 entryGlass(q,.921,.641,.111,trim,0x656768)
 box(q,.921,2.881,.146,1.343,.161,.234,trim)
 steps(q,.941,.19,.636,1.356,3,.273,null,0x736459)
 beam(q,[.939,3.545,.101],[.939,3.269,.395],.03,trim)
 post(q,.939,3.238,.394,.127,.058,trim)
 apronLot(q,-2.137,2.438,.124,1.269,0xb4aa98,'cement',.057)
 box(q,-1.649,1.212,.23,.769,1.657,.061,0xa37657,'wood')
 for(const x of [-1.593,-.883]){
  container(q,x,.719)
  recordParcel(q,x,.719,.609,.63,false,1)
 }
 const side=group(-w/2,0,0,-pi/2,q)
 drain(side,-.16,6.915)
 powerMeter(side,-.735,1.492,5.667)
 heatPump(side,-4.567,.929)
 pane(side,-4.618,2.142,.062,.723,1.071)
 entryGlass(side,-5.861,3.736,.069)
 pane(side,-8.03,4.873,.068,.828,1.352)
 const b=group(-6.692,0,.084,0,side)
 box(b,0,3.711,.84,2.502,.182,1.784,woodwork,'wood')
 for(let x of [-1.143,1.143]){
  box(b,x,2.371,1.584,.141,4.724,.141,woodwork,'wood')
  box(b,x,4.763,.832,.135,.108,1.699,woodwork,'wood')
  for(let i=0;i<11;i++)box(b,x,4.267,.126+i*.131,.041,1.008,.048,woodwork,'wood')
  recordParcel(b,x,1.584,.135,.143,false,1)
 }
 box(b,0,4.765,1.614,2.372,.101,.144,woodwork,'wood')
 for(let j=0;j<16;j++)box(b,-1.004+j*.134,4.261,1.597,.043,.987,.051,woodwork,'wood')
 for(let y of [.15,1.293])box(b,0,y,1.583,2.371,.112,.129,woodwork,'wood')
 for(let s of [-1,1])for(let j=-8;j<=8;j++){
  const l=j*.191,a=Math.max(-1.118,l-.526),u=Math.min(1.118,l+.526)
  if(u>a)beam(b,[a,.724+s*(a-l),1.59],[u,.724+s*(u-l),1.59],.022,woodwork)
 }
 for(let y of [.153,1.291])box(b,1.141,y,.807,.091,.094,1.566,woodwork,'wood')
 for(const s of [-1,1])for(let j=-6;j<=6;j++){
  const c=.794+j*.189,a=Math.max(.043,c-.51),u=Math.min(1.553,c+.51)
  if(u>a)beam(b,[1.142,.723+s*(a-c),a],[1.142,.723+s*(u-c),u],.021,woodwork)
 }
 recordParcel(b,0,1.586,2.304,.068,false)
 container(b,-1.612,1.945,0x375339)
 for(let x of [-1.568,-2.318,-3.038])plant(side,x,.622,.82,range(2.31,3.046),0x4c652e)
 for(let j=0;j<6;j++)box(q,.921,.064+j*.092,.958-j*.119,1.251,.097,.134,0x74665b,'wood')
 serviceLine(side,[-.781,5.091,.161],[-3.699,5.692,.086],.364)
 serviceLine(root,[-389.831,6.785,597.785],[-379.653,5.292,594.385],.307)
 seed=save
}
