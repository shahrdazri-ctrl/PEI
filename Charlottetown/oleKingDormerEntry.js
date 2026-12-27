// Street View source: Red transom, lanterns and landing (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=htoOxSD3mlGxFm2gyeYpfQ&heading=336&pitch=-5&fov=69.0
// Paired carriage lanterns, red transom panes and the low timber landing.
// From this angle the thin sheet under the bottom tread is visible.
{
 const p=euston,save=seed
 seed=3819490
 const q=group(86.351,0,182.831,0,p)
 const casing=0xf2eee3,brass=0x847054,dark=0x282729
 box(q,0,2.063,.072,1.069,2.623,.132,casing)
 box(q,0,1.918,.145,.889,2.105,.051,0x6d6258)
 box(q,0,1.902,.178,.849,2.052,.052,0xefe9e2)
 for(let s of [-1,1]){
  for(let j of [1.403,2.366]){
   box(q,s*.185,j,.207,.307,.762,.016,0xded9d0)
   box(q,s*.185,j,.223,.26,.714,.025,casing)
  }
  box(q,s*.518,2.095,.122,.089,2.582,.117,casing)
  const lamp=group(s*.681,2.601,.21,0,q)
  box(lamp,0,0,-.061,.143,.361,.127,dark)
  box(lamp,0,0,.049,.117,.231,.139,0xefe2c1,'lamp')
  for(let j of [-1,1]){
   box(lamp,j*.066,0,.117,.014,.242,.019,dark)
   box(lamp,0,j*.134,.041,.166,.031,.17,dark)
  }
 }
 box(q,0,3.397,.136,1.219,.084,.163,casing)
 for(let j=-1;j<2;j++)box(q,j*.261,3.174,.161,.236,.226,.027,j===0?0x252c35:0x7e3930,'glass')
 box(q,0,2.994,.173,.921,.064,.084,0xebe7e0)
 post(q,.331,1.941,.273,.043,.103,dark).rotation.x=pi*.5
 box(q,.331,1.893,.295,.059,.192,.041,dark)
 post(q,.326,1.893,.321,.032,.092,brass).rotation.x=pi*.5
 post(q,0,2.337,.262,.043,.066,dark).rotation.x=pi*.5
 part(q,new T.TorusGeometry(.037,.009,5,10),0,2.293,.293,1,1,1,brass)
 const timber=0x988471
 box(q,0,.512,.871,2.089,.51,1.758,0x8c7864,'wood')
 for(let j=0;j<13;j++)box(q,0,.791,.076+j*.135,2.14,.061,.127,pick([0xae9579,0xb4a089,0xb59e85]),'wood')
 for(let s of [-1,1]){
  for(let z of [.149,.951,1.672]){
   box(q,s*.961,1.195,z,.088,.881,.091,timber,'wood')
   box(q,s*.961,.686,z,.091,.227,.111,0x806d56)
  }
  box(q,s*.966,1.661,.899,.148,.067,1.742,0xb9a287,'wood')
  box(q,s*.75,1.669,1.687,.521,.066,.121,0xc5b39c,'wood')
  box(q,s*.526,1.232,1.68,.087,.822,.091,timber,'wood')
 }
 for(let j=0;j<4;j++){
  const y=.694-.141*j
  box(q,0,y-.134,1.91+.291*j,.987,.254,.282,timber,'wood')
  for(let k of [-1,1])box(q,0,y+.004,1.907+.291*j+k*.074,1.019,.052,.145,0xc2a887,'wood')
 }
 for(let i=0;i<2;i++)box(q,0,.216,3.012+.371*i,.947,.076,.36,0xad937f,'cement')
 seed=save
}
