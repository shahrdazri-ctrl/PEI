// Street View source: Asphalt between 50 and the porch (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=iagQpc-OGIrr7oBNRPQ4vQ&heading=39&pitch=-14&fov=69.43
// The two carts mark the inner end of the blacktop. Grass continues
// behind the bins between the buildings. The narrow walk branches off
// on the left and reaches the concrete step at 50.
{
 const save=seed,p=euston
 seed=502166
 const pt=(i,j)=>{
  const t=i/21,s=j/10
  return [466.951+t*5.381,.061+.032*softstep(.29,0,t),215.591-.188*t+s*(2.39+.302*t)+.016*Math.sin(i*7.43+j*.317)]
 }
 for(let i=0;i<21;i++)for(let j=0;j<10;j++)
  face(p,[pt(i,j),pt(i+1,j),pt(i+1,j+1),pt(i,j+1)],0xb1b2b4,'lot')
 for(let i=0;i<6;i++)box(p,467.29+.565*i,.059,215.212-.025*i,.562,.058,.752,0xb8afa0,'cement')
 for(let [z,c] of [[215.951,0x393838],[216.674,0x355130]])
  wheeledCart(p,472.082,.068,z,-pi/2,c,1.039)
 walkLot(p,466.981,472.482,213.647,218.493)
 seed=save
}
