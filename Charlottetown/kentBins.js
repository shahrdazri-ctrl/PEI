// Street View source: Open bin at the Kent walk (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=neweqfcJcWUE4CFy0Y1RJA&heading=167&pitch=1&fov=46.63
// Two partly open bins along the east side of the court and three
// closed ones in front of the gate. The first one is angled at the walk.
{
 for(let [x,z,a,open,h] of [[409.042,257.592,pi+1.026,1,1.297],[409.121,263.668,pi-.18,-1,1.346],
  [408.737,270.868,pi-.241,0,1.838],[406.451,271.615,pi-.118,0,1.608],[403.971,272.101,pi-.045,0,1.641]]){
  const p=group(x,.069,z,a,euston),color=0xc4824c,top=open?0x474742:0x36405a
  // The bin nearest the walk presents its long side to the street.
  if(z<260){p.scale.x=.884;p.scale.z=1.19}
  recordParcel(p,0,0,1.997,1.656,false,2)
  box(p,0,.091,0,1.894,.127,1.582,0x694937)
  box(p,0,h-.489,0,1.889,.047,1.592,0x433329)
  for(let s of [-1,1]){
   box(p,0,h*.5,s*.782,1.964,h,.079,color)
   box(p,s*.954,h*.5,0,.093,h,1.621,color)
   for(let t of [-1,1])box(p,s*.987,h+.16,t*.407,.044,.031,.867,0xbe7942).rotation.x=t*.361
   face(p,[[s*.994,h,-.792],[s*.994,h,.792],[s*.994,h+.306,0]],0xa96939)
   box(p,s*1.061,h*.53,0,.173,.242,.638,0x79462c)
   box(p,s*1.139,h*.533,0,.027,.169,.574,color)
   for(let t of [-1,1]){
    box(p,s*.914,h*.5,t*.811,.088,h,.081,0x9b5a32)
    box(p,s*.81,h-.075,t*.852,.149,.061,.013,0xdad2bb)
    const flip=s===open&&t>0
    // The two open leaves fold back over the centre ridge.
    const panel=group(s*.483,h+(flip?.251:.161),flip?-.495:t*.407,0,p)
    panel.rotation.x=flip?-.363:t*.361
    box(panel,0,0,0,.939,.075,flip?1.066:.859,top)
    for(let i=-3;i<=3;i++)box(panel,i*.121,.059,0,.059,.055,flip?1.047:.843,0x252636)
   }
  }
  for(let t of [-1,1])box(p,0,h+.012,t*.831,2.031,.043,.037,0xd3a17d)
  box(p,0,h*.611,.843,.602,.426,.024,0xe0d7ba)
  for(let j=-1;j<=1;j++)box(p,0,h*.62+j*.079,.86,.438-.057*j,.034,.014,j===1?0x39405e:0x866a58)
 }
}
