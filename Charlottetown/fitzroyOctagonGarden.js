// Street View source: Slab path behind the red two-door (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=ab5YCdIfTj5fdgIRdaAy9Q&heading=143&pitch=-11&fov=36.92
// The grade under the parked hatch is visible from four stations.
// Use the same slope for the body, the gravel and all four tyres.
{
 const p=euston
 const centre=z=>282.505-.041*(z-130.01)
 octagonGrade=function(x,z){
  const t=softstep(130.025,135.683,z)
  const rough=.013*Math.sin(x*4.26+z*1.388)*Math.sin(z*4.584)
  const older=.132+.287*t+.095*softstep(135.737,145.233,z)+
   rough*t+.045*softstep(130.22,131.226,z)*(1-t)-.431*Math.max(0,130.076-z)
  const path=.134+.314*softstep(129.65,135.06,z)+.156*softstep(135,142.15,z)
  const seam=softstep(272.036,275.22,x)
  const lawn=older+(path-older)*seam
  const crown=Math.min(.804,.405+.0563*(z-131.711)+.049*Math.min(1.863,x-282.313))
  const rise=softstep(279.022,281.463,x)
  const parking=.134+(crown-.134)*softstep(129.913,131.206,z)
  const foot=lawn+rise*(parking-lawn)
  const uneven=rough*(1-.938*softstep(280.031,281.444,x))+.012*Math.sin(x+3.426*z)*softstep(284,285.623,x)
  const apron=.132+softstep(284.763,287.374,x)*.159*softstep(129.975,130.845,z)
  const street=Math.min(0,z-129.939)*.677
  return foot+(apron-foot)*seam*softstep(131.201,129.99,z)+street*seam+
   uneven*seam*softstep(130.103,131.752,z)
 }
 const h=octagonGrade
 const greens=[0x3f6025,0x365222,0x455f28,0x596e21,0x687235]
 const dry=[0x65583d,0x6d7448,0x4e572b,0x837e52]
 const side=z=>276.817+.058*Math.sin(z+4.3)-.04*(z-132)
 function bank(x,z){
  const u=x+.046*Math.sin(z*8.012+x*2.08)+.024*Math.sin(14.28*x-z*6.71)
  const v=z+.044*Math.sin(7.29*x-z*3.74)+.013*Math.cos(28*x)
  const spread=1.08+.055*softstep(133.8,130.411,v)
  const park=softstep(spread+.11,spread-.087,Math.abs(u-centre(v)))*
   softstep(130.022,130.37,v)*softstep(135.398,135.015,v)
  const slab=softstep(.509,.321,Math.abs(side(v)-u))*softstep(135.282,134.683,v)
  const track=softstep(1.262,.596,Math.abs(x-centre(v)))
  const weed=softstep(1.081,.256,Math.hypot((u-284.815)/.969,(v-130.994)/.547))
  const garden=softstep(.81,.304,Math.hypot(u-287.463,v-130.874))
  const brown=Math.max(weed,garden)
  const shade=softstep(135.011,141.334,v)*softstep(286.103,284.996,u)
  return [h(x,z),.053+park*.884+slab*.452+brown*.332,
   .066+park*(.522+track*.134)+slab*.232+brown*.419+shade*.137,
   .514+park*(1.353+track*.46)+shade*.254+slab*.653+brown*1.33]
 }
 gardenSurface(p,272.036,287.851,129.821,135.51,bank,.118)
 gardenSurface(p,272.036,286.975,135.51,155.443,bank,.201)
 const tuft=(a,b,r,d,n,c=greens)=>gardenFringe(p,a,b,r,d,n,c,(x,z)=>h(x,z)+.003)
 for(let [i,z] of [130.61,131.633,132.632,133.626,134.568].entries()){
  const x=side(z),len=i===4?.782:.916
  const slab=group(x,h(x,z)-.038,z,range(-.113,.062),p)
  slab.rotation.order='YXZ'
  slab.rotation.x=-Math.atan2(h(x,z+.443)-h(x,z-.443),.886)
  box(slab,0,0,0,.793,.126,len,pick([0x777168,0x79776d,0x6f7267,0x827e77]),'cement')
  for(let s of [-1,1]){
   tuft([x+s*.392,z-.431],[x+s*.397,z+.433],.095,.127,193)
   tuft([x-.426,z+s*len*.509],[x+.409,z+s*len*.509],.081,.108,133)
  }
 }
 // Cut grass creeps over the worn ends of the drive. Angular chips
 // are scattered along its two treads and the apron by the walk.
 for(let s of [-1,1]){
  tuft([282.525+s*1.099,130.245],[282.295+s*1.086,135.227],.138,.091,695)
  for(let j=0;j<104;j++){
   const z=range(130.202,135.173),x=centre(z)+s*range(.166,1.149)
   const chip=group(x,h(x,z)+.006,z,range(-pi,pi),p)
   chip.rotation.x=-.045
   box(chip,0,0,0,range(.011,.053),.006,range(.011,.039),
    pick([0x434142,0x4b4d52,0x727171,0x696567,0x565869]),'plain')
  }
 }
 tuft([281.429,130.134],[283.859,130.147],.079,.073,617,dry)
 tuft([272.181,130.132],[276.332,130.091],.089,.068,606)
 tuft([277.278,130.125],[281.41,130.137],.095,.091,671)
 tuft([283.789,130.116],[287.891,130.143],.107,.077,542)
 for(let j=0;j<154;j++){
  const x=range(272.096,287.703),z=range(130.243,135.446)
  if(Math.abs(x-side(z))<.391||Math.abs(x-centre(z))<1.178)continue
  tuft([x-.12,z-.047],[x+.132,z+.052],.152,range(.055,.113),36)
 }
 for(let j=0;j<40;j++){
  const x=range(281.363,286.53),z=range(136.301,146.856)
  tuft([x-.189,z-.074],[x+.206,z+.056],.19,range(.087,.176),64)
 }
 const stake=group(287.472,h(287.472,130.887)-.032,130.887,-.239,p)
 stake.rotation.z=-.034
 box(stake,0,.647,0,.096,1.306,.093,0x745545,'wood')
 box(stake,.019,1.319,0,.042,.097,.074,0x685648,'wood')
 box(stake,-.031,.37,-.049,.017,.671,.019,0x443a34)
 tuft([287.286,130.82],[287.533,130.894],.231,.157,253,dry)
 tuft([272.108,134.926],[276.123,135.246],.257,.149,972)
 tuft([277.403,135.147],[281.306,135.663],.31,.147,1275)
 tuft([281.405,139.893],[281.418,141.729],.309,.31,721)
 // INCLUDE fitzroyOctagonBlooms
}
