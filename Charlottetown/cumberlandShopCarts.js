// Street View source: Three carts behind the grocery (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=299oVzkirMx9Kfg01iQTIg&heading=233&pitch=-6.5&fov=25.78
// The three carts in shadow along the rear wall are separate from
// the dark grey carts at the curb on the other side of the tree.
{
 const keep=seed
 seed=59881
 const carts=[[299.561,97.725,3.081,0x344533,1.009],
  [298.864,97.838,3.164,0x343638,1.05],
  [298.059,97.938,3.225,0x3d3c40,1.051]]
 for(let [x,z,a,c,h] of carts){
  const y=laneH(x,z)
  wheeledCart(p,x,y,z,a,c,h,x>299?.049:0)
  const marks=group(x,y,z,a,p)
  for(let i=0;i<9;i++){
   box(marks,range(-.174,.184),h-.003,range(-.288,.304),range(.018,.056),.006,.01,0x52534e)
  }
 }
 const label=group(299.561,laneH(299.561,97.725),97.725,3.081,p)
 // A pale folded flap on the edge of the nearest green lid.
 box(label,-.154,1.047,-.064,.16,.031,.25,0xd5d7cc).rotation.x=.094
 box(label,-.195,1.073,-.112,.099,.031,.123,0xc0c5ba).rotation.x=.182
 box(label,-.287,.832,.057,.012,.069,.043,0xb7b6a9).rotation.x=.312
 seed=keep
}
