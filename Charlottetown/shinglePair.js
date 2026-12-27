// Street View source: Paired projections (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=96PICOozgGXJlOr8ZHKjgQ&heading=65&pitch=0&fov=100
// Weathered paired bays behind the corner pole, viewed from both streets.
{
 const paint=0xdccfb3,grey=0xd6c9af,trim=0x8e7654,rail=0x726653
 const q=group(8.512,0,-11.183,-pi*.5,p)
 const w=13.012,d=9.452
 box(q,0,.389,-4.72,w,.778,d,0x887f72,'cement')
 box(q,0,3.923,-4.726,w,6.528,d,paint,'cedar')
 gable(group(-.5*w,0,-4.726,-pi*.5,q),d,w,7.136,3.812,grey,0x575756)
 box(q,0,7.03,.048,w,.204,.19,trim)
 const frames=(p,x,y,z,b=.956,h=1.521)=>{
  pane(p,x,y,z,b,h,1,trim)
  for(let s of [1,-1])box(p,x+s*.5*(b+.177),y,z+.03,.079,h+.247,.134,0xd4c5ae,'wood')
  box(p,x,y+h*.5+.148,z+.036,b+.314,.129,.138,0xc3b199)
 }
 for(let k of [-1,1]){
  const x=4.709*k
  const h=group(x,0,1.587,0,q)
  box(h,0,3.409,-.804,3.572,5.939,1.713,0xdaceb3,'cedar')
  box(h,0,.35,-.861,3.578,.656,1.741,0x938570,'cement')
  gable(h,3.723,2.814,6.411,2.329,paint,0x605b55)
  drain(h,1.808*k,6.585)
  for(let y of [2.46,5.466]){
   frames(h,0,y,.097,1.012,1.567)
   frames(group(k*1.793,0,-.725,pi*.5*k,h),0,y,.084,.561,1.511)
  }
  for(let i=0;i<34;i++){
   const xx=range(-1.606,1.581),yy=range(.624,2.591)
   if(Math.abs(xx)<.717&&yy>1.457)continue
   box(h,xx,yy,.055,range(.028,.098),range(.041,.138),.008,pick([0xab9b7e,0xbbaa95,0xa39987]))
  }
  const end=group(k*6.534,0,-4.715,k*pi/2,q)
  for(let y of [2.515,5.635,8.387])frames(end,k*1.891,y,.076,1.006,1.579)
  if(k<0){
   frames(end,1.492,8.266,.089,.698,1.226)
   chimneypot(q,-6.699,11.491,-4.696,.415,11.297,0x9d5e3c)
  }else{
   meterRail(end,-3.292,2.206,2,6.718)
   box(end,1.851,.433,.205,1.143,.389,.121,0x242425)
  }
  // The paired doors sit in deep shadow between the projections
  door(q,.876*k,.606,.079,0x683d31,true)
  frames(q,1.957*k,1.94,.091,.411,1.237)
  frames(q,1.434*k,5.354,.151,1.116,1.557)
  steps(q,k*.796,1.086,.619,1.275,3,.302,null,0x8f7457)
 }
 let centre=group(0,0,.873,0,q)
 box(centre,0,6.037,-.427,4.437,4.677,.997,0xb2a489,'cedar')
 gable(centre,4.553,4.327,8.353,1.923,grey,0x5a585b)
 for(let x of [-1.394,1.394])frames(centre,x,5.391,.159,1.042,1.559)
 box(q,0,3.584,.864,5.891,.171,1.851,0x584e45,'roof').rotation.x=.094
 box(q,0,3.418,1.729,5.91,.152,.125,0xae9a7e)
 for(let x of [-2.776,0,2.776])box(q,x,1.964,1.484,.118,2.926,.136,0x967f5d)
 box(q,0,.508,.631,5.801,.168,1.441,0x846845,'wood')
 const u=group(20.576,0,-6.574,0,p)
 walls(u,5.378,10.634,6.537,paint)
 gable(u,5.429,10.602,6.518,2.86,paint,0x67645f)
 for(let x of [-1.874,.26])frames(u,x,2.347,.09,.914,1.612)
 frames(u,-1.791,5.675,.079,.879,1.485)
 let yardWall=group(2.731,0,-4.781,pi*.5,u)
 for(let y of [2.554,5.431])for(let x of [-3.111,.539])frames(yardWall,x,y,.07,.851,1.468)
 let tallEnd=group(2.787,0,-5.737,pi*.5,u)
 gable(tallEnd,8.042,4.597,6.511,4.214,paint,0x584e49)
 for(let s of [-1,1])frames(tallEnd,s*1.161,7.79,.099,.794,1.378)
 // Vegetation and the undercroft at the corner
 plant(p,6.282,-10.427,4.562,10.958,0x586728)
 for(let x=7.957;x<22.869;x+=1.512)plant(p,x,-3.875,1.122,range(1.05,1.838),pick([0x8e7734,0x6e3d2b,0x526429,0x6b3226]))
 for(let z of [-6.021,-7.709,-9.132,-13.244,-14.702,-15.816])plant(p,5.959,z,1.287,1.294,0x4a6329)
 floweringBorder(p,[[4.673,-5.029],[5.408,-7.504],[5.347,-9.837]],.41,.914,0x516731,[0xe7b041,0xd78421,0xf1e0bc])
 gardenFringe(p,[4.228,-4.648],[4.833,-8.513],.381,.374,368,[0x78942e,0x586f38,0x628330])
 beam(p,[4.445,8.739,-2.941],[5.767,.236,-4.668],.016,iron)
 beam(p,[5.391,2.712,-4.149],[5.769,.122,-4.667],.031,0xe3ad2a)
 apronLot(p,5.168,24.334,-21.801,-17.926,0xb1a494,'lot')
 park(p,17.016,-19.367,1.559,0x586066,0)
 apronLot(p,23.408,31.65,-25.417,-2.39,0xcdbaa7,'washed')
 park(p,27.231,-10.463,3.128,0x96302d,4)
 privacyPanels(p,23.137,-6.518,-.066,3.927,1.793,0xa89d8d)
}
