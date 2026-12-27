// Street View source: Parked cars and path (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=w_jKuugVT53gxBipEeA8xQ&heading=227&pitch=4&fov=100
// A strip of grass at the gable gives way to the asphalt parking area
// on the far side of the steps. Both entrances have concrete slab paths.
{
 const p=euston,save=seed
 seed=391285
 const lawn=(x,z)=>.131+.267*(1-softstep(143.088,148.161,x))*(1-.35*softstep(180.178,186.495,z))*(.287+.713*softstep(167.342,168.459,z))
 gardenSurface(p,142.846,148.153,166.162,186.842,(x,z)=>{
  let f=(1-softstep(144.434,144.98,x))*softstep(167.262,168.354,z)*(1-softstep(176.502,177.452,z))
  return [lawn(x,z)*(z<167.228?.596:1),.031,f]
 },.231)
 for(let [x,z,w] of [[143.546,174.611,1.323],[143.796,173.618,.742],[143.74,169.264,1.683]]){
  clippedShrub(p,x,lawn(x,z)-.067,z,w,.791,w*.636,0x455624,.732)
 }
 hostaClump(p,143.572,lawn(143.57,169.85),169.85,.481,.408,0x60733b,0x738137,34)
 hostaClump(p,144.011,lawn(144.02,174.52),174.52,.538,.392,0x638135,0x97b542,37)
 onSite(p,144.067,170.303,(x,s)=>fir(x,s,.409,2.066,0x334c26))
 clippedShrub(p,143.409,.272,168.016,.534,1.223,.553,0x536420,.832)
 clippedShrub(p,143.687,.326,170.362,.501,1.313,.527,0x3e5329,.804)
 clippedShrub(p,144.126,.351,171.177,1.287,.577,.714,0x425828,.86)
 gardenFringe(p,[143.637,167.693],[144.421,169.26],.272,.258,149,[0x62903e,0x59722f,0x735c32],lawn)
 // Looser, taller foliage to either side of the barrel-roof porch.
 const before=seed
 for(let [x,z,w,d,h,c] of [[143.77,173.871,.716,.773,.887,0x45662c],[143.846,174.743,.777,.991,.721,0x527535],
 [143.387,173.209,.361,.484,1.52,0x334826],[143.92,169.47,.851,1.108,.912,0x546127],[143.59,170.384,.397,.359,1.484,0x364a28],
 [143.42,168.003,.469,.404,1.755,0x64802b],[144.149,171.137,.801,.491,.656,0x476527]]){
  for(let i=0;i<51;i++){
   const a=i*2.39996,t=range(.26,.972),s=Math.sqrt(1-t*t)*range(.873,1.21)
   const u=x+Math.sin(a)*w*s,b=z+Math.cos(a)*d*s
   const y=lawn(x,z)+h*t
   pushFrond(p.localToWorld(new T.Vector3(x+(u-x)*.758,y-.129,z+(b-z)*.726)),p.localToWorld(new T.Vector3(u,y+range(.053,.268),b)),.39,c,range(1.176,2.118),2,a)
  }
 }
 seed=before
 apronLot(p,130.391,148.179,157.538,166.184,0xa4968c,'road',.118)
 apronLot(p,130.167,140.94,156.444,157.543,0xac9784,'lot',.131)
 apronLot(p,140.937,148.175,154.839,157.54,0xb29f8e,'cement',.129)
 for(let i=1;i<4;i++)pavedPath(p,[[141.018+i*1.754,154.844],[141.021+i*1.754,157.55]],.026,0x897967,'plain',.135)
 for(let k=0;k<6;k++){
  let pts=[[range(130.5,146.733),range(160.24,165.936)]]
  for(let j=0;j<12;j++){
   let [x,z]=pts.at(-1)
   pts.push([x+range(-.179,.203),z-range(.078,.327)])
  }
  pavedPath(p,pts,.021,0x796b5f,'plain',.124)
 }
 park(group(0,.095,0,0,p),145.112,161.631,-pi*.5+.153,0xa2312a,1)
 park(group(0,.112,0,0,p),144.792,156.978,-pi*.5-.038,0x253e5c,1)
 seed=save
}
