// Street View source: Weeds below the green siding (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=ZpA53qO_0wRm2CtN0A0iaw&heading=68&pitch=-4&fov=49.58
// Grass and straw along the foundation, interrupted by the bottom of
// the service pipe. The concrete footpath is part of edward50Lane.
{
 const p=euston,save=seed
 seed=471212
 walkLot(p,466.88,482.68,209.17,218.433)
 const olive=[0x78602e,0x545520,0x827c36,0x7b7832,0x646121]
 const straw=[0xb79b6e,0x97734a,0x887655,0x977c48,0xb39762]
 for(const [x,z,u,v,width,h,n] of [[472.043,209.112,472.261,212.303,.316,.664,527],
  [471.189,212.811,471.78,213.799,.414,.773,583],[470.22,213.679,471.951,213.879,.266,.496,355],
  [469.983,209.087,472.14,209.082,.183,.359,248],[472.911,208.966,480.121,208.883,.084,.261,607]]){
  gardenFringe(p,[x,z],[u,v],width,h*.764,n,olive)
  gardenFringe(p,[x,z],[u,v],width,h,n*.27,straw)
  for(let j=0;j<n/12;j++){
   const t=r(),a=x+(u-x)*t+range(-width,width),b=z+(v-z)*t+range(-width,width)
   const k=a+range(-.087,.109),l=b+range(-.126,.126),y=range(.59,1.213)*h
   beam(p,[a,0,b],[k,y,l],.004,pick(straw))
   beam(p,[k,y,l],[k+.025,y+h*.138,l-.023],.009,pick(straw))
  }
 }
 for(let [x,z,h] of [[471.88,213.651,.328],[470.428,213.927,.247],[472.041,211.311,.353],[472.081,210.567,.309],[471.237,209.308,.21]])
  plant(p,x,z,.364,h,0x6a7131)
 seed=save
}
