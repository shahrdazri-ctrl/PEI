// Street View source: Three cars at Maloney and Queen (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=QxUi7M_jCX0Fj5H96_uQfg&heading=193&pitch=-12&fov=81.51
// Three cars in front of the apartment, with open asphalt on both sides
// of the silver sedan. Station 0 is at the mouth of the drive.
{
 const save=seed
 seed=2480609
 const back=s=>-9.584-.037*s
 const apron=group(0,0,0)
 face(apron,[[-2.238,.021,-1.91],[-2.209,.021,-20.442],[back(20.442),.021,-20.442],[back(2.379),.021,-2.379],[-4.516,.021,-2.187]],0xd5cabf,'lane')
 // A faded lip of reddish road base shows against the grass, especially
 // along the uphill edge. Break up the boundary and remaining stall lines.
 for(let i=0;i<194;i++){
  let s=range(2.549,20.367)
  patch(apron,back(s)+range(-.088,.102),-s,range(.051,.193),range(.045,.361),
    pick([0xcca486,0xe3bd98,0xf2c7a8,0xd2a77c]),'lot',.022+r()*.003)
 }
 for(let s of [5.737,10.168,13.146,16.325,19.311]){
  for(let j=0;j<24;j++){
   if(r()<(s<7?.736:.198))continue
   let x=back(s)+.16+j*.238
   box(apron,x,.027,-s+.027*(x+9.52),.229,.004,range(.041,.064),pick([0xa3936e,0x958769,0x988d71]),'plain').rotation.y=-.027
  }
 }
 for(let i=0;i<77;i++){
  let x=range(-9.59,-3.352)
  patch(apron,x,-2.19+(x+4.515)*.044+range(-.09,.073),range(.059,.167),range(.044,.122),pick([0xd9b693,0xd7bc96,0xbea186]),'lot',.028+.003*r())
 }
 for(let [x,s,a,paint,type,subject] of [
  [-6.932,3.481,-pi*.493,0xf4f3ef,3,'White hatchback at the entrance'],
  [-6.946,8.159,-1.728,0x919fae,0,'Three cars at Maloney and Queen'],
  [-6.845,18.133,-1.65,0x242529,1,'Silver car and trees behind the entrance']
 ])car(x,s,a,paint,type).userData.vehicle.subject=subject
 // The corner is lower than the grass beyond. A few pale grass stems
 // and tan flakes collect along a crack curling back to the hatchback.
 for(let j=0;j<34;j++){
  let t=j/34
  const line=t=>[-3.254-t*1.551,.033,-4.326+1.981*t-.358*Math.sin(t*pi)+.036*Math.sin(46*t)]
  beam(apron,line(t),line(t+.0294),.009,0x594c3e)
  if(j%2){
   let [x,y,z]=line(t)
   face(apron,[[x,y,z],[x+.013,y+range(.011,.074),z-.028],[x+.029,y,z]],pick([0xa5894c,0x948946,0x8e7635]))
  }
 }
 seed=save
}
// Pole in the strip of grass, distinct from the one carrying the
// pedestrian crossing sign. Three guy wires have yellow sleeves.
{
 const a=[-11.384,8.557,-3.687]
 post(root,a[0],5.272,a[2],.137,10.544,0x8a8166,'barkpole')
 for(let h of [6.458,7.214,8.255,8.423,9.983])post(root,a[0],h,a[2],.146,.056,iron)
 for(let [x,z,l] of [[-11.407,-.672,7.832],[-11.651,-.543,8.537],[-13.724,-3.786,9.241]]){
  let heel=[x,.017,z],foot=t=>[x+t*(a[0]-x),.017+t*l,z+t*(a[2]-z)]
  beam(root,heel,foot(1),.012,0x605f58)
  beam(root,foot(.044),foot(.268),.038,0xe2b34e)
  post(root,x,.073,z,.049,.151,0x534b42)
 }
 beam(root,[-11.386,8.617,-3.687],[-11.487,8.936,-1.41],.041,0x93998d)
 box(root,-11.487,8.93,-1.41,.33,.128,.596,0x6a726e)
 box(root,-11.487,8.854,-1.41,.308,.053,.56,0xffecd4,'lamp')
 luminaire(root,-11.487,8.736,-1.41)
 for(let y of [6.481,7.23,8.256]){
  wire([-4.41,y,2.876],[-11.384,y,-3.687],.132)
 }
 beam(root,[-5.064,.027,.79],[-4.41,7.446,2.876],.012,0x514d46)
 beam(root,[-5.061,.085,.807],[-4.907,1.932,1.333],.041,0xe2b964)
}
