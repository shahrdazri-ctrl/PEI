// Street View source: Two cars and the flower bed (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=MIzpsjoGwbh0W5LP3maHpg&heading=137&pitch=-7&fov=100
// From the transformer opposite MacLean to the next lamp, the verge
// broadens beside the two parked cars. There are two rows of trees,
// a staked sapling and a low, oval flower bed on the park side.
{
 const p=euston,save=seed
 seed=9281943
 const sections=[[43.093,207.841],[50.486,208.31],[56.91,208.876],[62.131,210.292],[67.571,212.027],[73.425,214.18]]
 for(let j=1;j<sections.length;j++){
  const [x,z]=sections[j-1],[d,t]=sections[j]
  pathSlope(p,x,z,d,t,1.54,.027,'road',0xafa69e,1)
  walkStrips.push([axis(p,x,z),axis(p,d,t),1.54])
 }
 const lamp=group(57.132,0,209.893,0,p)
 post(lamp,0,1.509,0,.05,3.015,0x2d3033)
 for(let [y,r,h] of [[.199,.11,.404],[.059,.171,.118],[.415,.095,.119],[2.964,.176,.119],[3.364,.226,.053],[3.447,.137,.13]])post(lamp,0,y,0,r,h,0x303030)
 post(lamp,0,3.147,0,.151,.31,0xe4dcc4,'lamp')
 luminaire(p,57.132,3.134,209.893)
 for(let [x,z,h,w,c] of [[45.773,201.772,4.091,.921,0xa55229],[52.324,202.225,3.547,.912,0x9c8033],[62.869,202.521,5.126,1.992,0x4b6423],
  [70.829,202.834,5.98,2.089,0x3d672e],[56.996,207.923,5.681,2.302,0x445723],[52.887,213.144,4.951,1.917,0x586534],
  [59.708,214.002,6.166,2.682,0x446427],[65.476,214.772,5.246,1.655,0x456e35],[66.519,219.884,6.029,2.159,0x615328]]){
  onSite(p,x,z,(u,s)=>tree(u,s,h,w,c,19,.833,.067))
 }
 for(let k=0;k<3;k++){
  const x=52.32+.471*Math.cos(k*tau/3),z=202.26+.47*Math.sin(k*tau/3)
  post(p,x,.655,z,.024,1.31,0x73624a)
  beam(p,[x,1.164,z],[52.324,1.019,202.225],.014,0x344841)
 }
 const bed=group(68.428,.055,207.181,-.106,p)
 for(let k=0;k<36;k++){
  const at=i=>[1.944*Math.cos(i*tau/36),.012,.921*Math.sin(i*tau/36)]
  face(bed,[[0,.018,0],at(k),at(k+1)],0x635144,'mulch')
  beam(bed,at(k),at(k+1),.043,0x8d7462)
 }
 for(let y of [-.355,.052,.394])floweringBorder(bed,[[-1.49,y],[1.463,y]],.011,.239,0x698130,[0x933032,0xe1ac48,0xc45534,0xd28093])
 for(let k=0;k<3;k++)gardenFringe(p,[54.791,198.691-.16*k],[61.716,198.517-.16*k],.145,.111,116,[0x678637,0x847934],()=>0)
 park(p,61.814,196.481,pi*.5+.008,0x973738,7)
 park(p,67.754,195.972,pi*.5+.005,0x555f67,8)
 park(p,72.232,189.324,pi*.5-.027,0xe2e5eb,3)
 powerRun(p,[[38.622,196.872,10.963,null],[71.167,196.593,10.819,true,true]],[6.548,6.746,8.129,10.163],.482,-1)
 box(p,71.156,10.336,196.588,.161,.121,2.828,0x81725e,'barkpole')
 for(let t of [-1,1]){
  beam(p,[71.167,9.758,196.587],[71.167,10.332,196.581+t*.988],.034,0x5a5850)
  post(p,71.167,10.468,196.588+1.197*t,.052,.181,0x313333)
 }
 for(let y of [6.697,6.819])serviceLine(p,[71.132,y,196.576],[65.243,5.936,181.313],.351)
 // Two hours, with arrows in both directions, as seen looking south.
 const tag=group(71.144,1.957,196.403,pi-.236,p)
 box(tag,0,0,0,.287,.525,.027,0x545958)
 sign(tag,0,0,.018,.268,.506,'#f3f3ef',(g,t)=>{
  t('P',.134,.149,.147,.153,'#252525')
  g.lineWidth=.016;g.strokeStyle='#155e45'
  g.beginPath();g.arc(.134,.149,.101,0,tau);g.stroke()
  t('2 hr.',.134,.308,.086,.241,'#272727')
  t('←  →',.134,.434,.089,.234,'#242424')
 })
 // Two guy wires carry yellow protective sleeves at ground level.
 for(let s of [-1,1]){
  const x=71.146+s*1.667
  beam(p,[71.142+s*.009,9.602,196.6],[x,.049,196.48],.011,0x7b827b)
  beam(p,[x,.256,196.48],[x-s*.284,1.887,196.491],.033,0xeab752)
 }
 seed=save
}
