// Street View source: Four steps to the walk (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=aZQWQOpyu_MEU51n5rsyTg&heading=255&pitch=-6&fov=59.57
// Convert each corner to ground-relative height before batching.
// This keeps the treads level across the transition to the sidewalk.
for(let {q,z,end,y} of cedarPads){
 const h=.554,a=z+.002,b=end-.002
 const top=[[-h,a],[h,a],[h,b],[-h,b]].map(([x,d])=>[x,y-terrain.at(...axis(q,x,d))-2.56,d])
 face(q,top,0xb8ac9d,'cement')
 for(let i=0;i<4;i++){
  const l=top[i],r=top[(i+1)%4]
  face(q,[r,l,[l[0],-2.752,l[2]],[r[0],-2.752,r[2]]],0x928676,'cement')
 }
}
