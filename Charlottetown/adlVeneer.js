// Street View source: Stonework at the dairy (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=DRyEcBTgyutilY5xygO3WQ&heading=300.5&pitch=0.5&fov=40.43
// The veneer is laid in irregular courses. The visible depth is kept
// behind the mounting plane of the letters. No photographs are mapped
// onto it. Recessed joints catch light at a shallow angle from the east.
{
 const old=seed
 seed=215748
 const stone=group(6.817,0,-.044,0,south)
 const width=7.807
 box(stone,width*.5,2.258,-.118,width,2.457,.163,0x494748,'cement')
 const colours=[0x85817e,0x97969d,0xa4a4ae,0xa0a3a8,0x9b8d81,0x747b87,0x8a9098,0xb49883,0xadaba9,0x878584,0xa19794,0x858999,0x7d7982]
 const tier=.0872
 for(let j=0;j<28;j++){
  let x=0
  while(x<width-.006){
   const span=Math.min(width-x,range(.113,.354))
   const depth=range(.039,.069)
   const split=(span>.193&&r()<.259)?2:1
   const h=tier/split
   for(let n=0;n<split;n++){
    let y=1.049+tier*j+h*(n+.5)
    const w=span-.005
    if(w<.003)continue
    const tint=pick(colours)
    const block=box(stone,x+span/2,y,-.042+depth*.5,w,h-.004,depth,tint,'cement')
    block.rotation.z=range(-.018,.018)
    if(span>.115&&r()<.386){
     // Shallow, broken cleft along the top or bottom face.
     const f=range(.27,.75)*w
     const y0=y+(r()<.5?-1:1)*h*.282
     const t=x+range(.009,w-f+.003)
     face(stone,[[t,y0+h*.101,depth-.041],[t+f,y0+h*.102,depth-.04],[t+f*.754,y0-h*.085,depth-.038],[t+.021,y0-h*.068,depth-.038]],pick(colours),'cement')
    }
   }
   x+=span
  }
 }
 box(stone,width*.5,1.037,-.032,width,.026,.12,0x56515a)
 box(stone,width+.051,2.22,-.091,.111,2.421,.203,0xd8d8d8)
 for(let x of [.008,width-.003])box(stone,x,2.25,-.041,.026,2.427,.142,0xa7a9ae)
 seed=old
}
