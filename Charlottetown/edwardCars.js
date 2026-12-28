// Street View source: Steel wheels at the curb (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=9Ga8TDqias9vLdGWU1DJ_Q&heading=62&pitch=-26&fov=89.35
// The first two saloons face north. Keep the opening by the round
// inlet between the back of the white car and the grey one's nose.
{
 const p=euston
 const pale=park(p,465.089,189.956,pi+.013,0xf2f0ec,0)
 edwardInsert(pale,.441,.863,.644,0x252831)
 const grey=park(p,465.105,199.132,pi+.003,0x49494a,0)
 function wheels(q,c,pressed){
  for(let s of [-1,1])for(let z of [-1.3835,1.3835]){
   const hub=group(s*.922,.337,z,s*pi/2,q)
   post(hub,0,0,0,.24,.039,c).rotation.x=pi/2
   if(pressed){
    post(hub,0,0,.017,.174,.018,0x343333).rotation.x=pi/2
    for(let i=0;i<14;i++)post(hub,.145*Math.sin(i*tau/14),.145*Math.cos(i*tau/14),.026,.021,.011,0x161719).rotation.x=pi/2
   }else{
    for(let i=0;i<5;i++){
     const a=group(0,0,.024,0,hub)
     a.rotation.z=i*tau/5
     for(let t of [-1,1])beam(a,[t*.014,.047,0],[t*.079,.205,0],.014,0xbababa)
    }
   }
   for(let i=0;i<5;i++)post(hub,.058*Math.sin(i*tau/5),.058*Math.cos(i*tau/5),.032,.01,.016,0x9c978b).rotation.x=pi/2
  }
 }
 wheels(grey,0x242427,true)
 wheels(pale,0x232529,false)
 grate(p,465.618,193.86,.288)
 box(p,465.618,.08,193.86,.027,.014,.573,0xa69986)
}
