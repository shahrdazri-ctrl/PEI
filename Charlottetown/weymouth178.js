// Street View source: 178 Weymouth Street (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=AmgRchtqZ5VCTk6T0TWsxA&heading=16&pitch=7&fov=88.4
// The narrow dormer sits over only the right part of the roof. The
// vertical downpipe on its left separates the top floor from bare shingles.
{
 const p=weymouth,save=seed
 seed=398860
 const red=0x953934,rust=0x8e302d,whitewood=0xe9e9e5,pale=0xc8d1d6,dark=0x303237,ash=0x53423a
 const q=group(-163.646,0,14.967,pi,p)
 const w=10.049,d=9.638,base=.668
 box(q,0,.329,-d*.5,w,.683,d,ash,'redBlock')
 box(q,0,3.469,-d*.5,w,5.626,d,red,'cedar')
 shade(q,0,-d*.5,15.267,14.844)
 box(q,0,.681,.039,w+.046,.081,.139,rust)
 box(q,0,6.193,.103,w+.296,.19,.362,whitewood)
 box(q,0,6.309,.196,w+.379,.113,.229,pale)
 for(let s of [-1,1]){
  box(q,s*5.019,3.366,.036,.137,5.887,.112,whitewood)
  box(q,5.104*s,3.19,-.276,.089,5.853,.079,pale)
  beam(q,[5.104*s,6.107,-.276],[s*5.088,6.279,.215],.04,pale)
  beam(q,[5.104*s,.337,-.276],[s*5.127,.246,.296],.043,whitewood)
 }
 const west=group(-w*.5,0,-d*.5,-pi*.5,q)
 const east=group(w*.5,0,-d*.5,pi*.5,q)
 gable(west,d,w,6.249,4.324,red,dark)
 const projection=group(1.651,6.364,.039,0,q)
 // Dormer cheeks reach the slope under the upper edge of the cap.
 box(projection,0,1.265,-1.826,6.773,2.524,3.703,red,'cedar')
 box(projection,0,.034,.041,6.904,.124,.143,dark,'roof')
 for(let s of [-1,1])box(projection,s*3.396,1.287,.031,.123,2.573,.122,whitewood)
 box(projection,0,2.538,.079,7.167,.176,.258,whitewood)
 box(projection,0,2.636,.163,7.173,.063,.193,pale)
 box(projection,0,3.149,-2.059,7.164,.157,4.736,dark,'roof').rotation.x=.23
 for(let s of [-1,1]){
  const x=3.396*s
  face(projection,[[x,2.456,.033],[x,3.687,-4.494],[x,2.456,-4.494]],red,'cedar')
  box(projection,x,3.08,-2.051,.14,.211,4.598,whitewood).rotation.x=.23
 }
 function sash(a,x,y,b,h,split=1,blinds=false,short=false){
  const g=group(x,y,.054,0,a)
  box(g,0,0,.008,b,h,.135,whitewood)
  box(g,0,-h*.5+.021,.078,b+.071,.073,.156,pale)
  box(g,0,h*.5-.027,.05,b+.024,.077,.149,whitewood)
  for(let j=0;j<split;j++){
   const x0=b*((j+.5)/split-.5),dx=b/split-(split>1?.148:.247),dy=h-.252
   box(g,x0,.007,.086,dx,dy,.034,short?0x303339:0x26282c,'glass')
   box(g,x0,dy*.23,.102,dx-.015,dy*.454,.029,blinds?0xbca882:0x516575,'glass')
   if(blinds)for(let k=0;k<18;k++)box(g,x0,.077+k*(dy*.417/18),.119,dx-.057,.012,.013,0xbdb198)
   box(g,x0,.02,.131,dx+.015,.042,.039,pale)
   if(!short){
    box(g,x0,dy*.252,.129,.018,dy*.469,.029,pale)
    box(g,x0,dy*.306,.126,dx,.018,.025,0xb3bfbe)
   }
   box(g,x0,-dy*.463,.115,dx,.019,.017,0x625350)
  }
 }
 for(let [x,b] of [[-3.896,1.093],[-2.264,1.069],[2.191,1.075],[3.896,1.077]]){
  sash(q,x,2.365,b,1.817,1,x>0)
  sash(q,x,5.124,b,1.781,1,x>2.77)
 }
 sash(projection,-1.675,1.637,1.714,1.442,2)
 sash(projection,2.03,1.63,1.801,1.497,2)
 // Service conduit on the wall facing the concrete drive, low and high
 // square openings and a wood gate across the gap to the next house.
 sash(west,.179,7.96,.725,1.619,1,false,true)
 sash(west,-1.398,4.85,.679,.517,1,false,true)
 box(west,-.071,4.084,.09,d-.423,.059,.07,0x444242)
 box(west,3.776,4.979,.103,.059,1.808,.073,0x45413f)
 beam(west,[3.776,5.867,.103],[4.473,5.922,.124],.026,0x44433f)
 for(let x of [-2.962,-1.451,-.033,1.533,2.972])box(west,x,4.085,.128,.041,.103,.038,0x9f9688)
 for(let z of [0,.074,.137]){
  const point=k=>[4.554+.253*Math.cos(k*tau/16),5.92+.197*Math.sin(k*tau/16),.172+z]
  for(let i=0;i<16;i++)beam(west,point(i),point(i+1),.015,0x262329)
 }
 box(q,1.64,3.864,.116,.234,.207,.165,0x5d6261)
 box(q,1.639,3.852,.204,.189,.174,.022,0x8b8b81)
 post(q,1.543,4.852,.141,.019,2.177,0x373537)
 for(let x of [.261,1.979,3.702]){
  sash(east,x,2.303,.873,1.754,1,false,true)
  sash(east,x+.252,5.097,.888,1.524,1,false,true)
 }
 for(let x of [-1.497,-.078])sash(east,x,7.466,.751,1.604,1,false,true)
 for(let x of [4.233,4.357]){
  post(east,x,2.653,.119,.019,4.827,0x50423c)
  box(east,x,2.013,.173,.116,.24,.102,0x756d68)
 }
 seed=save
}
