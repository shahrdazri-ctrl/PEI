// Street View source: White gable past the railing (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=MyGhnbGPXUgig7nyU27Vlg&heading=146&pitch=2&fov=28.27
// A single small white gable beyond the railing at 246. Only this
// end and a strip of the wall with a blue-green door are clear.
// The lane narrows the sightline to one useful panorama. Depth
// along that ray and the hidden end of the roof are estimates.
{
 const q=group(279.921,0,151.632,pi*.5+.016,euston)
 const chalk=0xe2e8e6,trim=0xfaf7ec,metal=0xb1b7bb,roof=0x37414f
 const a=1.183,d=3.214,eave=3.325,top=4.008
 box(q,0,.396,-d*.5,2*a-.103,.89,d-.058,0x766f69,'cement')
 box(q,0,2.028,-d*.5,2*a,2.594,d,chalk,'side')
 for(let z of [0,-d]){
  face(q,[[-a,eave,z],[a,eave,z],[0,top,z]],chalk,'side')
  for(let s of [-1,1])box(q,s*a,2.032,z,.093,2.681,.1,trim)
 }
 for(let s of [-1,1]){
  const roofSide=group(.663*s,(eave+top)*.5,-d*.5,0,q)
  roofSide.rotation.z=-s*.494
  box(roofSide,0,.045,0,1.553,.087,d+.443,roof,'roof')
  for(let v of [-1,1])box(roofSide,0,.002,(d*.5+.204)*v,1.559,.166,.089,trim)
  box(q,1.283*s,eave-.023,-d*.5,.211,.139,d+.433,trim)
 }
 box(q,0,top+.101,-d*.5,.133,.04,d+.438,roof,'roof')
 const sash=group(.031,2.809,.042,0,q)
 box(sash,0,0,0,.762,.578,.092,trim)
 box(sash,0,0,.067,.66,.483,.046,0x5f6967,'glass')
 box(sash,0,0,.093,.041,.511,.043,metal)
 box(sash,0,-.261,.075,.798,.063,.104,metal)
 const door=group(a,2.02,-1.039,pi*.5,q)
 box(door,0,0,.038,1.172,2.371,.094,trim)
 box(door,0,0,.092,1.043,2.248,.031,0x45677b)
 box(door,0,.057,.108,.911,2.054,.028,0x416375)
 box(door,.404,-.062,.141,.04,.191,.04,0x363838)
}
