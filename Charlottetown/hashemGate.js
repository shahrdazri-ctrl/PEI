// Street View source: Pickets beside the garage (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=u02XmDigVDjAihl4_MDQAQ&heading=18&pitch=-2&fov=31.67
// West fence at the gate. Horizontal boards stop behind the pipe.
// Behind the outside pickets the higher screen changes colour where
// its width changes under the small side roof.
{
 const q=group(283.933,0,112.136,-pi/2-.017,euston)
 const pale=[0x85817b,0x807c74,0x727067,0x77746a,0x656662,0x928880]
 const dark=[0x595859,0x615f5b,0x5b5650,0x544e47]
 box(q,0,1.654,0,.114,2.184,.098,pick(pale),'wood')
 for(let i=0;i<14;i++)box(q,-.643,.689+i*.151,-.108,1.294,.147,.052,pick(pale),'wood')
 for(let i=0;i<3;i++){
  box(q,-2.385,.906+.771*i,.03,4.78,.115,.109,0x7a7566,'wood')
 }
 for(let j=0;j<4;j++)box(q,-j*1.524,1.764,.006,.081,2.199,.131,pick(pale),'wood')
 for(let j=1;j<=33;j++){
  const x=-.131*j,h=2.81+.123*j/33+range(-.039,.042)
  box(q,x,(.732+h)*.5,-.061,.142,h-.732,.042,pick(dark),'wood')
 }
 for(let j=0;j<29;j++){
  const x=-.161*j-.052,h=2.526+.025*Math.cos(j/2)+range(-.014,.018)
  const low=.69+range(-.026,.057)
  const board=group(x,low,.116,0,q)
  board.rotation.z=range(-.017,.016)
  box(board,0,(h-low)/2,0,.126,h-low,.042,pick(pale),'wood')
  for(let y of [.895,2.42])post(board,0,y-low,.019,.007,.009,0x423a38).rotation.x=pi/2
 }
 recordParcel(q,-2.265,.034,4.658,.136,false,1)
}
