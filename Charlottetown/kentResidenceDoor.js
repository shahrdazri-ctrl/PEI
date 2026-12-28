// Street View source: Entrance at the brick return (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=g0WZlDWuHw2jodmGtx2vNQ&heading=126&pitch=-2&fov=31.12
// Low hall entrance behind the three brick piers of the gate. The
// left edge of the glazed door and a pale wheeled cart show between
// the open bin and the canopy in the two views along Kent.
{
 const p=group(0,2.67,0,0,euston)
 const door=group(417.879,-.831,297.619,-pi/2-.012,p)
 const trim=0xd9d3be,seal=0x655f51
 box(door,0,0,-.021,1.239,2.281,.127,seal)
 box(door,0,-.018,.058,1.085,2.134,.048,0xa6a18d)
 for(let s of [-1,1]){
  box(door,s*.574,0,.076,.093,2.288,.148,trim)
  box(door,s*.473,.174,.096,.046,1.664,.032,trim)
  box(door,s*.432,.174,.102,.031,1.577,.026,seal)
  box(door,0,.174+s*.807,.095,.936,.053,.034,trim)
 }
 box(door,0,1.088,.076,1.191,.119,.148,trim)
 box(door,0,1.225,.053,1.486,.181,.168,0x854c3e,'faceBrick')
 box(door,0,-1.072,.164,1.256,.051,.211,0xaaa89f,'cement')
 part(door,plane,0,.174,.113,.833,1.568,1,0x363d42,'glass')
 box(door,0,-.911,.096,1.023,.241,.019,0x85847e,'sheet')
 box(door,-.472,.043,.164,.058,.342,.043,seal)
 for(let y of [-.114,.196])beam(door,[-.47,y,.145],[-.47,y,.245],.019,iron)
 beam(door,[-.47,-.114,.245],[-.47,.196,.245],.021,0xafa692)
 // Small cart against the wall. The bin lid tilts up toward the walk.
 const cart=group(417.551,-1.924,293.791,-pi/2-.012,p)
 const dark=0x656460
 for(let s of [-1,1]){
  for(let d of [-1,1]){
   box(cart,.477*s,.156,.294*d,.056,.187,.047,dark)
   post(cart,.477*s,.073,.294*d,.072,.057,iron).rotation.z=pi/2
  }
  box(cart,0,.637,s*.355,1.047,.886,.052,0xb3b0a1,'sheet')
  box(cart,s*.512,.637,0,.052,.886,.688,0xbdb7a6,'sheet')
  beam(cart,[-.512,.27,s*.384],[.494,.947,s*.384],.012,0x919087)
 }
 box(cart,0,.199,0,1.09,.098,.781,0x908d82,'sheet')
 box(cart,0,1.074,0,1.103,.063,.819,0xcec9b9,'sheet')
 box(cart,0,1.166,0,1.119,.047,.85,0x948e80,'sheet').rotation.z=-.129
 box(cart,-.416,1.251,.021,.045,.032,.327,dark).rotation.z=-.129
 recordParcel(cart,0,0,1.099,.815,false,2)
}
