// Street View source: Stair over the grass (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=ab5YCdIfTj5fdgIRdaAy9Q&heading=116&pitch=2&fov=25.58
// Stair elevation, viewed through the gap behind the copper car.
// The rear openings and entry are only clear in one panorama.
// A small boxed window AC interrupts the bottom of the near sash.
{
 cornerSash(stairs,1.787,4.554,1.236,1.22,0x263139,0x353f46)
 cornerSash(stairs,1.777,1.759,1.239,1.247,0x846d50,0x28363a)
 cornerSash(stairs,11.351,4.534,1.359,1.267,0x273135,0x313a40)
 cornerSash(stairs,10.781,1.775,1.246,1.264,0x1a2527,0x121b20)
 const air=group(1.903,2.117,.32,0,stairs)
 box(air,0,0,0,.575,.372,.426,0xccceca)
 box(air,.024,.005,.222,.503,.307,.033,0x636560)
 box(air,0,-.183,-.035,.663,.03,.456,zinc)
 for(let s of [-1,1]){
  box(air,s*.29,0,.027,.018,.262,.289,iron)
  for(let k=-6;k<=6;k++)box(air,.302*s,k*.02,.018,.012,.01,.276,aluminium)
  box(air,s*.227,-.215,-.017,.045,.05,.312,slate)
 }
 for(let i=-8;i<=8;i++)box(air,.028+i*.028,.006,.24,.011,.308,.011,i%2?zinc:slate)
 box(air,-.146,.046,.249,.054,.089,.023,trim)
 const door=group(7.527,4.724,.042,0,stairs)
 box(door,0,0,0,1.041,2.123,.089,aluminium)
 box(door,0,0,.056,.933,2.022,.043,iron)
 box(door,0,0,.081,.872,1.995,.031,pearl)
 for(let s of [-1,1])box(door,s*.479,0,.085,.066,2.082,.083,white)
 box(door,.008,1.029,.087,1.038,.071,.113,white)
 box(door,-.293,.201,.113,.156,1.429,.041,0x84919c,'glass')
 post(door,.36,-.037,.164,.033,.098,brass).rotation.x=pi*.5
 box(door,-.499,1.019,.13,.087,.214,.134,iron)
 post(door,-.499,1.043,.248,.057,.112,0xe0d0ad,'glass')
 part(door,new T.CylinderGeometry(.034,.099,.064,9),-.499,1.126,.238,1,1,1,coal)
 box(stairs,4.571,3.629,.064,.093,.147,.093,white)
 // Small rooftop panel with a bent arm above the door.
 post(stairs,4.318,6.49,-.216,.042,.615,iron)
 beam(stairs,[7.753,6.174,.327],[7.971,6.354,.328],.021,slate)
 post(stairs,7.971,6.686,.331,.019,.702,iron)
 box(stairs,7.971,7.114,.345,.348,.239,.061,0x767873).rotation.y=-.99
}
