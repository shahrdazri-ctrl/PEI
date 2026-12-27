// Street View source: Two sedans on Fitzroy (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=DRyEcBTgyutilY5xygO3WQ&heading=155&pitch=-9&fov=66.45
// From Fitzroy the projecting kitchen has a low hip, two steps, a
// single pane door, and a dogleg in the white pipe at both ends.
{
 const f=euston
 const kitchen=group(178.773,0,136.698,pi*.5,f)
 const k=2.885
 box(kitchen,0,.241,-.841,2*k,.489,1.682,0x5f6871,'cement')
 box(kitchen,0,1.821,-.841,2*k,2.704,1.682,0xb2c2d0,'cedar')
 box(kitchen,0,3.124,-.021,2*k+.047,.154,.14,slate)
 box(kitchen,0,.439,.009,2*k+.045,.066,.098,slate)
 for(let s of [-1,1]){
  box(kitchen,s*k,1.811,0,.123,2.821,.132,slate)
  box(kitchen,s*(k+.135),3.03,-.849,.319,.132,1.91,slate)
 }
 hip(kitchen,5.774,1.611,3.233,.631,0x424950)
 recordParcel(kitchen,0,-.846,2*k,1.681)
 const sideDoor=group(-.084,.403,.041,0,kitchen)
 box(sideDoor,0,1.091,0,1.236,2.302,.139,trim)
 box(sideDoor,0,1.033,.077,1.018,2.097,.031,0x515966)
 box(sideDoor,0,1.012,.103,.953,2.031,.04,0xd3dada)
 box(sideDoor,0,1.471,.133,.689,1.067,.052,0xf4f2ea)
 box(sideDoor,0,1.467,.168,.599,.973,.034,0x46505a,'glass')
 box(sideDoor,0,1.462,.193,.621,.058,.037,0xc5cfcf)
 post(sideDoor,.359,.981,.16,.041,.087,iron).rotation.x=pi*.5
 lightFixture(kitchen,.813,2.397,.111)
 for(let i of [0,1]){
  const h=.224+.186*i
  box(kitchen,-.091,h*.5,.524-i*.213,1.403,h,.937-i*.351,0x8a806d,'wood')
  box(kitchen,-.093,h,.888-i*.369,1.461,.059,.377,0x9a907c,'wood')
 }
 recordParcel(kitchen,-.091,.566,1.442,1.09,false,1)
 const pipe=[[2.935,3.177,.277],[2.937,2.991,.261],[2.933,2.822,.087],[2.936,.478,.077],[2.982,.341,.135],[3.123,.266,.138]]
 for(let j=1;j<pipe.length;j++)beam(kitchen,pipe[j-1],pipe[j],.048,trim)
 box(kitchen,2.377,.107,.114,.181,.187,.234,0x596268)
 shade(kitchen,0,-.749,7.137,3.28)
 // The sidewalk continues across both driveways with a dropped curb.
 apronLot(f,167.962,184.061,129.739,133.475,0x807c79,'road',.0416)
 apronLot(f,177.134,184.671,133.471,146.213,0x837d77,'road',.0418)
 face(f,[[183.944,.042,129.754],[186.585,.042,135.248],[184.114,.042,137.56]],0x766f6b,'road')
 // The left band of asphalt has a crooked seam near the tree.
 let old=[183.202,129.941]
 for(let i=1;i<27;i++){
  const z=129.927+.51*i,x=183.117+.224*Math.sin(i*.54)+i*.041+range(-.052,.051)
  ribbon(f,...old,x,z,range(.008,.025),0x494342,'plain',.0444)
  old=[x,z]
 }
 for(let [x,z,angle,color] of [[176.887,132.565,3.132,0x314938],[176.243,132.589,3.073,0x242631]]){
  const c=group(x,.042,z,angle,f)
  const tub=new T.CylinderGeometry(.412,.317,.896,4)
  tub.rotateY(pi*.25)
  part(c,tub,0,.557,0,.971,1,1.068,color)
  box(c,0,1.033,0,.619,.073,.69,color)
  box(c,0,1.087,0,.581,.041,.628,color)
  post(c,0,1.038,-.357,.027,.656,iron).rotation.z=pi*.5
  for(let s of [-1,1])post(c,s*.261,.103,-.208,.11,.08,0x1d2021).rotation.z=pi*.5
  shade(c,0,0,1.375,1.208)
 }
 const silver=park(f,181.898,134.467,.047,0xcfd1d2,0)
 const slateCar=park(f,182.258,139.994,.02,0x3a414d,0)
 slateCar.userData.vehicle.subject='Bike rack on the dark sedan'
 for(let c of [silver,slateCar])c.position.y=.0426
 // Rubber feet sit against the boot lid. The centre frame, braces,
 // webbing straps and two pairs of cradles overlap in the front view.
 for(let s of [-1,1]){
  const x=.303*s,top=[x,1.283,-2.28]
  beam(slateCar,[x,.696,-2.341],top,.019,0x202429)
  beam(slateCar,[x,.989,-1.938],top,.023,0x161c21)
  beam(slateCar,[x,.667,-2.329],[.584*s,.811,-2.248],.013,0x111416)
  beam(slateCar,[x,1.252,-2.268],[.514*s,1.236,-1.436],.012,0x13191d)
  beam(slateCar,[x,1.195,-2.243],[x,1.273,-2.734],.022,0x232830)
  for(let j of [0,1]){
   const y=1.246+j*.037,z=-2.442-j*.211
   box(slateCar,x,y,z,.109,.071,.068,0x1a1d22)
   beam(slateCar,[x,y,z],[x+.026,y+.115,z-.036],.017,0x171a1e)
  }
  post(slateCar,x,1.173,-2.28,.063,.074,0x353843).rotation.z=pi*.5
 }
 for(let [y,z] of [[.693,-2.341],[1.22,-2.281]])beam(slateCar,[-.311,y,z],[.311,y,z],.024,0x13191c)
 const endFence=privacyPanels(f,179.345,146.243,0,5.968,1.804,0x907e6a)
 recordParcel(endFence,2.982,0,5.97,.131,false,2)
 plant(f,179.356,138.549,.729,1.391,0x4c5b2e)
 gardenFringe(f,[178.897,137.969],[179.01,140.191],.18,.324,127,[0x455523,0x485825,0x867757])
}
