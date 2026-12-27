// Street View source: Metal rake and service mast (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=PF4-XKFeupkkzjSz8T0aEQ&heading=110&pitch=5&fov=25.93
// The black mast passes through the eave facing the shop and down
// to a projecting meter. A second, thinner cable loops at the top.
{
 const u=.713
 const riser=group(u,0,.042,0,wall)
 post(riser,0,3.811,.02,.033,3.631,0x3e4347)
 post(riser,0,4.981,.039,.043,1.272,0x292e33)
 for(let y of [2.766,3.669,4.426,5.38,5.601])post(riser,0,y,.032,.061,.059,0x202329)
 box(riser,-.031,2.204,.044,.298,.397,.193,0x6f7574)
 post(riser,-.031,2.248,.176,.13,.198,0x434d4b).rotation.x=pi*.5
 post(riser,-.031,2.251,.273,.11,.077,0x90998f,'glass').rotation.x=pi*.5
 box(riser,-.032,2.257,.321,.105,.042,.009,0x596359)
 box(riser,-.341,1.851,.03,.144,.246,.147,steel)
 post(riser,-.335,2.158,.026,.019,.504,zinc)
 beam(riser,[-.335,2.398,.032],[-.059,2.383,.044],.019,zinc)
 const wire=[[0,2.189,.092],[.24,2.416,.063],[.347,2.842,.101],
  [.366,3.162,.109],[.279,3.685,.167],[.289,4.022,.387],[.151,4.323,.328],
  [.024,4.518,.045],[.076,4.9,.083],[.046,5.633,.061]]
 for(let j=0;j+1<wire.length;j++)beam(riser,wire[j],wire[j+1],.011,iron)
 for(let i=0;i<2;i++){
  const at=j=>[.151+.149*Math.sin(j*pi/9),5.446+i*.079+.119*Math.cos(j*pi/9),.061+i*.034]
  for(let k=0;k<18;k++)beam(riser,at(k),at(k+1),.009,iron)
 }
 const tap=[265.309,5.612,136.464]
 const pole=[272.819,6.612,128.812]
 serviceLine(euston,tap,pole,.105,.009,0x343738)
 serviceLine(euston,[265.288,5.574,136.43],[272.78,6.563,128.831],.181,.006,0x494949)
 // Small metal hook below the rake. The loose wire crosses the siding.
 box(q,-1.898,4.661,.049,.228,.031,.046,0x565759)
 for(let x of [-1.988,-1.841])post(q,x,4.644,.091,.014,.089,iron).rotation.x=pi*.5
 serviceLine(q,[-1.951,4.673,.066],[-2.607,4.331,.026],.055,.007,slate)
}
