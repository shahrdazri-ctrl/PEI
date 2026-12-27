// Street View source: Red metal roof (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=7rtMf91vadOhuLeSC4lXqw&heading=107&pitch=4&fov=89.6
// The house looking west along Gerald has a stepped ridge. The narrow
// gable is visible from the shared drive to the east of the house.
{
 const f=group(74.15,0,6.42,-.028,p)
 const cc=0x777f78,rust=0x975058
 const faceWest=group(0,0,3.519,-pi/2,f)
 const rear=group(13.602,0,3.112,pi*.5,f)
 for(let [q,w,d,hi,rise] of [[faceWest,7.038,8.379,6.192,3.741],[rear,6.224,5.253,5.879,2.934]]){
  walls(q,w,d,hi,cc,1.571)
  box(q,0,.754,-d*.5,w+.072,1.502,d+.066,0xa9503a,'block')
  box(q,0,1.548,-d*.5,w+.171,.171,d+.147,white)
  box(q,0,4.563,-d*.5,w+.113,.129,d+.115,0xf2eee1)
  gable(q,w,d,hi,rise,cc,rust,null,'tin')
  for(let s of [-1,1])drain(q,s*(w/2+.023),hi)
 }
 for(let x of [-1.852,.078,1.896]){
  pane(faceWest,x,6.911,.078,.673,1.632)
  box(faceWest,x,7.828,.179,.941,.056,.15,white)
  pane(faceWest,x,3.743,.076,.793,1.741)
 }
 gableVent(faceWest,0,8.987,.545)
 door(faceWest,-.788,2.202,.093,0x55594f)
 wallLantern(faceWest,-1.568,4.129,.121)
 channelLetters(faceWest,-2.981,3.993,.168,.379,.253,'29','#ece7da','700')
 const streetWall=group(13.612,0,0,pi,f)
 for(let x of [2.309,6.578,11.158]){
  pane(streetWall,x,3.202,.071,.792,1.688)
  box(streetWall,x,4.111,.147,1.074,.071,.173,white)
  for(let k of [-1,1])for(let j=0;j<4;j++)box(streetWall,x+k*(.231+j*.036),3.195,.165,.023,1.558,.023,0xc6c1af)
 }
 pane(streetWall,5.436,5.287,.071,.486,.832)
 meterRail(streetWall,8.855,2.866,1,6.32)
 pane(rear,-.87,5.997,.074,.817,1.699)
 pane(rear,1.713,5.913,.074,1.153,.677)
 pane(rear,-1.203,1.123,.081,.979,.451,2)
 chimneypot(f,12.834,9.096,2.976,.51,1.052)
 post(f,12.971,8.01,.895,.059,1.691,0x353336)
 // Porch screen under metal flashing. The gap in the fence continues
 // to the stair and a narrower path down to Gerald Street.
 const a=group(0,0,.083,0,faceWest)
 box(a,0,2.099,.887,7.089,.218,1.814,0xefe7d9,'wood')
 box(a,0,1.549,1.714,7,.938,.039,0xc6b6a2,'chain')
 for(let z of [.045,1.655])for(let x of [-3.331,-1.182,.489,2.084,3.307]){
  box(a,x,1.284,z,.181,1.809,.174,0x776654,'wood')
  if(z<1)continue
  box(a,x,3.424,z,.142,2.521,.136,white,'wood')
  for(let y of [2.272,4.615])box(a,x,y,z,.246,.134,.243,white)
 }
 for(let [x,l,z,yaw] of [[-2.251,2.083,1.637,0],[1.899,2.787,1.637,0],[-3.326,1.583,.84,pi/2],[3.323,1.557,.84,pi/2]]){
  let r=group(x,0,z,yaw,a)
  for(let y of [2.363,3.032])box(r,0,y,0,l,.082,.105,white)
  for(let j=-Math.floor(l*3.511);j<=l*3.518;j++)box(r,j*.136,2.709,0,.051,.681,.062,white)
 }
 const pent=group(0,4.99,.835,0,a)
 pent.rotation.x=.19
 box(pent,0,0,0,7.467,.147,2.237,rust,'tin')
 box(pent,0,-.089,1.102,7.492,.213,.07,white)
 for(let x of [-3.731,3.731])box(pent,x,-.081,0,.119,.208,2.276,white)
 for(let j=-12;j<13;j++)box(pent,j*.288,.082,.003,.018,.021,2.239,0xbb7466)
 const landing=group(-.393,.755,1.798,0,a)
 steps(landing,0,0,1.441,1.561,7,.284,0x50504b,0x8f806b)
 const ground=(x,z)=>{
  let t=T.MathUtils.smoothstep(z,4.063,6.489)
  return .131+.544*T.MathUtils.smoothstep(z,4.048,4.824)+t*.249+.227*T.MathUtils.smoothstep(z,6.575,15.824)
 }
 gardenSurface(p,66.671,87.311,4.093,23.973,(x,z)=>[ground(x,z),0,0,.164],.348)
 pathSlope(p,71.29,4.091,70.909,9.539,1.493,ground,'cement',0xbba994,6)
 for(let j=0;j<3;j++)box(p,71.337,.177+.095*j,4.224+.314*j,1.525,.191+.164*j,.326,0xa9a093,'cement')
 for(let [j,arr] of [[0,[66.644,70.59]],[1,[72.114,87.623]]]){
  let [x0,x1]=arr,len=x1-x0
  let b=group(x0,0,j?4.275:4.614,j?.025:.041,p)
  if(!j){
   for(let k=0;k<=29;k++){
    box(b,.06+.132*k,.876,0,.126,1.112,.04,pick([0x9b8166,0x9b8972,0x947e66]),'wood')
   }
   for(let y of [.345,1.332])box(b,len*.5,y,.062,len,.14,.099,0x8e7559,'wood')
   for(let x of [0,len*.51,len])box(b,x,.899,.007,.132,1.39,.133,0xa8937c,'wood')
  }else{
   box(b,.5*len,.216,0,len,.466,.218,0x857968,'wood')
   box(b,len,.387,1.254,.193,.749,2.714,0x9c8e75,'wood')
   for(let k=0;k<4;k++)for(let m=0;m<6;m++){
    const l=len/6
    box(b,l*(m+.5),.198+.151*k,0,l-.017,.146,.221,pick([0xbbaa93,0xbbaa94,0xaa9c8a]),'wood')
   }
   gardenFringe(b,[.417,.464],[len-.458,.434],.379,.923,1141,[0xb58a3b,0xbd9048,0x697d22,0x89972e],()=>.786)
   for(let j=0;j<29;j++)onSite(b,.371+.538*j,.679,(X,Z)=>sprigColumn(X,Z,1.105,.653,.723,pick([0x65832a,0x706a23,0x698432,0x4b5b1e])))
  }
 }
 for(let i=0;i<25;i++){
  let x=range(66.912,69.893),z=range(4.983,12.945)
  onSite(p,x,z,(X,Z)=>sprigColumn(X,Z,ground(x,z)+range(.051,.62),range(.382,.809),range(.55,1.081),pick([0x899938,0x526a2c,0x875635,0xa77a42])))
 }
 plant(p,68.554,13.949,2.918,8.06,0x415321)
 plant(p,71.213,15.231,2.606,6.792,0x687927)
 plant(p,80.486,20.124,4.276,12.947,0x374e28)
 floweringBorder(p,[[66.983,4.309],[68.376,4.274]],.18,.517,0x536c38,[0xc5acdd,0xac95c3,0xc8b4b8])
}
