// Street View source: Grafton crossing in front of Holland College (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=i8MHewFGRrQ7YTalzDkldg&heading=238&pitch=-3&fov=100
// Through lanes, two parking strips and the worn flare where
// Cumberland resumes beside the college. Measurements use Euston axes.
const graftonCuts=[[274.8,359.698,375.132],[286.816,359.817,374.239],
 [294.897,359.916,374.078],[299.94,359.966,374.927],
 [303.981,358.791,374.893],[311.334,357.109,374.857],
 [316.718,357.562,374.781],[324.119,357.884,374.973],
 [334.183,358.025,375.137],[341.224,358.199,375.264]]
const southCumberland=group(0,0,0,-pi/2,euston)
const southCumberlandCuts=[[374.779,-313.851,-301.841],
 [377.574,-313.528,-301.956],[384.329,-313.181,-302.152],
 [390.972,-313.145,-302.211],[395.506,-313.125,-302.238]]
{
 const save=seed,p=euston
 seed=298364
 const road=curvingRoad(p,graftonCuts,0xafa39c,.032,[false,false],[[],[]],26)
 road.walk(0,274.8,299.725,.676,[[298.12,299.725]])
 road.walk(0,311.334,341.224,1.464,[[314.403,316.52]])
 road.walk(1,274.8,299.341,1.236,[[297.94,299.34]])
 road.walk(1,316.562,341.224,.372,[[316.562,318.06]])
 const c=curvingRoad(southCumberland,southCumberlandCuts,0xad9d97,.033,[false,false],[[],[]],18)
 c.walk(0,377.574,395.506,1.485,[[377.574,378.913]])
 c.walk(1,377.574,395.506,1.301,[[377.574,378.901]])
 // Round the two far corners below the crossing. Keep the traffic
 // lane continuous beneath both dropped kerbs.
 for(let [x,rx,z,rz,w] of [[299.341,2.622,377.574,-2.696,1.276],[316.562,-3.045,377.574,-2.844,1.476]]){
  const point=(a,t,y)=>[x+(rx-t*Math.sign(rx))*Math.cos(a),y,z+(rz+t)*Math.sin(a)]
  const middle=[x+rx,.034,z+rz]
  for(let j=0;j<16;j++){
   const a=pi*j/32,b=pi*(j+1)/32
   const top=t=>.053+.071*softstep(.97,1.46,t)
   face(p,[middle,point(a,0,.034),point(b,0,.034)],0xa79993,'road')
   face(p,[point(a,0,.034),point(a,0,top(a)),point(b,0,top(b)),point(b,0,.034)],0xa2978e,'cement')
   face(p,[point(a,0,top(a)),point(a,w,.127),point(b,w,.127),point(b,0,top(b))],j%6?0xd6c7b2:0xcdbcaa,'cement')
  }
 }
 for(let [x,z] of [[302.109,376.707],[313.688,376.997]]){
  patch(p,x,z,.536,1.093,0xe0b660,'cement',.104)
  for(let i=-3;i<=3;i++)for(let j=-7;j<=7;j++)
   post(p,x+i*.071,.113,z+j*.071,.017,.013,0xc39951)
 }
 // Drain covers on the two approaches. The centre lid is solid.
 for(let [x,z,r] of [[301.882,375.152,.334],[313.861,362.938,.328],[313.881,375.11,.317],[301.664,362.712,.29]])grate(p,x,z,r)
 for(let [x,z,r] of [[307.645,369.198,.382],[310.824,380.603,.161]]){
  post(p,x,.037,z,r+.039,.023,0x685f59)
  post(p,x,.051,z,r,.009,0x524945)
  for(let i=-6;i<=6;i++)box(p,x,.06,z+i*r*.151,1.93*r*Math.sqrt(1-(i*.151)**2),.008,.011,0x776962)
 }
 seed=save
}
