// Street View source: Outbuilding beyond the cone (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=DbO-0ywbB0arpTbadzer5Q&heading=203&pitch=2&fov=29.71
// Small red gable and blue-grey clapboard broadside at the far
// side of the court. The unfinished patch stops below the sash.
{
 const p=group(274.037,1.2,191.012,pi/2-.062,euston)
 const trim=0xe8e6db,w=6.134,d=3.413,red=0x823b33
 box(p,0,3.633,-d/2,w,5.852,d,red,'wood')
 box(p,0,5.208,.017,w-.036,2.629,.059,0x757e91,'side')
 const end=group(w/2,0,-d/2,pi/2,p)
 gable(end,d+.211,w,6.571,1.291,red,0x68666b)
 for(let s of [-1,1]){
  box(p,s*(w/2-.053),5.197,.056,.117,2.748,.11,trim)
  box(end,s*(d/2-.066),5.186,.018,.147,2.763,.098,trim)
 }
 const boards=group(.891,4.301,.105,0,p)
 for(let i=0;i<27;i++)box(boards,(i-13)*.147,0,0,.146,1.239,.038,i%2?0xbc9679:0xb18e75,'wood')
 box(boards,0,.625,0,3.984,.046,.041,0x896953)
 const sash=group(-.092,0,.048,0,p)
 cumberlandLight(sash,0,5.698,.902,1.486)
 box(p,.824,6.323,.112,.162,.158,.137,iron)
 for(let s of [-1,1]){
  const light=group(.823+s*.124,6.331,.193,s*.41,p)
  post(light,0,0,0,.068,.11,0xbfb8af).rotation.x=pi/2
 }
 box(end,0,7.084,.043,.443,.407,.059,trim)
 box(end,0,7.084,.083,.337,.306,.039,iron)
 for(let k=-2;k<=2;k++)box(end,0,7.084+k*.048,.106,.306,.024,.028,0x776967)
 box(end,-1.193,5.126,.056,.858,2.198,.073,trim)
 box(end,-1.193,5.126,.105,.724,2.056,.037,0x493a37,'wood')
 box(end,-1.193,4.061,.135,.89,.133,.189,0xb3aea0)
 const south=group(-w/2,0,-d/2,-pi/2,p)
 box(south,1.164,5.238,.044,.851,2.114,.079,trim)
 box(south,1.164,5.238,.102,.712,1.987,.047,0x544545,'wood')
}
