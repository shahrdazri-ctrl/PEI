// Street View source: Recessed doorway under the green roof (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=rbUwgPF3Xun4_1FzV25OtQ&heading=242&pitch=3&fov=42.57
// Recessed centre bay on the end facing Queen. The projection,
 // central sash and green half roof are visible above the covered door.
{
 const save=seed
 const redSiding=0x993b3b,roofGreen=0x42564a
 for(let y of [1.426,4.353,7.158]){
  for(let x of [-15.124,-11.229,-7.673,2.053,5.552,9.103,12.676,15.871]){
   const pair=x===-11.229||x===2.053||x===9.103||x===15.871
   pane(end,x,y,.021,pair?2.027:.862,1.382,pair?2:1)
  }
 }
 const tower=group(-3.091,0,0,0,end)
 // Dark finished soffit, a pair of glazed doors and shaded planting
 // beneath the overhang. Depth is estimated from the oblique view.
 box(tower,0,6.508,.954,5.671,7.827,2.102,redSiding,'side')
 box(tower,0,2.609,.956,5.673,.098,2.221,0x423635)
 box(tower,0,1.294,.063,5.561,2.559,.092,0x39282a)
 for(let s of [-1,1]){
  box(tower,2.819*s,5.113,1.974,.135,10.222,.116,0xf1e9d6)
  box(tower,2.878*s,1.246,.976,.169,2.494,2.116,redSiding,'side')
  pane(tower,2.012*s,4.319,2.031,.615,1.324,1)
  box(tower,1.202*s,3.378,2.237,.103,.401,.422,white)
  box(tower,1.202*s,4.691,2.632,.115,2.163,.105,white)
  const leaf=group(-1.409+.447*s,.076,.16,0,tower)
  door(leaf,0,0,0,0x453c3a,true)
  box(leaf,0,1.058,.161,.824,1.964,.051,0x292c2b,'glass')
  box(leaf,0,.888,.194,.834,.092,.024,iron)
  post(leaf,-.296*s,.963,.244,.026,.291,0xb0a488)
 }
 box(tower,0,.041,1.272,5.71,.103,2.576,0xb6afa1,'cement')
 box(tower,0,4.403,2.336,2.419,1.948,.794,redSiding,'side')
 pane(tower,0,4.378,2.763,1.832,1.416,2)
 box(tower,0,3.368,2.516,2.673,.109,.671,white)
 box(tower,0,9.364,2.06,5.282,1.897,.17,redSiding,'side')
 function slope(y,z,w,run,rise){
  const a=group(0,y,z,0,tower)
  a.rotation.x=Math.atan2(rise,run)
  const len=Math.hypot(run,rise)
  box(a,0,0,-len*.5,w,.139,len,roofGreen,'roof')
  box(a,0,0,.014,w,.187,.107,white)
  for(let s of [-1,1])box(a,s*w*.5,0,-len*.5,.13,.15,len,white)
 }
 slope(5.375,3.475,6.243,1.615,3.038)
 slope(10.467,2.275,5.783,4.689,2.564)
 const bed=group(1.368,.069,2.73,0,tower)
 box(bed,0,.163,0,2.852,.307,1.375,0x7c624b,'wood')
 box(bed,0,.334,0,2.776,.047,1.318,0x473628,'lot')
 for(let j=0;j<8;j++){
  const crown=new T.DodecahedronGeometry(1)
  part(bed,crown,-1.178+j*.338,.594,range(-.242,.242),.321,range(.31,.581),.424,pick([0x424c2b,0x6b4f33,0x7d672e]))
 }
 luminaire(tower,-1.421,2.511,1.326)
 seed=save
}
