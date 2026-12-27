// Street View source: Pond at Spring Park Road (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=7t0DReo3ml0Fz1FaAWaCLA&heading=243&pitch=-6&fov=100
// Road measurements from the lane stripe and the two curb lines.
// A camera can be well to one side of that stripe, especially near Queen.
// Keep the road knots distinct from the camera observations.
const pondRise=[
 [85.256,1.365,4.577],
 [85.799,-7.816,5.261],
 [86.036,-13.22,4.933],
 [85.91,-24.81,4.746],
 [85.37,-34.98,4.694],
 [84.81,-45.61,4.718],
 [83.84,-56.24,4.671],
 [82.56,-67.46,4.618],
 [80.24,-77.71,4.654],
 [76.66,-87.89,4.632],
 [73.57,-97.61,4.583],
 [70.6,-107.32,4.612],
 [67.46,-116.79,4.589],
 [64.27,-126.04,4.77],
 [61.44,-135.7,4.74],
 [57.55,-148.67,4.745],
 [55.38,-156.79,4.73],
 [53.57,-166.13,4.751],
 [51.02,-176.11,4.746],
 [48.7,-185.97,4.698],
 [46.9,-195.5,4.616],
 [44.44,-205.41,4.614],
 [42.26,-215.22,4.671],
 [40.2,-224.99,4.661],
 [38.22,-234.35,4.655],
 [37.09,-242.4,4.947]
]
// s is the distance along the local -Z axis, not chainage of the curve.
// Compute the normal-width correction at the knots so the slabs join.
const pondSlopes=pondRise.map((_,i)=>{
 const [x,z]=pondRise[Math.max(0,i-1)],[u,t]=pondRise[Math.min(pondRise.length-1,i+1)]
 return Math.hypot(1,(u-x)/(t-z))
})
function riseX(s,side=0,extra=0){
 let i=1
 while(i<pondRise.length-1&&s>-pondRise[i][1])i++
 const [x,z,w]=pondRise[i-1],[u,t,b]=pondRise[i],f=(s+z)/(z-t)
 const a=x+(w*side+extra)*pondSlopes[i-1],c=u+(b*side+extra)*pondSlopes[i]
 return a+f*(c-a)
}
// Driveway transitions and shared entrances. The sidewalk is only
// continuous on the church side. It narrows into the apron at the bend.
const riseOpenings=[
 [[18.613,24.334],[28.127,34.718],[39.19,45.651],[69.632,75.076],[77.268,82.499],[97.107,101.75],[116.782,124.441],[142.221,173.681],[176.604,181.172],[226.813,230.715]],
 [[14.563,19.823],[36.161,41.601],[50.155,55.484],[87.614,97.493],[124.538,125.946],[157.617,159.053],[237.801,239.538]]
]
const springPark=group(37.09,0,-242.4,.21)
{
 const save=seed
 seed=7633189
 const p=root
 const asphalt=0xe2d8cb
 const limit=238.31
 const cuts=[3.641,...pondRise.slice(1,-1).map(k=>-k[1]),limit]
 for(let j=1;j<cuts.length;j++){
  const a=cuts[j-1],b=cuts[j],pt=(s,k)=>[riseX(s,k),.025,-s]
  face(p,[pt(a,-1),pt(a,1),pt(b,1),pt(b,-1)],asphalt,'road')
  const u=Math.max(7.86,a),v=Math.min(237.81,b)
  if(v>u)ribbon(p,riseX(u),-u,riseX(v),-v,.119,0xe3af4c,'plain',.047)
 }
 // Paved flares to Queen. The cast iron grates, crossing and
 // timber-side return are in pondQueen.js.
 face(p,[[77.318,.0253,-3.607],[81.575,.0253,-3.612],[81.315,.0253,-8.168],[80.103,.0253,-8.018],[79.511,.0253,-5.545],[77.304,.0253,-4.213]],asphalt,'road')
 face(p,[[90.201,.0252,-3.286],[93.371,.0252,-3.421],[90.654,.0252,-9.463]],asphalt,'road')
 for(let side of [-1,1]){
  const open=riseOpenings[(side+1)/2]
  const low=side===1?5.993:7.734,high=side===1?238.25:234.093
  const knots=[low,high]
  for(let [a,b] of open)knots.push(a-.531,a,b,b+.531)
  for(let s=low;s<high;s+=1.617)knots.push(s)
  for(let s of cuts)knots.push(s)
  knots.sort((a,b)=>a-b)
  function height(s){
   let h=.119
   for(const [a,b] of open)h=Math.min(h,.039+.08*Math.min(1,Math.max(a-s,0,s-b)/.531))
   return h
  }
  for(let j=1;j<knots.length;j++){
   const a=knots[j-1],b=knots[j]
   if(a<low||b>high||b-a<.004)continue
   const at=(s,d,y)=>[riseX(s,side,d*side),y,-s]
   function strip(lo,hi,y,v,c,m='cement',dip=0){
    face(p,[at(a,lo,y),at(b,lo,v),at(b,hi,v+dip),at(a,hi,y+dip)],c,m)
   }
   const l=height(a),h=height(b)
   const open=l<.044&&h<.044
   const wear=side>0&&a<55.591
   if(open){
    strip(-.016,side>0?.61:1.614,.03,.03,0xd7ccc0,'road')
   }else{
    face(p,[at(a,0,.012),at(b,0,.012),at(b,0,h),at(a,0,l)],0x9f9383,'cement')
    strip(-.007,.164,l,h,0xd2c7bc,'cement',.009)
    face(p,[at(a,.168,l+.01),at(b,.168,h+.01),at(b,.168,.011),at(a,.168,.011)],0x9a8c7c,'cement')
    strip(-.278,-.006,.027,.027,0xbcb0a6,'road')
    if(side>0)strip(.164,.581,l-.017,h-.017,wear?pick([0xb28a68,0xaea572,0xab926a]):0xa09863,wear?'washed':'grass')
   }
   if(side>0){
    const walk=pick([0xd5c4af,0xcfc3b6,0xd8c8b5,0xd5c7bb])
    const ha=.053+.809*(l-.039),hb=.053+.809*(h-.039)
    strip(.561,2.041,ha,hb,walk,'cement',.014)
    for(const d of [.561,2.041]){
     const slope=d<1?0:.014
     face(p,[at(a,d,.009),at(b,d,.009),at(b,d,hb+slope),at(a,d,ha+slope)],0x938475,'cement')
    }
    if(b-a>.973)ribbon(p,riseX(a,1,.569),-a,riseX(a,1,2.034),-a,.013,0x928171,'cement',ha+.016)
   }
  }
 }
 seed=save
}

