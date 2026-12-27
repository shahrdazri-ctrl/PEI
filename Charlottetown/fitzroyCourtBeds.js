// Street View source: Gable at 232 Fitzroy (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=59NQFZG2xJ5vxw5N-veIdg&heading=137&pitch=4&fov=29.47
// Low, uneven shrubs and clover flank the worn path. Keep the front
// door visible between the two thick banks of foliage in the long view.
{
 const greens=[0x3f552c,0x425a27,0x395121,0x283f22,0x364724]
 for(let [x,z,w,h] of [[6.838,32.109,.972,1.122],[5.701,32.041,.904,.834],
  [4.626,32.083,.627,.666],[1.272,32.71,.813,.78],[.054,32.613,.964,1.204],
  [-.994,32.537,.83,.963],[-1.897,32.604,.747,.967],[-2.669,32.842,.695,1.023]]){
  const y=courtGround(x,z)
  const pt=court.localToWorld(v(x,y,z))
  const tint=pick(greens)
  bush(pt.x,-pt.z,w,h,tint,pt.y)
  for(let j=0;j<4;j++){
   const u=x+range(-w,w)*.73,t=z-w*range(.613,1.114)
   hostaClump(court,u,courtGround(u,t),t,range(.231,.494),range(.274,.491),pick(greens),0x5e7433,12)
  }
 }
 const turf=[0x517020,0x476933,0x627739,0x354c1b,0x728039]
 for(let s of [-1,1]){
  for(let i=0;i<11;i++){
   const z=31.94-i*.689,w=range(.383,.573)
   const a=[worn(z)+s*w,z],b=[worn(z-.694)+s*w,z-.694]
   gardenFringe(court,a,b,.179,range(.043,.145),72,turf,courtGround)
   if(i%3!==1){
    const x=a[0]+s*range(.07,.386)
    hostaClump(court,x,courtGround(x,z),z,.119,.084,pick(turf),0x647937,9)
   }
  }
 }
 gardenFringe(court,[-2.694,31.865],[1.727,31.72],.366,.149,420,turf,courtGround)
 gardenFringe(court,[4.228,31.386],[8.226,31.272],.314,.169,361,turf,courtGround)
}
