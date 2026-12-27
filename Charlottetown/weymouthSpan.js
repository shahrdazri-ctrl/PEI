// Street View source: Crossing wires over the yellow house (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=aCH8LScynp9ku4ctlu481Q&heading=326&pitch=17&fov=100
// The park light pole on Ole King and two opposing lines on Weymouth
// form a shallow triangle over the crossing. The other wooden pole beside
// the parked trailer carries the lower phone cables down the block.
{
 const p=weymouth,save=seed
 seed=483217
 const parkPole=[-196.578,-20.338,10.716],light=[-185.13,-4.482,10.754],north=[-158.476,-4.321,10.923]
 const east=[-198.552,7.569,10.413],trailer=[-168.322,7.697,9.852]
 powerRun(p,[light.concat(true),north.concat(false)],[6.617,6.931,7.174,8.581,10.154],.331,1)
 powerRun(p,[east.concat(false),trailer.concat(false)],[6.073,6.227,6.461,7.296,8.316],.41,-1)
 powerRun(p,[parkPole.concat(null),light.concat(null)],[6.548,6.746,8.129,10.163],.357)
 for(let [u,v,h] of [light,north,east]){
  const bar=group(u,h-.597,v,0,p)
  box(bar,0,0,0,.129,.134,2.403,0x8b785c,'barkpole')
  for(let polarity of [-1,1]){
   beam(bar,[0,-.531,0],[0,0,polarity*.672],.019,0x656562)
   for(let b of [.891,1.072])post(bar,0,.113,b*polarity,.048,.172,0x403a31)
  }
  if(u===east[0])continue
  for(let n of [-.881,.882]){
   const [x,z,y]=north
   if(u!==x)serviceLine(p,[u,h-.389,v+n],[x,y-.389,z+n],.386,.013)
  }
 }
 for(let y of [6.357,6.566,7.191,8.34])serviceLine(p,[east[0],y,east[1]],[light[0],y+.126,light[1]],.264,.018)
 for(let y of [6.944,7.061])serviceLine(p,[trailer[0],y,trailer[1]],[north[0],y+.071,north[1]],.271,.013)
 // Thin service drops land on a coil over the concrete driveway
 // and on the box tucked beside the porch on the other side.
 serviceLine(p,[-168.276,7.528,7.722],[-158.466,5.919,15.223],.279,.011)
 serviceLine(p,[-168.253,6.924,7.692],[-165.189,5.89,14.817],.217,.012)
 serviceLine(p,[-168.312,6.850,7.752],[-165.224,5.834,14.822],.238,.008)
 const coil=group(light[0],7.481,light[1]+.109,.067,p)
 for(let j=0;j<2;j++){
  const at=i=>[-.66+.312*Math.cos(i*tau/23),.124*Math.sin(i*tau/23),.05*j]
  for(let k=0;k<23;k++)beam(coil,at(k),at(k+1),.014,0x28272a)
 }
 for(let u of [-213.998,-214.161]){
  beam(p,[u,.112,-5.772],[u-4.371,7.51,-5.132],.012,0x80827b)
  beam(p,[u-.108,.296,-5.754],[u-1.21,2.154,-5.593],.034,0xe7ac3c)
 }
 seed=save
}
