// Street View source: Collection day at the parking entrance (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=DbO-0ywbB0arpTbadzer5Q&heading=223&pitch=-6&fov=83.09
// The wheelie bins and discarded furniture form two staggered rows.
// Keep the individual footprints off the open centre of the apron.
{
 const p=euston,high=cumberlandRise,save=seed
 seed=161177
 for(let [x,z,green] of [[298.304,177.165,1],[298.18,176.282,0],[298.11,175.459,1],[298.026,174.78,1],
  [298.158,174.079,0],[298.126,173.35,0],[299.371,176.682,1],[299.285,175.963,0],[299.36,175.132,0],
  [299.263,174.381,0],[299.329,173.638,0],[299.282,172.926,0],[299.93,173.985,0],[299.81,173.19,0]]){
  const [u,v]=axis(p,x,z)
  bin(u,-v,green?0x3a6235:0x343539,high(x,z),pi/2)
  recordParcel(p,x,z,.582,.561,false,2)
 }
 const boxEnd=group(299.883,high(299.883,172.16),172.16,pi/2,p)
 box(boxEnd,0,.512,0,1.313,1.02,1.676,0x8c8684)
 box(boxEnd,0,1.057,0,1.351,.071,1.713,0xaaa29a)
 for(let x of [-.554,.554])box(boxEnd,x,1.107,0,.051,.034,1.66,0x5e5552)
 recordParcel(boxEnd,0,0,1.347,1.717,false,2)
 const q=group(301.49,high(301.49,173.58),173.58,pi/2+.126,p)
 box(q,0,.309,0,2.18,.479,.845,0x792322)
 box(q,0,.563,.357,2.197,.68,.192,0x9c3028)
 for(let s of [-1,1]){
  box(q,s*1.047,.434,0,.212,.631,1.045,0x952e22)
  post(q,s*1.047,.732,0,.112,1.016,0x9d372a).rotation.x=pi/2
  box(q,s*.466,.516,.045,.879,.145,.651,0xaf392c)
 }
 recordParcel(q,0,0,2.252,1.094,false,2)
 for(let j=0;j<17;j++){
  const u=group(range(-.924,.945),range(.674,.969),range(-.574,.172),r()*tau,q)
  u.rotation.x=range(-.94,.61)
  box(u,0,0,0,.459,.029,.327,pick([0xb38b64,0x986f45,0xd9bca2,0xe1cfa8]))
 }
 for(let [x,z,c] of [[301.975,175.101,0x488bc7],[301.484,175.226,0x4c97d4],[301.75,175.733,0x2c87cb],[302.13,174.642,0xd8d7c5]]){
  const b=group(x,high(x,z),z,r()*tau,p)
  part(b,new T.DodecahedronGeometry(1),0,.299,0,.335,.397,.312,c)
  post(b,0,.684,0,.056,.131,c)
  recordParcel(p,x,z,.547,.509,false,2)
 }
 const z=184.135,x=283.397
 box(p,x,high(x,z)+.045,z,.449,.088,.419,0x222125)
 for(let j=0;j<11;j++)post(p,x,high(x,z)+.106+j*.057,z,.147-j*.011,.061,j===7?white:0xd14c29)
 recordParcel(p,x,z,.44,.42,false,2)
 seed=save
}
