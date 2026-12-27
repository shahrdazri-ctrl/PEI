// Street View source: Summer at University (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=HnGAbQCmyFdcW9e5FEdcXQ&heading=65&pitch=0&fov=86.08
// West of Dairy Queen the camera centres closely follow a straight run,
// 1.5 m off centre. In this frame +X still points east and +Z south.
const summerW=group(-71.213,0,0,-pi*.5,university)
{
 const p=summerW,save=seed
 seed=2710878
 roadRun(p,-156.873,-73.005,-4.24,4.072,0xbab3ad,[false,true],.036)
 apronLot(p,-156.876,-73.006,-4.072,-1.213,0x8b8783,'road',.038)
 apronLot(p,-156.876,-104.294,-4.23,3.911,0x828182,'road',.039)
 face(p,[[-104.319,.04,3.913],[-104.319,.04,-4.246],[-102.031,.04,-4.184],[-99.871,.04,3.899]],0x83837f,'road')
 drivewayPath(p,-156.881,-71.362,-4.26,1.229,[[-83.082,-74.211],[-99.193,-87.369],[-117.693,-112.253],[-129.143,-125.069]],[],.139)
 for(let i=0;i<50;i++){
  let x=-72.204-i*1.714
  let low=x>-81||x<-88.609&&x>-99.921||x<-111.724&&x>-117.23||x<-125.263&&x>-129.628
  box(p,x,low?.037:.057,-4.242,1.709,low?.052:.107,.136,0xb6a998,'cement')
 }
 for(let [x,z] of [[-104.398,-2.298],[-105.737,2.434],[-107.169,3.038],[-93.833,3.693]])grate(p,x,z,.31)
 for(let j=0;j<9;j++){
  let x=range(-111.71,-77.211),z=range(-3.964,3.334),a=[]
  for(let k=0;k<16;k++)a.push([x+=range(-.533,.067),z+=range(-.125,.117)])
  pavedPath(p,a,.018,0x62534e,'plain',.044)
 }
 powerRun(p,[[-74.522,-3.64,11.057,null],[-108.476,-4.128,10.671,false],[-138.76,-5.96,10.893,true]],[6.374,6.788,9.88,10.336],.593)
 // INCLUDE summerRear
 // INCLUDE summerHouses
 // INCLUDE summerLink
 // INCLUDE summerBungalows
 // INCLUDE summerClose
 seed=save
}
