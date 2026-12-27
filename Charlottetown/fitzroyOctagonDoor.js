// Street View source: Hanging globe at 246 (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=ab5YCdIfTj5fdgIRdaAy9Q&heading=144&pitch=-3&fov=26.22
// The entrance at 246 sits on a dark mat and one broken-edged tread.
// Only the upper part of the white door is glazed. The number is on
// the siding over the metal box, opposite a hanging wire globe.
{
 const door=group(-.018,0,.031,0,q)
 box(door,0,1.881,.024,1.025,2.15,.093,zinc)
 box(door,0,1.872,.069,.902,2.034,.051,shadow)
 box(door,0,1.824,.104,.826,1.99,.059,0xf6f8f7)
 for(let s of [-1,1]){
  box(door,s*.463,1.874,.083,.093,2.116,.169,white)
  box(door,s*.417,1.839,.149,.034,2.026,.062,frost)
  box(door,s*.425,1.86,.171,.011,2.036,.018,zinc)
  const panel=group(s*.181,1.36,.143,0,door)
  box(panel,0,0,0,.229,.543,.022,lead)
  box(panel,0,0,.012,.217,.517,.021,frost)
  box(panel,0,.005,.024,.183,.469,.018,0xe4e9ea)
  box(panel,0,.245,.034,.212,.013,.018,white)
  for(let j of [-1,1])box(panel,j*.091,0,.033,.008,.474,.011,zinc)
 }
 box(door,0,2.884,.127,1.009,.114,.096,white)
 box(door,0,2.945,.119,1.048,.043,.191,frost)
 box(door,0,2.842,.167,.928,.036,.039,lead)
 box(door,0,.805,.12,.985,.059,.25,zinc)
 box(door,0,.857,.14,.901,.032,.12,white)
 const pane=group(0,2.258,.137,0,door)
 box(pane,0,0,.012,.571,.932,.033,frost)
 box(pane,0,0,.032,.533,.887,.019,glass,'glass')
 for(let k=0;k<19;k++){
  const tone=[0x52606a,0x434d5a,0x36424f,0x526070,0x67727a][(k*7+Math.floor(k*.57))%5]
  box(pane,(k-9)*.027,0,.046,.028,.882,.011,tone,'glass')
 }
 for(let s of [-1,1]){
  box(pane,s*.089,0,.068,.017,.887,.024,frost)
  box(pane,0,s*.148,.068,.536,.016,.023,frost)
  box(pane,s*.279,0,.061,.026,.967,.036,white)
  box(pane,0,s*.461,.061,.557,.029,.036,white)
 }
 for(let [d,r,t,col] of [[.152,.047,.036,steel],[.185,.033,.051,ash],[.217,.035,.043,lead]]){
  post(door,.364,1.691,d,r,t,col,'sheet').rotation.x=pi*.5
 }
 const plate=group(-.738,2.318,.044,0,q)
 sign(plate,0,0,.027,.315,.134,'rgba(0,0,0,0)',(g,t)=>{
  for(let i=0;i<3;i++){
   t('246'[i],.056+i*.101,.076,.133,.089,'#484641','bold')
   t('246'[i],.053+i*.101,.065,.133,.089,'#8b8366','bold')
  }
 })
 box(plate,0,-.349,.112,.391,.185,.149,steel,'sheet')
 box(plate,0,-.369,.178,.379,.112,.032,0xaab2b1,'sheet')
 box(plate,0,-.263,.112,.417,.079,.216,zinc,'sheet').rotation.x=-.149
 box(plate,0,-.284,.221,.418,.027,.017,frost)
 box(plate,0,-.299,.199,.372,.023,.018,shadow)
 const globe=group(.895,2.468,.442,0,q)
 box(globe,0,.241,-.378,.037,.173,.045,ash)
 beam(globe,[0,.287,-.362],[0,.288,.009],.012,dark)
 beam(globe,[0,.171,-.357],[0,.284,-.178],.009,ash)
 post(globe,0,.231,.003,.007,.119,ash)
 post(globe,0,.154,.003,.051,.017,steel)
 // Twisted steel ribs taper to a pair of smaller collars.
 const rib=(a,t,r)=>[Math.cos(a)*r,t,Math.sin(a)*r]
 for(let i=0;i<15;i++){
  const uv=j=>{
   const t=j/9
   return rib(tau*i/15+t*.885,.155-.302*t,.061+.079*Math.sin(pi*t)**.793)
  }
  for(let j=0;j<9;j++)beam(globe,uv(j),uv(j+1),.0055,i%3?ash:steel)
 }
 for(let j=0;j<7;j++){
  const y=.147-j*.0489
  const ring=i=>rib(i*tau/15,y,.064+.076*Math.sin(pi*j/6)**.831)
  for(let i=0;i<15;i++)beam(globe,ring(i),ring(i+1),.0048,ash)
 }
 post(globe,0,-.154,.002,.073,.019,shadow)
 const landing=group(.002,.617,.338,0,q)
 box(landing,0,-.079,.116,1.058,.162,.763,0x827b70,'cement')
 box(landing,0,-.017,.127,1.068,.077,.784,0x9c9489,'cement')
 box(landing,.008,.033,.229,.922,.019,.354,0x2b2928)
 box(landing,-.012,.095,-.107,.969,.142,.409,lead)
 box(landing,0,.167,-.109,.998,.047,.412,frost)
 for(let j=0;j<21;j++){
  const d=j*.047
  box(landing,d-.469,.047,.229,.017,.008,.321,0x383636)
  box(landing,d-.469,range(-.095,-.009),.521,range(.014,.073),.013,.015,
   pick([0x61615a,0x625d55,0xaaa090]),'cement')
 }
}
