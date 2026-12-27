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
 // A narrow strip of broken concrete leaves the gate and turns along
 // the house. Grass comes up through the joints and around the drain.
 for(let [x,z,w,d,angle] of [[5.619,16.762,.71,.661,.031],[5.762,16.153,.553,.506,-.054],
  [5.818,15.591,.562,.498,-.082],[5.873,15.017,.631,.523,-.067],[5.819,14.51,.577,.412,.063],
  [5.984,14.04,.634,.451,.061],[5.946,13.565,.671,.434,-.023],[5.952,13.066,.645,.501,.034],
  [5.764,12.553,.697,.465,-.029],[5.779,12.074,.733,.422,-.078],[5.831,11.633,.701,.376,.051],
  [5.763,11.218,.747,.411,-.018],[5.702,10.836,.676,.319,-.036],[5.602,10.41,.703,.429,.068]]){
  const rock=group(x,courtGround(x,z)-.007,z,angle,court)
  rock.rotation.x=-Math.atan2(courtGround(x,z+.236)-courtGround(x,z-.236),.472)
  box(rock,0,0,0,w,.08,d,pick([0x928d85,0x9e988e,0x898380,0x8d8a84]),'cement')
 }
 for(let [a,b,c,d,t,n] of [[4.83,17.045,4.51,23.95,.262,582],[3.809,16.512,5.246,15.352,.378,339],
  [6.28,7.665,6.326,16.94,.154,712],[5.358,10.612,5.323,17.18,.139,372],[-4.611,1.21,-4.566,12.079,.373,670]]){
  gardenFringe(court,[a,b],[c,d],t,.113,n,turf,courtGround)
 }
 for(let j=0;j<5;j++){
  const z=31.836-j*.64,x=worn(z)+.056*Math.sin(j*1.519)
  const slab=group(x,courtGround(x,z)+.011,z,range(-.119,.054),court)
  slab.rotation.x=-.031-.038*j
  box(slab,0,0,0,range(.628,.854),.091,range(.492,.615),pick([0x79756d,0x68645c,0x68605b]),'cement')
 }
 gardenFringe(court,[4.228,31.386],[8.226,31.272],.314,.169,361,turf,courtGround)
}
