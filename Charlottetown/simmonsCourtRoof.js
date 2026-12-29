// Street View source: Two caps above the terrace (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=FhUciymOJuDeyF9zhVIFGw&heading=320.67&pitch=8.64&fov=25.5
// The dark edge of the fitting on either side of the door appears
// to be in the same part of the sky from the next camera west.
// Matching these as one would put a post across the lower panes.
// Retain the two silhouettes. Their shapes behind the parapet
// and the join to the existing roof on Kent are estimates.
{
 const p=group(0,1.2,0,0,euston)
 const roof=new T.BoxGeometry(1,1,1,18,1,10),a=roof.attributes.position
 for(let j=0;j<a.count;j++){
  const t=a.getZ(j)+.5,x=235.241+(a.getX(j)+.5)*20.11
  a.setXYZ(j,x,12.389+.182*a.getY(j),284.606+(courtBack(x)-.147-284.606)*t)
 }
 roof.computeVertexNormals()
 part(p,roof,0,0,0,1,1,1,0x817b71,'roof')
 // Short returns joining the existing Kent parapet, up to the
 // inside of the capping. The high part over the western window
 // is recessed from the wall below it.
 const back=group(235.245,0,294.981,pi/2,p)
 box(back,5.127,11.394,-.076,10.26,2.228,.152,0xbaa998,'cement')
 box(back,5.127,12.544,-.083,10.26,.083,.231,0xbcb8af)
 const grey=0x9a9997,ice=0xd9d9d2
 function cap(x,y,z,h){
  box(p,x,12.531,z,.813,.145,.759,0x888784,'roof')
  post(p,x,12.621,z,.343,.072,0x858486)
  post(p,x,(12.653+y)/2,z,.299,y-12.653,ice)
  post(p,x,y-.087,z,.315,.068,grey)
  const ring=new T.CylinderGeometry(.308,.383,.114,22)
  part(p,ring,x,y+.057,z,1,1,1,0xa2a4a4,'paint')
  for(const [u,r,w,c] of [[.116,.387,.032,0x72777b],[.187,.372,.105,ice],[.269,.391,.065,0xadaeb0],[.356,.351,.111,ice]])
   post(p,x,y+u,z,r,w,c,'paint')
  part(p,new T.SphereGeometry(1,16,8),x,y+.41,z,.352,h,.352,0xecece6)
 }
 cap(240.952,13.614,293.301,.11)
 cap(246.261,13.933,288.287,.097)
 // Shallow crown just visible against the trees above the eastern
 // sash. Its position along the line of sight is poorly constrained.
 post(p,254.369,12.736,292.924,.421,.563,0xdddcd6)
 part(p,new T.SphereGeometry(1,16,8),254.369,13.011,292.924,.425,.186,.425,0xf1eee3)
 box(p,246.939,12.76,292.908,1.282,.555,.946,0xc9c6bc)
 box(p,246.947,13.039,292.916,1.332,.04,1.033,0xe0dfd4)
}