// The approach to Spring Park as seen at the end of the Pond sequence.
// The photographer at the intersection is in the near lane of Spring Park.
{
 const save=seed
 const p=springPark
 seed=4028954
 patch(p,1,-2.149,75.723,9.684,0xd1c7bc,'road',.032)
 patch(p,.414,4.645,9.73,4.49,0xd8cfc6,'road',.024)
 patch(p,21.917,-2.269,33.633,.108,0xe7b556,'plain',.049)
 patch(p,1.99,-3.941,10.359,1.352,0xa39b94,'road',.036)
 patch(p,-.772,-2.513,1.692,4.14,0xaba098,'road',.037)
 patch(p,17.824,-4.318,21.241,1.925,0xaaa29b,'road',.036)
 patch(p,-13.72,-3.782,6.331,1.634,0xb3a79c,'road',.036)
 promenade(p,-36.636,1.753,-7.028,1.452,[],.117)
 promenade(p,11.857,38.64,-7.028,1.452,[],.122)
 promenade(p,5.781,38.64,2.698,1.486,[],.123)
 patch(p,6.701,-7.729,10.248,1.506,0xc1b6a6,'cement',.079)
 patch(p,6.739,-18.293,9.434,19.77,0xc0b5aa,'road',.025)
 for(let x of [4.497,9.002]){
  const d=x>6?1:-1
  patch(p,x,-10.516,.167,2.032,0xe6ded4,'plain',.048)
  for(let s of [-1,1])ribbon(p,x,-10.516+d,x+s*.417,-10.516+d*.288,.184,0xe6ded4,'plain',.049)
 }
 patch(p,6.73,-12.051,.125,6.864,0xefbe64,'plain',.045)
 for(let i=-4;i<=4;i++)patch(p,15.961,-2.111+i*1.04,2.456,.471,0xeee9dd,'plain',.049)
 patch(p,16.015,-7.644,2.738,1.632,0xc5b5a3,'cement',.133)
 patch(p,5.707,4.162,1.821,2.993,0xd6c7b6,'cement',.117)
 for(let i=0;i<18;i++){
  const xy=(k,d,y)=>[-8.271+d*Math.sin(pi*k/36),y,6.063-d*Math.cos(pi*k/36)]
  face(p,[xy(i,3.374,.015),xy(i,3.374,.124),xy(i+1,3.374,.124),xy(i+1,3.374,.015)],0xa39b8d,'cement')
  face(p,[xy(i,3.374,.124),xy(i,3.222,.128),xy(i+1,3.222,.128),xy(i+1,3.374,.124)],0xd6c6b5,'cement')
  face(p,[[-4.347,.0267,2.615],xy(i,3.392,.0267),xy(i+1,3.392,.0267)],0xd1c7bc,'road')
 }
 ribbon(p,-8.247,2.691,-36.695,2.691,.172,0xbcb0a3,'cement',.135)
 face(p,[[-8.247,.021,2.691],[-8.247,.135,2.691],[-36.695,.135,2.691],[-36.695,.021,2.691]],0x9c9284,'cement')
 patch(p,-4.593,5.878,.633,3.573,0xdbcfc4,'road',.0242)
 ribbon(root,37.612,-237.828,42.728,-238.993,.368,0xe9e4dc,'plain',.049)
 cornerStop(root,44.968,-239.336,.148,true)
 signPost(root,44.968,-239.336,.184,'POND','SPRING PARK',-pi*.5)
 permitSign(root,47.074,-241.381,-pi/2+.181)
 for(let [x,z,a] of [[13.984,-8.043,-pi*.5],[13.923,5.035,pi*.5]]){
  const mark=group(x,0,z,a,p)
  post(mark,0,1.246,0,.026,2.46,0x99999b)
  box(mark,0,2.195,0,.446,.639,.046,0xd6cbb8)
  sign(mark,0,2.195,.026,.436,.617,'#f0ece1',g=>{
   g.fillStyle='#16171a';g.beginPath();g.arc(.224,.127,.038,0,tau);g.fill()
   g.strokeStyle='#16171a';g.lineCap='round';g.lineWidth=.042
   for(let [x,y,u,v] of [[.208,.192,.183,.323],[.195,.224,.108,.298],[.198,.226,.319,.307],[.184,.321,.113,.473],[.184,.321,.302,.477],[.078,.528,.366,.528]]){
    g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.stroke()
   }
  })
 }
 powerRun(p,[[-31.013,-8.928,10.721],[-11.357,-8.993,10.592],[12.563,-9.177,10.692,true],[39.271,-9.146,10.667]],[6.008,6.614,7.183,9.926],.614)
 seed=save
}
