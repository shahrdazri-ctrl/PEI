// Street View source: Euston corner shop (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=PR3rMjU8m2hq_ja104io5g&heading=335&pitch=7&fov=100
// The changing angle of the two streets leaves a wedge behind 211 Euston.
// This storefront shares a roof with the north-facing siding and side entrance.
{
 const q=group(0,0,-6.559,0,euston)
 const tint=0xdcdedd,trim=0xe8e5dc,slate=0x4c4d50,flashing=0x988b7f
 const frontRidge=[13.539,10.334,.267],rearRidge=[13.539,10.334,-5.647]
 box(q,17.288,.228,-2.073,11.737,.456,4.136,0x908073,'cement')
 box(q,17.291,4.096,-2.107,11.742,7.345,4.169,tint,'side')
 box(q,16.348,4.023,-5.258,7.016,7.358,3.876,tint,'side')
 box(q,10.73,5.987,-.727,1.372,3.509,1.405,tint,'side')
 box(q,10.724,7.119,-.758,1.369,.199,1.405,tint,'side')
 // Splayed glass door in the southwest corner with an underside downlight.
 const chamfer=group(10.728,0,-.701,-.813,q)
 box(chamfer,0,2.129,-.132,1.976,4.198,.217,tint,'side')
 box(chamfer,0,1.653,.029,1.496,2.972,.155,trim)
 box(chamfer,0,1.631,.119,1.256,2.735,.088,0x4d5150)
 for(let [y,h] of [[2.298,1.164],[.96,1.084]])box(chamfer,0,y,.169,1.142,h,.05,0x616962,'glass')
 box(chamfer,0,1.618,.228,1.264,.081,.067,trim)
  decal(chamfer,.373,1.817,.224,.265,.139,'OPEN','#e5e3da','#392b26')
 box(chamfer,.458,1.466,.261,.037,.334,.054,0x95908a)
 box(chamfer,0,.109,.186,1.632,.213,.572,0xbcb6aa,'cement')
 post(chamfer,0,4.149,.342,.164,.086,0xf2e9ca)
 luminaire(chamfer,0,4.099,.339)
 decal(q,11.694,2.964,.027,.377,.208,'211','#d6dad8','#323333')
 for(let x of [11.399,12.329,14.847,17.401,20.067,22.971]){
  box(q,x,2.384,.027,.124,3.766,.115,trim)
 }
 const marks=[12.366,14.791,17.375,20.036,22.835]
 for(let j=0;j<4;j++){
  let a=marks[j],b=marks[j+1],d=b-a
  let plate=group((a+b)*.5,0,.029,0,q)
  box(plate,0,2.318,0,d-.022,3.512,.104,trim)
  for(let i of [-1,1]){
   let x=d*.25*i
   const color=j===3?0xc0c5ba:0x444d4f
   box(plate,x,2.314,.046,d*.5-.063,3.396,.048,color,'glass')
   box(plate,x*2,2.314,.117,.056,3.404,.037,trim)
   box(plate,0,2.314,.127,.047,3.411,.039,trim)
   if(j===3&&i===1)box(plate,x,2.315,.084,d*.49,3.427,.044,0xe7e4dd)
   else{
    box(plate,x,1.297,.079,d*.5-.058,1.373,.031,j===3?0xacaea7:0x9eaba8,'glass')
    if(j<3){
     // Frosted film below a narrow display band, pen strokes in the upper glass.
     sign(plate,x,2.501,.098,d*.5-.073,.962,'rgba(0,0,0,0)',g=>{
      let w=d*.5-.073
      g.fillStyle=['#848e7e','#94a099','#838e85'][j]
      let Y=.21+.055*Math.cos(j+i)
      g.fillRect(0,Y,w,1-Y)
      for(let t=0;t<4;t++){
       let a=(t+.53)*w/4,b=.512+.085*Math.sin(a*27+j*4)
       g.beginPath();g.arc(a,b,.092,0,tau)
       g.lineWidth=.014;g.strokeStyle=['#67656c','#949665','#5b7577','#85776c'][t];g.stroke()
       g.fillStyle='#515652'
       g.fillRect(a-.026,b-.02,.009,.011)
       g.fillRect(a+.015,b-.023,.009,.011)
      }
     })
    }
    box(plate,x,3.421,.108,d*.5-.014,.038,.05,trim)
    if(j<3)box(plate,x*.388,3.183,.091,.124,.023,.013,0xd4c6a9)
   }
  }
  box(plate,0,.497,.046,d+.108,.141,.132,trim)
  box(plate,0,4.087,.103,d+.137,.061,.108,0xc7bfb1)
 }
 box(q,15.488,4.627,.095,2.476,.684,.086,trim)
 sign(q,15.488,4.627,.15,2.476,.684,'#e9e5dd',(g,txt)=>{
  const orange='#d97653'
  g.fillStyle=orange
  for(let j of [0,1]){
   g.save()
   if(j){g.translate(2.476,.684);g.rotate(pi)}
   g.beginPath();g.moveTo(0,.483)
   g.bezierCurveTo(.211,.767,1.252,.523,1.429,.684)
   g.lineTo(0,.684);g.closePath();g.fill();g.restore()
  }
  g.lineWidth=.017;g.strokeStyle=orange;g.beginPath();g.arc(.312,.344,.179,.73,5.617);g.stroke()
  g.beginPath()
  for(let [j,[x,y]] of [[.231,.222],[.321,.284],[.414,.218],[.379,.319],[.326,.373],[.291,.311]].entries())g[j?'lineTo':'moveTo'](x,y)
  g.closePath();g.fill()
  g.beginPath();g.ellipse(.326,.413,.084,.046,-.462,0,tau);g.fill()
  txt("Nimble Fox Kid’s Castle",1.484,.346,.146,1.887,orange)
 })
 const loop=part(q,new T.TorusGeometry(.141,.015,5,19),14.251,4.148,.128,1,1,1,0x434641)
 loop.rotation.y=.193
 for(let [x,w] of [[12.095,.79],[14.501,.633],[17.812,.599],[21.109,.611]]){
  pane(q,x,6.296,.048,w,1.558,1,0xe2ded5)
  box(q,x,7.106,.153,w+.17,.049,.128,flashing)
 }
 // A hipped return links the front pitch to the skewed back wall. Its
 // lower edge runs parallel to Upper Hillsborough until it meets the dormer.
 const left=[9.832,7.693,.269],right=[17.246,7.693,.269]
 const hipA=[9.372,7.277,-.218],hipB=[11.169,7.277,-5.798]
 const head=[13.54,10.373,-1.893]
 face(q,[[10.044,7.683,-.023],[13.538,10.302,-.023],[17.031,7.683,-.023]],tint,'side')
 face(q,[left,frontRidge,head,hipA],slate,'roof')
 face(q,[head,rearRidge,hipB,hipA],slate,'roof')
 face(q,[hipB,rearRidge,[17.317,7.658,-5.647],[12.947,7.161,-6.678]],slate,'roof')
 face(q,[frontRidge,right,[17.297,7.66,-5.648],rearRidge],slate,'roof')
 face(q,[[9.814,7.249,-.359],[9.946,7.718,.028],[10.057,7.712,-.027],[10.118,7.112,-.805]],trim)
 face(q,[[9.583,7.142,-.325],[11.537,7.141,-6.659],[11.537,7.311,-6.659],[9.583,7.483,-.325]],tint,'side')
 face(q,[[11.387,5.903,-.664],[10.03,5.903,-.666],[10.244,5.901,-1.506],[11.516,5.901,-1.211]],tint)
 for(let corner of [left,right]){
  const slope=group((corner[0]+13.539)*.5,9.009,.26,0,q)
  slope.rotation.z=Math.sign(13.539-corner[0])*.619
  box(slope,0,0,0,4.645,.193,.149,trim)
  box(slope,0,.113,.023,4.678,.05,.153,0x948778)
 }
 beam(q,frontRidge,rearRidge,.059,slate)
 beam(q,hipA,head,.038,slate)
 // Small cap across the exposed rear peak, visible beyond the front gable.
 const back=group(18.297,0,-2.826,0,q)
 face(back,[[-3.612,8.257,0],[0,10.745,0],[3.592,8.255,0]],tint,'side')
 pane(back,0,9.393,.066,.683,.911)
 for(let s of [-1,1]){
  beam(back,[0,10.752,.093],[s*3.611,8.251,.098],.081,trim)
  face(back,[[0,10.764,.159],[s*3.618,8.229,.156],[s*3.652,8.245,-2.04],[0,10.763,-2.035]],slate,'roof')
 }
 const wing=group(20.021,0,-.064,0,q)
 hip(wing,6.255,5.41,7.837,2.017,slate)
 box(wing,0,7.773,-.069,6.613,.199,.544,trim)
 box(wing,0,7.907,.231,6.729,.096,.181,flashing)
 const side=group(23.172,0,-2.142,pi*.5,q)
 pane(side,-.822,6.237,.052,1.022,1.46)
 drain(q,23.096,7.719)
 gardenPickets(q,23.351,-1.961,25.873,-1.842,2.209,0x877162,.152)
 const deck=group(23.844,0,-3.816,0,q)
 box(deck,0,3.372,-1.641,1.308,.188,3.307,wood,'wood')
 plankGuard(deck,0,3.454,.053,1.254,0)
 plankGuard(deck,.573,3.454,-1.568,3.206,pi*.5)
 for(let z of [-.037,-3.026])box(deck,.553,1.701,z,.113,3.397,.117,wood)
 // Broken concrete between windows and the sidewalk.
 for(let j=0;j<11;j++){
  let x=11.587+j*1.091
  patch(q,x,.737,1.081,1.571,pick([0xc1ac99,0xb3a18f,0xcdbca9]),'cement',.026)
  gardenFringe(q,[x-.534,.045],[x-.554,1.45],.053,.082,36,[0x637731,0x9a8847,0x59732b])
 }
 for(let j=0;j<19;j++)plant(q,range(11.822,22.754),1.511,.131,range(.12,.247),0x6a7a33)
 apronLot(q,9.921,12.494,-.356,1.779,0x86756b,'road',.022)
 shade(q,16.91,-.738,17.257,4.426)
}
