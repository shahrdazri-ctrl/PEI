// Street View source: Stop line, access cover and diagonal stripes (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=aCH8LScynp9ku4ctlu481Q&heading=350&pitch=-16&fov=100
// At the east end of the one-way block the crosswalk cuts diagonally
// across the lane. The white stop bar is set back, before both stripes.
{
 const p=euston,save=seed
 seed=392907
 const stripe=(a,b,x,z,w,y=.046)=>ribbon(p,a,b,x,z,w,0xe5e1d8,'plain',y)
 stripe(144.118,188.324,144.137,195.631,.431)
 stripe(147.643,188.278,144.889,195.722,.169)
 stripe(149.133,188.279,146.716,195.706,.167)
 for(let i=0;i<99;i++){
  const u=r(),n=i%3,f=n===0?144.129:n===1?147.643-2.754*u:149.133-2.417*u
  const x=f+range(-.076,.074),z=188.334+7.243*u
  patch(p,x,z,range(.021,.081),range(.01,.054),0xa19384,'road',.0476).rotateZ(2.861*u)
 }
 post(p,145.403,.051,191.212,.334,.016,0x68605b)
 post(p,145.403,.066,191.212,.306,.016,0x898078)
 for(let j=-3;j<=3;j++)ribbon(p,145.222,191.212+j*.052,145.581,191.212+j*.052,.014,0x736a63,'plain',.077)
 // Link the ends of the crossing to the concrete return at the north
 // and to the sidewalk through the park south of Ole King Square.
 const lip=[[147.626,188.356],[148.924,188.301],[149.453,187.541],[149.31,186.704],[147.642,186.621]]
 face(p,lip.map(([x,z],i)=>[x,[.048,.047,.046,.064,.118][i],z]),0xcabca9,'cement')
 for(let i=0;i<3;i++){
  const [x,z]=lip[i],[a,b]=lip[i+1]
  face(p,[[x,.048,z],[a,.048,b],[a,.009,b],[x,.009,z]],0xaba08d)
 }
 face(p,[[147.656,.124,186.634],[149.312,.068,186.704],[149.233,.125,186.21],[147.612,.121,186.182]],0xdaced0,'cement')
 const ramp=group(148.396,.066,187.952,-.133,p)
 box(ramp,0,0,0,1.012,.014,.296,0xcfa46b,'cement')
 for(let i=-8;i<=8;i++)for(let j=-2;j<=2;j++)post(ramp,.057*i,.016,.056*j,.014,.012,0xe8b372)
 const path=[[145.803,195.719],[145.723,196.573],[145.618,198.782],[145.553,201.886],[145.531,208.762],[145.532,215.166]]
 for(let i=1;i<path.length;i++){
  const [a,b]=path[i-1],[x,z]=path[i]
  pathSlope(p,a,b,x,z,1.475,(u,s)=>.036+.09*softstep(195.741,197.469,s),'cement',0xd5c8b1,Math.ceil((z-b)/1.66))
  walkStrips.push([axis(p,a,b),axis(p,x,z),1.474])
 }
 const edges=[[145.052,195.778],[148.848,195.762],[149.318,195.491],[149.66,195.077],[149.619,195.816],[149.471,196.541],[149.178,197.052],[148.971,197.212]]
 for(let i=0;i<edges.length-1;i++){
  let [x,z]=edges[i],[u,s]=edges[i+1]
  face(p,[[x,.0335,z],[u,.0335,s],[148.765,.0335,196.205]],0xb5a6a0,'road')
 }
 face(p,[[148.097,.034,195.922],[149.055,.034,196.897],[150.083,.034,198.393],[149.388,.034,195.231]],0xb4aba4,'road')
 const curb=[[149.069,196.827],[149.434,197.223],[149.829,197.758],[150.01,198.25]]
 for(let k=1;k<curb.length;k++){
  const [x,z]=curb[k-1],[a,b]=curb[k]
  const arm=group((x+a)/2,.072,(z+b)/2,-Math.atan2(b-z,a-x),p)
  box(arm,0,0,0,Math.hypot(b-z,a-x)+.018,.136,.161,0xb6ad99,'cement')
 }
 gardenSurface(p,144.621,150.117,195.771,215.117,(x,z)=>{
  const inner=148.927+.948*softstep(196.438,198.1,z)
  const y=.008+(.103*softstep(195.897,196.739,z)+.012)*(1-softstep(inner-.061,inner+.28,x))
  return [y,.069+.4*(1-softstep(195.82,196.906,z)),.68*(1-softstep(.7,1.623,Math.hypot(x-147.993,z-200.591)))]
 },.221)
 onSite(p,147.993,200.591,(u,s)=>tree(u,s,15.979,5.431,0x5f7529,30,1.661,.269))
 for(let i=0;i<16;i++){
  const a=tau*i/16,u=Math.sin(a),s=Math.cos(a)
  beam(p,[147.993+u*.291,.482,200.591+s*.38],[147.993+u*1.062,.095,200.591+s*1.056],.074,0x584536)
 }
 gardenFringe(p,[149.165,198.051],[149.36,202.818],.163,.139,236,[0x6c752c,0x98954a,0x8c853c],()=>.107)
 seed=save
}
