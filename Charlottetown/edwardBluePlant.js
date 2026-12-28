// Street View source: Compressor beside the Edward drive (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=iagQpc-OGIrr7oBNRPQ4vQ&heading=62&pitch=-5&fov=53.98
// The fan faces Edward, with a long downspout across the grass beside
// it. The light line set rises above the compressor before turning in.
{
 const p=edBlue,trim=0xe5e2dc,q=group(472.648,-.96,218.988,-pi/2,p)
 box(q,0,0,.216,.876,.704,.379,0xd7d8d5)
 post(q,-.096,0,.417,.263,.035,0x3f474b).rotation.x=pi/2
 for(let i=0;i<28;i++){
  const a=i*tau/28
  beam(q,[-.096,.002,.442],[-.096+.255*Math.cos(a),.255*Math.sin(a),.44],.006,0x8f928e)
 }
 post(q,-.096,0,.444,.054,.026,0xb8baba).rotation.x=pi/2
 post(q,.319,.221,.413,.054,.015,0xa93332).rotation.x=pi/2
 box(q,0,-.396,.24,.734,.044,.396,0xa6a49d)
 for(let s of [-1,1])box(q,s*.301,-.629,.352,.042,.496,.057,0x959796)
 beam(q,[-.29,.337,.117],[-.29,1.767,.117],.051,trim)
 beam(q,[-.29,1.767,.117],[-.29,1.795,-.038],.051,trim)
 recordParcel(q,0,.245,.869,.44,false,2)
 beam(p,[472.642,3.113,218.046],[472.57,2.909,218.271],.063,trim)
 beam(p,[472.57,2.909,218.271],[472.57,-1.364,218.271],.059,trim)
 beam(p,[472.57,-1.364,218.271],[469.753,-1.827,219.008],.064,trim)
 for(let y of [2.254,-.761])box(p,472.571,y,218.273,.137,.031,.139,0xb5b3a9)
 const n=group(475.26,2.688,218.304,pi,p)
 box(n,0,0,.042,.713,.862,.097,trim)
 part(n,plane,0,0,.106,.554,.705,1,0x3b4545,'glass')
 box(n,0,0,.12,.598,.032,.032,trim)
 box(n,.338,-3.554,.061,.385,.526,.143,0x939497)
 for(let y of [-.03,.126,.235])beam(blueWest,[.406,3.412+y,.072],[.56,3.377+y,.347],.012,iron)
 beam(blueWest,[.398,1.559,.077],[.398,3.621,.077],.024,0xc2bbb2)
 for(let i=0;i<19;i++){
  const a=i=>[.643+.181*Math.sin(i*.331),3.343+.233*Math.cos(i*.331),.277+.053*Math.cos(i*.331)]
  beam(blueWest,a(i),a(i+1),.01,0x78766a)
 }
 // Trellis and a flexible downpipe feeding the barrel by the small deck.
 for(let z of [230.61,231.184])post(p,479.01,-.617,z,.021,2.327,0x998459)
 for(let i=0;i<5;i++)box(p,479.044,.34-i*.427,230.898,.025,.036,.921,0x95866d,'wood')
 beam(p,[478.724,1.334,231.469],[478.679,-1.169,231.447],.054,trim)
 beam(p,[478.679,-1.169,231.447],[478.984,-1.218,231.447],.05,trim)
 post(p,479.15,-1.602,231.436,.257,.749,0xddd9c9)
 post(p,479.15,-1.215,231.436,.282,.071,trim)
 recordParcel(p,479.15,231.436,.51,.51,false,2)
 beam(p,[479.193,3.115,224.953],[478.908,2.974,224.724],.052,trim)
 beam(p,[478.908,2.974,224.724],[478.908,-1.253,224.724],.05,trim)
}
