// Street View source: Pale cord below the eave and behind the rails (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=mmNFoqGwdv8XZFS6rl-cAw&heading=13.19&pitch=-1.94&fov=25.5
// Faint arcs below the lowest beam. The near one appears almost
// end on. The low point of the next one can be seen below the leaves
// from two stations to the west. The attachment detail is hidden.
{
 const p=group(0,1.2,0,0,euston)
 function cord(pts,r,c){
  const curve=new T.CatmullRomCurve3(pts.map(a=>v(...a)))
  part(p,new T.TubeGeometry(curve,22,r,7,false),0,0,0,1,1,1,c)
 }
 const pale=0xa99474,brown=0x725439
 cord([[251.608,2.8,340.789],[251.56,2.701,340.778],[251.797,2.581,341.009],
  [252.023,2.606,341.114],[252.261,2.701,341.105],[252.273,2.921,341.094]],.014,pale)
 cord([[251.93,2.763,340.535],[251.91,2.676,340.61],[251.953,2.617,340.834],
  [251.937,2.649,341.057],[251.949,2.682,341.18],[251.937,2.75,341.24]],.026,0xaa8d69)
 cord([[251.9,2.732,342.105],[251.885,2.688,342.143],[251.898,2.432,342.121],
  [251.889,2.41,342.117],[251.876,2.448,342.068],[251.898,2.677,342.076],
  [251.908,2.735,342.071]],.013,pale)
 // Round dark outline just ahead of the right jamb.
 const rim=[[251.875,2.729,343.108],[251.876,2.684,343.322],[251.878,2.586,343.425],
  [251.874,2.443,343.16],[251.871,2.474,343.085],[251.879,2.599,342.903],
  [251.871,2.696,342.943],[251.875,2.729,343.108]]
 cord(rim,.019,brown)
 for(let j=1;j<rim.length;j++)face(p,[[251.882,2.606,343.153],rim[j],rim[j-1]],0x4e4c37)
 cord([[251.87,2.735,342.642],[251.864,2.557,342.653],[251.863,2.336,342.634],
  [251.859,2.251,342.59]],.012,0x96825d)
}
