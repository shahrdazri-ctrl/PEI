// Street View source: Hillsborough • cream mailboxes (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=KMgR8QK-7-DOmI6CKnMKCA&heading=47&pitch=0&fov=100
// Street-facing mailbox doors, the short picket return and the asphalt
// lot behind 3 Ole King Square. The pickup backs up to Hillsborough.
{
 const p=euston,save=seed
 seed=12435831
 // Keep the stoop high beside the square and lower the lawn to meet the
 // sidewalk and the paved service drive, including the cut at the corner.
 const lawn=(x,z)=>(.106+.459*softstep(5.624,10.993,x)*(1-softstep(182.263,186.828,z)))*softstep(165.741,167.13,z)*(1-softstep(24.077,25.337,x))
 gardenSurface(p,5.659,25.331,165.74,187.219,(x,z)=>{
  const trim=(1-softstep(10.489,11.01,x))*softstep(7,9.79,x)
  const beds=(1-softstep(182.763,183.778,z))*softstep(180,182,z)
  return [lawn(x,z),.086+.153*trim,.18+.506*Math.max(beds,trim)]
 })
 for(let [x,z,h,r,g] of [[12.154,182.989,1.832,.851,0x854931],[13.494,182.928,1.112,.63,0x79883f],[14.933,182.79,1.558,.567,0x8d9844],[15.664,183.842,.985,.469,0x4b342e],[18.893,184.36,.794,.466,0x552e24],[19.992,182.868,1.393,.644,0x8e9739],[21.224,182.96,1.212,.772,0x7a8a39],[23.001,183.051,1.753,.946,0x904b37]]){
  const base=lawn(x,z)
  beam(p,[x,base-.039,z],[x,base+.477*(h-base),z],r*.048,0x52402b)
  const center=p.localToWorld(v(x,base+.177*(h-base),z))
  for(let j=0;j<29;j++){
   const a=j*2.3999,b=r*Math.sqrt((j+1)/29)
   const tip=p.localToWorld(v(x+Math.cos(a)*b,h-.546*b*b/r+range(-.1,.126),z+Math.sin(a)*b))
   pushFrond(center,tip,r*.79,g,range(.687,1.49),2,range(-1.78,1.78))
  }
  onSite(p,x,z,(x,s)=>spray(x,base+.62*(h-base),-s,r*.751,(h-base)*.451,r*.799,g))
 }
 for(let y of [168.32,173.944,178.348,181.453])stackCones(p,10.115,y,.382,2.474,0x5b6b24)
 for(let [a,b] of [[[11.992,183.625],[15.177,183.689]],[[19.388,183.894],[22.778,183.819]],[[9.171,171.632],[9.062,178.527]]]){
  gardenFringe(p,a,b,.263,.433,152,[0x77842d,0x64952e,0x879544,0x849132],lawn)
 }
 for(let j=0;j<3;j++)stackCones(p,23.862,184.027+1.037*j,.521,3.542,0x5b6d28)
 onSite(p,7.063,180.534,(x,s)=>tree(x,s,12.276,4.381,0x6a772f,38,1.76,.345))
 onSite(p,24.405,180.127,(x,s)=>tree(x,s,6.046,1.908,0x5b6e27,19,.797,.204))
 pathSlope(p,17.351,184.998,17.345,186.94,1.106,(x,z)=>.093+.355*(1-softstep(184.974,186.958,z)),'cement',0xb4aa9d,5)
 for(let s of [-1,1])gardenFringe(p,[17.369+s*.699,185.132],[17.369+s*.65,185.447],.156,.418,59,[0x91a34b,0xb6b769,0x51732d],lawn)
 const postbox=group(7.344,0,174.267,-pi*.5,p)
 const frame=0x717779,steel=0x959590,scarlet=0x932622
 box(postbox,0,.21,-.216,2.184,.163,.997,0xb4b0a4,'cement')
 for(let s of [-1,1]){
  const m=group(s*.459,0,0,0,postbox)
  for(let xx of [-.266,.266])box(m,xx,.398,-.234,.096,.293,.104,frame)
  box(m,0,1.174,-.272,.871,1.297,.553,frame)
  box(m,0,1.8,-.222,.902,.131,.63,scarlet)
  box(m,0,1.88,-.227,.916,.037,.646,0x929896)
  decal(m,-.227,1.813,.102,.096,.096,s<0?'1':'2','#952021','#e8e4dd')
  for(let j of [-1,1]){
   for(let k=0;k<9;k++){
    const row=1.668-.129*k
    const slot=j===1&&k===4&&s===-1
    const c=slot?scarlet:steel
    box(m,j*.207,row,.017,.402,.118,.037,c)
    if(slot)box(m,.208,row+.013,.036,.352,.027,.014,0x444040)
    else post(m,j*.207-.147,row,.042,.013,.025,0x383940).rotation.x=pi*.5
    box(m,j*.207+.13,row-.014,.041,.051,.022,.009,0xdadbd5)
   }
  }
 }
 // The backs of the pickup, dark sedan and hatch are staggered in the lot.
 apronLot(p,5.986,26.733,155.162,165.837,0xa19892,'lot',.086)
 pathSlope(p,5.745,160.451,8.544,160.441,10.279,.062,'road',0x999194,3)
 const parking=group(0,.066,0,0,p)
 park(parking,12.73,162.754,pi*.5+.025,0x242428,2)
 park(parking,18.944,162.267,pi*.5-.041,0x31363d,0)
 park(parking,19.882,159.561,pi*.5+.061,0x4c5864,3)
 gardenPickets(p,6.771,154.636,7.634,155.118,.778,0xe6e5d9,.142)
 gardenPickets(p,7.634,155.118,23.972,155.265,.792,0xe7e4df,.152)
 fence(p,25.791,155.155,26.64,165.656,2.029,0x896447)
 clippedHedge(p,7.989,154.384,18.754,154.503,1.634,.587,0x324926)
 onSite(p,10.463,153.712,(x,s)=>tree(x,s,8.907,3.117,0x3a622c,27,.986,.119))
 onSite(p,24.173,158.18,(x,s)=>tree(x,s,12.526,5.237,0x796839,32,1.19,.108))
 for(let [x,c] of [[25.168,0x32363d],[24.437,0x1a201f],[23.742,0x293129]])container(p,x,155.584,c)
 gardenFringe(p,[24.672,174.194],[24.448,180.623],.266,.409,171,[0x75852c,0x627626,0x919135],lawn)
 // Two white crossovers and a dark sedan are parked facing Fitzroy.
 for(let [u,t,yaw,c,k] of [[3.488,170.906,.007,0xe9e8e6,6],[3.448,176.858,.024,0xe1e3df,1],[3.317,183.049,.016,0x242832,0]]){
  park(p,u,t,pi+yaw,c,k)
 }
 seed=save
}
