// Street View source: Path between brick doors (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=jPiu6yZEhD2mUnLiWZZVxQ&heading=164&pitch=3&fov=48.98
// Slabs beside the seats turn into the narrow service entrance.
// The clipped bed follows the outside of the cabinet screens.
{
 const save=seed,p=euston
 seed=285291
 for(let i=0;i<3;i++)for(let j=0;j<3;j++){
  const x=290.541+i*1.038,z=281.723+j*1.453
  patch(p,x,z,1.029,1.444,pick([0xcab9a5,0xc4b4a0,0xcdbda8]),'cement',.079)
 }
 patch(p,293.515,281.545,.899,1.083,0xc9b9a7,'cement',.079)
 walkLot(p,290.021,294.326,280.9,285.426)
 patch(p,294.899,284.088,3.289,3.01,0x49382c,'plain',.042)
 patch(p,296.04,289.803,1.262,8.566,0x493828,'plain',.038)
 for(let [x,z,u,v,n] of [[295.96,285.479,295.96,293.672,10],[296.486,293.584,299.163,293.584,4],[296.488,287.837,298.585,287.837,4],[294.002,284.342,296.414,284.342,4]]){
  for(let i=0;i<n;i++){
   const t=(i+.46)/n
   clippedShrub(p,x+t*(u-x),.038,z+t*(v-z),range(.762,1.035),range(.495,.651),range(.738,1.018),pick([0x46551e,0x3d511e,0x516228]))
  }
 }
 for(let x of [294.061,295.107,296.029,297.683]){
  const z=x>297?283.1:283.542
  gardenFringe(p,[x-.168,z],[x+.169,z],.362,.672,212,[0x9a9948,0x758337,0x948847])
  gardenFringe(p,[x,z],[x,z],.193,.798,54,[0xddc48d,0xc8b980,0xa68d58])
 }
 seed=save
}
