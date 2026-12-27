// Street View source: Park path and young trees (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=5UK0L4_fJ-Mst8Vy34RtBw&heading=137&pitch=-3&fov=100
// The footpath peels away from the parking strip. A mature trunk stands
// on the far side of the path near Hillsborough. The two young trees
// straddle the path and a black lantern stands by the fork.
{
 const p=euston,save=seed
 seed=926156
 const route=[[5.456,198.928],[9.028,199.278],[13.126,199.698],[20.761,200.751],[26.13,202.051],[32.101,203.436],[37.829,205.714],[43.093,207.841]]
 const h=(x,z)=>.018+.013*Math.sin(x*.352)+.006*Math.cos(z*.347)
 for(let j=1;j<route.length;j++){
  const [x,z]=route[j-1],[u,b]=route[j]
  pathSlope(p,x,z,u,b,1.539,h,'road',0xa99e97,1)
  walkStrips.push([axis(p,x,z),axis(p,u,b),1.562])
 }
 const lamp=group(40.17,0,207.318,0,p)
 const iron=0x293136
 for(let [y,r,height] of [[.096,.153,.192],[.417,.092,.623],[.788,.118,.13],[1.802,.052,2.451],[2.911,.183,.125],[3.227,.238,.068],[3.304,.19,.089],[3.39,.101,.113],[3.464,.04,.072]])post(lamp,0,y,0,r,height,iron)
 post(lamp,0,3.09,0,.156,.273,0xe6e6db,'lamp')
 for(let s of [-1,1])for(let v of [-1,1])beam(lamp,[s*.113,2.938,v*.113],[s*.152,3.226,v*.152],.015,iron)
 luminaire(p,40.17,3.09,207.318)
 for(let [x,z,b,w,c,l,r,g] of [
  [12.764,205.914,14.137,5.471,0x70642d,41,2.037,.478],
  [26.987,205.192,4.507,1.338,0x597425,21,.75,.143],
  [32.138,201.449,4.624,1.258,0x4f702f,23,.866,.133],
  [12.766,213.693,5.319,1.566,0x4e6926,21,.776,.125],
  [16.139,218.379,5.04,1.227,0x627b33,18,.814,.188],
  [37.739,217.386,6.399,2.219,0x6a7b39,21,.894,.141]
 ])onSite(p,x,z,(x,s)=>tree(x,s,b,w,c,l,r,g))
 gardenFringe(p,[7.162,197.384],[11.864,197.592],.241,.215,287,[0x726137,0x947c31,0x70822a,0x649535],()=>0)
 gardenFringe(p,[37.361,197.286],[42.968,197.161],.219,.112,282,[0x5c7628,0x897736,0x807f36],()=>0)
 for(let j=0;j<219;j++){
  const a=range(0,tau),d=range(1.061,6.764)
  const x=12.786+Math.cos(a)*d,z=205.82+Math.sin(a)*d
  if(z<200.314)continue
  const u=range(.034,.081)
  face(p,[[x-u,.017,z],[x,.027,z+u*.578],[x+u*.438,.021,z-u*.398]],pick([0x916533,0x785033,0x81702d,0xa3813b]))
 }
 seed=save
}
