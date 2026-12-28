// Street View source: Parking court opposite Montgomery Hall (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=Y7o34TJOcc8Op1XqG-BpqA&heading=240&pitch=-5&fov=66.31
// Cumberland slopes down past the grey house. The parking court
// climbs the other way and fans out beside the yellow van.
function cumberlandRise(x,z){
 const lawn=softstep(156.23,158.315,z)
 const green=.559*softstep(302.913,296.857,x)+.136*softstep(296.857,291.256,x)
 const front=1.124*softstep(302.862,296.012,x)+.27*softstep(296.012,287.741,x)
 const cut=.313*softstep(302.923,300.266,x)+1.173*softstep(301.128,284.062,x)+.135*softstep(283.67,273.034,x)
 // Recess the concrete flight at 147 into the lawn, leaving the
 // garden beside the garage at its higher level.
 const stair=.491*softstep(302.648,299.011,x)*softstep(296.197,297.852,x)*softstep(1.667,.639,Math.abs(z-196.34))
 const bank=front+.143*softstep(193.896,197.198,z)-.431*softstep(196.783,203.658,z)-stair
 const road=cut+(bank-cut)*softstep(183.725,185.69,z)
 const base=green+(road-green)*softstep(170.211,172.385,z)
 const seam=typeof cornerGrade==='function'?cornerGrade(x,156.225):.066
 return (seam*(1-lawn)+(.073+base)*lawn)*softstep(204.38,201.382,z)*softstep(263.101,265.98,x)
}
{
 const p=euston,save=seed
 seed=151298
 const high=cumberlandRise
 const edge=x=>171.326+.812*softstep(293.02,302.938,x)
 const top=x=>182.786+1.719*softstep(300.302,287.569,x)+3.697*softstep(284.157,277.339,x)-2.677*softstep(275.128,271.991,x)
 const gravel=x=>168.957+.399*softstep(298.188,303.011,x)
 function surface(x,z){
  const u=Math.min(top(x)-z,z-edge(x),x-266.81)
  const clay=Math.min(1.334+.346*softstep(300.524,302.993,x)-Math.abs(z-gravel(x)),x-289.607)
  const apron=softstep(300.245,300.523,x)
  const road=softstep(-.153,.17,u)
  return [high(x,z),Math.max(softstep(-.21,.195,clay),road*apron),road*(1-apron),.237]
 }
 const [X,Z]=axis(p,0,0),m=p.matrixWorld.elements
 // Flat landing behind the last tread. Only the side rails block walking.
 banks.push({X,Z,ca:m[0],sa:-m[2],x1:296.041,x2:297.522,z1:189.216,z2:191.248,sample:()=>[1.974]})
 banks.push({X,Z,ca:m[0],sa:-m[2],x1:297.904,x2:299.015,z1:195.812,z2:196.912,
  sample:x=>[.467+.481*softstep(299.015,297.904,x)]})
 for(let [a,b,z,w,h] of [[297.522,298.984,190.214,1.142,1.938],[296.826,297.974,162.555,1.569,.785]]){
  banks.push({X,Z,ca:m[0],sa:-m[2],x1:a,x2:b,z1:z-w/2,z2:z+w/2,
   sample:x=>[h+(high(b,z)-h)*(x-a)/(b-a)]})
  for(let s of [-1,1])recordParcel(p,(a+b)/2,z+s*w/2,b-a,.079,false,2)
 }
 gardenSurface(p,286.977,302.892,156.225,204.348,surface,.202)
 gardenSurface(p,263.102,286.977,170.097,198.498,surface,.256)
 walkLot(p,286.955,303.057,156.225,204.426)
 walkLot(p,263.102,286.977,170.117,198.447)
 // Carry both approaches right through the sidewalk cuts. The lot
 // continues past the bins into the unmarked gravel behind the cars.
 for(let [a,b,z1,z2] of [[300.36,303.131,172.168,182.971],[299.56,303.22,167.714,170.604]]){
  for(let i=0;i<12;i++)for(let j=0;j<10;j++){
   const at=(k,l)=>{
    const x=a+(b-a)*k/12,z=z1+(z2-z1)*l/10
    return [x,high(x,z)+.025,z]
   }
   face(p,[at(i,j),at(i,j+1),at(i+1,j+1),at(i+1,j)],0x8c7764,'plain')
  }
 }
 for(let k=0;k<573;k++){
  const x=range(300.41,302.806),z=k<377?range(172.21,182.868):range(167.846,170.534)
  const y=high(x,z)+.033
  patch(p,x,z,range(.015,.068),range(.016,.053),pick([0xcfbfae,0xe4d5c5,0x756965,0x874d33]),'plain',y).rotateZ(r()*tau)
 }
 for(let [x,z,a,c,k] of [[294.97,169.108,pi/2+.023,0xe3e0dc,3],
  [282.707,173.479,pi+.177,0x635b52,0],[279.936,173.611,pi+.026,0xcdced2,1],
  [268.748,182.408,-pi/2+.053,0xd9c537,5]]){
  const q=park(p,x,z,a,c,k)
  // Fit a local plane through the four tyre patches on the bank.
  const [,width,,length]=designs[k]
  const h=(u,v)=>high(x+Math.cos(a)*u+Math.sin(a)*v,z-Math.sin(a)*u+Math.cos(a)*v)
  const u=width*.845,v=length/2
  const fl=h(-u,-v),fr=h(u,-v),rl=h(-u,v),rr=h(u,v)
  q.position.y+=(fl+fr+rl+rr)/4-.021
  q.rotateX(Math.atan((fl+fr-rl-rr)/(4*v)))
  q.rotateZ(Math.atan((fr+rr-fl-rl)/(4*u)))
 }
 // Turned hose from the green wall toward the white hatch.
 let prev
 for(let j=0;j<43;j++){
  const t=j/42,x=297.319+1.854*Math.sin(t*pi),z=167.226+1.49*t+.079*Math.sin(2*pi*t)
  const next=[x,high(x,z)+.035,z]
  if(prev)beam(p,prev,next,.014,0xa86235)
  prev=next
 }
 // Cracks in the apron and the worn concrete seam at the gravel.
 for(let j=0;j<13;j++){
  let x=range(288.74,299.131),z=range(173.095,181.627)
  for(let k=0;k<8;k++){
   const u=x+range(-.24,.148),v=z+range(-.162,.251)
   beam(p,[x,high(x,z)+.011,z],[u,high(u,v)+.011,v],.007,0x534640)
   x=u;z=v
  }
 }
 for(let j=0;j<25;j++){
  const z=172.123+.418*j
  beam(p,[300.409,high(300.409,z)+.026,z],[300.409,high(300.409,z+.418)+.026,z+.418],.018,0xcabdaf)
 }
 seed=save
}
