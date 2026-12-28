// Street View source: 220 Euston parking (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=N1FA2-pvDclx-i2_ojsxKA&heading=158&pitch=-7&fov=100
// Four short head-in spaces, one occupied. The sidewalk is flush with
// the bays along the Euston side of the yellow clapboard building.
{
 const save=seed,p=euston
 seed=220772
 apronLot(p,78.389,89.394,7.796,16.994,0xb4a599,'lot',.0363)
 for(let i=0;i<5;i++){
  const x=78.535+i*2.646
  for(let j=0;j<21;j++){
   if(r()<.16)continue
   const z=10.153+.298*j
   ribbon(p,x,z,x,z+.297,.079,0xdad6cb,'mark',.0416)
  }
 }
 park(p,85.381,13.857,-.052,0x303235,1)
 for(let j=0;j<10;j++)plant(p,77.491,10.724+.565*j,.59,range(.884,1.56),pick([0x4f652d,0x486022,0x425622]))
 for(let j=0;j<6;j++)plant(p,89.94,10.038+.455*j,.62,range(.746,1.653),0x526428)
 seed=save
}
