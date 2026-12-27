// Street View source: Gable at 232 Fitzroy (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=59NQFZG2xJ5vxw5N-veIdg&heading=137&pitch=4&fov=29.47
// Across the shared drive at 232. The two groups of three windows
// have different setbacks. The nearer group sits under its own low
// roof. The main ridge and door hood have separate centre lines.
{
 const keep=seed
 seed=232918
 const q=group(238.457,0,163.517,pi,euston)
 const siding=0xc5b99d,returnWall=0xb9ac95,trim=0xf1f2ea,white=0xf7f5ed,alum=0xc2c2ba
 const roof=0x4c4d51,edge=0x36383b,dark=0x2b2c2c
 const base=1.428,h=4.453,ridge=7.482,a=4.311,d=8.091
 const centre=.466
 box(q,.842,.728,-d*.5,10.183,1.58,d-.122,0x7d7466,'cement')
 box(q,0,(h+base)*.5,-d*.5,a*2,h-base,d,siding,'side')
 // The little return on the right continues under the first chimney.
 box(q,5.104,2.929,-3.747,1.619,2.914,7.333,returnWall,'side')
 box(q,4.507,2.954,-.123,2.764,2.909,.224,siding,'side')
 for(let [x,z,y] of [[-4.261,.031,4.381],[5.892,-.026,4.38]]){
  box(q,x,(y+base)*.5,z,.126,y-base,.134,trim)
 }
 for(let z of [0,-d])face(q,[[-a,h-.033,z],[a,h-.033,z],[0,ridge,z]],siding,'side')
 const run=4.539,slope=Math.atan2(ridge-h+.04,run),length=Math.hypot(run,ridge-h+.04)
 for(let s of [-1,1]){
  const sheet=group(s*run*.5,(ridge+h-.04)*.5,-d*.5,0,q)
  sheet.rotation.z=-s*slope
  box(sheet,0,.022,0,length+.072,.128,d+.566,roof,'roof')
  box(sheet,0,-.092,.033,length+.042,.11,d+.408,alum)
  const rake=group(0,0,(d+.503)*.5,0,sheet)
  box(rake,0,.062,.057,length+.138,.057,.093,edge)
  box(rake,0,-.041,.036,length+.073,.151,.093,trim)
  box(rake,0,-.119,.061,length+.042,.046,.052,alum)
  box(q,s*4.544,h-.152,-d*.5,.094,.136,d+.54,alum)
 }
 box(q,0,ridge+.048,-d*.5,.143,.101,d+.648,edge)
 // The roof beyond the right rake turns through ninety degrees. Its
 // front pitches down towards the camera, with a level white eave.
 const front=.261,lip=4.424,peak=6.056,left=4.539,end=6.09,ridgeZ=-2.256
 const valley=y=>left-(y-lip)*2.403/(peak-lip)
 for(let z of [front,-7.671]){
  const corners=t=>[[left,lip+t,z],[end,lip+t,z],[end,peak+t,ridgeZ],[valley(peak)-.05,peak+t,ridgeZ]]
  face(q,corners(.111),roof,'roof')
  face(q,corners(.007).reverse(),0x9c9b92)
  const rim=group(0,(lip+peak)*.5,(z+ridgeZ)*.5,0,q)
  rim.rotation.x=Math.atan((peak-lip)/(z-ridgeZ))
  const len=Math.hypot(z-ridgeZ,peak-lip)
  box(rim,end-.063,.019,0,.123,.174,len+.052,trim)
  box(rim,end,.068,0,.066,.089,len+.094,edge)
  beam(q,corners(.112)[0],corners(.112)[3],.047,edge)
  box(q,(left+end)*.5,lip-.044,z,end-left+.082,.144,.104,trim)
  box(q,(left+end)*.5,lip+.078,z+.036,end-left+.131,.091,.066,edge)
 }
 face(q,[[5.912,4.366,-.026],[5.912,4.366,-7.521],[5.912,peak,ridgeZ]],returnWall,'side')
 box(q,(end+valley(peak))*.5,peak+.118,ridgeZ,end-valley(peak)+.118,.07,.144,edge)
 box(q,(left+end)*.5,lip-.102,.157,end-left+.051,.084,.423,alum)
 for(let j=0;j<2;j++){
  // The outlines, colours and projecting brick courses are visible.
  // How far each stack sits behind the ridge is less certain.
  const [x,z,top,low]=j?[5.83,-3.096,7.729,4.333]:[-2.046,-2.302,7.47,5.814]
  const stack=group(x,top,z,0,q),colour=j?0x9d5747:0xa76b53
  box(stack,0,(low-top)*.5,0,.476,top-low,.538,colour,'redBlock')
  for(let [y,w,t,c] of [[-.247,.511,.084,0x82463b],[-.141,.542,.126,colour],[-.048,.566,.073,0x864338],[.01,.542,.044,0xab8471]]){
   box(stack,0,y,0,w,t,w+.053,c,'redBlock')
  }
  if(j){
   // Three stepped brick courses above the roof flashing.
   for(let k=0;k<3;k++)box(stack,0,-1.537-k*.087,0,.498+k*.039,.091,.567+k*.039,colour,'redBlock')
  }
  box(stack,0,.057,0,.27,.066,.286,0x794531)
  box(stack,0,.094,0,.22,.014,.245,0x3a3331)
 }
 // The veranda and its glazing stand in front of the main siding.
 const projecting=group(-2.544,0,.867,0,q)
 box(projecting,0,.78,-.41,3.758,1.571,.831,0x8b7c68,'cement')
 box(projecting,0,2.921,-.417,3.776,2.882,.846,returnWall,'side')
 for(let x of [-1.879,1.881])box(projecting,x,2.983,.03,.122,2.819,.137,trim)
 const lean=group(-2.514,4.612,.502,0,q)
 lean.rotation.x=.327
 box(lean,0,.034,0,4.233,.117,1.497,roof,'roof')
 box(lean,0,-.058,.727,4.244,.139,.113,white)
 box(lean,0,.049,.795,4.271,.079,.073,edge)
 for(let s of [-1,1]){
  box(lean,s*2.068,-.068,0,.111,.154,1.528,alum)
  const x=-2.544+s*1.882
  face(q,[[x,4.288,0],[x,4.291,.87],[x,4.749,0]],siding,'side')
 }
 box(projecting,0,4.273,.181,4.006,.075,.435,0xc9c5b7)
 // INCLUDE fitzroyCourtSashes
 // INCLUDE fitzroyCourtDoor
 // INCLUDE fitzroyCourtLane
 // INCLUDE fitzroyCourtBeds
 // INCLUDE fitzroyLattice
 // INCLUDE fitzroyBins
 seed=keep
}
