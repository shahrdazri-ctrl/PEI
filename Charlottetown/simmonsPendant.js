// Street View source: Pale hanging object beside the dark fork (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=FhUciymOJuDeyF9zhVIFGw&heading=337.12&pitch=-1.01&fov=25.5
// The shape is barely 25 pixels high in the view along the boards.
// The curved outline and the yellow edge are clearer than the
// material, use or exact form of the lower opening.
{
 const p=group(0,1.2,0,0,euston)
 const q=group(245.717,2.532,337.686,-.56,p)
 // Fit the suspension, neck, lower tip and side tangents together.
 // Their independent depth errors would tilt the line out of plumb.
 const eye=[245.717,2.58,337.686]
 beam(p,[245.717,2.656,337.686],eye,.0046,0x695d42)
 beam(p,eye,[245.717,2.532,337.686],.005,0x88734f)
 post(p,...eye,.012,.023,0x755f3d)
 const bell=new T.LatheGeometry([[.069,-.239],[.074,-.224],[.069,-.171],
  [.058,-.12],[.045,-.056],[.027,-.028],[.014,-.012],[0,-.012]].map(a=>new T.Vector2(...a)),22)
 part(q,bell,0,0,0,1,1,1,0xddd7a7)
 post(q,0,-.009,0,.021,.025,0xac9244)
 post(q,0,-.221,0,.074,.029,0xab903c)
 post(q,0,-.236,0,.067,.005,0x66552c)
 post(q,0,-.238,0,.017,.019,0xb09442)
 for(let j=0;j<8;j++){
  const a=pi*j/4
  beam(q,[.036*Math.cos(a),-.048,.036*Math.sin(a)],
   [.072*Math.cos(a+.067),-.238,.072*Math.sin(a+.067)],.0031,0xc4b368)
 }
}
