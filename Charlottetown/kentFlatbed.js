// Street View source: Tandem wheels inside the loading yard (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=-LUEBB1GSp-1-x9aREWPlQ&heading=283&pitch=-20&fov=100
// The two photographic runs show different staging. Use the closer
// Cumberland pass for the timber deck, tire pair and projecting tongue.
// Kent still supplies the lawn edge and the relative scale of the rolls.
{
 const p=group(301.389,.031,307.164,.028,euston)
 const steel=0xaaa9a4,rim=0xd1d0c6,rubber=0x272827
 parkCustom(p,'Open tandem flatbed',2.409,5.546,.862,rim)
 builtVehicles.at(-1).subject='Tandem wheels inside the loading yard'
 for(let s of [-1,1]){
  box(p,.786*s,.499,0,.083,.183,5.458,steel)
  box(p,1.018*s,.59,.007,.087,.151,5.519,rim)
  // Two sloping braces. Leave the open corners accessible when turning.
  const a=[s*.947,.526,2.757],b=[0,.504,4.315]
  beam(p,a,b,.089,steel)
  const arm=group(s*.4735,0,3.536,-s*.546,p)
  recordParcel(arm,0,0,.12,1.741,false,2)
  for(let z of [-.534,.321]){
   for(let [x,r,w,c] of [[1.067,.387,.212,rubber],[1.185,.238,.031,steel],[1.204,.162,.018,0x73716d],[1.217,.071,.026,rim]]){
    part(p,tireGeo,x*s,.386,z,r,w,r,c).rotation.z=pi/2
   }
   for(let i=0;i<6;i++)post(p,1.221*s,.386+Math.sin(i*pi/3)*.113,z+.113*Math.cos(i*pi/3),.017,.021,iron).rotation.z=pi/2
  }
  box(p,1.08*s,.86,-.106,.321,.041,1.337,steel)
  for(let u of [-1,1])box(p,1.08*s,.698,-.106+.796*u,.323,.045,.414,rim).rotation.x=.906*u
  for(let j=0;j<16;j++){
   box(p,1.068*s,.608,-2.585+j*.349,.024,.046,.168,j%2?0xb4412c:0xf6f4e5)
  }
 }
 for(let i=0;i<9;i++)box(p,0,.492,-2.621+i*.656,2.056,.107,.086,steel)
 for(let i=-5;i<=5;i++)box(p,.183*i,.637,0,.18,.09,5.463,i%3?0xad8861:0xb39a74,'wood')
 for(let z of [-2.714,2.724])box(p,0,.62,z,2.127,.151,.089,rim)
 for(let z of [-2.091,1.952])box(p,0,.69,z,2.072,.016,.059,steel)
 box(p,0,.52,4.443,.152,.129,.513,iron)
 post(p,0,.383,4.083,.043,.765,rim)
 box(p,0,.022,4.083,.193,.044,.162,steel)
 post(p,0,.829,4.083,.032,.233,iron)
 beam(p,[0,.94,4.083],[.182,.94,4.083],.023,iron)
 for(let s of [-1,1])for(let j=0;j<=10;j++){
  const a=pi*j/10
  part(p,new T.TorusGeometry(.026,.006,5,9),s*.072,.484-.181*Math.sin(a),4.292+.361*j/10,1,1,1,steel).rotation.y=j%2?pi*.5:0
 }
 recordParcel(p,0,4.386,.189,.672,false,2)
}
