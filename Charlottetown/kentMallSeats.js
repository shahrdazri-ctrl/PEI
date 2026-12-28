// Street View source: Bench and maple on the side path (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=lhKy8q9p0mlKd9aFH4RgQQ&heading=139.5&pitch=-5&fov=25.61
// The two dark seats face the cross path. A small tree stands beyond
// the gap between the first seat and the edge of the promenade.
{
 const p=euston,save=seed,black=0x26272a
 seed=302286
 for(let [x,z,a] of [[299.384,281.954,.027],[295.522,282.149,.055]]){
  const q=group(x,.084,z,a,p)
  patch(q,0,0,2.066,1.068,0xbeb6a9,'cement',.001)
  for(let s of [-1,1]){
   const u=.881*s
   for(let t of [-1,1]){
    box(q,u,.019,.243*t,.099,.037,.102,iron)
    beam(q,[u,0,.243*t],[u,.479,.207*t],.026,black)
   }
   beam(q,[u,.43,-.237],[u,.43,.224],.024,iron)
   beam(q,[u,.408,.195],[u,.84,.289],.023,black)
   beam(q,[u,.419,-.236],[u,.638,-.186],.019,iron)
   beam(q,[u,.638,-.186],[u,.638,.236],.022,black)
  }
  for(let y of [.395,.819])box(q,0,y,.205+.207*(y-.395),1.816,.051,.052,black)
  for(let j=0;j<28;j++){
   const x=(j-13.5)*.062
   box(q,x,.432,-.006,.039,.033,.466,0x343635)
   box(q,x,.629,.231,.037,.393,.029,black).rotation.x=.218
  }
  recordParcel(q,0,.019,1.808,.559,false,2)
 }
 onSite(p,302.655,285.855,(x,s)=>tree(x,s,7.216,3.218,0x657633,31,.697,.621))
 // The pale lid curves over the long axis of the metal enclosure.
 for(let i=0;i<7;i++)patch(p,294.651+i*1.448,281.235,1.438,.567,0xc4b29e,'cement',.082)
 const casework=group(300.657,.012,287.025,-.133,p)
 box(casework,0,.064,0,.914,.124,1.224,0x95927e,'cement')
 box(casework,0,.461,0,.82,.69,1.103,0x7f877c,'sheet')
 for(let i=0;i<10;i++){
  const r=(i-4.5)*.12
  box(casework,.735*Math.sin(r),.212+.735*Math.cos(r),0,.094,.038,1.139,0xadb1a6,'sheet').rotation.z=-r
  for(let s of [-1,1])box(casework,.735*Math.sin(r),.479+.371*Math.cos(r),s*.548,.092,.677*Math.cos(r)-.478,.01,0x959c8e)
 }
 recordParcel(casework,0,0,.886,1.177,false,2)
 walkLot(p,294.321,304.424,281.356,291.881)
 seed=save
}
