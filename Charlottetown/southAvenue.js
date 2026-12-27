// Street View source: Gerald Street corner (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=Fjhc4yqUyps1P7ciztTHwg&heading=103&pitch=4&fov=93.01
// There is a gentle change of heading past Pond. The change also appears
// in the camera track. Hold both sidewalks in the same rotated frame.
{
 const a=group(-137,0,.009,.0171,p)
 roadRun(a,-114.39,.16,-5.387,8.342,0xdedbd6,[false,false],.0304)
 apronLot(a,-114.39,.24,-5.361,-2.974,0xb9b7b3,'road',.0337)
 apronLot(a,-114.39,.24,6.996,8.393,0xd6d1c9,'lot',.0331)
 for(let i=0;i<57;i++){
  const x=-1-2*i
  for(let k of [-1,1]){
   if(k===1&&(x>-12&&x<-4||x<-53&&x>-63||x<-80&&x>-89))continue
   if(k===-1&&(x>-4||x<-61&&x>-73||x<-85&&x>-96))continue
   box(a,x,.081,k>0?8.286:-5.35,1.992,.197,.187,0xc4b09b,'cement')
  }
 }
 drivewayPath(a,-114.356,0,9.572,1.497,[[-12.447,-5.969],[-88,-82]],[[-62.188,-54.203]],.111)
 drivewayPath(a,-114.35,-2.742,-6.615,1.575,[[-96.353,-84.477]],[[-73.117,-62.15]],.117)
 for(let [x,v] of [[-87.713,-81.427],[-12.666,-5.953]])apronLot(a,x,v,8.102,12.691,0xc9b9a9,'washed',.025)
 for(let [x,v] of [[-73.264,-61.736],[-96.896,-84.306]])apronLot(a,x,v,-12.461,-5.204,0xc9bead,'washed',.026)
 for(let x=-3.481;x>-113;x-=8.063){
  if(x>-6||x<-53&&x>-72)continue
  for(let z of [-1.931,4.539])patch(a,x,z,4.319,.136,creamLine,'plain',.052)
 }
 for(let [s,t] of [[-113.859,-65.048],[-61.304,-.018]])ribbon(a,s,1.344,t,1.344,.145,0xe2ad52,'plain',.047)
 for(let [x,z] of [[-1,-2.479],[-21.665,7.707],[-54.238,7.799],[-57.744,-.704],[-69.827,-2.022]])grate(a,x,z)
 crosswalk(p,-125.771,-5.839,8.538,11,false)
 crosswalk(a,-63.113,-5.273,8.079,10,false)
 function beacon(q,x,z,solar=false){
  let arm=group(x,0,z,-pi/2,q)
  post(arm,0,1.644,0,.046,3.351,0x6b6f6b)
  box(arm,0,2.782,0,.768,.968,.059,0x434341)
  for(let j of [1,-1])sign(arm,0,2.782,.038*j,.702,.897,'#e8e4da',(g,t)=>{
   g.fillStyle='#252525';g.beginPath();g.arc(.357,.184,.077,0,tau);g.fill()
   g.lineCap='round';g.strokeStyle=g.fillStyle
   for(let v of [[[.189,.68],[.326,.481],[.352,.287]],[[.511,.68],[.436,.471],[.293,.464]],[[.151,.46],[.346,.273],[.579,.458]]]){
    g.lineWidth=.08;g.beginPath();g.moveTo(...v[0]);g.lineTo(...v[1]);g.lineTo(...v[2]);g.stroke()
   }
   g.fillRect(.042,.782,.619,.054)
  },j===1?0:pi)
  if(solar){
   box(arm,0,3.416,0,.729,.226,.186,0xeda136)
   for(let k of [-1,1])for(let v of [-.25,.25])box(arm,v,3.413,.097*k,.178,.132,.042,0x614529)
   post(arm,0,3.741,0,.039,.546,0x595c59)
   box(arm,0,4.015,0,.791,.06,.681,0xf0ac52).rotation.x=-.617
   box(arm,0,4.043,-.023,.722,.067,.584,0x363b43).rotation.x=-.617
  }
 }
 beacon(p,-129.105,9.489,true)
 beacon(p,-123.23,-6.682,true)
 beacon(a,-63.719,8.879)
 beacon(a,-60.433,-5.708)
 // Suspended, two-sided crossing box on a messenger wire.
 let cross=group(-63.039,6.746,1.623,pi/2,a)
 box(cross,0,0,0,3.89,.846,.43,0x837a62)
 for(let dir of [1,-1]){
  sign(cross,0,0,.222*dir,3.717,.701,'#cf5327',(g,t)=>{
   t('CROSS',.888,.362,.378,1.455,'#302d2b')
   t('X',1.89,.387,.679,.719,'#302d2b')
   t('WALK',2.884,.364,.398,1.471,'#302d2b')
  },dir===1?0:pi)
  for(let x of [-1.64,1.641])box(cross,x,-.432,.116*dir,.376,.041,.111,0xd78326)
 }
 for(let k of [-1,1])beam(cross,[k*1.649,.428,0],[k*1.717,.717,0],.019,iron)
 powerRun(p,[[-200.61,-5.189,11.357,null],[-199.49,11.533,11.521,null]],[7.393,9.521],.527)
 serviceLine(p,[-200.61,7.974,-5.189],[-199.49,8.026,11.533],.612,.022)
 beam(p,[-189.712,.064,15.472],[-189.418,8.914,14.843],.167,0x8a765f)
 for(let [x,z] of [[-190.763,12.088],[-198.711,9.528]]){
  serviceLine(p,[x,.046,z],x>-195?[-189.56,8.699,14.649]:[-199.49,8.661,11.533],.036,.021)
  beam(p,[x,.139,z],x>-195?[-190.289,3.186,12.991]:[-199.018,3.675,10.32],.044,0xd8ac51)
 }
 permitSign(p,-157.946,11.86,pi)
}
