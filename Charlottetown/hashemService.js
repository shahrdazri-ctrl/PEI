// Street View source: Power lines over the gable (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=MyGhnbGPXUgig7nyU27Vlg&heading=335&pitch=27.5&fov=72.44
// The thicker conduit bends to the left of the west sash. The
// service loop rises to a second hook just below the attic window.
{
 const lead=0x38393c,coal=0x292c30
 const eye=(x,y,z)=>{
  box(q,x,y,.039,.069,.044,.062,zinc)
  beam(q,[x,y,.043],[x,y,z],.008,iron)
  post(q,x,y,z,.017,.047,lead)
 }
 hashemLead(q,[[-4.068,2.551,.109],[-4.06,3.88,.108],[-4.041,4.254,.109],
  [-3.997,5.182,.102],[-3.955,5.326,.106],[-3.897,5.405,.108],[-2.739,6.626,.108]],.024,0x4d5360)
 for(let y of [2.719,3.813,4.278,4.803,5.166]){
  box(q,-4.076+(y-2.551)*.029,y,.082,.112,.022,.098,iron)
 }
 for(let [x,y,z] of [[-2.739,6.626,.109],[-1.497,7.617,.232],[-3.942,5.887,.306],[-4.274,4.689,.226]])eye(x,y,z)
 for(let i=0;i<2;i++){
  const dz=i*.022,dh=i*.037
  hashemLead(q,[[-2.729,6.631,.111],[-2.702,6.523,.175],[-2.62,6.456+dh,.224],
   [-2.505,6.427+dh,.271],[-2.362,6.409+dh,.294],[-2.198,6.425+dh,.287],
   [-2.064,6.47+dh,.246],[-1.902,6.553+dh,.238],[-1.739,6.701,.212],
   [-1.595,6.902,.208+dz],[-1.52,7.14,.199+dz],[-1.508,7.368,.214],[-1.579,7.571,.242],
   [-1.657,7.623,.227],[-1.497,7.617,.232]],.008,coal)
 }
 // Smaller conductors are clipped to the clapboards at the top of
 // the sign panel, each with a slightly different sag.
 for(let j=0;j<3;j++){
  const w=.031*j
  hashemLead(q,[[-4.059,4.271,.106],[-3.927,4.235,.112],[-3.731,4.207+w,.092],
   [-3.429,4.123+w,.107],[-3.032,4.128-w,.109],[-2.959,4.107,.097],[-2.785,4.17-w,.072],[-2.658,4.207,.068]],.006,lead)
 }
 hashemLead(q,[[-4.068,2.522,.137],[-4.14,2.722,.159],[-4.101,3.649,.151],
  [-4.042,4.177,.15],[-3.975,4.497,.123],[-4.058,5.083,.126],[-3.921,5.685,.204],[-3.942,5.887,.306]],.007,iron)
 hashemLead(q,[[-4.234,2.223,.083],[-4.26,3.327,.148],[-4.244,4.542,.16],[-4.274,4.689,.226]],.006,coal)
 // Land the three air spans on the same inclined mast as the
 // through lines, without tilting the building with the road.
 const at=y=>[283.383-.039*y,y+.126,115.707+.1514*y]
 serviceLine(euston,at(7.532),[292.859,7.617,112.612],.282,.012,coal)
 serviceLine(euston,at(6.541),[290.412,5.887,112.651],.311,.007,lead)
 serviceLine(euston,at(6.341),[290.082,4.689,112.566],.284,.008,coal)
}
