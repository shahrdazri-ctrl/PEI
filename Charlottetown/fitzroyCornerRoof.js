// Street View source: Three meters at the corner (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=MyGhnbGPXUgig7nyU27Vlg&heading=124&pitch=4&fov=56.25
// Shingle roof with shallow soffit, drip flashing and a section
// of exposed wood in the white rake to the right of the vent.
{
 const span=Math.hypot(reach,ridge-height),a=Math.atan2(ridge-height,reach)
 for(let s of [-1,1]){
  const rafter=group(s*reach*.5,(height+ridge)*.5,-depth*.5,0,q)
  rafter.rotation.z=-s*a
  box(rafter,0,.042,.016,span+.088,.113,depth+.814,roof,'roof')
  box(rafter,0,-.043,.016,span+.041,.061,depth+.779,trim)
  for(let d of [-1,1]){
   const z=d*(depth*.5+.376)+.015
   box(rafter,0,-.033,z,span+.076,.199,.133,white)
   box(rafter,0,.064,z+d*.061,span+.077,.038,.031,aluminium)
   box(rafter,0,-.118,z+d*.054,span+.073,.034,.049,pearl)
   if(d===1&&s===1){
    const mark=group(-span*.5+1.816,-.022,z+.074,0,rafter)
    box(mark,0,0,0,.934,.159,.017,0x97836e,'wood')
    box(mark,.021,.052,.009,.874,.019,.013,0x726759)
    box(mark,-.171,.005,.009,.552,.011,.013,0x857263)
    for(let x of [-.407,-.089,.337])box(mark,x,.025,.014,.019,.018,.015,iron)
    box(mark,.462,-.024,.018,.05,.155,.012,white).rotation.z=-.078
   }
  }
  const gutter=group(s*(reach-.072),height-.036,-depth*.5,0,q)
  box(gutter,-s*.221,-.081,0,.545,.098,depth+.716,pearl)
  for(let j=-19;j<=19;j++){
   box(gutter,-s*.211,-.131,j*.33,.483,.008,.009,aluminium)
  }
  box(gutter,0,.006,0,.135,.175,depth+.788,white)
  box(gutter,s*.107,-.016,0,.116,.126,depth+.801,aluminium)
  box(gutter,s*.151,.032,0,.043,.096,depth+.831,pearl)
  box(gutter,s*.157,.074,0,.065,.021,depth+.84,white)
  for(let j=-7;j<=7;j++)box(gutter,s*.105,-.007,j*.859,.153,.151,.024,zinc)
 }
 box(q,0,ridge+.101,-depth*.5,.24,.061,depth+.825,roof,'roof')
 // Plain white downpipe, stopping just above the rear lane.
 const down=group(half-.036,0,.086,0,back)
 for(let [y,h,z] of [[3.171,4.916,0],[5.968,.262,.183]]){
  box(down,0,y,z,.093,h,.079,pearl)
  for(let x of [-.027,0,.027])box(down,x,y,z+.04,.012,h,.01,white)
 }
 beam(down,[0,5.614,0],[0,5.862,.181],.061,pearl)
 beam(down,[0,6.016,.178],[.469,6.092,.209],.061,pearl)
 beam(down,[0,.78,0],[.048,.71,.216],.058,trim)
 for(let y of [1.458,3.298,5.335])box(down,0,y,.009,.123,.03,.113,zinc)
}
