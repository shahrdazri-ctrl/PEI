// Street View source: Crossover by the north apron (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=gHlxBtPXoiDprA-cgmtn6A&heading=350&pitch=-19&fov=79.21
// Beyond the white sedan the walk drops again beside a carton.
// Stop at the asphalt to gravel transition. The road itself runs up
// to the near edge of the pile of branches, past the parked car.
{
 const p=euston,save=seed
 seed=468180
 const q=park(p,465.463,179.51,pi-.023,0x333943,1)
 const {cord}=bodyPanels(q)
 cord(t=>[.091*Math.cos(t*tau),.984+.042*Math.sin(t*tau),-2.447],22,.011,0xbec3c4)
 for(let s of [-1,1]){
  box(q,s*.69,.565,-2.377,.231,.071,.026,0xbf3026).rotation.y=-s*.22
 }
 edwardRestriction(p,468.168,180.36,.059)
 for(let j=0;j<4;j++){
  const a=467.718+j*.74
  apronLot(p,a,a+.743,183.187,186.19,0x938e86,'lot',.079-j*.008)
  apronLot(p,a,a+.729,178.898,179.736,0xd1c2b1,'cement',.069)
 }
 walkLot(p,467.21,470.685,178.85,186.19)
 const orb=new T.SphereGeometry(1,11,7)
 const carton=group(468.173,0,182.888,-.392,p)
 for(let s of [-1,1]){
  box(carton,0,.188,s*.237,.553,.383,.01,0xba905f)
  box(carton,s*.27,.19,0,.013,.387,.481,0xbf996b)
  box(carton,s*.309,.414,0,.009,.132,.471,0xb9946e).rotation.z=-s*.587
 }
 box(carton,0,.322,0,.518,.014,.463,0x705535)
 box(carton,-.279,.098,.141,.009,.082,.119,0xeee9db)
 box(carton,-.316,.419,-.028,.014,.082,.165,0xecece8).rotation.z=.587
 for(let i=0;i<21;i++){
  const paper=box(carton,range(-.158,.158),range(.347,.433),range(-.119,.119),.145,.082,.126,pick([0xb9a892,0x9c7f62,0xd2c6b7]))
  paper.rotation.set(range(-.65,.72),i*1.723,range(-.721,.715))
  part(p,orb,range(468.54,468.73),range(.112,.295),range(182.821,183.032),.224,.21,.251,pick([0x6498ce,0x90b4de,0xbecddd,0x628bba]))
 }
 recordParcel(carton,0,0,.551,.48,false,2)
 for(let j=0;j<4;j++){
  const x=457.705+.053*j,z=177.531+j*.342
  const edge=a=>[x+range(.138,.272)*Math.cos(a),.04+j*.001,z+range(.227,.557)*Math.sin(a)]
  let first=edge(0),prev=first
  for(let i=1;i<=26;i++){
   const next=i===26?first:edge(tau*i/26)
   face(p,[[x,.04+j*.001,z],next,prev],0x79685a,'lot')
   prev=next
  }
 }
 seed=save
}
