// Street View source: Red bay windows (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=HLZBzni7lsxDszgFez44nw&heading=65&pitch=2&fov=87.27
// The red and ivory houses have the same bay rhythm but different trim,
// porch depths, privacy screens, side doors and upper balconies.
for(let red of [true,false]){
 const x=red?-59.106:-77.947,z=red?12.974:12.184,w=red?8.342:8.228,depth=red?13.008:14.116
 const paint=red?0x963b39:0xe4d4c2,cap=red?6.841:6.989,green=0x336047
 const build=foursquare(x,z,w,depth,cap,.856,paint,2.404,red?0x60504a:0x554a48)
 roofWindow(build,red?.037:.718,cap-.143,-.813,red?2.526:2.186,1.451,paint,shingles,red)
 for(let u of [-1,1]){
  let side=group(w*.5*u,0,-depth*.5,u*pi*.5,build)
  if(u<0){
   for(let [j,y,a,h,n] of [[-3.633,5.291,.764,1.278,1],[1.922,5.394,.922,.631,1],[2.426,2.44,1.77,1.548,2],[-5.319,2.486,.597,1.236,1]])pane(side,j,y,.039,a,h,n)
   if(red){
    heatPump(side,.947,2.139)
    for(let i=0;i<3;i++){
     let pipe=[[-5.381+i*.222,6.469],[-5.372+i*.222,1.337],[-4.833+i*.219,1.057],[1.267,1.042],[1.534,1.527+i*.151]]
     for(let k=1;k<pipe.length;k++)beam(side,[...pipe[k-1],.133+i*.047],[...pipe[k],.133+i*.047],.049,0xdedbd4)
    }
    box(side,0,3.637,0,depth,.149,.133,cloud)
    for(let j=0;j<4;j++)powerMeter(side,-4.449+j*.504,1.795,3.435)
   }else{
    for(let [u,y] of [[-4.392,2.638],[-4.412,5.362],[-.432,5.483],[4.662,5.391]])pane(group(w*.5,0,-depth*.5,pi*.5,build),u,y,.051,.776,1.347)
    beam(side,[-5.931,.255,.049],[-6.688,.104,1.247],.059,white)
   }
  }
  if(u>0&&red){
   for(let k=0;k<3;k++)pane(side,-4.598+k*2.071,5.461,.038,1.132,1.494)
   for(let k=0;k<3;k++)pane(side,-4.537+k*2.042,2.248,.036,1.095,1.343)
   let sb=group(5.331,0,-2.116,0,build)
   walls(sb,2.438,3.527,3.365,paint,.55)
   hip(sb,2.438,3.527,3.368,1.301,peat)
   entryGlass(sb,.077,.723,.045,0x1e282a)
   lightFixture(sb,.066,3.042,.028)
   steps(sb,.015,.126,.731,1.568,5,.263,0x866548,0xab8762)
   pane(group(1.217,0,-1.951,pi*.5,sb),0,2.026,.041,.856,1.477)
   drain(sb,-1.154,3.37)
   // Stair and returned dormer above the side entrance. Two landings,
   // timber strings and wall posts hold the flight up behind the hip.
   const bal=0x6a594c
   let upper=group(-4.246,0,.032,0,side)
   box(upper,0,7.616,-1.296,2.391,1.861,2.641,paint,'side')
   hip(upper,2.301,2.756,8.599,.683,peat)
   entryGlass(upper,.021,6.347,.028,white)
   box(side,-4.245,6.278,.814,2.595,.205,1.704,bal,'wood')
   plankGuard(side,-4.245,6.394,1.695,2.574,0,bal)
   plankGuard(side,-5.536,6.394,.863,1.607,-pi*.5,bal)
   for(let [u,lo,hi] of [[-5.396,0,6.242],[-3.1,3.313,6.218],[1.259,0,3.437],[2.413,0,3.437]]){
    for(let z of [.247,1.484])box(side,u,(lo+hi)*.5,z,.144,hi-lo,.157,bal,'wood')
   }
   box(side,1.844,3.385,.793,1.388,.213,1.569,bal,'wood')
   plankGuard(side,1.844,3.494,1.578,1.316,0,bal)
   for(let j=0;j<16;j++){
    let x=-2.792+.251*j,y=6.226-.181*j
    box(side,x,y,.846,.282,.087,1.311,0x756456,'wood')
    if(j%2===0)box(side,x,y+.441,1.471,.075,1.015,.083,0x56493f,'wood')
   }
   for(let z of [.227,1.472])beam(side,[-2.91,6.184,z],[1.196,3.289,z],.096,bal)
   for(let h of [.281,.931])beam(side,[-2.91,6.364+h,1.472],[1.246,3.431+h,1.472],.061,bal)
  }
 }
 let bay=[[-4.103,-.016],[-3.055,.722],[-1.742,.722],[-.709,-.011]]
 for(let j=1;j<bay.length;j++){
  let [a,b]=bay[j-1],[u,v]=bay[j],length=Math.hypot(u-a,v-b)
  const q=group((a+u)/2,0,(b+v)/2,Math.atan2(b-v,u-a),build)
  box(q,0,3.601,0,length,5.884,.136,paint,'side')
  box(q,0,.393,0,length,.786,.106,0x947e6e,'cement')
  for(let k of [-1,1])box(q,k*length*.5,3.65,.053,.124,5.937,.13,cloud)
  for(let h of [.872,3.738,6.447])box(q,0,h,.111,length+.205,.138,.159,cloud)
  pane(q,0,5.374,.107,.824,1.478)
  if(red||j<3)pane(q,0,2.396,.106,.833,1.485)
 }
 face(build,[[-4.231,cap-.054,-.032],[-3.088,cap-.054,.972],[-1.683,cap-.054,.972],[-.57,cap-.054,-.032]],cloud)
 face(build,[[-4.242,cap,-.04],[-3.071,cap,.986],[-1.634,cap,.986],[-.514,cap,-.04]],shingles,'roof')
 for(let h of [3.725])if(red)box(build,0,h,.057,w,.125,.062,cloud)
 for(let u of [.91,2.817])pane(build,u,5.206,.049,.828,1.519)
 const width=red?4.038:4.743,push=red?2.508:2.249,top=red?4.022:3.906,axisX=red?1.927:1.684
 const porch=sunRoom(build,axisX,width,push,top,.849,paint,cloud,red?1:2)
 porchGlass(porch,-.732,2.506,.044,width-1.928,1.588,red?3:4,red?1:2)
 let entrance=width*.5-.798
 entryGlass(porch,entrance,.946,.028,red?0x1b2025:0xf2efe7,red?0x5c6264:0x938e81)
 lightFixture(porch,entrance,3.235,.084)
 for(let j=0;j<12;j++)box(porch,j*.073+entrance-.406,3.049,.149,.052,.145,.05,red?0x581a1a:0xd4cabe)
 steps(porch,entrance,.134,.945,red?1.81:1.769,5,.267,red?0x8a6748:null,red?0x947153:0x80958a)
 if(!red)for(let j=0;j<5;j++){let h=.945*(5-j)/5;box(porch,entrance,.5*h-.049,.272+j*.267,1.716,h-.078,.251,0x607c73,'wood')}
 borderPath(p,x-axisX-entrance,z-push-1.464,x-axisX-entrance-.317,6.497,1.131)
 if(red){
  // Rough horizontal boards blocking the upper porch.
  for(let [x,z,angle,w] of [[.024,-.02,0,3.982],[-1.924,-1.259,-pi*.5,2.466],[1.987,-1.229,pi*.5,2.437]]){
   const q=group(x,top,z,angle,porch)
   for(let i=0;i<8;i++)box(q,0,.097+i*.168,0,w,.163,.059,pick([0x76665b,0x786f67,0x8c7f74,0x867465]),'wood')
   for(let dx of [-.486,0,.486])box(q,dx*w,.683,.044,.077,1.323,.063,0x756e63)
  }
 }else{
  for(let [u,t,w,r] of [[0,.024,4.69,0],[-2.319,-1.091,2.271,-pi/2],[2.338,-1.098,2.264,pi/2]]){
   let q=group(u,top,t,r,porch)
   apartmentRail(q,0,0,0,w,0,green)
   for(let j=-w/2;j<w/2;j+=.146)box(q,j,.495,.029,.071,.994,.064,green)
   box(q,0,1.041,0,w,.096,.144,green)
  }
  let dish=group(-1.571,top,-.887,-.626,porch)
  post(dish,0,.827,0,.032,1.671,0x565658)
  post(dish,0,1.694,.094,.396,.118,0x918e85).rotation.x=1.033
  beam(dish,[0,1.337,.227],[0,1.512,.68],.025,0x71706f)
  post(dish,0,1.553,.647,.067,.16,0x626762).rotation.x=1.101
  for(let i=-18;i<19;i++)for(let k of [-1,1]){
   let t=i*.121
   if(Math.abs(t+k*.225)<2.287)beam(porch,[t,.119,.033],[t+k*.414,.787,.033],.015,0xddd9c8)
  }
  grove(p,[[-75.66,8.674,3.379,1.076,0x773b3a],[-75.731,9.219,3.746,1.116,0x642e31],[-76.251,9.327,1.279,.768,0x572929]])
 }
}
{
 // Three painted stalls on the shared side drive.
 apronLot(p,-71.614,-63.746,6.283,24.688,0x958982,'road')
 stallRow(p,-71.412,9.383,3,2.538,5.706,.007,0xccc2ae)
 ribbon(p,-71.398,12.308,-63.783,12.289,.074,0xc8c0b8,'plain',.042)
 for(let j=0;j<3;j++){
  let x=-65.037-2.538*j
  const n=j+1
  if(n!==1)for(let y of [7.65,7.804,7.969])patch(p,x,y,.253,.033,0xc3bdae,'plain',.047)
  patch(p,x+.113,7.88,.032,.195,0xc3bdae,'plain',.047)
  patch(p,x+(j===1?-.112:.113),7.726,.032,.185,0xc3bdae,'plain',.047)
 }
 for(let j=0;j<5;j++)container(p,-67.567-.764*j,15.052,j===1?0x314b26:0x24272d)
 grove(p,[[-66.069,25.915,8.251,3.326,0x355226],[-64.636,29.425,11.074,4.381,0x6e632d],[-72.153,25.781,6.326,3.724,0x304b22],[-73.162,8.565,.827,.757,0x4c631e],[-73.485,16.277,1.471,.887,0x5e7929]])
 gardenFringe(p,[-71.896,8.971],[-72.136,20.743],.416,.339,685,[0x406323,0x405628,0x607334])
 gardenPickets(p,-71.582,23.597,-63.172,23.596,1.856,0x6e6554,.101)
 onSite(p,-71.474,22.63,(x,s)=>tree(x,s,15.011,5.143,0x556c29,31,1.372,.73))
}
