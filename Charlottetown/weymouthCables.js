// Street View source: Weymouth at Fitzroy (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=IGe7d0fdy7zH0X6cDYbXww&heading=324&pitch=1&fov=92.92
// Power and phone runs change direction at different heights. The
// thinner line across the intersection carries the long oval couplers.
{
 const p=weymouth,f=fitzroy,save=seed
 seed=398904
 const light=[-135.061,7.946,10.006],far=[-132.369,-4.096,10.657],end=[-93.966,8.333,10.158]
 const lamp=[-128.364,-10.989,10.884],peak=[-128.478,15.466,10.853]
 const first=[-115.164,-10.531,8.51],loading=[-114.749,19.675,8.645],pickup=[-115.519,54.189,8.833]
 powerRun(p,[[-168.322,7.697,9.852,null],light.concat(false)],[6.403,6.621,6.893,7.831,10.433],.404)
 powerRun(p,[[-158.476,-4.321,10.923,null],far.concat(false)],[6.632,6.923,7.124,8.761,10.14],.359)
 powerRun(f,[[103.567,-5.831,10.407,null],[143.268,-5.336,8.51,false],[173.474,-5.751,8.645,false],[207.988,-4.981,8.833,false]],[8.168,8.308,8.941,9.117,10.41],.375)
 powerRun(f,[[109.798,7.371,10.956,null],[142.81,7.864,10.884,true],[169.265,7.978,10.853,true],[205.785,7.871,10.752,true]],[6.604,7.438,8.512,10.131],.452,-1)
 for(let [x,z,y,a] of [[...far,0],[...lamp,pi*.5],[...peak,pi*.5]]){
  const cross=group(x,y-.471,z,a,p)
  box(cross,0,0,0,.143,.145,2.251,0x8e7459,'barkpole')
  for(let s of [-1,1]){
   beam(cross,[0,-.516,0],[0,0,.72*s],.021,0x655a50)
   post(cross,0,.159,s*1.029,.066,.166,0x4e4b4a)
   post(cross,0,.272,s*1.028,.052,.051,0x655648)
  }
 }
 for(let k of [-1.028,1.028]){
  serviceLine(p,[-158.476,10.534,-4.321+k],[-132.369,10.389,-4.096+k],.315,.013)
  serviceLine(p,[lamp[0]+k,10.693,lamp[1]],[peak[0]+k,10.655,peak[1]],.29,.012)
  serviceLine(p,[peak[0]+k,10.655,peak[1]],[-128.491+k,10.533,52.15],.38,.012)
 }
 for(let [a,b,s] of [[7.857,7.116,.249],[9.807,9.677,.356]])serviceLine(p,[light[0],a,light[1]],[far[0],b,far[1]],s,.014)
 for(let [x,h,z] of [[-128.478,6.644,15.466],[-114.749,6.107,19.675],[-114.749,8.064,19.675]]){
  serviceLine(p,[light[0],h+.537,light[1]],[x,h,z],.428,.017)
 }
 for(let [level,z] of [[0,17.763],[1,14.18],[0,13.456],[2,12.783],[0,20.926]]){
  const [a,b]=z<loading[1]?[first,loading]:[loading,pickup]
  const k=(z-a[1])/(b[1]-a[1]),rise=b[2]-a[2],sag=.375*(1+.089*level)
  // Use the same nine straight sections as the service line. An
  // extension on the far side of the pole follows the next span.
  const step=Math.floor(9*k)
  const levelAt=j=>a[2]+[8.168,8.308,8.941][level]-10.81+rise*j/9-sag*Math.sin(pi*j/9)
  const dh=levelAt(step+1)-levelAt(step)
  const h=levelAt(step)+(9*k-step)*dh
  const barrel=group(a[0]+k*(b[0]-a[0]),h,z,Math.atan2(b[0]-a[0],b[1]-a[1]),p)
  barrel.rotation.x=-Math.atan2(9*dh,Math.hypot(b[1]-a[1],b[0]-a[0]))
  post(barrel,0,0,0,.078,.756,0x37363b).rotation.x=pi*.5
  for(let v of [-.407,.412])post(barrel,0,0,v,.052,.118,0x3f4145).rotation.x=pi*.5
 }
 // The yellow sleeve descends into the curb behind the crossover.
 beam(p,[-128.613,.067,17.463],[-128.478,9.787,15.466],.012,0x685f5c)
 beam(p,[-128.605,.111,17.456],[-128.58,2.179,17.029],.031,0xe1b945)
 utility(p,end[0],end[1],end[2])
 for(let h of [7.842,9.11,9.74])serviceLine(p,[first[0],h-1.791,first[1]],[end[0],h,end[1]],.3,.013)
 serviceLine(p,[loading[0],8.361,loading[1]],[end[0],9.894,end[1]],.392,.014)
 // The one-hour sign and hydrant stand across from the dark street tree.
 const permit=group(-132.369,1.995,-3.939,0,p)
 box(permit,0,0,0,.342,.499,.025,0x7b7563)
 sign(permit,0,0,.018,.331,.481,'#e2dfc7',(g,t)=>{
  g.beginPath();g.arc(.164,.141,.11,0,tau);g.strokeStyle='#246452';g.lineWidth=.028;g.stroke()
  t('P',.164,.149,.169,.123,'#232625')
  t('1 hr',.164,.321,.069,.157,'#323032')
  t('→',.169,.413,.085,.163,'#14151c')
 })
 const hydr=group(-130.391,.098,-7.063,.129,p)
 hydrant(hydr,0,0)
 post(hydr,0,.836,0,.138,.109,0x2e7458)
 for(let s of [-1,1])post(hydr,.215*s,.516,0,.115,.153,0x397955).rotation.z=pi*.5
 seed=save
}
