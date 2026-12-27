// Street View source: Deck over the side stair (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=DRyEcBTgyutilY5xygO3WQ&heading=145&pitch=4&fov=42.5
// The raised door and timber stair face the silver sedan. The
// narrow flight goes up toward the fence, just outside the deck.
{
 const planks=0x857664,rails=0x756956
 const platform=group(0,0,0,0,lane)
 const level=3.804
 const floor=(x,z,l,w)=>{
  const mid=x+.5*l
  for(let j of [-.451,.451])box(platform,mid,level-.153,z+j*w,l,.183,.114,shadeWood,'wood')
  let n=Math.ceil(l/.142)
  for(let i=0;i<n;i++)box(platform,x+(i+.5)*l/n,level-.047,z,l/n-.007,.088,w,planks,'wood')
 }
 floor(6.318,.813,4.623,1.678)
 floor(8.888,2.201,2.049,1.278)
 for(let [x,z] of [[6.339,1.57],[8.747,1.58],[10.853,1.582],[10.868,2.671],[8.894,2.677]]){
  box(platform,x,1.943,z,.149,3.854,.139,x>9?0x94785a:0x746654,'wood')
  box(platform,x,.223,z,.231,.462,.241,0x89817c,'cement')
 }
 function railsAt(x,z,u,t,n){
  const l=Math.hypot(u-x,t-z)
  const rail=group(x,level,z,-Math.atan2(t-z,u-x),platform)
  for(let m of [0,l]){
   box(rail,m,.47,0,.103,1.124,.102,rails,'wood')
   box(rail,m,1.045,0,.173,.054,.169,shadeWood,'wood')
  }
  for(let y of [.141,.936])box(rail,l*.5,y,0,l,.072,.07,rails,'wood')
  box(rail,l*.5,1.009,0,l+.142,.051,.135,0x978365,'wood')
  for(let i=1;i<n;i++)box(rail,l*i/n,.513,0,.047,.873,.048,i%3?0x746350:0x8f7b61,'wood')
 }
 railsAt(6.374,.067,6.374,1.549,11)
 railsAt(6.374,1.562,8.883,1.562,19)
 railsAt(10.868,.064,10.868,2.688,19)
 railsAt(10.846,2.697,8.891,2.697,15)
 door(platform,7.993,level,.041,0xb6bab7,true)
 lightFixture(platform,7.22,5.048,.081)
 // A slanted board follows the ends of the treads. The pale, newly
 // replaced boards are confined to the rear face of the landing.
 const n=18,start=5.313,run=3.614,up=level-.097
 const angle=Math.atan2(up,run),len=Math.hypot(run,up)
 const base=group(start,.094,2.343,0,platform)
 for(let j=0;j<n;j++){
  let y=(j+1)*up/n,x=run*(j+.5)/n
  box(base,x,y-.031,0,run/n+.039,.067,1.061,j%4?0x7b7164:0x907f69,'wood')
  box(base,x-run*.42/n,y-.123,0,.038,.196,1.037,0x5e5448,'wood')
 }
 for(let s of [-1,1]){
  const z=s*.554
  box(base,run*.5,up*.5-.053,z,len+.239,.232,.079,rails,'wood').rotation.z=angle
  box(base,run*.5,up*.5+1.041,z,len+.113,.075,.132,0x867d6f,'wood').rotation.z=angle
  for(let j=0;j<=n*2;j++){
   const w=j%(n*2)===0?.096:.052,k=j/(n*2)
   box(base,k*run,up*k+.447,z,w,1.119,w,j%4===0?shadeWood:rails,'wood')
  }
 }
 for(let j=0;j<12;j++)box(platform,9.041+j*.159,1.891,2.653,.145,3.491,.068,j%3?0xad885b:0xa48159,'wood')
 for(let u of [6.872,7.917])container(platform,u,u>7?.762:1.497,u>7?0x212831:0x355539)
 lightFixture(platform,5.142,3.269,.039)
 // A small hanging pot below the beams.
 for(let x of [8.359]){
  for(let s of [-1,1])beam(platform,[x,3.626,.785],[x+.167*s,2.771,.785],.009,0xb8b2a8)
  post(platform,x,2.713,.785,.174,.171,0xb8c2c0)
  const pos=platform.localToWorld(v(x,2.873,.782))
  rosette(...pos.toArray(),.248,.199,.244,0x435928,10,0)
 }
 recordParcel(platform,8.599,.862,4.657,1.656,false,1)
 recordParcel(platform,8.113,2.322,5.662,1.264,false,1)
 shade(platform,8.004,1.741,6.723,4.213)
}
