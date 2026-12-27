// Street View source: Gravel apron at Fitzroy (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=C0iPH-HJL9LmnEvwVtqcbg&heading=211&pitch=-16&fov=64.97
// The two driveways have separate slopes and meet the pavement at
// gravel aprons. Eight worn slabs cross the grassy bank in between.
// World positions here are in the same axes as the Fitzroy survey.
let cornerGrade
{
 const p=euston,save=seed
 seed=165232
 const farWalk=x=>129.97+.117*softstep(288.33,295,x)+.287*softstep(295.231,303.01,x)
 const walkEdge=z=>303.229+.078*softstep(134.72,153.418,z)
 const slope=(a,b,x)=>Math.min(1,Math.max(0,(x-a)/(b-a)))
 const mix=(a,b,t)=>a+(b-a)*t
 const drive=z=>softstep(133.811,134.638,z)*softstep(139.04,137.987,z)
 const rear=z=>softstep(149.312,150.368,z)
 // The wheel contact patches on the driveway sit a little above
 // the line from the pump stand to the gravel edge of the walk.
 const flat=x=>.658-.0218*(x-291.56)-.076*Math.max(0,x-300.812)
  +.095*softstep(292.231,293.406,x)*softstep(301.311,296.57,x)
 cornerGrade=function(x,z){
  const first=drive(z),second=rear(z),curb=walkEdge(z)
  const yard=.68-.091*(x-298.113)-.056*Math.max(0,x-301.919)
  const back=.75-.018*(x-291.56)-.076*Math.max(0,x-296.718)
  const pad=mix(flat(x),.095,slope(301.457,curb,x))
  let h=mix(Math.min(.731,yard),pad,first)
  h=mix(h,Math.min(.78,back),second)
  const cut=first*(1-second)+second
  h=mix(h,.126-.024*cut,slope(302.731,curb,x))
  const rough=.014*Math.sin(z*4.786-x*2.711)*Math.cos(x*3.113-z*4)
  h+=(1-Math.max(first,second*.813))*(rough+.007*Math.sin(x*8.17+z))*softstep(curb,curb-.43,x)
  h+=.063*softstep(298.812,295.717,x)*softstep(139.311,143.298,z)*(1-second)
  const u=z-farWalk(x)
  const mound=.13+.199*softstep(0,1.107,u)+.051*Math.max(0,u-.686)
  const ridge=Math.min(.754,mound+.013*Math.sin(x*2.439)*Math.sin(u*3.272)*u*.201)
  h=mix(ridge,h,softstep(1.53,4.79,u))
  h=mix(h,.126-.024*cut,softstep(curb-.293,curb,x))
  h-=.397*Math.max(0,farWalk(x)-z)+.586*Math.max(0,x-curb)
  const join=softstep(z<135.51?287.851:286.975,290.557,x)
  return mix(octagonGrade(x,z),h,join)
 }
 const h=cornerGrade
 const width=x=>1.623+.012*Math.sin(x*4.141)+.032*softstep(295.41,291.52,x)
 const front=z=>301.478+.055*(z-136.309)
 const rearApron=z=>301.539-.019*(z-153.16)
 function bank(x,z){
  const grit=.016*Math.sin(13.73*x+z*6.17)+.011*Math.cos(z*22.67-x*5.62)
  const u=x+grit,v=z-grit*.577
  const cut=softstep(front(v)-.041,walkEdge(v),x)
  const lane=Math.abs(v-(136.311+.009*(x-295.727)+.267*cut))-width(u)-.462*cut
  const drive=softstep(.091,-.016,lane)*softstep(291.382,291.524,u)
  const access=softstep(150.201,150.309,v)*softstep(156.228,156.115,v)
   *softstep(289.224,289.387,u)*softstep(156.493,156.021,v)
  const spur=softstep(front(v)+.074,front(v)-.079,u)
  const asphalt=drive*spur,lot=access*softstep(rearApron(v)+.079,rearApron(v)-.069,u)
  const stone=Math.max(access-lot,drive-asphalt)
  const clay=softstep(302.379,303.225,u+.122*Math.sin(v*4.21))
   *softstep(145.561,142.98,v)*softstep(137.671,138.873,v)
  const walk=softstep(.343,.135,Math.abs(v-144.1))*softstep(303.02,302.49,x)
   *softstep(297.622,298.181,x)
  const edge=softstep(.182,.006,Math.abs(lane))*softstep(291.433,291.832,u)*.321
  const tracks=softstep(.351,.066,Math.abs(Math.abs(v-136.525)-.877))
  const repair=.258*Math.sin(x*3.572+z*.502)*Math.cos(z*5.076-x)
  return [h(x,z),.052+stone*.908+clay*.597+edge+walk*.15,
   .029+asphalt*.954+lot*.767+clay*.211+stone*(.153+tracks*.153),
   .531+asphalt*(1.955+repair+tracks*.176)+lot*1.018+stone*.729-clay*1.62]
 }
 gardenSurface(p,287.851,303.353,129.821,135.51,bank,.121)
 gardenSurface(p,286.975,303.353,135.51,139.112,bank,.093)
 gardenSurface(p,286.975,303.353,139.112,149.739,bank,.146)
 gardenSurface(p,286.975,303.353,149.739,156.225,bank,.135)
 walkLot(p,286.987,304.128,129.351,156.198)
 // INCLUDE cumberland165Slabs
 // INCLUDE cumberland165Gravel
 seed=save
}
