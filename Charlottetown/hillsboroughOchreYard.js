// Street View source: Lane to the yellow house (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=oqHfc6SHZAfCg_ZFvdhtyw&heading=211&pitch=7&fov=60.19
// The worn footpath in front of the twins, asphalt lane along the wing
// and the five cars against the low retaining wall of the neighbouring lot.
{
 const p=hillsborough,save=seed
 seed=787591
 const slope=(x,z)=>.091+.607*softstep(9.726,12.892,-z)*softstep(-194.216,-193.1,x)*(1-softstep(-182.03,-180.982,x))
 gardenSurface(p,-194.182,-180.984,-28.519,-9.588,(x,z)=>{
  const track=Math.max(1-softstep(.305,.928,Math.abs(x+183.78)),1-softstep(.426,1.176,Math.abs(x+189.929)))
  const base=1-softstep(.62,1.95,Math.hypot(x+185.539,z+10.94))
  return [slope(x,z),.124+.168*track,.26+.453*Math.max(base,track)]
 })
 const frontage=group(0,.69,0,0,p)
 for(let [x,c] of [[-192.429,0x3a3d44],[-191.715,0x334625],[-186.776,0x35363a],[-186.138,0x33472d]]){
  container(frontage,x,-13.912,c)
 }
 onSite(p,-185.836,-10.842,(x,s)=>tree(x,s,13.235,5.566,0x7d752d,42,1.72,.758))
 onSite(p,-181.62,-14.272,(x,s)=>tree(x,s,10.61,3.364,0x354416,30,1.335,.555))
 onSite(p,-184.575,-29.847,(x,s)=>tree(x,s,11.741,4.121,0x4b6831,25,1.266,.245))
 // Longer drooping branches cross the southern sash when viewed from
 // the square. Keep the fork and the darker young tree behind distinct.
 for(let [x,z,y] of [[-187.474,-12.043,4.171],[-188.927,-10.329,4.182],[-184.746,-10.014,4.488],[-187.825,-11.751,5.448]]){
  const b=[x*.576-.424*185.831,y+.628,z*.576-.424*10.842]
  beam(p,[-185.836,4.86,-10.842],b,.068,0x594130)
  beam(p,b,[x,y,z],.036,0x654931)
  for(let k=0;k<3;k++){
   const tip=[x+range(-.487,.47),y+range(-.686,.381),z+range(-.496,.525)]
   beam(p,[x,y,z],tip,.016,0x624633)
   onSite(p,tip[0],tip[2],(u,s)=>spray(u,tip[1],-s,.648,.662,.706,pick([0x7d6e26,0x676229,0x735d23])))
  }
 }
 for(let j=0;j<331;j++){
  let x=range(-193.021,-181.825),z=range(-14.342,-9.682)
  const y=slope(x,z)+.017,d=range(.032,.089)
  face(p,[[x-d,y,z-.014],[x+.003,y+.012,z+d*.528],[x+d*.681,y-.006,z-d*.614]],pick([0xb08a48,0xad8844,0x8e5e38,0x7d723c,0x897339]))
 }
 // White post and small hanging board just inside the front lawn.
 const placard=group(-185.173,slope(-185.173,-11.887),-11.887,-.221,p)
 box(placard,0,.757,0,.101,1.514,.108,white)
 box(placard,.302,1.35,0,.914,.086,.105,white)
 box(placard,.389,.992,0,.628,.461,.054,white)
 for(let x of [.166,.57])post(placard,x,1.261,0,.011,.108,0x454644)
 box(placard,.381,.941,.033,.572,.271,.015,0x304942)
 box(placard,.373,1.157,.033,.321,.027,.018,0x594742)
 // Side lane against the retaining wall. Its gradient follows the rise
 // from the pavement to the concrete pad at the back of the house.
 const lane=(x,z)=>.044+.416*softstep(9.549,22.409,-z)
 pathSlope(p,-195.216,-9.685,-195.197,-28.773,3.762,lane,'road',0x9d8f86,13)
 for(let j=0;j<14;j++){
  let a=-10.868-1.249*j,z=a-.621
  box(p,-197.166,(lane(0,z)+.31)*.5,z,.206,lane(0,z)+.31,1.243,0x92846c,'cement')
 }
 for(let j=0;j<4;j++){
  const x=-196.882,z=-11.288-2.32*j
  for(let k=0;k<3;k++){
   const start=lane(x,z)+.05,end=range(.73,1.51)
   const u=x+range(-.216,.158),t=z+.137*k
   beam(p,[x,start,z],[u,end,t],.018,0x595629)
   onSite(p,u,t,(x,s)=>spray(x,end,-s,.214,.218,.24,0x5f7529))
  }
 }
 gardenFringe(p,[-193.549,-14.797],[-193.521,-21.683],.253,.473,298,[0x385622,0x698629,0x7b652a],lane)
 gardenFringe(p,[-197.61,-10.115],[-196.81,-9.989],.325,.554,173,[0x9c7932,0x667f2b,0x716434],()=>.098)
 gardenFringe(p,[-188.559,-14.377],[-187.159,-14.352],.316,.625,179,[0x67852d,0x607128],slope)
 const gate=group(0,.413,0,0,p)
 fence(gate,-197.087,-28.726,-193.125,-28.745,1.964,0xa68b68)
 fence(gate,-197.087,-28.726,-197.047,-22.532,1.973,0xb3976d)
 // Keep the public footway in front of the lot clear.
 apronLot(p,-210.234,-197.197,-35.525,-9.791,0x928885,'road',.057)
 const cars=group(0,.025,0,0,p)
 for(let [x,z,a,c,k] of [[-200.021,-11.423,.035,0x28282c,4],[-199.873,-13.965,-.051,0x676a71,1],
  [-200.271,-16.707,.006,0x262931,0],[-199.763,-19.328,-.042,0x4e5056,1],[-200.105,-22.104,.033,0x20232b,0]]){
  park(cars,x,z,-pi*.5+a,c,k)
 }
 // Twin scuffs curve away from the first occupied space.
 for(let d of [0,.29,.361]){
  const row=[]
  for(let j=0;j<=13;j++){
   let t=j/13
   row.push([-202.1-1.894*t,-13.414+d+2.367*t*t])
  }
  pavedPath(p,row,.074,0x706760,'plain',.0631)
 }
 seed=save
}
