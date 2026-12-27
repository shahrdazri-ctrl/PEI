// Street View source: Charcoal dormer and maple (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=tUC_c8QrvdJ8NQWhP0Xsag&heading=53&pitch=9&fov=100
// Six upper windows under a single steep roof, with a slightly projecting
// dormer and skylights. The two entries have different handrails and landings.
{
 const p=hillsborough,q=group(-73.55,0,14.045,pi,p),save=seed
 seed=678313
 const ash=0x5a5651,chalk=0xe6e3db,shadow=0x343438,slate=0x555458,cedar=0x756152
 const w=18.252,d=10.449,h=6.891,rise=5.314
 house(q,w,d,h,rise,ash,true,slate,.28)
 box(q,0,6.665,.077,w+.083,.153,.106,0xbfb9ac)
 box(q,0,6.799,.114,w+.164,.078,.14,chalk)
 for(let side of [-1,1]){
  const skylight=group(side*6.454,9.148,-1.975,0,q)
  skylight.rotation.x=-Math.atan2(d*.5,rise)
  box(skylight,0,0,0,.693,1.084,.147,shadow)
  box(skylight,0,.047,.094,.553,.928,.052,0x85909b,'glass')
  box(skylight,0,.547,.083,.729,.056,.1,chalk)
  drain(q,side*9.106,6.849)
 }
 chimney(q,8.876,11.244,-4.647,3.614)
 chimney(q,-6.88,11.831,-5.917,1.875)
 const dormer=group(-.161,7.948,-.771,0,q)
 walls(dormer,2.233,2.68,2.096,chalk,.073)
 gable(dormer,2.233,2.764,2.113,.923,chalk,slate)
 pane(dormer,0,1.017,.06,.953,1.481,1,chalk)
 for(let i of [-1,1]){
  const cheek=group(i*.764,0,-.125,i*.572,dormer)
  pane(cheek,0,1.033,.021,.351,1.447)
  box(cheek,i*.232,1.082,.084,.118,2.043,.114,chalk)
 }
 for(const [j,x] of [-7.064,-4.19,-2.033,.954,4.033,6.881].entries()){
  // The white meeting rail and vertical centre muntin divide each opening.
  for(const y of [5.644,2.832]){
   if(y<4&&(j===2||j===4))continue
   const a=group(x,y,.057,0,q)
   const b=j===1?.822:1.082,t=y>4?1.76:1.723
   pane(a,0,0,0,b,t,1,chalk)
   box(a,0,0,.115,.048,t,.033,chalk)
   box(a,0,-t*.49,.113,b+.166,.067,.141,0xf1eee9)
   box(a,0,t*.531,.081,b+.186,.069,.1,chalk)
   if(j===1||j===3||j===5)drape(a,0,0,b,t,.107,j===3?0x837c7a:0xb4ada0,.174)
  }
 }
 for(const [k,x] of [-2.041,4.007].entries()){
  const a=group(x,0,.053,0,q)
  const hand=k?1:-1
  box(a,0,2.056,.009,1.554,2.727,.111,chalk)
  box(a,0,2.068,.079,1.427,2.587,.057,shadow)
  box(a,0,3.131,.132,1.348,.302,.044,0x42454a,'glass')
  box(a,0,2.927,.151,1.43,.091,.061,chalk)
  box(a,hand*.143,1.806,.122,1.028,2.104,.067,k?0xe4e3db:0xe4e3dc)
  box(a,-.397*hand,1.821,.171,.078,2.161,.089,chalk)
  for(const l of [-1,1]){
   box(a,.16*hand+l*.21,1.373,.166,.328,.914,.018,k?0xd7d6cc:0xbebbb7)
   box(a,.16*hand+l*.21,2.483,.166,.328,.418,.018,k?0xd9d6ca:0xbebbb7)
  }
  post(a,-.268*hand,1.796,.203,.053,.081,0x665132).rotation.x=pi*.5
  lightFixture(a,-.974,2.879,.071)
  const rail=k?0x786b5d:0x5f5348
  box(a,0,.398,.592,1.885,.704,1.193,cedar,'wood')
  for(let j=0;j<8;j++)box(a,0,.779,.071+j*.151,1.942,.058,.143,0x94806a,'wood')
  for(let l of [-1,1]){
   for(let z of [.073,1.131])box(a,l*.875,1.305,z,.113,1.162,.113,rail,'wood')
   for(let j=1;j<8;j++)box(a,l*.875,1.303,.119+.128*j,.056,.776,.057,rail,'wood')
   for(let y of [.922,1.724])box(a,l*.875,y,.625,.106,.083,1.193,rail,'wood')
  }
  steps(a,0,1.169,.805,1.822,4,.284,k?rail:null,k?0x927f6f:0x786557)
  pathSlope(a,0,2.265,k?.317:-.094,6.463,1.414,.066,'cement',0xb9ab9d,5)
  shade(a,0,1.426,4.32,5.47)
 }
 heatPump(q,-4.098,.958,.111)
 for(const [a,b] of [[[-4.01,.526,.172],[-6.066,.526,.172]],[[-6.066,.526,.172],[-6.066,3.714,.172]]])beam(q,a,b,.046,0xe1ddd1)
 plant(q,-.207,.659,.239,.467,0x486630)
 apronLot(p,-66.535,-64.081,7.364,28.11,0x9e8b74,'lot')
 const ground=(x,z)=>.062+Math.min(1,Math.max(0,(z-7.34)*.173))*.019
 gardenSurface(p,-82.896,-66.398,7.51,14.1,(x,z)=>[ground(x,z),.17+.157*Math.sin(.866*x+.317*z),0,0])
 // Copper coloured foliage collects close to the trunk and the foundations.
 const scatter=group(0,0,0,0,p)
 for(let j=0;j<1011;j++){
  const x=range(-82.47,-66.735),z=range(7.699,13.911)
  const t=Math.min(Math.abs(x+77.567),Math.abs(x+71.52))
  if(t<.68&&r()>.093)continue
  const col=pick([0x96602f,0xb07338,0xb99240,0x876238,0xba8549,0xcc9449])
  const b=range(.036,.146)
  let a=patch(scatter,x,z,b,b*range(.35,.69),col,'plain',ground(x,z)+range(.005,.014))
  a.rotation.z=range(-pi,pi)
 }
 gardenFringe(p,[-81.977,13.711],[-78.765,13.779],.103,.176,89,[0x758139,0x5d6229],ground)
 onSite(p,-73.291,8.407,(u,s)=>tree(u,s,17.188,6.464,0x687129,39,1.045,.115))
 onSite(p,-64.166,28.706,(u,s)=>tree(u,s,11.79,4.289,0x596531,28,1.343,.21))
 container(q,-.088,.871,0x234130)
 serviceLine(p,[-84.272,6.884,-6.447],[-74.203,6.921,14.012],.267)
 seed=save
}
