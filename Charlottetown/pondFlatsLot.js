// Street View source: Pond parking row and striped walkway (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=S0RhIJioYutq0XDVAIZDUg&heading=136&pitch=6&fov=100
// The first pickup overhangs the grass. The narrow strip of yellow
// hatching at the second entrance takes the place of a parking space.
{
 const p=pondFlats,save=seed
 seed=53170197
 const lotEdge=[[-14.817,5.627],[-11.345,5.683],[-9.16,4.881],[-4.023,4.719],[-3.061,5.279],[4.155,5.845],[12.011,5.777],[15.628,5.814],[16.733,8.661],[16.611,12.234],[17.747,14.741],[-1.997,14.681],[-10.117,15.04],[-16.31,15.318],[-15.627,13.681],[-14.784,10.145]]
 const mid=[0,.027,10.92]
 for(let j=0;j<lotEdge.length;j++){
  const [x,z]=lotEdge[j],[u,v]=lotEdge[(j+1)%lotEdge.length]
  face(p,[[x,.027,z],[u,.027,v],mid],0xdac9bb,'washed')
 }
 apronLot(p,-10.241,-2.081,2.446,5.737,0xdac9bb,'washed',.0277)
 apronLot(p,3.824,5.896,1.187,6.328,0xccbcae,'washed',.0276)
 apronLot(p,19.237,23.876,-19.433,14.884,0xc2bbb4,'road',.0232)
 for(let x of [-13.481,-10.498,-7.623,-4.702,-1.891,.976,3.752,6.421,9.203,12.113,15.011]){
  const z0=x< -10?5.877:x< -4?5.146:5.868
  const z1=x< -10?12.699:x< -7?12.315:11.774
  const blocks=8
  for(let i=0;i<blocks;i++){
   const a=z0+i*(z1-z0)/blocks,b=a+(z1-z0)/blocks
   ribbon(p,x,a,x+.002,b-range(.002,.034),.067,pick([0xba9751,0xd8ac65,0xc39950]),'plain',.039)
  }
  for(let j=0;j<21;j++)patch(p,x+range(-.026,.026),range(z0,z1),range(.016,.04),range(.008,.065),0x90816d,'plain',.04+j*.000013)
 }
 for(let j=0;j<7;j++)ribbon(p,3.752,5.893+j*.967,6.416,5.948+j*.967,.06,0xd6a956,'plain',.041)
 const units=[
  [-15.056,9.631,pi-0.112,0xe8e8e3,2,'White pickup halfway onto the grass'],
  [-11.974,9.944,pi+0.045,0x273e64,2,'Tow ball and strap on the blue pickup'],
  [-9.036,9.551,pi+0.033,0x272b33,1,'Rear wiper and tow hitch below the left window'],
  [-6.048,9.125,pi-0.081,0x1c1e22,3,'Small black hatch at the wooden ramp'],
  [-3.348,9.083,0.041,0x26282e,4,'Minivan at the first gable'],
  [-0.474,8.724,pi-0.012,0x34383c,1,'Crossover facing the two windows'],
  [2.344,9.026,0.047,0x201f24,6,'Black four by four beside the hatched path'],
  [7.827,9.221,pi+0.02,0x343638,0,'Dark sedan next to the hatched path']
 ]
 units.forEach(([x,z,yaw,paint,kind,caption],i)=>{
  const q=car(x,-z,yaw,paint,kind,p)
  q.userData.vehicle.subject=caption
  if(i!==1&&i!==2)return
  const length=designs[kind][0]*.5
  box(q,0,.381,-length-.096,.124,.112,.313,0x403b38)
  post(q,0,.492,-length-.194,.044,.168,0x80756b)
  post(q,0,.574,-length-.194,.07,.087,0xb8b9ac)
  if(i===1){
   const hitch=group(0,.41,-length-.257,-.248,q)
   box(hitch,0,.004,-.152,.53,.359,.358,0x383a3d)
   for(let x of [-.231,.197])box(hitch,x,.194,-.10,.095,.048,.348,0xc1d845)
   for(let x of [-.136,-.096])beam(hitch,[x,.104,-.315],[x-.074,-.298,-.424],.018,0xc5af3e)
  }
 })
 const waste=group(17.291,0,12.746,.029,p)
 box(waste,0,.641,0,2.169,1.189,1.508,0x343438)
 box(waste,0,.092,0,2.153,.121,1.501,0x272729)
 box(waste,0,1.237,0,2.264,.093,1.577,0x26262b)
 for(let x of [-.568,.568]){
  const lid=group(x,1.324,0,0,waste)
  lid.rotation.x=.083
  box(lid,0,0,0,1.069,.091,1.594,0x1f2227)
  for(let j=-3;j<=3;j++)box(lid,j*.142,.063,0,.064,.057,1.389,0x36383c)
  box(lid,0,.051,.777,.415,.096,.082,0x3d3e43)
 }
 for(let s of [-1,1]){
  box(waste,s*1.129,.789,0,.159,.182,1.46,0x242327)
  box(waste,s*1.158,.798,0,.125,.089,1.469,0x454647)
  for(let j=0;j<3;j++)box(waste,s*1.102,.681,-.53+j*.545,.072,1.012,.037,0x28272c)
 }
 // The waste decal is indistinct at this station. Keep the white
 // panel and its blue-green bands without guessing a collection number.
 box(waste,.112,.846,.767,.594,.436,.023,0xd4d1c6)
 for(let j=0;j<3;j++)box(waste,.112,.978-j*.063,.784,.432-j*.024,.029,.012,0x576f7a)
 box(waste,.112,.701,.785,.36,.042,.014,0x404451)
 for(let z of [11.741,13.492])gardenFringe(p,[16.68,z],[18.736,z],.216,.209,142,[0x7b7731,0x716029,0x645c30,0x988048])
 gardenFringe(p,[16.619,6.211],[17.836,-7.233],.586,.609,573,[0x8e7639,0x75642e,0x8b9036,0x9d8b4b])
 seed=save
}
