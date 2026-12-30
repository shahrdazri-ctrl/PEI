// Street View source: Window cooler beside the entrance arch (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=0-8xuxVgYjHyT2gmc0vwCw&heading=354.89&pitch=14.66&fov=25.5
// The pale side fillers have a thin black line below the rail.
// The dark return with the pale oblong mark shows how far the
// casing projects. Only its lower edge is visible on the east.
{
 const p=vocationalEastPlane()
 const white=0xf2f2ec,fold=0xd0d0c9,lip=0x919593,dark=0x333d3e
 const c=270.395
 box(p,c,8.378,-.166,.859,.402,.021,white)
 box(p,c,8.565,-.141,.868,.048,.05,0xe1e1da)
 box(p,c,8.54,-.124,.857,.014,.023,0x4e5756)
 for(const d of [-1,1]){
  const x=c+.327*d
  box(p,x,8.349,-.144,.196,.347,.024,white)
  box(p,x-.088*d,8.35,-.129,.013,.346,.01,lip)
 }
 const q=group(c,8.369,-.046,0,p)
 q.rotation.x=.046
 box(q,0,0,0,.451,.351,.224,fold)
 box(q,0,-.169,-.018,.462,.021,.267,0xbcbcad)
 box(q,0,-.181,-.003,.427,.01,.228,0x787e72)
 box(q,0,.168,.003,.455,.02,.235,white)
 // Framed grille on the front. The views support the outline and
 // dark interior, but the pitch and count of the wires are estimates.
 box(q,0,-.007,.115,.396,.29,.016,0xe8e7dc)
 box(q,0,-.007,.124,.359,.256,.012,0x5d6663)
 for(let i=-8;i<=8;i++)
  box(q,i*.0204,-.007,.132,.004,.259,.005,0xb4b7b0)
 for(let j=-6;j<=6;j++)
  box(q,0,-.007+j*.0196,.135,.36,.006,.006,0xc0c1b9)
 for(const d of [-1,1]){
  box(q,d*.187,-.007,.131,.014,.276,.018,white)
  box(q,0,-.007+d*.133,.131,.378,.012,.018,white)
  for(const h of [-.153,.146])
   post(q,.206*d,h,.116,.005,.011,0x70706c).rotation.x=pi/2
 }
 // Slots on the visible side, with a pale plate near the top.
 box(q,-.229,-.02,-.009,.01,.214,.171,dark)
 for(let i=0;i<9;i++)
  box(q,-.236,-.02,-.083+i*.018,.007,.209,.005,0x596465)
 box(q,-.241,.054,-.032,.005,.034,.076,0xc7c9c2)
 box(q,-.244,.049,-.03,.002,.005,.051,0x828780)
}
