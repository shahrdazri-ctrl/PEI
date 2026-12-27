// Street View source: Swiss Chalet patio (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=kLK-rmxorsL5rIZeAtZcTQ&heading=206&pitch=4&fov=100
{
 // The end gable of the long bin compound also defines the width of
 // the drive-through. The lane flows south, parallel to University.
 const wash=0x302f33,mush=0xc8bbad
 const q=group(-85.181,0,-59.722,0,p)
 box(q,0,.891,.123,12.14,1.762,3.353,0xe1d8cb,'redBlock')
 box(q,0,2.597,-1.464,12.04,1.871,.237,wash,'tin')
 for(let s of [1,-1]){
  let u=s*6.061
  face(q,[[u,1.757,1.854],[u,1.757,-1.636],[u,3.403,-1.636]],wash,'tin')
  box(q,u,1.811,.042,.093,.163,3.519,wash)
 }
 box(q,0,2.638,.097,12.493,.152,3.943,0x91959c,'tin').rotation.x=.432
 for(let k=0;k<6;k++){
  let x=-5.181+k*2.064
  box(q,x,1.327,-1.652,2.047,2.377,.201,0x323132,'tin')
  for(let s of [-1,1])box(q,x+s*.918,1.337,-1.776,.074,2.455,.112,wash)
  box(q,x+.639,1.265,-1.791,.184,.069,.136,0x8a8f92)
 }
 let bin=group(6.762,0,-.419,pi*.5,q)
 box(bin,0,.552,0,1.889,.907,1.192,0x292928)
 box(bin,0,.996,0,2.016,.152,1.249,0x333639)
 for(let u of [-.436,.435]){
  box(bin,u,1.132,0,.808,.121,1.225,0x393b3a).rotation.x=.109
  for(let z of [-.431,.413])post(bin,u,.159,z,.131,.163,iron).rotation.z=pi/2
 }
 decal(bin,0,.69,.61,.796,.23,'WASTE','#d3d4c9','#3a5b41')
 apronLot(p,-104.821,-82.792,-54.443,-53.763,mush,'cement',.139)
 box(p,-93.69,.094,-54.13,21.967,.166,.718,0xb5a994,'cement')
 box(p,-81.072,.081,-54.113,1.065,.142,.29,0xce9a3a)
 ribbon(p,-103.876,-54.681,-75.551,-54.681,.111,0xdab658,'plain',.041)
 // Central island, yellow end cap and waist-height pole.
 post(p,-80.996,.982,-54.148,.032,1.827,0x70797b)
 box(p,-80.996,1.718,-54.142,.381,.434,.047,0xeaeae6)
 for(let x of [-77.362,-93.632])egress(p,x,-56.46,pi*.5,2.543)
 for(let x of [-87.266,-90.371])park(p,x,x<-88?-52.117:-56.091,x<-88?1.501:-1.535,x<-88?0x454744:0xbeb7ae,0)
 parkingLight(p,-96.02,-54.245,7.788,pi*.5)
 let a=group(-106.583,0,-36.826,0,p)
 post(a,0,.891,0,.081,1.754,wash)
 box(a,0,1.743,.059,1.291,1.819,.194,0x302f33)
 burgerPanel(a,0,1.735,.167,1.142,1.662)
}
