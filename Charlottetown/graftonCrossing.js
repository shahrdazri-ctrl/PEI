// Street View source: Cumberland stop line toward the college (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=YiwFowq4B6j8hcjwTY73BQ&heading=317&pitch=-13&fov=100
// Grafton's ladder crossing, the paired white lines and the stop
// bar on Cumberland. The central yellow line resumes east of the ladder.
{
 const p=euston,cream=0xe2dfd2,gold=0xd9aa50
 const paint=(a,b,x,z,w,c=cream)=>{
  const n=Math.ceil(Math.hypot(x-a,z-b)*2)
  for(let j=0;j<n;j++)ribbon(p,a+(x-a)*j/n,b+(z-b)*j/n,a+(x-a)*(j+1)/n,b+(z-b)*(j+1)/n,w,c,'mark',.05)
 }
 paint(274.8,367.412,299.99,367.763,.109,gold)
 paint(316.349,368.239,341.224,368.386,.117,gold)
 paint(311.188,357.135,311.078,359.667,.093,gold)
 paint(317.61,360.322,341.224,360.864,.098,gold)
 paint(317.282,372.533,341.224,372.94,.094,gold)
 // Shortened paint near the road centre and patched area.
 for(let j=0;j<17;j++){
  const z=359.167+j*.924,x=315.573+.044*(z-359)
  const skip=j===11
  if(skip)continue
  if(j===3||j===12||j===14){
   paint(x-1.035,z,x-.277,z-.023,.407,0xbcb6a9)
   paint(x-.19,z-.029,x+.899,z-.064,.394,0xc5bfb5)
  }else paint(x-1.035,z,x+1.112,z-.068,.462,j%4?cream:0xd5d2c4)
 }
 paint(301.962,374.533,313.675,374.813,.111)
 paint(301.998,376.651,307.538,376.778,.114)
 paint(307.679,376.784,308.753,376.809,.087)
 paint(308.965,376.814,313.398,376.926,.114)
 paint(308.227,378.402,313.494,378.618,.396)
 for(let [x,z] of [[295.895,361.687],[321.3,358.76],[324.202,374.079]]){
  const a=group(x,0,z,0,p)
  for(let j=0;j<24;j++){
   const t=pi/12
   ribbon(a,.666*Math.cos(j*t),.684*Math.sin(j*t),.666*Math.cos((j+1)*t),.684*Math.sin((j+1)*t),.066,cream,'mark',.046)
  }
  ribbon(a,-.49,-.461,.49,.461,.076,cream,'mark',.047)
  for(let [u,v,s,t] of [[-.297,-.246,.297,-.246],[-.297,-.246,-.297,.144],[-.297,.144,.005,.144],[.005,.144,.005,-.246]])
   ribbon(a,u,v,s,t,.078,cream,'mark',.049)
 }
}
