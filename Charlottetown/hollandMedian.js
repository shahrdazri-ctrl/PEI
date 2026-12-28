// Street View source: Divider at the foot of the sign (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=u02XmDigVDjAihl4_MDQAQ&heading=307&pitch=-12.5&fov=50.88
// Two low kerbs and a narrow cracked gutter running away from the
// entrance signs. Little clumps of green come through the joints.
{
 const centre=z=>267.179+(111.5-z)*.00356
 const point=(u,z,h=0)=>at(centre(z)+u,z,h)
 for(let i=0;i<32;i++){
  const start=111.615-(111.615-47.964)*i/32
  const end=111.615-(111.615-47.964)*(i+1)/32+.013
  const mid=(start+end)*.5
  const colour=pick([0xc3b8a6,0xb4ab98,0xa99f92,0xbab1a7])
  for(let s of [-1,1]){
   const x=s*.251,d=s*.104
   const path=[[x,.004],[x,.127],[x-d*.187,.15],[x-d,.15],[x-d,.074],[x-d,.017]]
   const atZ=z=>path.map(([u,y])=>point(u,z,y))
   const a=atZ(start),b=atZ(end)
   face(p,a,colour,'cement')
   face(p,b,colour,'cement')
   for(let k=1;k<a.length;k++)face(p,[a[k-1],a[k],b[k],b[k-1]],k===1?0x988c80:colour,'cement')
  }
  face(p,[point(-.151,start,.053),point(-.151,end,.053),point(.151,end,.053),point(.151,start,.053)],0x92857a,'cement')
  if(i<12||r()<.29){
   const count=i<7?8:3
   for(let j=0;j<count;j++){
    const z=mid+range(-.897,.909),x=range(-.146,.146),a=point(x,z,.049)
    face(p,[a,point(x+.029,z-.041,.052),point(x+range(-.063,.047),z,range(.091,.212))],pick([0x536734,0x5b622d,0x766137]))
   }
  }
  if(i<10)for(let k=0;k<5;k++){
   const x=range(-.117,.109),z=mid+range(-.9,.87)
   patch(p,centre(z)+x,z,range(.027,.058),range(.031,.199),0x6c6650,'road',collegeH(centre(z)+x,z)+.062).rotateZ(range(-.78,.72))
  }
 }
}
