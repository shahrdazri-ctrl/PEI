// Street View source: Asphalt outside Hashem’s (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=ckr8acH97aWJq4Ox4kOiIw&heading=275.5&pitch=-15&fov=95.66
// Asphalt under the garage, loading sign and shop windows. The
// driveway is raised above the walk near the sign, then falls to
// the cut through the concrete. The two halves meet at a seam.
function shopFrontH(x,z){
 const [,edge,,lip]=shopCross(x)
 const frontage=softstep(289.45,290.49,x)
 const east=softstep(296.138,298.699,x)
 const entry=.556+.115*frontage-.096*softstep(292,296.48,x)-.218*east
 const high=entry+.062*softstep(113.14,111.04,z)*softstep(290.15,288.887,x)
 const top=lip+.048+.051*softstep(291.401,288.061,x)
 const apron=top+(high-top)*softstep(edge,112.31,z)
 const planting=.076*softstep(.932,.26,Math.hypot(x-289.643,z-115.796))
 const atWalk=lip+.009+(apron-lip+planting)*softstep(edge+.027,edge-.349,z)
 // Meet the corner paving that continues up Cumberland.
 const corner=shopWalkJoin(x,z,.363+.01669*softstep(116,109.49,z))
 const k=softstep(298.062,298.697,x)
 return atWalk+(corner-atWalk)*k
}
{
 const hold=seed
 seed=249121
 const lane=(x,z,b=0)=>[x,shopFrontH(x,z)+b,z]
 const point=(s,t)=>{
  const x=s<.5?283.917+s*12.027:289.93+(s-.5)*17.53
  const z=110.577+(shopCross(x)[1]-110.556)*t
  return lane(x,z)
 }
 for(let j=0;j<60;j++)for(let i=0;i<42;i++){
  const a=j/60,b=(j+1)/60,c=i/42,d=(i+1)/42
  face(euston,[point(a,c),point(a,d),point(b,d),point(b,c)],j<30?0x948b85:0x918781,'road')
 }
 // Short pieces of the old surface form a broken seam towards the
 // roll of wood at the shop door and under the shrub.
 for(let n=0;n<72;n++){
  const f=n/72,z=112.766+3.312*f,x=289.988-.449*f+.045*Math.sin(f*6)
  const w=range(.019,.062),y=z+.049
  face(euston,[lane(x-w,z,.005),lane(x-w,y,.005),lane(x+w,y,.005),lane(x+w,z,.005)],
   pick([0x6e645c,0x514841,0x524939,0x5f5947]),'lot')
 }
 const polygon=(x,z,w,l,h,colour,mat='lot')=>{
  const pt=(u,v)=>lane(x+w*u,z+l*v,h)
  const edges=17,steps=Array.from({length:edges},(_,k)=>{
   const a=tau*k/edges,d=range(.818,1.108)
   return [d*Math.cos(a),d*Math.sin(a)]
  })
  for(let j=0;j<edges;j++){
   const a=steps[j],b=steps[(j+1)%edges]
   for(let k=0;k<6;k++){
    const p=(d,t)=>pt(d[0]*t/6,d[1]*t/6)
    const side=[p(a,k),p(a,k+1),p(b,k+1)]
    if(k)side.push(p(b,k))
    face(euston,side,colour,mat)
   }
  }
 }
 polygon(289.631,115.728,.645,.471,.008,0x948374)
 for(let j=0;j<67;j++){
  const x=range(289,290.176),z=range(115.244,116.064)
  const part=patch(euston,x,z,range(.012,.063),range(.008,.032),pick([0x775437,0x8f7951,0x8f7b6c,0x746753]),'lot',shopFrontH(x,z)+.011)
  part.rotateZ(range(-2,2))
 }
 // Spider cracks and dark area on the way to the hose.
 polygon(297.904,113.961,.601,.385,.005,0x766c68,'road')
 for(let i=0;i<18;i++){
  const x=range(294.786,298.363),z=range(113.616,115.626),a=range(-1.8,1.8)
  let last=lane(x,z,.0042),length=range(.185,.751)
  for(let j=1;j<=9;j++){
   const t=length*j/9
   const next=lane(Math.min(298.62,x+t*Math.sin(a)+range(-.044,.044)),Math.min(116.049,z+t*Math.cos(a)+range(-.046,.046)),.0042)
   beam(euston,last,next,.0046,0x574f4b)
   last=next
  }
 }
 // Slender black stake on the blue foundation's east side.
 const stake=group(296.051,shopFrontH(296.051,112.734),112.734,.044,euston)
 post(stake,0,.443,0,.018,.964,0x393a37)
 post(stake,0,.919,0,.023,.029,0x2a2b2c)
 recordParcel(stake,0,0,.047,.047,false,1)
 seed=hold
}
