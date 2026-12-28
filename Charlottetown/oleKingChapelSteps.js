// Street View source: Porticos and flower beds (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=WllcE4hAqOW92mcAJrOjmA&heading=321&pitch=8&fov=98.55
// Separate overhanging stair treads, three raised beds and the flagpole.
{
 const p=euston,save=seed
 seed=9872304
 const wall=0xaea292,lip=0xc1b6a3,rail=0x373737
 for(let [x,w] of [[49.49,2.615],[60.626,2.668]]){
  box(p,x,.498,183.028,w+.054,.997,2.388,0xc0af9b,'cement')
  for(let j=0;j<5;j++){
   const t=184.349+j*.317,y=.837-j*.159
   box(p,x,y*.5,t,w+.033,y,.323,wall,'cement')
   box(p,x,y-.018,t+.016,w+.054,.055,.346,lip,'cement')
  }
  for(let s of [-1,1]){
   const u=x+s*(w*.5-.063)
   for(let j=0;j<=10;j++){
    const z=184.041+j*.167,y=.947-.084*j
    post(p,u,y+.411,z,j%5===0?.027:.013,j%5===0?1.135:.837,rail)
   }
   for(let y of [1.079,1.836])beam(p,[u,y,184.041],[u,y-.838,185.733],.024,rail)
  }
  pathSlope(p,x,185.762,x,186.928,w+.05,.103,'cement',lip,2)
 }
 const middle=group(0,.422,0,0,p)
 for(let [a,b] of [[45.409,48.184],[50.8,59.286],[61.966,65.602]]){
  const x=(a+b)*.5,w=b-a
  box(p,x,.488,182.851,w,.977,2.013,lip,'cement')
  box(p,x,.217,184.781,w,.392,1.966,wall,'cement')
  box(p,x,.414,184.793,w-.211,.041,1.694,0x5c4736,'mulch')
  for(let d of [a+.067,b-.067]){
   box(p,d,.278,184.82,.149,.548,2.067,0xb6a799,'cement')
   box(p,d,.645,184.26,.142,.363,.879,0xb9ac98,'cement')
  }
  box(p,x,.269,185.759,w,.528,.141,wall,'cement')
  const panels=Math.round(w/1.221)
  for(let j=0;j<panels;j++){
   const d=a+w*(j+.5)/panels
   box(p,d,.538,185.743,w/panels-.009,.052,.194,lip,'cement')
  }
 }
 // Globe shrubs on the risers with two pink hydrangeas, trailing blue
 // foliage and alternating green and wine-coloured mounds below them.
 for(let [x,z,r,h,c] of [[46.177,184.307,.656,1.445,0x596b29],[47.656,184.437,.474,1.118,0x883e2a],
   [51.341,184.417,.704,1.504,0x465d25],[53.834,184.871,.611,1.065,0xa59426],
   [54.533,184.644,.772,1.182,0x738032],[55.646,184.847,.788,1.011,0x616d28],
   [56.813,184.72,.614,1.153,0x463334],[57.39,184.674,.674,1.194,0x4e312f],
   [58.66,184.227,.669,1.438,0x4d612e],[62.432,184.977,.348,.875,0x85751d],
   [64.61,184.194,.795,1.618,0x606e31],[65.042,184.809,.423,1.147,0x697e27]])plant(p,x,z,r,h,c)
 hydrangea(middle,52.518,184.518,1.289,.947,0x647530,[0xa14661,0xdda0a3,0xd88592,0xc68594,0xa25f65])
 hydrangea(middle,63.353,184.336,1.243,.757,0x656626,[0x9b6448,0xa17e60,0xb08362])
 for(let [a,b,c] of [[45.836,47.766,0x817834],[50.917,52.685,0x46715b],[52.637,53.879,0x6d4929],[54.155,56.147,0x7d7f25],[57.777,59.086,0x3f6a61],[62.966,64.166,0x76572f]]){
  for(let j=0;j<9;j++){
   const u=a+(b-a)*j/8
   onSite(p,u,185.568+range(-.241,.269),(x,s)=>spray(x,range(.61,.826),-s,.352,.217,.461,c))
  }
  gardenFringe(p,[a,185.389],[b,185.345],.264,.404,134,[c,0x708151,0x67763b],()=>.445)
 }
 const flag=group(54.644,0,184.461,.826,p),silver=0xb2b2a7
 post(flag,0,3.526,0,.046,6.867,silver)
 post(flag,0,6.995,0,.071,.105,0xa39267)
 beam(flag,[-.063,1.27,.096],[-.058,6.864,.096],.008,0x838276)
 const sheet=mapleFlag(flag,1.846,.923)
 if(sheet){
  const cloth=new T.PlaneGeometry(1,1,26,14),coord=cloth.attributes.position
  for(let j=0;j<coord.count;j++){
   const u=coord.getX(j)+.5,t=.5-coord.getY(j)
   const fold=Math.sin(7.35*u+4.879*t)*(.114+.046*u)
   coord.setXYZ(j,.045+1.558*u-.089*t*u,6.82-.92*t-.987*u+.077*u*Math.cos(5.314*u+4.248*t),u*fold+.12*Math.sin(1.65*pi*u))
  }
  sheet.scale.set(1,1,1)
  sheet.geometry=cloth
 }
 // The pavement continues in front of all three planters.
 for(let [a,b] of [[45.393,48.19],[50.794,59.305],[61.962,65.622]]){
  const n=Math.ceil((b-a)/1.45)
  for(let j=0;j<n;j++){
   const x=a+(b-a)*(j+.5)/n
   box(p,x,.067,186.339,(b-a)/n-.009,.122,1.219,0xd1c0af,'cement')
  }
 }
 const board=group(45.946,0,185.809,.123,p)
 post(board,0,1.38,0,.031,2.667,silver)
 box(board,0,2.135,.046,.362,1.013,.03,0x99a199)
 sign(board,0,2.134,.065,.349,1,'#f0efea',(g,t)=>{
  for(let j of [0,1]){
   const y=.146+j*.51
   g.lineWidth=.019;g.strokeStyle=j?'#b33131':'#126856'
   g.beginPath();g.arc(.174,y,.111,0,tau);g.stroke()
   if(j){g.beginPath();g.moveTo(.094,y-.076);g.lineTo(.244,y+.077);g.stroke()}
   t('P',.173,y,.151,.173,'#272726')
   t(j?'DRIVEWAY':'10 min',.175,y+.196,.064,.322,'#282826')
   t(j?'←':'→',.17,y+.285,.097,.296,'#2d2e2e')
  }
 })
 const post2=group(65.443,0,185.611,.094,p)
 post(post2,0,1.282,0,.028,2.532,silver)
 box(post2,0,2.31,.038,.361,.482,.03,silver)
 sign(post2,0,2.31,.059,.342,.456,'#f2f2ee',(g,t)=>{
  t('P',.172,.141,.165,.249,'#272a29')
  g.beginPath();g.arc(.169,.143,.12,0,tau);g.strokeStyle='#186445';g.lineWidth=.019;g.stroke()
  t('10 min',.17,.324,.068,.302,'#272825')
  t('←',.17,.414,.078,.294,'#262626')
 })
 seed=save
}
