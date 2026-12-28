// Street View source: Sloping plaque in the grass (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=ab5YCdIfTj5fdgIRdaAy9Q&heading=261.5&pitch=-2&fov=25.8
// Staff parking between the loading yard and Hashem’s. The near edges
// of the four rows do not line up. Preserve the pair of entrance throats,
// the crossfall towards the west and the strip behind the garage.
const collegeDrives=[[237.438,250.213],[255.37,262.248],[272.827,278.739],[301.64,302.974]]
function collegeWalk(x){
 let i=1
 while(i<fitzroyEastCuts.length-1&&fitzroyEastCuts[i][0]<x)i++
 const [a,u]=fitzroyEastCuts[i-1],[b,v]=fitzroyEastCuts[i]
 const z=120.5+u+(v-u)*(x-a)/(b-a)-1.321
 let h=.116
 for(let [left,right] of collegeDrives)h=Math.min(h,.047+.069*Math.max(left-x,0,x-right)/1.37)
 return [z,.059+h*.597]
}
function collegeH(x,z){
 const [lip,h]=collegeWalk(x)
 // Ground points measured at the footings, the ends of the diagonal
 // paint and the corners at the two timber posts. Interpolate downhill
 // to the wooden back fence, beyond the last centre kerb.
 const west=.147+.142*softstep(61.55,96.213,z)+.14*softstep(96.15,111.63,z)
 const east=.157+.267*softstep(44.482,63.215,z)+.178*softstep(63.1,95.989,z)+.106*softstep(96.04,109.23,z)
 const t=Math.max(0,Math.min(1,(x-250.4)/33.51))
 const crown=.074*Math.exp(-(((x-267.186)/2.726)**2))*softstep(46,75,z)
 const roll=.053*Math.cos(x*.821+.013*z)*softstep(55,98,z)*softstep(112.8,106,z)
 const lane=west+(east-west)*t+crown+roll-.063*Math.exp(-(((x-275.9)/2.533)**2))
 const swell=.026*Math.sin(.812*z-.13*x)*Math.sin(.537*x+.119*z)*softstep(111,102,z)
 const atWalk=h+.005
 const curb=softstep(lip+.013,112.099+.418*softstep(278.51,279.6,x),z)
 return atWalk+(lane+swell-atWalk)*curb
}
const collegeLeft=z=>250.271+.651*softstep(110,44,z)
const collegeRight=z=>283.902+.663*softstep(107.64,44,z)
{
 const keep=seed
 seed=250716
 const p=euston
 const at=(x,z,dy=0)=>[x,collegeH(x,z)+dy,z]
 // Sample more densely across both drops to the footway.
 for(let j=0;j<100;j++){
  function section(k,u){
   const z=k<84?43.717+k*.812:111.925+(k-84)*.062
   const a=collegeLeft(z),b=collegeRight(z),x=a+(b-a)*u
   return at(x,z)
  }
  for(let i=0;i<48;i++){
   const a=i/48,b=(i+1)/48
   face(p,[section(j,a),section(j+1,a),section(j+1,b),section(j,b)],0x99938f,'road')
  }
 }
 // Paved joins at the fieldstone edge of the walk.
 const apron=(x,t,bias=0)=>{
  const z=112.917+(collegeWalk(x)[0]-112.904)*t
  return at(x,z,bias)
 }
 for(let sector of [[250.271,255.38],[255.38,262.244],[262.244,272.826],[272.826,279.103]]){
  const [lo,hi]=sector,n=Math.ceil((hi-lo)*4)
  for(let i=0;i<n;i++)for(let j=0;j<16;j++){
   const a=lo+i/n*(hi-lo),b=lo+(i+1)/n*(hi-lo),s=j/16,t=(j+1)/16
   const shade=lo===255.38||lo===272.826?j>=11?0x767679:0x948e87:0x8e897c
   face(p,[apron(a,s),apron(a,t),apron(b,t),apron(b,s)],shade,'road')
  }
 }
 // The two long paving cracks split and rejoin between the yellows.
 for(let [x0,n,offset] of [[259.411,217,.313],[276.018,221,.418],[254.771,98,.121],[272.762,151,.061],[281.118,43,.534]]){
  let x=x0,z=112.124+offset,angle=range(-.075,.082)
  for(let j=0;j<n;j++){
   angle=.65*angle+range(-.091,.091)
   const u=x+angle,t=z-range(.072,.391),size=range(.006,.022)
   const c=pick([0x595550,0x705f58,0x565452,0x66615d])
   face(p,[at(x-size,z,.005),at(x+size,z,.005),at(u+size*.756,t,.005),at(u-size*.756,t,.005)],c,'road')
   if(r()<.128){
    const d=range(-.27,.33)
    face(p,[at(x-size,z,.006),at(x+size,z,.006),at(x+d,z-.205,.006)],0x565552,'road')
   }
   x=u;z=t
  }
 }
 // Dark transverse repairs at the entrance lips and chalk on the west one.
 for(let [l,r] of [[255.414,262.33],[272.765,278.65]]){
  for(let x=l;x<r;x+=.135){
   const z=collegeWalk(x)[0]-.941,t=z+range(-.072,.07)
   face(p,[at(x,t,.004),at(x,z+.19,.004),at(x+.136,z+.19,.004),at(x+.136,z,.003)],0x737272,'road')
  }
 }
 const mark=[[0,0],[.22,.283],[.421,.1],[.522,.368],[.712,.065],[.656,.504],[.972,.093],[1.272,.141],
  [1.05,.283],[1.289,.476],[1.392,.112],[1.649,.34],[1.736,.061],[1.812,.421],[1.653,.402],
  [1.907,.247],[2.16,.123],[2.462,.336],[2.139,.551],[2.048,.389],[2.556,.426]]
 for(let i=1;i<mark.length;i++){
  let [x,z]=mark[i-1],[u,t]=mark[i]
  beam(p,at(x+256.272,z+115.011,.009),at(u+256.272,t+115.011,.009),.008,0x98795e)
 }
 const [X,Z]=axis(p,0,0),m=p.matrixWorld.elements
 banks.push({X,Z,ca:m[0],sa:-m[2],x1:250.3,x2:283.91,z1:44.16,z2:115.77,sample:(x,z)=>[collegeH(x,z)]})
 // INCLUDE hollandLines
 // INCLUDE hollandMedian
 // INCLUDE hollandGrass
 seed=keep
}
