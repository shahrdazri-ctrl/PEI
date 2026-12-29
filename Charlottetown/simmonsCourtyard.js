// Street View source: Between West Wing and the three tall windows (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=FhUciymOJuDeyF9zhVIFGw&heading=297.37&pitch=9.85&fov=35.82
// Two separate fans occupy the left and right of the court. Look
// through the pale branches between them to see the upper lights.
// Use campus elevations for the crown, and the grass for the roots.
{
 const x=222.197,z=326.547
 const [u,w]=axis(euston,x,z),saved=treeSeed(u,w)
 const bark=trunk(u,w),p=group(x,0,z,0,euston)
 const datum=terrain.floor('simmonsRear.js')+1.2
 const add=(a,u,h,w)=>[a[0]+u,a[1]+h,a[2]+w]
 const mix=(a,b,f)=>a.map((q,i)=>q+(b[i]-q)*f)
 const pos=pt=>{
  const q=euston.localToWorld(v(...pt))
  const offset=terrain.at(q.x,q.z)-datum
  q.y-=offset+(2.521-offset)*(1-softstep(2.534,2.873,pt[1]))
  return q
 }
 function arm(path,radii,n=7){
  bark.woodPath(path.map(pos),radii,n)
  return path
 }
 const trunkLine=arm([[x,2.346,z],[x,2.58,z],[222.177,3.128,326.56],
  [222.19,4.16,326.514],[222.262,5.214,326.539],[222.34,6.101,326.596],
  [222.302,7.163,326.648],[222.401,8.594,326.818],[222.649,9.521,327.227],
  [222.746,10.79,327.534],[223.092,12.08,327.801],[223.332,13.353,328.311],
  [223.849,14.691,328.495],[224.054,15.211,328.73],[224.103,15.943,328.894]],
  [.371,.341,.289,.273,.276,.248,.225,.19,.153,.119,.091,.069,.04,.027,.009],14)
 for(let i=0;i<11;i++){
  const a=i*tau/11+range(-.115,.141),len=range(.429,.636)
  const twist=.116*Math.sin(2.397*i),k=.079+.02*Math.cos(3.633*i)
  const toe=(t,y)=>[x+t*len*Math.sin(a+t*twist),y,z+t*len*Math.cos(a+t*twist)]
  arm([trunkLine[2],toe(.491,2.656+twist*.31),toe(.76,2.48),toe(1,2.329)],[.062,k,k*.63,.011])
 }
 // Follow the bright elbow on the east side. The lower arm is
 // nearly horizontal at first and disappears against the white sill.
 const low=arm([trunkLine[4],[222.555,5.215,326.541],[222.991,5.24,326.641],
  [223.584,5.335,326.872],[224.071,5.573,327.04],[224.557,5.947,326.922]],
  [.089,.081,.059,.047,.023,.011])
 const right=arm([trunkLine[5],[222.836,6.356,326.255],[223.115,6.854,326.061],
  [223.706,7.061,325.719],[224.377,7.425,325.236],[225.213,7.62,325.115],[225.935,8.19,325.371]],
  [.128,.107,.084,.062,.046,.033,.014],9)
 const fork=arm([right[1],[223.528,6.03,327.737],[223.951,6.314,327.753],
  [224.356,6.866,327.949],[224.729,7.674,328.268]],[.061,.055,.039,.028,.017])
 const tier=arm([trunkLine[6],[222.999,7.329,326.638],[224.59,7.348,325.714],
  [224.943,7.73,325.733],[225.477,8.499,325.941],[226.098,9.041,326.117],[226.601,9.731,325.813]],
  [.112,.093,.064,.044,.032,.02,.009])
 const lampSide=arm([trunkLine[7],[222.952,8.977,327.337],[223.809,9.624,327.291],
  [224.738,10.123,327.944],[225.531,10.396,328.171],[226.533,10.691,328.123]],
  [.12,.087,.063,.039,.028,.014])
 // The low green cluster at left is several metres nearer Grafton
 // than the trunk. Its twigs hide most of the far corner.
 const front=arm([trunkLine[6],[222.596,7.282,327.493],[222.81,7.362,328.897],
  [223.002,7.103,329.357],[222.383,6.991,331.08],[222.427,6.41,331.546]],
  [.137,.12,.081,.063,.042,.021],9)
 const droop=arm([front[2],[222.652,6.559,329.372],[222.367,6.33,329.785],
  [222.542,5.874,330.479],[222.956,5.488,330.804],[222.797,5.049,330.558]],
  [.066,.057,.044,.029,.023,.012])
 const west=arm([trunkLine[5],[221.749,6.826,326.582],[221.493,7.453,327.055],
  [220.885,8.043,327.39],[220.631,8.982,327.648],[220.346,10.092,327.446],
  [219.835,10.801,327.164]],[.171,.136,.113,.095,.073,.048,.018],10)
 const westTop=arm([trunkLine[7],[221.886,9.886,326.673],[221.255,11.126,326.753],
  [220.941,12.101,327.342],[220.803,12.791,327.378],[220.032,13.867,327.133],
  [219.721,15.103,326.868]],[.158,.128,.094,.069,.051,.039,.012],9)
 const centre=arm([trunkLine[8],[222.785,10.555,328.332],[222.916,11.312,329.223],
  [223.641,11.721,331.212],[224.338,11.766,332.129]],[.103,.079,.059,.033,.012])
 const silver=arm([trunkLine[7],[222.821,8.827,327.58],[223.568,9.31,328.615],
  [224.194,9.834,329.537],[224.781,10.326,330.287],[225.21,10.233,330.7]],
  [.126,.098,.081,.056,.034,.013],9)
 const east=arm([silver[2],[224.106,10.116,328.86],[224.565,10.666,328.968],
  [225.205,11.451,329.19],[225.997,11.923,329.559],[226.611,12.109,329.934]],
  [.08,.071,.053,.043,.029,.011])
 const crown=arm([trunkLine[10],[223.755,12.536,327.612],[224.379,13.336,327.893],
  [224.693,14.106,327.786],[225.119,15.132,327.945]],[.071,.062,.048,.033,.012])
 // The twigs are fine enough to see the grid of the glass between
 // them. Build each little spray from the last fork out, retaining
 // open spaces between the upper stems and the two copper tips.
 const olive=0x84923e,leaf=0x718934,deep=0x637c39,gold=0xa1a03a,ochre=0xb5963b,rust=0xb77335
 function plume(origin,pt,size,c,count=8){
  const t=pos(pt),base=pos(origin),phase=range(0,tau)
  const light=.74+.037*pt[1]+range(-.09,.1)
  sprays.push([t.x,t.y,t.z,size*.97,size*.71,size*.97,c])
  for(let i=0;i<count;i++){
   const a=phase+2.39996*i,rise=range(-.61,.87)
   const rad=size*range(.64,1.08)
   const edge=pos(add(pt,Math.sin(a)*rad,rise*size,Math.cos(a)*rad))
   const stem=t.clone().lerp(base,i%3?range(.03,.17):range(.29,.51))
   pushFrond(stem,edge,size*range(1.22,1.8),c,light*range(.73,1.54)+rise*.34,0,range(-1.55,1.55))
  }
 }
 // Spread small forks from a rib. On the shaded side of the
 // court the lower surfaces are in a single dark mass from Grafton.
 function fan(from,to,size,c,n=5){
  const phase=range(0,tau),length=v(...from).distanceTo(v(...to))
  const k=Math.min(.061,.012+length*.013)
  const middle=add(mix(from,to,.49),range(-.172,.159),-.163*size,range(-.176,.151))
  arm([from,middle,to],[k,.68*k,.006],5)
  plume(middle,to,size*.528,c)
  for(let j=0;j<n;j++){
   const a=phase+j*2.39996,l=size*range(.48,.85)
   const step=(q,a,l,h)=>add(q,l*Math.cos(a),h*size,l*Math.sin(a))
   const end=step(to,a,l,range(-.415,.384))
   const start=mix(middle,to,range(.025,.64))
   const elbow=step(mix(start,end,.55),a+1.42,size*.095,range(-.141,.131))
   arm([start,elbow,end],[k*.56,.011,.003],4)
   plume(elbow,end,size*range(.398,.563),j%4===1&&c===leaf?olive:c)
  }
 }
 // The copper-fringed fan and the small separate spray that
 // crosses the first meeting rail, low on the east.
 fan(low[3],[224.549,5.961,326.983],.588,deep)
 fan(right[2],[225.438,6.403,324.926],.657,olive)
 fan(right[3],[226.124,6.991,325.548],.56,gold)
 fan(right[4],[226.518,7.357,325.608],.263,rust,2)
 fan(right[3],[224.664,6.741,326.717],.698,deep)
 fan(fork[2],[223.934,7.865,328.068],.873,leaf)
 fan(fork[3],[224.688,8.292,328.46],.871,olive)
 fan(tier[3],[225.583,8.122,325.939],.907,leaf)
 fan(tier[4],[226.608,8.578,326.893],.603,olive)
 fan(tier[5],[226.519,9.242,325.88],.603,olive)
 fan(tier[4],[225.471,9.137,326.883],.646,leaf)
 fan(tier[3],[225.381,8.252,327.976],.766,olive)
 plume(tier[5],tier[6],.237,rust)
 fan(tier[5],[227.104,8.548,327.176],.234,rust,2)
 fan(trunkLine[7],[224.973,9.793,324.668],.938,leaf)
 fan(lampSide[1],[225.522,10.747,324.303],.512,ochre,3)
 fan(lampSide[3],[226.673,10.879,328.054],.704,leaf)
 fan(lampSide[4],[226.591,11.283,329.674],.567,olive)
 fan(lampSide[2],[225.314,10.018,328.41],.457,ochre)
 // Descending arm in front of the basement.
 fan(droop[3],[222.253,5.079,330.18],.518,olive)
 fan(droop[4],[222.866,5.133,329.245],.291,deep,3)
 fan(droop[2],[223.632,5.951,329.949],.414,leaf,4)
 fan(droop[2],[222.514,6.061,330.352],.819,leaf)
 fan(front[4],[222.536,5.958,331.862],.688,deep)
 fan(front[3],[222.501,6.768,331.116],.579,leaf)
 fan(front[2],[221.718,6.555,329.483],.92,deep)
 fan(front[2],[221.313,7.065,328.91],.757,deep)
 fan(front[1],[220.587,6.644,327.405],1.086,deep)
 plume(droop[3],droop[4],.197,ochre)
 plume(droop[4],droop[5],.274,gold)
 // Fuller upper fan on the shaded side. The depth behind the
 // brick corner is a continuation of the visible west forks.
 fan(west[2],[219.209,7.149,326.787],1.132,deep)
 fan(west[2],[219.626,7.617,324.292],1.214,deep)
 fan(west[3],[219.423,9.016,325.23],1.244,leaf,7)
 fan(west[4],[219.896,9.386,329.614],1.275,leaf,7)
 fan(west[5],[219.94,10.828,326.946],1.253,leaf)
 fan(west[5],[218.627,10.03,328.157],1.17,olive)
 fan(west[4],[221.065,9.874,329.945],1.09,olive)
 fan(trunkLine[6],[221.267,7.908,324.358],1.142,deep)
 fan(trunkLine[7],[221.958,9.598,325.139],1.186,leaf)
 fan(westTop[1],[222.43,9.227,328.294],.928,deep)
 fan(front[3],[222.716,8.755,331.353],1.114,leaf,7)
 fan(front[2],[222.936,8.241,329.791],.893,olive)
 fan(westTop[2],[219.972,11.624,324.377],1.027,deep)
 fan(westTop[2],[219.214,11.441,327.565],1.034,leaf)
 fan(westTop[3],[221.01,11.95,329.373],1.13,leaf)
 fan(westTop[4],[219.872,13.111,327.854],1.211,olive)
 fan(westTop[5],[219.596,14.835,326.813],1.052,leaf)
 fan(westTop[5],[220.625,15.407,326.689],.859,olive)
 fan(westTop[3],[221.866,13.483,326.031],.938,gold)
 fan(westTop[3],[222.678,12.63,328.997],1.104,leaf)
 fan(centre[2],[223.794,12.943,331.48],.75,olive)
 fan(centre[3],[224.409,11.587,332.417],.476,olive,4)
 fan(centre[2],[222.58,11.531,330.881],.638,leaf)
 fan(centre[1],[222.794,10.712,330.231],.646,olive)
 fan(silver[2],[223.968,10.746,330.834],.448,olive,4)
 // High fork with two separate tufts and thin, bare stems visible
 // against the sky. Keep the central gap above the roof.
 fan(east[3],[225.758,11.468,329.893],.287,olive,3)
 fan(east[4],[226.593,12.145,329.978],.466,gold,4)
 fan(east[3],[226.288,12.732,328.786],.652,olive)
 fan(east[2],[225.184,12.938,329.231],.514,olive)
 fan(crown[2],[225.508,14.271,327.635],.369,olive,4)
 fan(crown[3],[225.05,15.211,327.888],.73,olive)
 fan(crown[3],[224.45,15.656,328.588],.403,gold)
 fan(trunkLine[11],[222.836,15.284,327.246],.89,leaf)
 fan(trunkLine[12],[223.247,15.542,328.646],.603,olive)
 fan(trunkLine[11],[222.013,14.98,328.219],.825,gold)
 fan(trunkLine[11],[223.65,13.46,330.22],.392,ochre,3)
 plume(trunkLine[13],trunkLine[14],.173,rust)
 const bud=[224.389,16.065,328.757]
 arm([trunkLine[13],add(bud,-.142,-.251,-.057),bud],[.011,.007,.003],4)
 plume(trunkLine[13],bud,.083,ochre,5)
 for(const [branch,len,dir] of [[silver,1.415,1.52],[east,1.278,-.817],[trunkLine.slice(9),1.517,2.32],[crown,1.271,.87]]){
  for(let j=0;j<12;j++){
   const k=1+j%(branch.length-2),a=dir+j*2.39996
   const start=mix(branch[k-1],branch[k],range(.021,.993))
   const d=len*range(.27,.653),h=Math.min(15.761-start[1],range(.336,1.141)*len)
   const tip=add(start,d*Math.cos(a),h,d*Math.sin(a))
   const knuckle=add(mix(start,tip,.61),range(-.12,.13),-.055,range(-.129,.137))
   arm([start,knuckle,tip],[.016,.009,.003],4)
   const nub=add(mix(knuckle,tip,.65),.194*Math.cos(a+.86),.107,.191*Math.sin(a+.86))
   arm([knuckle,nub],[.007,.003],4)
   if(j%4===1)plume(knuckle,tip,.168,olive,6)
  }
 }
 // The branches to the right of West Wing overlap in the first
 // view but separate above the white mullions from farther east.
 // Keep a narrow opening over the elbow and another just below
 // the roof to the right of the bare fork.
 fan(fork[3],[224.51,7.84,326.313],.826,leaf)
 fan(fork[4],[225.084,8.192,327.377],.789,olive)
 fan(fork[3],[224.68,6.24,327.04],.537,deep)
 fan(right[4],[225.983,6.422,325.373],.407,olive)
 fan(tier[1],[223.921,8.99,325.764],.757,leaf)
 fan(lampSide[2],[224.913,9.833,326.047],.394,ochre,4)
 fan(silver[2],[223.343,9.174,328.73],.934,leaf)
 fan(front[1],[222.77,7.239,329.746],.891,deep)
 fan(front[4],[222.436,7.706,331.294],.882,leaf)
 fan(droop[2],[222.67,5.6,329.78],.727,deep)
 fan(droop[2],[221.89,5.674,329.715],.699,leaf)
 fan(westTop[2],[221.19,10.841,328.735],1.142,leaf)
 fan(westTop[1],[221.58,10.017,326.077],1.082,olive)
 fan(westTop[3],[222.11,14.13,327.04],.926,olive)
 fan(westTop[5],[220.947,15.097,327.651],.839,leaf)
 fan(centre[1],[223.12,11.856,328.77],.667,leaf)
 fan(crown[2],[224.36,14.26,328.05],.436,olive)
 fan(crown[3],[224.83,15.275,327.82],.57,leaf)
 const shell=bark.place().userData.geo
 recordParcel(p,0,0,.634,.469,false,2)
 recordParcel(p,0,0,.46,.646,false,2)
 shade(p,0,0,2.75,2.72)
 mapleLitter(p,litter=>{
  for(let j=0;j<142;j++){
   const a=range(0,tau),d=range(.416,4.781)
   litter(d*Math.cos(a),d*Math.sin(a),.008)
  }
 })
 seed=saved
 // Fit the pale bark scar to the actual ridged surface of the
 // first three courses of bark. A smooth cylinder would leave the
 // edges of the narrow mark clear of the trunk.
 const point=i=>v().fromBufferAttribute(shell.attributes.position,shell.index.getX(i))
 function stripe(a,h){
  const d=v(Math.cos(a+1.253),0,Math.sin(a+1.253))
  const start=pos([x,2.523+h,z]).sub(v(u,0,w)).addScaledVector(d,.62)
  const ray=new T.Ray(start,d.clone().negate()),q=v()
  for(let i=0;i<14*3*6;i+=3){
   if(ray.intersectTriangle(point(i),point(i+1),point(i+2),false,q))
    return q.addScaledVector(d,.0031).add(v(u,0,w)).toArray()
  }
  throw Error('Court tree bark mark outside trunk')
 }
 for(const [a,h,length,b] of [[.158,.105,.398,.085],[.221,.032,.171,.037],[.104,.017,.189,.046]]){
  const strip=i=>{
   const k=a+.018*i-.049*Math.cos(.577*i),height=h+length*i/16
   const r=b*(.137+.949*Math.sin(pi*i/16))*(.779+.38*Math.cos(.883*i))
   return [stripe(k-r,height),stripe(k,height),stripe(k+r,height)]
  }
  let prev=strip(0)
  for(let i=1;i<=16;i++){
   const row=strip(i)
   for(let j=0;j<2;j++)face(root,[prev[j],row[j],row[j+1],prev[j+1]],i%3===2?0xcebea4:0xc6b499)
   prev=row
  }
 }
}
