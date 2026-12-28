// Street View source: The striped wall on Weymouth (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=uOYu0332Cq_PF_LPX2SmZA&heading=8&pitch=8&fov=96.92
// Long western wall. The signs sit above the metal strips, with the
// red stripe aligned with the middle band of the curtain wall.
{
 const p=euston,old=seed
 seed=215193
 const zinc=0xdedfe4,lip=0xf6f5f0,steel=0x878c95
 const red=0xa3313c
 function skin(q,x0,x1,y0,y1,c=zinc,ribs=true){
  const w=x1-x0,h=y1-y0,y=(y1+y0)*.5
  box(q,x0+w*.5,y,-.057,w,h,.107,c,'sheet')
  // Set out from one origin. Re-dividing each band independently
  // misaligns the ribs at the top of the entrance and parapet step.
  const pitch=.168
  for(let j=0;(j+.5)*pitch<w-.012;j++){
   const x=x0+(j+.5)*pitch
   box(q,x,y,-.001,.014,h,.006,c,'sheet')
   if(ribs&&j%3===1)box(q,x+.012,y,-.003,.007,h,.004,0xb8bac2,'sheet')
  }
 }
 const wall=group(168.355,0,92.08,-pi*.5-.01396,p)
 const w=13.985
 // Continuous mass, upstand and cap. The brickwork north of this
 // plane is lower. The short exposed end up high is red.
 box(wall,w*.5,5.026,-7.991,w,10.471,15.749,0x6a6664)
 box(wall,w*.5,.428,-.091,w,1.022,.133,0x53555f,'cement')
 skin(wall,0,w,.952,6.522)
 skin(wall,0,w,6.524,7.066,0xc6343f,false)
 skin(wall,0,w,7.068,7.512)
 skin(wall,0,w,7.514,9.302,0x13377b,false)
 skin(wall,0,w,9.304,10.674)
 for(let y of [.952,10.635]){
  box(wall,w*.5,y,-.036,w,.089,.144,y<1?0xb2bac1:zinc)
  box(wall,w*.5,y+.033,.038,w,.013,.015,lip)
 }
 for(let x of [0,w])box(wall,x,5.828,-.051,.072,9.75,.167,lip)
 box(wall,w*.5,10.479,-.108,w,.455,.176,zinc)
 box(wall,w*.5,10.689,-.117,w+.044,.051,.317,lip)
 box(wall,w*.5,10.245,-7.948,w-.11,.147,15.394,0x818389,'roof')
 // End face of the tall red metal wall visible above the lower wing.
 const returnWall=group(184.037,0,92.324,pi-.014,p)
 skin(returnWall,0,15.604,6.542,10.314,red,false)
 box(returnWall,7.829,10.343,.042,15.727,.182,.18,0xb8bcc2)
 box(wall,5.371,9.514,.071,.184,.082,.169,steel)
 box(wall,5.371,9.48,.167,.101,.077,.061,0xc9d6d7)
 // INCLUDE adlOval
 // INCLUDE adlFrontSkin
 seed=old
}
