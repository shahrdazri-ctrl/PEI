// Street View source: Cable tray and tower above the door (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=9ji-KmVbFna8zmuhnRvtxQ&heading=273&pitch=3&fov=86.83
// Antenna tower. The two cable tray corners and stripe height
// constrain the profile. The hidden north and west sides are closures.
{
 const q=group(208.751,0,98.644,-.04,p)
 const w=6.69,d=6.417
 box(q,w/2,11.593,-d/2,w-.019,12.552,d-.022,0x88353d)
 const east=group(w,0,0,pi/2,q)
 rib(q,0,w,5.291,15.048)
 rib(q,0,w,15.048,16.549,0xd7d1bb)
 rib(q,0,w,16.549,17.704)
 rib(east,0,d,5.299,17.704,0x88313a)
 for(let [s,length] of [[q,w],[east,d]]){
  flashing(s,0,length,17.831)
  beam(s,[0,13.871,.094],[length,13.871,.094],.081,0x51565d)
  for(let i=.206;i<length;i+=.831)box(s,i,13.866,.06,.04,.237,.208,zinc)
  for(let x of [.641,length-.661]){
   post(s,x,17.407,.213,.037,5.537,0x626878)
   for(let h of [14.213,14.578,15.833,17.192,18.769]){
    box(s,x,h,.132,.337,.05,.241,zinc)
    post(s,x,h,.215,.053,.071,rubber)
   }
   for(let side of [-1,1]){
    box(s,x+.209*side,14.618,.238,.209,.53,.258,0x76808c)
    for(let i=0;i<4;i++)box(s,x+.209*side+i*.043-.062,14.618,.381,.014,.477,.037,zinc)
    pipe(s,[[x+.205*side,14.409,.202],[x+.148*side,13.992,.172],[x,13.877,.126]],.017,rubber)
   }
   box(s,x,16.996,.329,.331,1.406,.196,0xd7d9d5)
   box(s,x,18.911,.279,.264,1.225,.176,zinc)
   post(s,x,19.861,.223,.013,1.369,zinc)
  }
 }
 for(let x of [1.673,2.849]){
  box(east,x,15.788,.023,.814,.944,.038,rubber)
  for(let k=0;k<7;k++)box(east,x,15.401+k*.13,.061,.787,.052,.073,0x555861).rotation.x=.41
 }
 post(east,1.257,9.843,.118,.108,8.52,0x5e6978)
 for(let y=6.61;y<14;y+=1.56)post(east,1.257,y,.118,.123,.053,zinc)
 // Lower red shoulder seen looking back from the loading lane.
 const wing=group(189.47,0,106.897,pi/2,p)
 box(wing,7.236,3.064,-2.674,14.401,6.32,5.113,0x838492)
 rib(wing,0,14.562,6.294,10.206)
 flashing(wing,0,14.562,10.341)
 box(wing,7.236,8.159,-2.674,14.401,4.015,5.113,0x8e3738)
 // Rooftop unit visible between the tower and the tanks.
 const unit=group(224.102,5.656,101.213,pi/2,p)
 box(unit,0,.738,0,3.587,1.478,1.496,0x949ba6,'sheet')
 box(unit,0,1.473,0,3.665,.063,1.526,0xc4c5c8)
 for(let x of [-.793,.793]){
  box(unit,x,.784,.768,1.39,.902,.045,0x3f4853)
  for(let j=0;j<11;j++)box(unit,x,.387+j*.078,.795,1.39,.03,.033,0x656d75)
 }
}
