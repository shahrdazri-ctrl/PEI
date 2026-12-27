// Street View source: Fitzroy steps and yellow door (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=449yJrlrQRzhkB33Rik9rQ&heading=164&pitch=-4&fov=52.61
// The two yellow doors have different glazing. From Fitzroy the
// panes are nearly square. The door beside the driveway has three
// narrow panes. All six panes in each door have a white frame.
function cornDoor(e,x,y,narrow){
 const f=group(x,y,.079,0,e)
 box(f,0,1.037,.043,1.071,2.199,.087,trim)
 box(f,0,1.037,.096,.901,2.062,.047,0x574331)
 box(f,0,1.029,.135,.856,2.017,.051,ochre)
 box(f,0,.02,.138,1.071,.043,.238,slate)
 const h=narrow?.486:.388
 box(f,0,1.706,.172,.621,h+.062,.033,narrow?0xc9c2b0:trim)
 for(let s of [-1,1]){
  for(let k of [-1,0,1])box(f,k*.185,1.706+s*.246*h,.195,.162,h*.452,.031,narrow?0x2c3742:0x728596,'glass')
  const w=narrow?.3:.314
  box(f,s*.177,.759,.172,w,1.167,.024,0xb78b49)
  box(f,s*.177,.76,.186,w-.024,1.13,.021,0xe9bc72)
 }
 const knob=narrow?.369:-.365
 box(f,knob,.936,.191,.053,.223,.044,0x6a5740)
 post(f,knob,.927,.245,.034,.102,0x635341).rotation.x=pi*.5
 post(f,knob,1.189,.196,.037,.053,iron).rotation.x=pi*.5
 box(f,0,2.143,.097,1.139,.067,.143,trim)
}
{
 const step=group(2.417,0,.032,0,front)
 const aged=0x685c48
 cornDoor(step,0,.886,false)
 for(let x of [-.733,.747])lightFixture(step,x,2.591,.073)
 box(step,-.785,2.069,.202,.392,.187,.159,0x353c43)
 box(step,-.785,2.161,.244,.413,.039,.12,0x282c33)
 decal(step,-.787,2.373,.098,.326,.151,'190','rgba(0,0,0,0)','#20282a')
 box(step,-1.027,2.603,.11,.179,.238,.039,0xe6e4db)
 // White supports, two pale condensers and a pair of narrow railings.
 for(let s of [-1,1]){
  const unit=group(1.426*s,.472,.419,0,step)
  for(let y of [0,.972]){
   box(unit,0,y,0,1.139,.051,.569,0xd0d6d7)
   box(unit,0,y,.247,1.101,.053,.054,0xcacdc9)
  }
  for(let x of [-.493,.493]){
   box(unit,x,-.214,.217,.041,.459,.048,trim)
   box(unit,x,.468,-.211,.047,.973,.052,trim)
  }
  box(unit,0,.474,.017,1.008,.866,.414,0xd9ddd9)
  const fan=group(.051,.461,.227,0,unit)
  post(fan,0,0,.006,.304,.026,0x414b53).rotation.x=pi*.5
  for(let k=0;k<4;k++){
   const g=group(0,0,.02,0,fan)
   g.rotation.z=pi*k*.5
   box(g,.127,.013,.006,.232,.118,.016,0x2b353f).rotation.z=.348
  }
  for(let j=-9;j<=9;j++){
   const x=j*.031,h=Math.sqrt(.305**2-x*x)*2
   box(fan,x,0,.046,.008,h,.009,0xa4a8a8)
   if(j%3===0)box(fan,0,x,.048,h,.008,.009,0x899390)
  }
  post(fan,0,0,.061,.079,.048,0x848d91).rotation.x=pi*.5
  const edge=s*.727,c=s===1?0xa6aba6:0x957d57
  box(step,edge,.424,.446,.112,.812,.929,aged,'wood')
  for(let [z,top] of [[.097,1.746],[.927,1.739],[1.737,1.068]]){
   box(step,edge,top*.5,z,.059,top,.062,c,'wood')
  }
  box(step,edge,1.746,.512,.086,.06,.887,c,'wood')
  box(step,edge,1.389,1.338,.083,.069,1.126,c,'wood').rotation.x=.689
 }
 for(let j=0;j<7;j++)box(step,0,.851,.084+j*.132,1.543,.054,.126,j%2?0x706353:0x7c6e60,'wood')
 for(let j=0;j<4;j++){
  const z=1.029+j*.25,h=.713-.168*j
  box(step,0,h-.096,z,1.448,.191,.251,0x574e43,'wood')
  box(step,0,h,z+.016,1.532,.041,.28,0x897e69,'wood')
 }
 recordParcel(step,0,.947,1.553,1.974,false,1)
 // White downpipe above the condenser. A thin service wire runs from
 // the street pole into an anchor directly below the attic sill.
 for(let x of [-4.611,3.438]){
  post(front,x,2.81,.129,.049,5.234,trim)
  post(front,x+.033,6.027,.099,.047,1.176,trim)
  beam(front,[x,5.381,.139],[x+.039,5.553,.108],.046,trim)
  beam(front,[x+.035,6.56,.106],[x+.038,6.685,.427],.049,trim)
 }
 post(front,-.244,3.971,.195,.031,4.801,slate)
 box(front,-.247,6.367,.18,.152,.107,.084,slate)
 for(let [x,h] of [[-3.684,3.583],[-.244,6.388],[4.614,3.572]]){
  serviceLine(front,[x,h,.236],[4.639,3.586,.241],.308,.009)
 }
 serviceLine(p,[-128.478,7.448,15.466],[-133.152,6.373,18.925],.447,.014)
 for(let x of [-1.241,-1.111])post(front,x,1.822,.163,.026,2.499,0x78818e)
 box(front,-1.195,2.963,.17,.234,.214,.151,0x8e9295)
 // Small bushes partly cover the left machine and the second step.
 for(let [x,z,r,h] of [[-.143,1.1,.904,1.423],[.484,1.278,.997,1.724],[-2.849,.788,.544,.784],[4.173,.942,.763,1.687]]){
  plant(front,x,z,r,h,0x395433)
 }
 for(let n=0;n<8;n++){
  const a=range(.141,1.299),h=range(1.73,2.951)
  beam(front,[a*.57,.096,.816],[a,h,.791],.02,0x39432a)
  onSite(front,a,.834,(x,s)=>bush(x,s,.422,.823,0x466135,h-.59))
 }
}
