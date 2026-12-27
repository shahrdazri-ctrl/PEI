// Street View source: Fitzroy • salmon gable (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=40C89ekBKru8ibqlkItaVQ&heading=317&pitch=0&fov=100
// At 207 and 209, the two storeys of porch glazing are different lengths.
// The main ridge is farther west than the smaller gable. Keep the missing
// siding beneath the east window and the space under the floor visible.
{
 const save=seed,p=euston,body=group(107.434,0,107.237,0,p)
 seed=87209
 const rose=0xc78579,clay=0xae7165,cream=0xe5e3dd,soot=0x282933,trim=0x433932
 const w=6.689,d=12.481,y=6.989
 house(body,w,d,y,1.879,rose,false,0x494849,.536)
 function pair(q,x,y,z,c){
  const a=group(x,y,z,0,q)
  box(a,0,0,0,1.816,1.649,.103,cream)
  for(let s of [-1,1]){
   const u=s*.398
   box(a,u,0,.063,.757,1.529,.064,trim)
   box(a,u,0,.107,.718,1.484,.034,c,'glass')
   box(a,u,.376,.131,.681,.667,.012,0x788183,'glass')
   box(a,u,-.005,.131,.734,.049,.031,0x373434)
  }
  box(a,0,-.846,.065,1.848,.058,.189,cream)
 }
 pair(body,-1.169,5.863,.013,0x38414a)
 pane(body,0,7.853,.053,.642,1.112,1,cream)
 const west=group(-w*.5,0,0,-pi*.5,body)
 for(let a of [2.313,5.459])pair(west,-6.943,a,.097,a<4?0x4b5156:0x475360)
 powerMeter(west,-5.71,2.453,5.406)
 beam(west,[-5.703,5.394,.098],[-5.671,6.697,.11],.016,0x392326)
 for(let t of [1.16,2.913,4.126])box(west,-10.107,t,.058,.189,.27,.101,clay)
 const front=group(108.548,0,108.796,0,p),depth=1.896
 // Deck joists, cap and corners continue past the narrower main shell.
 for(let x of [-3.949,-1.883,.144,1.928,3.978])for(let z of [-.186,-1.747]){
  box(front,x,.526,z,.149,.998,.157,0x85705e,'wood')
  box(front,x,.129,z,.24,.231,.249,0x726558,'cement')
 }
 box(front,0,.911,-.935,8.182,.157,1.839,trim,'wood')
 const side=group(112.645,0,108.756,pi*.5,p)
 box(front,0,2.306,-.936,8.148,2.617,1.824,clay,'side')
 box(front,1.492,4.848,-2.452,5.206,2.64,4.861,rose,'side')
 box(front,3.191,2.913,-4.033,1.812,3.917,4.764,clay,'side')
 box(front,-2.612,3.631,-.822,3.317,.166,2.423,cream)
 porchRoof(group(-2.603,0,-depth,0,front),0,3.735,3.889,2.247,.711,0x3e3c3b)
 box(front,1.504,6.119,-2.381,5.671,.163,5.669,0x4a4743,'roof')
 box(front,1.541,6.084,.402,5.712,.197,.109,cream)
 pediment(front,1.661,6.081,.346,3.779,1.124,3.865,rose,cream,0x4b4744,'side',.087)
 for(let [start,stop,a,b] of [[-4.111,.747,.981,1.882],[2.739,4.098,1.371,1.862],[-1.071,4.076,3.681,4.518]]){
  const n=Math.round((b-a)/.241)
  for(let j=0;j<n;j++){
   let len=stop-start-(start>2&&j===0?.293:0),x=start+len*.5
   box(front,x,a+(b-a)*(j+.5)/n,.049,len,(b-a)/n-.012,.062,j%2===1?clay:0xb57970)
  }
 }
 // Narrow individual frames, reed blinds on the lower row and the dark
 // lead strips visible across the glazing on both levels.
 function screens(q,x,u,low,high,n,drawn=false){
  const span=u-x,h=high-low,step=span/n,mid=low+h*.5
  box(q,(x+u)*.5,mid,.092,span+.098,h+.111,.069,cream)
  for(let i=0;i<n;i++){
   const a=x+step*(i+.5),pane=group(a,mid,.119,0,q)
   box(pane,0,0,.024,step-.066,h,.068,cream)
   box(pane,0,0,.065,step-.126,h-.058,.019,drawn?pick([0x90613f,0x845e46,0x976d4e]):pick([0x4c5753,0x434b49,0x687270]),drawn?'wood':'glass')
   if(drawn)for(let k=-2;k<=2;k++)box(pane,.146*k*step,0,.086,.006,h-.099,.011,k%2?0x654736:0xae7953)
   box(pane,0,.126,.094,step-.074,.032,.023,0x453c37)
   for(let s of [-1,1])box(pane,step*s*.147,h*.266,.091,.014,h*.425,.011,0x645f59)
  }
  box(q,(x+u)*.5,low-.058,.146,span+.19,.068,.19,0xc9c8c3)
 }
 screens(front,-4.006,.696,1.949,3.512,8,true)
 screens(front,2.819,4.014,1.945,3.496,2)
 screens(front,-.993,3.995,4.604,6.007,8)
 screens(side,.133,1.451,1.956,3.473,2)
 screens(side,.081,1.45,4.58,6.002,2)
 screens(group(-4.067,0,0,-pi*.5,front),-1.457,-.088,1.948,3.511,2,true)
 for(let [x,num] of [[1.227,'207'],[2.237,'209']]){
  const door=group(x,1.213,.126,0,front)
  box(door,0,1.145,0,1.037,2.411,.133,cream)
  box(door,0,1.082,.092,.853,2.162,.053,trim)
  box(door,0,1.065,.134,.776,2.124,.05,num==='207'?0xc69e76:0xc49362,'wood')
  for(let k=0;k<6;k++)for(let j of [-1,1])post(door,.358*j,.147+k*.368,.17,.011,.024,0x503e33).rotation.x=pi*.5
  const s=num==='207'?-1:1
  post(door,s*.282,.931,.216,.041,.121,0x6f604f).rotation.x=pi*.5
  for(let i=0;i<3;i++)decal(door,s*.454,1.723-.144*i,.16,.105,.151,num[i],'#e1dcd2','#363237')
 }
 for(let x of [-4.118,4.153])box(front,x,2.289,.058,.121,2.775,.125,cream)
 beam(front,[-4.13,.252,.29],[-4.13,3.573,.29],.047,cream)
 beam(front,[-4.13,3.571,.29],[-3.945,3.748,.31],.045,cream)
 // A shared landing with two short balustrades and a slanted gate.
 const landing=group(1.766,0,.228,0,front)
 const old=0x8e806e,silver=0x938d80
 box(landing,0,1.141,.63,2.716,.137,1.242,old,'wood')
 box(landing,1.869,1.112,.589,.956,.091,1.226,0x765e45,'wood')
 for(let s of [-1,1]){
  const rail=group(s*.924,0,1.173,0,landing)
  for(let i=-2;i<=2;i++){
   box(rail,i*.145,.56,0,.137,1.105,.048,silver,'wood')
   box(rail,i*.143,1.648,.076,.104,.862,.049,i%2?0x857762:old,'wood')
  }
  for(let k of [-1,1])box(rail,k*.358,1.067,.028,.088,2.102,.087,silver,'wood')
  box(rail,0,2.049,.066,.767,.068,.134,silver)
  box(rail,0,1.152,.068,.876,.067,.131,silver)
  box(landing,s*.525,.613,2.926,.096,1.136,.097,silver)
  beam(landing,[s*.531,2.067,1.231],[s*.531,1.156,2.967],.046,0x827765)
  beam(landing,[s*.528,1.656,1.25],[s*.528,.754,2.966],.028,old)
 }
 steps(landing,0,1.273,1.191,1.068,7,.249,0,old)
 for(let i=0;i<7;i++)box(landing,0,1.08-i*.17,1.5+i*.249,1.012,.165,.047,0x776b5e,'wood')
 box(landing,0,.086,3.129,1.349,.151,.418,0xb4a99d,'cement')
 const gate=group(1.538,1.179,.857,-.521,landing)
 gate.rotation.z=-.21
 for(let k=0;k<4;k++)box(gate,.13*k,.411,0,.103,.827,.067,0x8c745a,'wood')
 for(let y of [.109,.718])box(gate,.18,y,.04,.516,.048,.067,0x765e48)
 for(let i=0;i<6;i++){
  const stone=group(110.605+.051*Math.sin(i),.043,112.211+i*.509,range(-.135,.124),p)
  box(stone,0,0,0,range(.717,1.048),.057,range(.367,.489),0xb1a596,'cement')
 }
 // Chain-link run against the taxi lot. The visible awning and trees at
 // the head of the lot screen part of the north parking area.
 const fence=group(103.127,0,109.437,pi*.5,p)
 face(fence,[[0,.064,0],[0,1.521,0],[20.212,1.531,0],[20.212,.057,0]],0x8e8d86,'chain')
 for(let i=0;i<=8;i++)post(fence,2.528*i,.817,0,.044,1.612,0x8a8a85)
 beam(fence,[0,1.551,0],[20.218,1.551,0],.042,0x787874)
 for(let j=0;j<7;j++)plant(p,103.194,110.629-j*2.599,.59,j===0?2.028:range(.61,1.718),j%2?0x36512d:0x384827)
 for(let x of [94.478,97.982,102.269])box(p,x,1.531,86.381,.127,3.027,.176,0x72695d)
 box(p,98.356,2.446,86.907,8.235,.886,.217,0xd2cba7,'tin')
 box(p,98.356,2.932,86.327,8.461,.11,1.423,0x95908a,'tin')
 privacyPanels(p,93.27,85.926,0,10.774,1.656,0x998372)
 onSite(p,102.925,91.852,(u,t)=>tree(u,t,9.617,3.412,0x5b712f,28,.863,.483))
 onSite(p,105.807,112.386,(u,t)=>tree(u,t,3.313,.769,0x809248,11,.273))
 chimneypot(body,-1.283,8.648,-5.962,.445,1.478,0x8c5744)
 for(let x of [104.536,107.249,108.678,109.01])plant(p,x,109.852,.496,x<105?1.744:.641,0x485225)
 gardenFringe(p,[104.516,109.407],[109.433,109.815],.46,.635,332,[0x4c5d2a,0x7b772c,0x5a6b24])
 gardenFringe(p,[108.645,110.405],[109.929,110.677],.316,.688,272,[0x8b832b,0x56662d,0x9d843a])
 // Angled work trailer with its pair of hinged loading ramps pointing up.
 const cart=group(114.096,0,110.556,.128,p)
 recordParcel(cart,0,-1.949,2.371,4.182,false,1)
 const frame=0x282830,brown=0x906948,bare=0x645445
 box(cart,0,.438,-1.964,2.131,.163,4.016,frame)
 box(cart,0,.548,-1.973,2.051,.112,3.951,0x78614d,'wood')
 box(cart,0,1.109,-3.926,2.044,1.053,.081,brown,'wood')
 for(let s of [-1,1]){
  box(cart,s*.991,1.193,-2.031,.081,1.282,3.862,brown,'wood')
  box(cart,s*.986,1.828,-2.023,.087,.059,3.911,bare)
  box(cart,s*.417,.637,-1.969,.112,.063,3.019,0x97765d,'wood')
  box(cart,s*.773,.707,-1.914,.093,.102,3.208,bare,'wood').rotation.y=.137*s
  box(cart,s*1.073,.682,-1.969,.043,.048,3.869,frame)
  const ramp=group(.847*s,.456,.112,0,cart)
  ramp.rotation.x=-.075
  for(let dx of [-.219,.219]){
   box(ramp,dx,.791,0,.057,1.563,.067,frame)
   beam(ramp,[dx,.035,.377],[dx,.869,.033],.028,frame)
   beam(ramp,[dx,.035,.377],[dx,.049,-.147],.032,frame)
  }
  for(let j=0;j<11;j++)box(ramp,0,.057+j*.148,.004,.436,.047,.076,j%2?0x363336:0x48423f)
  for(let u of [.458,.731,1.011])box(cart,s*u,.437,.076,.135,.061,.039,0xa0281c)
  for(let z of [-1.473,-2.241]){
   for(let [x,r,d,c] of [[1.082,.357,.224,0x17171a],[1.195,.211,.032,0x6d3d37],[1.213,.136,.04,0x322f2d],[1.246,.079,.059,0x704137]]){
    post(cart,s*x,.374,z,r,d,c).rotation.z=pi/2
   }
  }
  box(cart,s*1.097,.782,-1.878,.367,.076,1.593,frame)
  beam(cart,[s*1.039,.43,-.512],[s*1.132,.763,-1.119],.033,frame)
 }
 patch(cart,0,-.381,3.717,8.617,0x978a75,'lot',.022)
 shade(cart,0,-1.73,3.167,5.837)
 onSite(p,116.425,107.037,(x,s)=>tree(x,s,11.16,3.828,0x364925,37,1.041,.576))
 onSite(p,117.839,111.206,(x,s)=>tree(x,s,9.801,3.341,0x3b542a,29,.891,.221))
 for(let i=0;i<3;i++)container(p,116.699+i*.719,110.427,i===0?0x375335:0x272929)
 for(let j=0;j<4;j++)plant(p,116.729+j*.462,112.168,1.16,1.862,0x697d39)
 for(let x of [113.729,116.381,118.262])plant(p,x,101.941,1.956,range(6.29,8.917),0x485528)
 for(let j=0;j<5;j++)onSite(p,116.691,105.692+j*.996,(X,S)=>spray(X,2.337,-S,1.39,1.58,1.193,0x435028))
 gardenFringe(p,[112.552,113.554],[118.217,113.916],.711,.327,381,[0x715929,0x4b4d28,0xa79043])
 plant(p,103.39,111.964,.831,2.207,0x33411c)
 seed=save
}
