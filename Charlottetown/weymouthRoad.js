// Street View source: No entry from Weymouth (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=pR_0Eyt5urGQkwa7LW-Z6Q&heading=227&pitch=-10&fov=100
// Looking in from the park, the yellow line is off to the right of the
// Street View camera. Widths here follow the paving on the two sides.
const weymouthCuts=[
 [-215.127,-3.619,7.676],[-212.117,-3.687,7.788],[-209.088,-3.751,7.791],
 [-204.443,-3.705,7.855],[-200.666,-3.619,7.691],[-198.231,-3.729,7.558],
 [-197.279,-3.93,7.582],[-196.276,-4.124,7.603],[-195.192,-4.23,7.681],
 [-191.987,-4.261,7.754],[-188.283,-4.293,7.779],[-187.505,-4.357,7.868],
 [-185.338,-4.494,7.938],[-181.567,-4.691,8.017],[-177.978,-4.723,8.144],
 [-175.073,-4.711,8.187],[-172.387,-4.655,8.147],[-169.942,-4.599,8.144],
 [-166.831,-4.59,8.073],[-164.428,-4.478,7.985],[-160.674,-4.454,8.051],
 [-157.723,-4.401,8.127],[-153.774,-4.337,8.188],[-151.145,-4.318,8.166]
]
{
 const p=weymouth,save=seed
 seed=392112
 const road=curvingRoad(p,weymouthCuts,0xb3ada7,.0316,[false,false])
 road.walk(1,-215.127,-151.145,1.309,[[-214.828,-212.232],[-197.437,-194.81],[-171.464,-169.213],[-158.621,-155.999]])
 road.walk(0,-187.533,-151.145,1.381,[[-187.543,-186.73],[-166.045,-154.961]])
 for(let j=0;j<weymouthCuts.length-1;j++){
  let [a,l,right]=weymouthCuts[j],[b,v,w]=weymouthCuts[j+1]
  const z=(l+right)*.5-.031,t=(v+w)*.5-.035
  const line=(x,u,f,y,d,c)=>ribbon(p,x,u,f,y,d,c,'plain',.041)
  line(a,z,b,t,.098,pick([0xefbe5c,0xeabc5a,0xdeac56]))
  if(a< -198.231){
   const vx=b-a,vz=v-l
   const q=group((a+b)*.5,.05,(l+v)*.5-.057,-Math.atan2(vz,vx),p)
   box(q,0,0,0,Math.hypot(vx,vz)+.013,.151,.157,0xc3b8a7,'cement')
  }
  for(let k=0;k<5;k++){
   const u=range(.01,.941),d=range(.006,.087),x=a+u*(b-a),y=z+u*(t-z)
   ribbon(p,x,y+.017,x+d,y+.026,range(.013,.044),0x93867a,'road',.0425)
  }
 }
 noParkingRoundel(p,-181.573,-3.641,0)
 noParkingRoundel(p,-156.104,-3.261,0)
 noParkingRoundel(p,-195.811,6.491,pi)
 noParkingRoundel(p,-213.751,6.587,pi)
 noParkingRoundel(p,-155.667,7.013,pi)
 grate(p,-196.276,-3.975,.312)
 grate(p,-187.504,-4.064,.358)
 // A narrow verge beside the return of the corner sidewalk. The notch
 // at the front of the parking lot becomes a dropped driveway.
 gardenSurface(p,-187.393,-166.158,-6.229,-5.615,(x,z)=>[.126,.21,.313],.224)
 for(let [x,z,u,t] of [[-187.316,-3.569,-184.757,-3.946],[-180.483,-4.224,-173.958,-4.407],
  [-198.239,7.109,-183.559,7.619],[-175.098,7.643,-168.035,7.599],[-165.512,-3.871,-158.443,-3.922]]){
  const n=Math.ceil(Math.abs(u-x)*15)
  for(let k=0;k<n;k++){
   const a=r(),q=x+(u-x)*a,w=z+(t-z)*a+range(-.365,.429),f=range(.034,.13)
   patch(p,q,w,f,f*.57,pick([0x9e6b38,0x7f5939,0x6a492c,0xa97538,0xa24729]),'plain',.0424).rotateZ(a*8)
  }
 }
 // Joint in the asphalt just outside the drain.
 pavedPath(p,[[-187.213,-4.213],[-187.128,-3.815],[-187.216,-3.166],[-187.156,-2.604],[-187.212,-1.559]],.027,0x766a61,'plain',.0377)
 seed=save
}
