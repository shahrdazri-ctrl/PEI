// Street View source: Mansard at Hillsborough (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=WC4MysojP6DqlY1pM5Tccg&heading=45&pitch=9&fov=100
// 240 Hillsborough. The colour break cuts through the porch and runs up
// the front cornice. The north and south pitched sides have different
// openings and the roof folds to a shallow flat top between dormers.
{
 const p=hillsborough,q=group(-16.667,0,13.331,pi,p)
 const w=12.088,hw=w*.5,d=8.915,lemon=0xe6c888,chalk=0xe5e3dc,ivory=0xedeae2,ash=0x464746,tar=0x363439
 const pale=0xf4ebd6,brass=0xba9960
 box(q,0,.208,-d*.5,w,.452,d,0x68594b,'cement')
 for(let [l,r,c] of [[-hw,.733,chalk],[.733,hw,lemon]]){
  box(q,(l+r)*.5,3.629,-d*.5,r-l,6.455,d,c,'side')
 }
 for(let k of [-1,1]){
  for(let z of [0,-d])box(q,k*hw,3.623,z,.132,6.489,.141,k>0?pale:ivory)
 }
 box(q,0,6.884,-d*.5,w+.132,.227,d+.162,ivory)
 for(let [height,side,bump] of [[6.982,.126,.29],[7.086,.142,.457],[7.202,.087,.618],[7.298,.113,.903]]){
  box(q,0,height,-d*.5,w+bump,side,d+bump,ivory)
 }
 // Two joined pitches make the little kick at the bottom of each slope.
 for(let i=0;i<4;i++){
  const run=(i%2?d:w)*.5
  const a=group([0,hw,0,-hw][i],0,[0,-d*.5,-d,-d*.5][i],i*pi*.5,q)
  const strips=[[.51,7.354],[.126,7.452],[-.617,9.532]]
  for(let j=0;j<2;j++){
   const [u,h]=strips[j],[x,t]=strips[j+1]
   face(a,[[-run-u,h,u],[run+u,h,u],[run+x,t,x],[-run-x,t,x]],tar,'roof')
  }
  box(a,0,9.526,-.617,run*2-1.164,.071,.088,ash)
  box(a,0,7.348,.503,run*2+1.036,.069,.104,0x615b55)
  for(let s of [-1,1])beam(a,[s*(run+.135),7.412,.135],[s*(run-.597),9.474,-.597],.032,tar)
 }
 box(q,0,9.487,-d*.5,w-1.146,.092,d-1.161,ash,'roof')
 for(let x of [-4.712,.596,4.182])post(q,x,9.621,-3.923,.063,.418,0x6e6862)
 const dormer=(a,x,c)=>{
  const trim=c===lemon?pale:ivory
  const b=group(x,7.474,.159,0,a)
  box(b,0,.604,-.687,1.081,1.373,1.542,c,'side')
  gable(b,1.141,1.669,1.279,.424,c,tar)
  for(let s of [-1,1]){
   box(b,s*.515,.644,.076,.124,1.284,.158,trim)
   beam(b,[s*.749,1.221,.316],[0,1.737,.318],.042,trim)
  }
  if(x>-.1){
   box(b,0,1.469,.095,.207,.207,.065,0xa76354).rotation.z=pi*.25
   box(b,0,1.464,.132,.121,.121,.028,0x844436).rotation.z=pi*.25
  }
  box(b,0,1.224,.089,1.336,.119,.226,trim)
  pane(b,0,.581,.092,.704,.956,1,trim)
  box(b,0,.116,.169,.873,.094,.137,trim)
  box(b,0,1.284,.287,1.464,.038,.141,0xafa495)
 }
 const north=group(-hw,0,-d*.5,-pi*.5,q)
 const south=group(hw,0,-d*.5,pi*.5,q)
 const sash=(a,x,y,t=ivory)=>{
  pane(a,x,y,.031,.793,1.664,1,t)
  box(a,x,y-.893,.104,1.055,.092,.204,t)
  box(a,x,y+.989,.112,1.273,.191,.213,t)
  porchRoof(a,x,y+1.159,1.557,.398,.217,tar)
  for(let s of [-1,1])box(a,x+s*.518,y+.976,.171,.084,.271,.158,t)
 }
 for(let x of [-4.006,.178,3.842]){
  const gold=x>1
  dormer(q,x,gold?lemon:chalk)
  sash(q,x,4.97,gold?pale:ivory)
  if(Math.abs(x)>1)sash(q,x,2.222,gold?pale:ivory)
 }
 dormer(north,-1.967,chalk)
 for(let x of [-1.941,1.927])sash(north,x,5.276)
 sash(north,-1.941,2.385)
 // Diamond-patterned fixed window set independently of the larger sashes.
 const leaded=group(-4.429,3.036,.051,0,north)
 box(leaded,0,0,0,1.302,1.083,.146,ivory)
 box(leaded,0,0,.09,.947,.829,.069,0x1e2427,'glass')
 for(let s of [-1,1])for(let t of [-1,1]){
  beam(leaded,[0,.306*t,.153],[.431*s,0,.153],.017,ivory)
  beam(leaded,[.462*s,.382*t,.152],[.242*s,.152*t,.152],.013,ivory)
 }
 drain(north,4.429,6.934)
 box(north,4.447,.573,.13,.092,1.013,.087,0x364335)
 box(north,3.699,.926,.088,.056,1.537,.053,0x7d6651)
 // Fanlights and paired screened entries in the shallow enclosed porch.
 const porch=group(.231,0,1.369,0,q)
 box(porch,0,.442,-.706,5.203,.19,1.457,0xeae5d9,'wood')
 for(let x of [-2.453,-.524,1.019,2.453])box(porch,x,.203,-.632,.104,.38,1.162,0x594b3e)
 const screen=(a,x,z,w,door=false,c=ivory)=>{
  const b=group(x,0,z,0,a)
  box(b,0,1.841,0,w,2.658,.124,c,'wood')
  box(b,0,2.028,.068,w-.129,1.027,.056,0x4e504c,'glass')
  box(b,0,2.882,.082,w-.134,.412,.051,0x3d4340,'glass')
  if(!door)box(b,0,2.014,.111,w-.128,1.733,.036,0x827873,'glass')
  for(let s of [-1,1])box(b,s*w*.146,2.881,.127,.018,.423,.034,ivory)
  box(b,0,2.53,.127,w-.079,.051,.071,c)
  for(let y of [2.456,2.022])box(b,0,y,.161,w-.159,.029,.049,ivory)
  box(b,0,2.034,.172,.028,1.034,.021,ivory)
  if(door){
   box(b,0,1.543,.147,w-.17,1.908,.028,c,'wood')
   box(b,0,1.956,.169,w-.239,1.047,.046,0x66625a,'glass')
   for(let u of [1.677,2.044,2.398])box(b,0,u,.202,w-.242,.028,.032,c)
   for(let s of [-1,1]){
    box(b,s*.139,1.969,.207,.024,1.029,.023,c)
    box(b,s*.145,1.008,.178,.207,.604,.045,0xc5b39e,'wood')
   }
   post(b,.336,1.467,.21,.038,.077,brass)
  }else for(let j=-2;j<=2;j++)box(b,j*w*.149,1.044,.076,.024,.883,.056,0xd9d4c9)
 }
 for(let [x,b,a,c] of [[-2.048,.863,false],[-1.163,.955,true,0xb5987b],[-.333,.697,false],[.359,.661,false],[1.165,.957,true,0xf1e5c8],[2.072,.83,false]])screen(porch,x,0,b,a,c)
 for(let s of [-1,1]){
  const a=group(s*2.488,0,-.707,s*pi*.5,porch)
  for(let j of [-1,1])screen(a,j*.351,.019,.685)
  box(a,0,1.841,.125,.094,2.649,.068,pale)
  steps(porch,s*1.167,.057,.541,1.097,3,.248,null,0x998371)
  borderPath(porch,s*1.181,.786,s*1.153,3.511,.963,0xb1a290)
 }
 box(porch,0,3.254,-.713,5.451,.187,1.592,pale)
 gable(porch,5.35,1.587,3.35,.539,chalk,0x57524c)
 for(let x of [-2.471,-1.591,-.687,-.03,.693,1.606,2.475])box(porch,x,1.874,.16,.071,2.677,.064,pale)
 // The taller rear corner changes both depth and roof type on the side lane.
 const wing=group(-.611,0,-d,pi,q)
 const rearWall=group(0,0,4.289,0,wing)
 walls(rearWall,10.848,4.297,6.601,chalk,.392)
 box(wing,0,6.872,2.039,11.197,.15,4.896,0x4c4746,'roof').rotation.x=.112
 for(let s of [-1,1])face(wing,[[s*5.424,6.557,0],[s*5.424,7.123,0],[s*5.424,6.604,4.256]],chalk,'side')
 const wingSide=group(5.413,0,2.122,pi*.5,wing)
 pane(wingSide,.211,5.391,.112,.818,1.609)
 // The pair of dials and yellow service drop sit on the stair side
 // of the top window. Keep its attachment local to the conduit.
 powerMeter(wingSide,-1.298,1.955,5.758)
 powerMeter(wingSide,-1.633,1.955,2.186)
 beam(wingSide,[-1.633,2.186,.104],[-1.298,2.186,.104],.024,0x62605d)
 box(wingSide,-1.298,5.76,.143,.091,.106,.193,0x4c4943)
 drain(wingSide,-2.088,6.465)
 chimneypot(wing,3.893,7.862,2.761,.426,2.122)
 // The square bay steps out at the yellow corner with a separate dormer.
 const bay=group(6.36,0,-5.691,0,q)
 box(bay,0,.289,-1.624,2.729,.578,3.313,0x746458,'cement')
 box(bay,0,3.744,-1.627,2.741,6.395,3.363,lemon,'side')
 box(bay,0,7.039,-1.651,3.184,.26,3.909,pale)
 box(bay,0,7.218,-1.632,3.272,.124,3.987,pale)
 const baySide=group(1.37,0,-1.601,pi*.5,bay)
 for(let y of [2.278,5.07]){
  pane(bay,.263,y,.115,.839,1.446,1,pale,true)
  pane(baySide,-.349,y,.056,.977,1.489,1,pale,true)
 }
 box(bay,1.306,3.701,.053,.147,6.742,.163,pale)
 face(bay,[[-1.626,7.277,.354],[1.642,7.277,.354],[1.102,9.488,-.416],[-1.543,9.488,-.416]],tar,'roof')
 face(bay,[[1.642,7.277,.354],[1.642,7.277,-3.608],[1.102,9.488,-2.796],[1.102,9.488,-.416]],tar,'roof')
 face(bay,[[1.642,7.277,-3.608],[-1.36,7.277,-3.608],[-1.44,9.488,-2.796],[1.102,9.488,-2.796]],tar,'roof')
 box(bay,-.187,9.474,-1.595,2.707,.07,2.576,tar)
 dormer(bay,.582,lemon)
 chimneypot(bay,1.15,9.721,-2.937,.496,3.127)
 post(q,4.281,3.524,.132,.019,6.768,0x52483f)
 box(q,4.768,5.531,.105,.089,.311,.153,0x554e4a)
 serviceLine(q,[4.754,5.568,.132],[4.268,6.286,.126],.062,.009,iron)
 // Mechanical, back landing, wood stair and lean-to visible behind
 // the pole on Euston, at right angles to the yellow bay.
 for(let [x,w] of [[-.858,.964],[1.405,.977],[3.759,.711]])pane(rearWall,x,2.58,.078,w,1.38)
 box(rearWall,.269,4.026,.455,10.067,.111,1.392,0x4e4b49,'roof').rotation.x=.249
 box(rearWall,.284,3.912,1.067,10.161,.184,.105,ivory)
 for(let x of [-4.561,-2.516,.634,3.932,5.31]){
  beam(rearWall,[x,3.582,.072],[x,3.861,1.032],.049,ivory)
 }
 const annexe=group(-5.978,0,.118,0,rearWall)
 walls(annexe,4.181,4.517,6.128,lemon,.489)
 box(annexe,0,6.266,-2.159,4.644,.179,5.047,0x68605b,'roof').rotation.x=.089
 pane(annexe,-.862,5.172,.088,.924,1.429,1,pale)
 entryGlass(annexe,-1.336,.619,.104,0x3a302c)
 entryGlass(annexe,1.051,4.132,.082,0x383638)
 const deck=group(-4.873,0,1.581,0,rearWall)
 box(deck,0,4.023,-.708,4.368,.212,1.569,0x847561,'wood')
 for(let x of [-2.071,2.056]){
  box(deck,x,2.037,.005,.114,4.072,.141,0x827567,'wood')
  beam(deck,[x,3.427,.039],[x*.539,4.041,.039],.056,0x887c6d)
 }
 plankGuard(deck,.024,4.129,.068,4.287,0,0x8d7e6c)
 plankGuard(deck,-2.093,4.129,-.661,1.41,pi*.5,0x8d7e6c)
 const down=group(2.118,0,-.646,pi*.5,deck)
 steps(down,0,0,4.026,1.212,21,.232,0x7a6b56,0x907d67)
 for(let s of [-1,1])beam(down,[s*.537,4.093,-.043],[s*.537,.138,4.872],.079,0x81705e)
 box(deck,-.67,.281,.073,3.213,.576,2.931,0x877868,'wood')
 steps(deck,-.577,1.541,.583,1.595,3,.236,null,0x76614c)
 container(deck,1.255,1.921,0x466033)
 container(deck,.507,2.089)
 // wingSide faces Euston, x = d + 13.331 + 2.122 - east and
 // z = 16.667 - .611 - 5.413 - setback in Euston coordinates.
 const mastX=13.331+d+2.122+1.298,mastZ=16.667-.611-5.413-.177
 const pin=[mastX,5.758,mastZ]
 const sleeve=[mastX-.203,5.893,mastZ-.413]
 serviceLine(euston,[24.19,7.149,7.97],sleeve,.116,.017,0xc29537)
 serviceLine(euston,sleeve,pin,.121,.017)
 for(let k=0;k<12;k++){
  const arc=t=>[mastX+.104*Math.cos(t*tau/12),5.622+.158*Math.sin(t*tau/12),mastZ-.031]
  beam(euston,arc(k),arc(k+1),.014,iron)
 }
 permitSign(euston,24.129,7.728,pi,true)
 permitSign(p,-16.936,11.674,pi)
 box(p,-15.444,.232,11.456,.334,.391,.286,0x666256,'cement')
 gardenFringe(p,[-14.155,12.103],[-14.543,10.89],1,.3,88,[0x526627,0x928445,0x6c802d])
 gardenFringe(p,[-18.492,12.062],[-20.217,12.789],.428,.327,86,[0x426526,0x8d8f31,0x5c6e34])
 shade(p,-16.323,19.543,16.173,19.73)
}
