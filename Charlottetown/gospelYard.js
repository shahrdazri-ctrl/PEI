// Street View source: Swing and split trunk behind Gospel Hall (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=V3xumdwWweMrIRQGHSJc9Q&heading=345.21&pitch=-2.69&fov=25.53
// The tree, hanging plank and hedge visible from Summer and Upper Prince.
// See measurements/gospelHall.json, Yard points. Local X follows Upper
// Prince. The broad tree and little sapling sit behind the brick hall.
{
 const previous=seed
 seed=529884
 const point=(x,h,z)=>p.localToWorld(v(x,h,z))
 const rootAt=point(-100.277,0,-45.451)
 const {woodPath,place}=trunk(rootAt.x,rootAt.z)
 const path=(pts,widths,n=7)=>woodPath(pts.map(a=>point(...a)),widths,n)
 // The trunk divides just above the hanging plank. The main limb
 // leans toward the white house before straightening out above it.
 const footing=[-100.277,.098,-45.451],fork=[-100.19,1.462,-45.468]
 const hip=[-100.177,3.616,-45.391],joint=[-100.344,6.521,-45.049]
 const spine=[-100.19,8.397,-44.788],leader=[-100.608,12.895,-44.557]
 path([[-100.28,-.136,-45.46],footing,[-100.266,.644,-45.416],fork,hip,joint,spine,
  [-100.392,10.187,-44.996],leader,[-100.414,14.422,-44.916],[-100.153,15.511,-45.018]],
  [.593,.489,.394,.341,.281,.219,.178,.129,.066,.034,.011],13)
 path([[-100.217,.178,-45.568],[-100.05,.479,-45.793],[-99.898,1.614,-46.008],
  [-99.894,2.619,-46.28],[-99.747,4.36,-46.636],[-99.807,6.027,-47.125]],
  [.236,.192,.157,.134,.093,.046],9)
 for(let i=0;i<8;i++){
  const a=i*.785+range(-.122,.106),f=range(.799,1.346)
  const run=t=>[-100.277+Math.cos(a)*t,.098-(t>.7?.194:0),-45.451+Math.sin(a)*t]
  path([[-100.286,.802,-45.431],run(.46),run(f)],[.186,.177,.069],6)
 }
 recordParcel(p,-100.277,-45.451,.804,.838,false,2)
 shade(p,-100.12,-45.46,6.432,5.748)
 // The summer view gives two low leaders, wide dark boughs, and
 // a much thinner upper fork crossing the power lines. Match the
 // outer tips in the other direction above the two roof pitches.
 const red=[0x5b4426,0x6c482e,0x4a3723,0x623c23,0x663b28]
 const dark=[0x454121,0x3d331b,0x534222,0x46441c,0x59391d]
 function branch(base,elbow,x,y,z,radius,size){
  const tip=point(x,y,z),bend=point(...elbow),stem=point(...base)
  const mid=stem.clone().lerp(bend,.57)
  mid.x+=range(-.313,.307);mid.z+=range(-.187,.227)
  const high=bend.clone().lerp(tip,.618)
  high.x+=range(-.313,.312);high.y+=range(-.235,.136)
  woodPath([stem,mid,bend,high,tip],[radius,radius*.838,radius*.553,radius*.247,.012],7)
  const k=range(0,tau),n=Math.ceil(size*4.53)
  for(let i=0;i<n;i++){
   const f=(i+.5)/n,a=k+2.39996*i,d=range(.49,1.24)*size
   const center=f<.6?bend.clone().lerp(high,f/.6):high.clone().lerp(tip,(f-.6)/.4)
   const o=center.clone().add(v(d*Math.sin(a),range(-.493,.89)*size,d*Math.cos(a)))
   const crotch=center.clone().lerp(o,.559)
   crotch.y-=size*range(.061,.336)
   woodPath([center,crotch,o],[.237*radius,.163*radius,.008],5)
   const w=range(.444,.93)*size,h=range(.771,1.223)*w
   const c=pick(y>9.43?red:dark)
   sprays.push([o.x,o.y,o.z,w*.958,h*.917,w*.942,c])
   for(let j=0;j<13;j++){
    const t=2.39996*j+k,rise=range(-.69,.948)
    let end=o.clone().add(v(w*Math.sin(t),h*rise,w*Math.cos(t)))
    pushFrond(o.clone().lerp(crotch,range(.12,.57)),end,w*range(.967,1.862),c,
     range(.55,1.47)*(.582+.041*y)+rise*.216,0,range(-1.638,1.654))
   }
  }
 }
 branch(fork,[-100.799,2.416,-44.024],-100.424,3.614,-41.81,.107,1.119)
 branch(hip,[-100.291,4.773,-43.634],-100.622,5.375,-41.21,.165,1.302)
 branch(hip,[-99.732,4.837,-46.334],-98.886,6.22,-49.32,.143,1.496)
 branch(hip,[-102.014,4.91,-45.938],-104.18,6.812,-47.713,.149,1.713)
 branch(hip,[-98.132,5.36,-45.651],-95.54,7.386,-46.63,.164,1.582)
 branch(joint,[-102.491,7.97,-45.511],-106.176,8.019,-44.07,.127,1.608)
 branch(joint,[-101.186,7.739,-47.784],-101.943,8.987,-50.35,.141,1.67)
 branch(joint,[-101.461,7.948,-43.605],-103.61,8.627,-42.19,.131,1.57)
 branch(joint,[-99.049,8.413,-44.57],-96.761,9.965,-42.746,.137,1.732)
 branch(spine,[-103.215,9.909,-45.02],-106.854,10.558,-44.42,.126,1.206)
 branch(spine,[-99.616,10.286,-43.116],-99.365,11.177,-40.715,.123,1.431)
 branch(spine,[-98.066,10.084,-45.2],-95.509,11.133,-45.636,.123,1.309)
 branch(spine,[-100.11,10.961,-47.443],-99.161,12.821,-48.329,.117,1.414)
 branch(spine,[-101.998,11.291,-44.73],-103.135,13.062,-44.839,.123,1.357)
 branch(spine,[-99.261,11.737,-44.16],-98.394,13.004,-43.156,.105,1.136)
 branch(leader,[-100.473,13.954,-44.973],-100.868,15.012,-44.774,.051,.891)
 branch(leader,[-101.46,13.782,-45.115],-102.193,14.377,-45.68,.047,.756)
 branch(leader,[-99.562,13.789,-44.923],-98.213,14.78,-44.982,.051,.856)
 // The plank is about 39 cm between the ropes. The attachment
 // underneath the foliage is obscured. Keep it on the low bough.
 path([[-100.432,2.059,-44.61],[-100.772,2.282,-44.799],[-101.079,2.39,-44.3]],
  [.063,.054,.031],6)
 const seat=group(-100.909,.377,-44.561,-2.178,p)
 seat.rotation.z=-.158
 box(seat,0,0,0,.479,.051,.191,0xc3a476,'wood')
 box(seat,0,-.03,0,.472,.016,.161,0x835f39,'wood')
 for(const [x,h,z,y] of [[-100.799,.41,-44.72,2.303],[-101.019,.344,-44.401,2.389]]){
  beam(p,[x,h,z],[x+.015,y,z-.008],.009,0xddc78c)
  post(p,x,h-.045,z,.021,.069,0x594127)
  post(p,x,y,z,.022,.074,0xae9765)
 }
 recordParcel(p,-100.909,-44.561,.308,.4,false,2)
 // Single sapling in the otherwise clear patch of grass.
 path([[-107.491,-.049,-41.493],[-107.515,.307,-41.632],[-107.288,.813,-41.549],
  [-107.223,1.256,-41.604]],[.032,.024,.017,.008])
 for(let i=0;i<11;i++){
  const a=i*2.4,d=range(.132,.356),h=.445+i*.081
  const o=point(-107.475+.257*h+.155*Math.sin(a),h,-41.613+.211*Math.cos(a))
  rosette(o.x,o.y,o.z,d,.288,d,pick(greens),6)
 }
 place()
 // The thicket curls around behind the service steps. The bright
 // spot low in the foliage and the outside edge give the return.
 for(let [x,z,w,h] of [[-99.87,-39.728,1.238,2.682],[-98.989,-39.421,1.134,2.429],
  [-97.857,-39.538,1.071,2.371],[-96.598,-39.895,1.236,2.342],[-95.576,-40.11,1.291,2.476],
  [-94.448,-40.203,1.337,2.351],[-93.013,-40.957,1.323,2.143],[-92.586,-42.113,1.027,1.968]]){
  const c=pick([0x495c27,0x57712d,0x626d2e,0x58732b,0x658134])
  plant(p,x,z,w,h,c)
  recordParcel(p,x,z,w*1.397,w*1.371,false,2)
  for(let i=0;i<7;i++){
   const u=x+range(-.76,.76)*w
   beam(p,[u,.013,z+.687*w],[u+range(-.219,.184),range(.88,1.43),z+.798*w],.014,0x72603d)
   const o=point(u,range(.38,1.718),z+.85*w)
   rosette(o.x,o.y,o.z,.392,.417,.387,c,7)
  }
 }
 walkLot(p,-116.45,-100.975,-48.023,-36.054)
 walkLot(p,-100.975,-91.64,-38.295,-26.33)
 seed=previous
}
