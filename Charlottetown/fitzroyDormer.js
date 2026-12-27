// Street View source: Fitzroy • red shutter dormer (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=3jTjlNe33Udc-9xZCuKo1Q&heading=139&pitch=8&fov=79.18
// The small white house at 204 Fitzroy sits behind a tree. Its dormer is
// directly above the door. Red shutters also flank the two ground-floor sashes.
{
 const p=euston,q=group(113.364,0,134.364,pi,p),save=seed
 seed=820411
 const frost=0xd1d5d6,snow=0xe9e6df,bordeaux=0x6a3440,dark=0x1d2227,galv=0x827a6e
 const width=9.403,depth=8.94,height=3.404
 house(q,width,depth,height,2.258,frost,true,0x404046,.358)
 for(let x of [-4.482,4.476]){
  beam(q,[x,.212,.104],[x,3.117,.104],.052,snow)
  beam(q,[x,3.12,.104],[x,3.381,.362],.048,snow)
 }
 for(let y of [3.265,3.368])box(q,0,y,.322,9.557,.067,.148,snow)
 const dormer=group(-.041,0,.198,0,q)
 const span=1.97
 box(dormer,0,4.207,-1.46,span,1.557,2.908,frost,'side')
 pediment(dormer,0,4.957,.139,2.255,.987,3.096,frost,snow,0x38393b,'side',.133)
 for(let x of [-.95,.951])box(dormer,x,4.199,.067,.073,1.456,.117,snow)
 pane(dormer,-.007,4.328,.126,.816,1.066,1,snow)
 shutterPair(dormer,-.012,4.308,.168,.85,1.18,bordeaux)
 box(dormer,-.006,3.774,.174,.874,.061,.171,snow)
 // The lower left window has a light-coloured AC unit over closed slats.
 for(let x of [-2.565,2.652]){
  pane(q,x,1.889,.072,.797,1.387,1,snow)
  shutterPair(q,x,1.897,.082,.83,1.447,bordeaux)
  box(q,x,1.846,.187,.718,1.247,.019,0x596069,'glass')
  for(let j=0;j<23;j++)box(q,x,1.286+j*.052,.216,.733,.016,.013,0x878990)
  box(q,x,1.948,.208,.768,.056,.081,snow)
  if(x<0){
   box(q,x,2.081,.29,.72,.258,.242,0xc7c7bf)
   box(q,x+.114,2.074,.416,.418,.139,.013,0x495056)
   for(let j=0;j<5;j++)box(q,x+.111,2.011+.032*j,.433,.39,.012,.009,0x939797)
   box(q,x-.236,2.103,.423,.165,.063,.024,galv)
  }
 }
 const u=group(.069,.613,.081,0,q)
 box(u,0,1.099,0,1.033,2.282,.161,snow)
 box(u,0,1.116,.106,.862,2.118,.084,dark)
 box(u,0,1.459,.169,.577,1.029,.057,snow)
 box(u,0,1.454,.211,.515,.955,.038,0x293539,'glass')
 drape(u,0,1.455,.483,1.011,.145,0xc4c6bc,.414)
 for(let s of [-1,1]){
  box(u,s*.093,1.457,.265,.022,.944,.019,snow)
  box(u,0,1.468+s*.163,.268,.539,.027,.022,snow)
 }
 post(u,-.343,.871,.192,.028,.076,0x938366).rotation.x=pi/2
 box(u,-.513,1.481,.114,.061,.113,.071,iron)
 steps(q,.099,.107,.631,1.435,3,.379,0,0x634d42)
 patch(q,.107,.405,1.003,.554,0x363639,'road',.639)
 powerMeter(q,-.947,1.836,3.412)
 box(q,-.724,1.493,.173,.38,.158,.182,iron)
 box(q,-.724,1.592,.185,.428,.063,.213,dark).rotation.x=.137
 for(let x of [-.865,-.593])beam(q,[x,1.317,.199],[x,1.443,.199],.011,iron)
 decal(q,-.714,2.138,.102,.36,.149,'204','#d0d2d1','#262528')
 lightFixture(q,-.714,2.937,.096)
 for(let x of [-3.938,-.394,.473,2.859])plant(q,x,.727,.472,.647,0x43532d)
 gardenFringe(q,[-3.752,.651],[-.516,.886],.226,.357,291,[0x52602e,0x63652d,0x888a42])
 gardenFringe(q,[.798,.571],[3.759,.818],.338,.424,297,[0x495e28,0x7c672b,0x586d29])
 // Street-side crown overlaps the right shutter. The green shoots rise
 // from the broad basal clump and wind along one side of the trunk.
 const x=109.334,z=130.991
 onSite(p,x,z,(X,S)=>tree(X,S,12.42,3.776,0x3e552b,32,1.22,.498))
 for(let k=0;k<45;k++){
  const a=k*.271,u=x+.152*Math.sin(a),t=z-.349+.183*Math.cos(a),y=.44+k*.138
  beam(p,[u+.158,y-.47,t],[u,y,t-.055],.019,0x6b6546)
  onSite(p,u+range(-.552,.516),t+range(-.49,.068),(X,S)=>{
   const size=range(.597,1.108)
   spray(X,y,-S,size,size*1.402,size,pick([0x405329,0x4a612c,0x293e1f]))
  })
 }
 for(let j=0;j<31;j++){
  const y=range(.679,6.317),b=range(.53,1.397)
  onSite(p,x+range(-1.1,1.16)+.185*y,z+range(-.46,1.16),(u,s)=>
   spray(u,y,-s,b,b*1.226,b,pick([0x384f27,0x415628,0x405322])))
 }
 plant(p,109.729,130.202,1.353,1.814,0x435a2e)
 plant(p,109.003,130.776,1.424,1.734,0x334525)
 gardenFringe(p,[108.327,129.357],[110.842,129.912],.39,.348,194,[0x60702a,0x5e662b,0x716125])
 container(p,106.183,131.883,0x3b5639)
 container(p,105.879,134.294,0x272a2d)
 seed=save
}
