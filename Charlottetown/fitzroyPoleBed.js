// Street View source: Leaning pole by the parking lot (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=ab5YCdIfTj5fdgIRdaAy9Q&heading=0&pitch=-5.5&fov=93.31
// Short bleached timbers by the service door, with the front one
// almost touching the pole. Two leafy stems grow in the bare soil.
{
 const save=seed
 seed=282434
 const h=(x,z)=>.256+.374*softstep(115.986,113.032,z)+.097*softstep(284.476,279.54,x)
 const bank=(x,z)=>[h(x,z)+.023*Math.cos(x*3.736+z*.4)*Math.cos(z*4.931+x*.45),.654,0,.52]
 gardenSurface(p,279.07,284.182,112.918,115.678,bank,.178)
 for(let [x,z,u,t] of [[282.201,115.678,284.203,115.59],[284.203,115.59,284.124,113.494],[284.124,113.494,283.825,112.921],[279.073,112.935,279.112,115.512]]){
  const a=h(x,z),b=h(u,t),d=Math.hypot(x-u,z-t)
  const timber=group((x+u)*.5,(a+b)*.5,(z+t)*.5,Math.atan2(z-t,u-x),p)
  timber.rotation.order='YXZ';timber.rotation.z=Math.atan2(b-a,d)
  box(timber,0,.004,0,d+.045,.182,.097,0x988777,'wood')
  for(let y of [-1,1])post(timber,y*(d*.5-.051),.094,0,.011,.021,0x67685c)
 }
 // Fade the disturbed earth into the edge of the walk.
 for(let j=0;j<32;j++){
  const a=279.07+j*.16,b=a+.16
  face(p,[[a,bank(a,115.678)[0],115.678],[a,.134,116.208],[b,.134,116.208],[b,bank(b,115.678)[0],115.678]],0x846648,'lot')
 }
 for(let i=0;i<238;i++){
  const x=range(279.146,284.061),z=range(113.038,115.649)
  patch(p,x,z,range(.025,.081),range(.012,.05),pick([0x795241,0xb38243,0xb79752,0x6b503e,0x5d7041,0x946747]),'road',bank(x,z)[0]+.004).rotateZ(range(-pi,pi))
 }
 // The tree nearest the pole forks sharply below a horizontal limb.
 const xyz=(x,y,z)=>p.localToWorld(v(x,y,z))
 for(let [x,z,h,count,d] of [[280.321,114.04,3.245,11,.987],[282.654,114.134,2.256,9,1.331]]){
  const root=xyz(x,bank(x,z)[0]-.098,z),wood=trunk(root.x,root.z)
  const axis=t=>xyz(x+.273*t+.061*Math.sin(13*t),root.y+t*h,z-t*.248)
  wood.woodPath([0,.126,.224,.387,.541,.72,.86,.97].map(axis),[.098,.077,.072,.055,.048,.033,.021,.006],7)
  for(let j=0;j<count;j++){
   const a=j*2.3999,t=j/count,c=pick([0x3d591f,0x475d24,0x577332,0x425826])
   const length=d*(1-.6*t),from=axis(.112+.62*t)
   const elbow=from.clone().add(v(length*.56*Math.cos(a+.335),range(.242,.64),length*.52*Math.sin(a+.335)))
   const end=elbow.clone().add(v(length*.57*Math.cos(a),range(.461,1.299),length*.593*Math.sin(a)))
   wood.woodPath([from,elbow,end],[.044,.027,.008],6)
   for(let i=0;i<6;i++){
    const mid=elbow.clone().lerp(end,range(.029,1.013))
    const twig=mid.clone().add(v(range(-.37,.349),range(.131,.671),range(-.367,.362)))
    wood.woodPath([mid,twig],[.012,.002],4)
    const size=x<281?.374:.276
    spray(twig.x,twig.y,twig.z,size,size*.94,size,c)
   }
  }
  wood.place()
 }
 for(let [x,z,w,h] of [[279.684,115.426,.47,1.112],[280.201,114.722,.395,.59],[283.704,113.561,.33,.873]])onSite(p,x,z,(u,s)=>bush(u,s,w,h,0x3d5d22,bank(x,z)[0]))
 recordParcel(p,281.611,114.251,5.079,2.69,false,1)
 seed=save
}
