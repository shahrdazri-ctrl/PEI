// Street View source: Grass strip between the two drives (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=zXGVABQhmIwYsnHM2-CAOQ&heading=357&pitch=-5&fov=51.11
// The drive, short spur to the steps and the loading yard have
// separate edges. Join only the paved portion at the sidewalk.
{
 const save=seed,p=euston
 seed=317447
 function edge(a,b,c,d,colour){
  const n=Math.ceil(Math.max(Math.abs(c[2]-a[2]),Math.abs(c[0]-a[0]),Math.abs(d[0]-b[0]))/.43)
  const pt=(i,j)=>a.map((u,k)=>
   (u+(c[k]-u)*i/n)*(1-j)+(b[k]+(d[k]-b[k])*i/n)*j)
  for(let i=0;i<n;i++)face(p,[pt(i,0),pt(i+1,0),pt(i+1,1),pt(i,1)],colour,'lot')
 }
 edge([436.825,.031,242.51],[437.174,.042,242.582],[436.826,.081,240.283],[437.314,.069,240.553],0xa79886)
 edge([436.826,.081,240.283],[437.314,.069,240.553],[436.85,.078,239.108],[437.864,.075,239.104],0xa99987)
 edge([438.971,.146,233.727],[442.196,.146,233.727],[439.224,.091,233.386],[442.235,.086,232.989],0xa58874)
 edge([442.139,.114,233.113],[443.396,.089,233.129],[442.146,.086,233.812],[443.417,.082,233.814],0xb6a48f)
 // A thin wedge of asphalt under the near front tyre extends beyond
 // the side of the original apron. The turf stops short of the gate.
 for(let [x,z,u,t,x2,t2] of [[437.066,235.654,437.021,234.026,437.076,437.694],
  [437.021,234.026,436.938,230.482,437.694,437.567],
  [436.938,230.482,436.902,227.32,437.567,437.354],
  [436.902,227.32,436.527,222.666,437.354,437.159],
  [436.527,222.666,436.188,218.24,437.159,436.964]]){
  edge([x-.077,.106,z],[x2,.105,z],[u-.077,.106,t],[t2,.105,t],0xa59784)
 }
 walkLot(p,436.309,443.26,233.235,241)
 gardenFringe(p,[438.262,233.94],[437.741,238.736],.139,.098,192,[0xbba064,0x70863d,0x948049])
 for(let j=0;j<91;j++){
  const a=range(436.3,441.678),b=range(233.623,237.113)
  face(p,[[a,.156,b],[a+.012,.157,b+.045],[a+.041,.157,b+.019]],pick([0xd1a356,0xad7942,0xe9c681]))
 }
 seed=save
}
