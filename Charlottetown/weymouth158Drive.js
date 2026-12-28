// Street View source: Gravel drive at 158 Weymouth (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=LeRxSVBWtS4UFAGtARL92g&heading=49&pitch=4&fov=73.0
// Drive beside the porch and the rise from the Kent lawn. The apron
// limits are sighted across the walk at 160. Only one camera sees the
// shed jambs clearly, so its depth and the far strip are provisional.
{
 const p=euston,save=seed
 seed=158227
 function yard(x,z){
  const edge=softstep(162.62,165.25,x)*softstep(239.071,233.427,z)
  const rise=.478+.194*softstep(164.86,168.163,x)-.489*softstep(174.583,181.774,x)
  const slope=.316*softstep(162.23,170.135,x)
  return .013+softstep(181.984,181.245,x)*softstep(215.446,216.365,z)*(
   slope+(edge*rise-slope)*softstep(222.156,224.374,z))*softstep(239.087,237.317,z)
 }
 // Carry the sidewalk across the gravel, with a dropped lip at the curb.
 const points=[[161.284,216.12,221.833],[162.74,216.094,221.823],[164.44,216.247,221.924],
  [167.5,216.445,222.083],[171.13,216.239,222.185],[174.233,215.997,222.194],[178.04,215.989,222.223]]
 const edges=x=>{
  let i=1
  while(i<points.length-1&&x>points[i][0])i++
  const a=points[i-1],b=points[i],t=T.MathUtils.clamp((x-a[0])/(b[0]-a[0]),0,1)
  return [a[1]+t*(b[1]-a[1]),a[2]+t*(b[2]-a[2])]
 }
 // Interpolate the walking height between the five step noses.
 const [X,Z]=axis(p,0,0),m=p.matrixWorld.elements
 banks.push({X,Z,ca:m[0],sa:-m[2],x1:165.01,x2:166.6,z1:225.713,z2:226.99,
  sample:x=>[.617+.823*T.MathUtils.clamp((x-165.01)/1.331,0,1)]})
 gardenSurface(p,162.583,181.986,215.447,239.081,(x,z)=>{
  const [a,b]=edges(x)
  const shoulder=Math.min(z-a,b-z,178.04-x)
  return [yard(x,z),softstep(-.28,.151,shoulder)*.98,0,.274]
 },.263)
 for(let j=1;j<points.length;j++){
  const start=points[j-1][0],end=points[j][0]
  const at=(k,l)=>{
   const x=start+(end-start)*k/6,[a,b]=edges(x),z=a+(b-a)*l/3
   return [x,yard(x,z)+.028,z]
  }
  for(let k=0;k<6;k++)for(let l=0;l<3;l++){
   face(p,[at(k,l),at(k+1,l),at(k+1,l+1),at(k,l+1)],0x907764,'lot')
  }
 }
 for(let j=0;j<628;j++){
  const x=range(162.832,177.841),[a,b]=edges(x),z=range(a-.072,b+.048)
  patch(p,x,z,range(.013,.083),range(.017,.052),pick([0xb1a28d,0x775646,0x523e39,0xb28460]),'plain',yard(x,z)+.034).rotateZ(r()*tau)
 }
 walkLot(p,162.38,181.989,215.954,239.16)
 pathSlope(p,162.689,226.212,165.159,226.369,1.063,(x,z)=>yard(x,z)+.051,'cement',0xbba696,4)
 // The front steps stand between the two rails below the enclosed porch.
 for(let z of [225.731,226.978])recordParcel(p,165.852,z,1.416,.082,false,2)
 for(let [x,z,a,c,k] of [[167.479,220.873,1.588,0x192d5b,0],[173.439,220.834,1.553,0xe5e3dc,2],
  [173.411,217.784,-1.581,0x191a1c,0]]){
  const q=park(p,x,z,a,c,k)
  q.position.y+=yard(x,z)
 }
 for(let [x,z,c] of [[168.828,223.606,0x305238],[169.626,223.617,0x253237],[170.387,223.649,0x2d3d29],
  [183.342,232.082,0x363939],[183.627,231.106,0x4b662e]]){
  const [X,Z]=axis(p,x,z)
  bin(X,-Z,c,x>182?.036:yard(x,z),-pi/2)
  recordParcel(p,x,z,.568,.563,false,2)
 }
 // Narrow vertical boards on the white garage door and blue gable end.
 const shed=group(178.035,.337,217.827,-pi/2,p)
 const w=3.743,d=4.946
 box(shed,0,1.107,-d/2,w,2.534,d,0x263b52,'side')
 gable(shed,w,d,2.37,1.116,0x27374a,0x555453)
 box(shed,0,1.078,.047,2.829,2.171,.086,0xe6e3d8,'wood')
 for(let i=-12;i<=12;i++)box(shed,i*.115,1.056,.096,.013,2.11,.021,0xb2ab98)
 for(let s of [-1,1]){
  box(shed,s*1.457,1.059,.109,.105,2.226,.111,white)
  box(shed,s*1.826,1.177,.025,.095,2.396,.097,white)
 }
 gardenFringe(p,[162.814,215.761],[172.662,215.53],.251,.408,421,[0x777331,0x566531,0x596237],yard)
 gardenFringe(p,[165.362,227.294],[166.469,228.009],.331,.576,209,[0x928947,0x64722c],yard)
 gardenFringe(p,[178.921,231.789],[181.603,232.337],.397,.377,238,[0x7c8536,0x5f7323],yard)
 // Thin sapling in front of the landing, with a pair of green ties.
 const tree=group(181.378,yard(181.378,232.017),232.017,0,p)
 beam(tree,[0,0,0],[-.083,3.468,0],.032,0x74563c)
 for(let s of [-1,1]){
  const x=s*.464
  post(tree,x,.811,0,.017,1.616,0x635b42)
  beam(tree,[x,1.406,0],[-.036,1.348,s*.041],.019,0x67bd86)
 }
 for(let j=0;j<33;j++){
  const a=j*2.417,y=1.628+j*.055,t=(3.51-y)*.307+.147,x=t*Math.sin(a),z=t*Math.cos(a)
  beam(tree,[-.065,y,0],[x,y+.534,z],.009,0x735138)
  for(let k=0;k<12;k++){
   const u=range(.431,1.072),X=u*x+range(-.083,.082),Y=y+.535*u,Z=u*z+range(-.081,.078)
   face(tree,[[X,Y,Z],[X+.064,Y+.039,Z-.016],[X+.039,Y+.108,Z+.034],[X-.026,Y+.063,Z+.048]],
    pick([0x954625,0x7c6d31,0x636024,0xbd6838]))
  }
 }
 recordParcel(tree,0,0,.105,.105,false,2)
 seed=save
}
