// Street View source: Treetops above the white railing (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=MyGhnbGPXUgig7nyU27Vlg&heading=147&pitch=10&fov=35.95
// Through the stair-side gap. Dense low growth below the opening,
// followed by a dark crown, reddish leaves at the right and a
// taller loose treetop breaking above both. Absolute distance is
// uncertain beyond the little white gable.
{
 const p=euston,save=seed
 seed=165382
 const dark=[0x2b3821,0x304926,0x384e28,0x475430]
 function thicket(x,z,w,h,c,y=.718){
  onSite(p,x,z,(u,s)=>bush(u,s,w,h,c,y))
 }
 for(let [x,z,h,w,c,n,g,t] of [
  [277.056,165.11,12.664,4.353,0x334426,25,1.029,.416],
  [282.843,162.533,9.112,3.633,0x304426,18,.8,.736],
  [274.017,165.856,12.388,4.197,0x69492d,19,.974,.323],
  [271.253,171.294,19.728,4.546,0x415535,16,.881,.102],
  [284.557,160.173,7.611,2.501,0x465633,11,.617,.11],
  [282.518,157.617,6.339,2.336,0x425630,13,.773,.627]
 ])onSite(p,x,z,(u,s)=>tree(u,s,h,w,c,n,g,t))
 for(let [x,z,w,h,c] of [
  [283.24,151.729,1.424,2.631,0x364921],
  [285.187,152.169,1.333,2.029,0x2d411d],
  [281.934,154.317,1.67,1.994,0x47582b],
  [279.167,159.236,1.368,1.581,0x374320],
  [278.182,159.68,1.361,1.312,0x384d24],
  [278.625,162.074,1.741,1.369,0x263117],
  [280.741,159.017,1.332,1.499,0x334425],
  [284.437,153.918,1.581,2.433,0x465320],
  [286.381,153.47,1.366,1.239,0x62772f],
  [289.518,156.167,1.483,2.137,0x788538],
  [291.148,156.654,1.161,2.271,0x869033]
 ])thicket(x,z,w,h,c)
 const ground=(x,z)=>x>=286.975?cornerGrade(x,z):octagonGrade(x,z)
 for(let j=0;j<34;j++){
  const x=range(281.49,286.867),z=range(148.637,154.527)
  const h=ground(x,z)
  if(j%3===0)hostaClump(p,x,h,z,range(.286,.657),range(.236,.736),pick(dark),0x647f34)
  gardenFringe(p,[x-.49,z-.183],[x+.56,z+.142],.361,range(.094,.331),89,dark,ground)
 }
 const wood=group(293.417,.658,155.891,.084,p)
 box(wood,0,.927,0,1.937,1.91,.083,0x7f4d37,'wood')
 for(let j=-9;j<=9;j++)box(wood,j*.101,.927,-.05,.094,1.894,.025,pick([0x7f4c37,0x814d38,0x784637]),'wood')
 for(let s of [-1,1])box(wood,s*.949,.912,.026,.091,1.907,.098,0x714631,'wood')
 seed=save
}
