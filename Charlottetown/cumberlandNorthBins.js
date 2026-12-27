// Street View source: Carts at the lane on Cumberland (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=299oVzkirMx9Kfg01iQTIg&heading=219.5&pitch=-16.5&fov=80.38
// In the Cumberland capture the bins are out and the three lids
// are closed. The last bin is turned a little further into the lane.
{
 const hold=seed
 seed=983923
 for(let [x,z,a,h,c] of [[305.217,99.218,-1.315,1.042,0x454449],[305.385,98.48,-1.401,1.047,0x494949],[305.394,97.615,-1.594,1.093,0x413f42]]){
  wheeledCart(p,x,.149,z,a,c,h)
  shade(p,x,z,1.079,1.024)
 }
 seed=hold
}
