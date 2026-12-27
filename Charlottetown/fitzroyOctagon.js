// Street View source: Octagon at 246 (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=ab5YCdIfTj5fdgIRdaAy9Q&heading=130&pitch=4&fov=59.49
// Number 246, with a high gable at each end and a long, much
// shallower roof continuing down the rear. The ridge tilts away
// from the street. Only the left end of the lower roof is exposed.
let octagonGrade
{
 const keep=seed
 seed=246031
 const q=group(276.702,0,135.885,pi-.035,euston)
 const half=4.411,depth=5.478,centre=depth*.5
 const eave=6.167,ridge=9.302,low=3.6,back=9.971
 const left=group(-half,0,0,-pi*.5,q),right=group(half,0,0,pi*.5,q)
 const siding=0xa6b0b5,white=0xf3f6f4,frost=0xdce4e4,steel=0x6e797f
 const dark=0x262c30,lead=0x9ea7aa,shadow=0x5d676b,zinc=0xb8c1c4
 const shingle=0x535967,ash=0x424950,glass=0x2e3d49,grey=0x8f979c
 // Continuous parged plinth under the main volume and the lean-to.
 box(q,0,.356,-back*.5,half*2-.06,.754,back-.04,0x998f7d,'cement')
 box(q,0,(.631+eave)*.5,-centre,half*2,eave-.631,depth,siding,'side')
 box(q,0,(.63+low)*.5,-(depth+back)*.5,half*2,low-.63,back-depth,siding,'side')
 box(q,0,.658,.011,half*2,.065,.039,grey)
 for(let s of [-1,1]){
  const wall=s===1?right:left
  box(wall,.018,3.39,.004,.149,5.556,.118,white)
  box(wall,s*back,2.097,.014,.121,3.044,.121,white)
  // Subdivide the gable for contact shading around the inset door.
  for(let j=0;j<8;j++){
   const at=(t,k)=>[s*centre*(1+k*(1-t)),eave-.012+t*(ridge-eave+.024),.002]
   for(let a=-4;a<4;a++){
    const pts=[at(j/8,a/4),at(j/8,(a+1)/4),at((j+1)/8,(a+1)/4)]
    if(j!==7)pts.push(at((j+1)/8,a/4))
    face(wall,s===1?pts:pts.reverse(),siding,'side')
   }
  }
  const height=5.976
  for(let j=0;j<8;j++){
   const at=(k,t)=>[s*(depth+k/8*(back-depth)),low-.012+(height-low)*(1-k/8)*t,.071]
   const pts=[at(j,0),at(j+1,0)]
   if(j<7)pts.push(at(j+1,1))
   pts.push(at(j,1))
   face(wall,s===1?pts:pts.reverse(),siding,'side')
  }
  box(wall,s*depth,4.817,.076,.192,2.419,.223,frost)
  box(wall,s*(depth+.082),4.83,.184,.018,2.36,.03,zinc)
  box(wall,s*(back+depth)*.5,low-.028,.076,back-depth,.097,.184,shadow)
  box(wall,s*(back+depth)*.5,low+.023,.113,back-depth,.046,.106,zinc)
 }
 const reach=centre+.314,rise=ridge-eave+.064,span=Math.hypot(reach,rise)
 for(let s of [-1,1]){
  const roof=group(0,ridge-rise*.5,-centre+s*reach*.5,0,q)
  roof.rotation.x=s*Math.atan2(rise,reach)
  box(roof,0,.033,0,2*half+.743,.126,span+.047,shingle,'roof')
  box(roof,0,-.072,0,2*half+.695,.09,span+.014,zinc)
  for(let a of [-1,1]){
   const trim=group(a*(half+.355),0,0,0,roof)
   box(trim,0,-.017,0,.117,.214,span+.088,white)
   box(trim,.047*a,.058,0,.067,.043,span+.096,lead)
   box(trim,-.114*a,-.117,0,.297,.043,span+.083,frost)
   const wall=a===1?right:left
   const x=a*(centre-s*reach)
   const at=(u,y)=>[x+u*s*a,eave+y,.41]
   const pts=[at(-.012,-.198),at(.412,-.198),at(.412,.295)]
   face(wall,s*a===1?pts:pts.reverse(),white)
   box(wall,x+.388*s*a,eave+.046,.313,.062,.464,.209,frost)
  }
  const edge=group(0,eave,-centre+s*reach,0,q)
  box(edge,0,-.052,-s*.136,2*half+.714,.239,.351,frost)
  box(edge,0,-.047,.067*s,2*half+.769,.194,.103,white)
  box(edge,0,-.003,s*.123,2*half+.796,.088,.146,zinc)
  box(edge,0,.022,s*.199,2*half+.784,.044,.039,white)
  box(edge,0,.076,s*.074,2*half+.756,.028,.132,lead)
  for(let j=-5;j<=5;j++)box(edge,j*.844,-.068,s*.159,.029,.147,.08,frost)
 }
 box(q,0,ridge+.077,-centre,2*half+.813,.083,.163,ash,'roof')
 // INCLUDE fitzroyOctagonShed
 // INCLUDE fitzroyOctagonSashes
 // INCLUDE fitzroyOctagonDoor
 // INCLUDE fitzroyOctagonPower
 // INCLUDE fitzroyOctagonBalcony
 // INCLUDE fitzroyOctagonPump
 // INCLUDE fitzroyOctagonGarden
 shade(q,0,-back*.5,half*2+2.44,back+2.083)
 seed=keep
}
