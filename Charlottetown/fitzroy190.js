// Street View source: Blue corner at 190 (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=449yJrlrQRzhkB33Rik9rQ&heading=139&pitch=10&fov=97.74
// The house at the intersection has a door on Fitzroy and another on
// the narrow side porch. Fit the two elevations in a single local basis.
// Local +Z looks out over the Weymouth pavement. Local -X faces Fitzroy.
{
 const save=seed,p=weymouth
 seed=190242
 const q=group(-137.259,0,13.913,pi,p)
 const w=7.693,d=9.532,a=w*.5,b=d*.5,top=6.724
 const light=0xa8bdd5,blue=0x8faac4,slate=0x536476,trim=0xe8ece7
 const belt=0x354457,mist=0xc5d2d6,charcoal=0x484a50,ochre=0xe5b96c
 const front=group(-a,0,-b,-pi*.5,q)
 const lane=group(a,0,-b,pi*.5,q)
 const back=group(0,0,-d,pi,q)
 box(q,0,.227,-b,w,.475,d,0x545b64,'cement')
 box(q,0,2.032,-b,w,3.186,d,light,'cedar')
 box(q,0,5.147,-b,w+.044,3.161,d+.048,blue,'cedar')
 box(q,0,3.669,-b,w+.159,.068,d+.153,belt)
 box(q,0,.469,-b,w+.068,.059,d+.077,slate)
 for(let x of [-a,a])for(let z of [-d,0]){
  box(q,x,1.973,z,.137,3.188,.14,slate)
  box(q,x,5.097,z,.117,3.091,.117,0x8296a9)
 }
 shade(q,0,-b,w+3.04,d+4.077)
 hip(q,w+.183,d+.198,top,3.212,charcoal)
 for(let [e,r] of [[q,a],[front,b],[back,a],[lane,b]]){
  const intervals=e===q||e===front?[[-r-.312,-1.088],[1.114,r+.314]]:[[-r-.302,r+.31]]
  for(let [x0,x1] of intervals){
   const x=(x0+x1)*.5,len=x1-x0
   box(e,x,6.489,.161,len,.146,.365,slate)
   box(e,x,6.615,.357,len+.042,.123,.093,mist)
   box(e,x,6.662,.404,len+.086,.033,.107,trim)
  }
 }
 // The two gables interrupt the hip. The narrow scalloped courses
 // step in around each opening, with a pair of short eave returns.
 function shingledPeak(e,dx,hi){
  const r=group(dx,0,.076,0,e)
  const half=1.693,spring=7.199,slope=(hi-spring)/half
  box(r,0,6.947,-.36,2.493,.875,.817,blue,'cedar')
  face(r,[[-half,spring,.047],[half,spring,.047],[0,hi,.047]],blue,'cedar')
  for(let s of [-1,1]){
   const edge=half*s
   const rise=hi-spring,run=Math.hypot(half,rise)
   const apex=[0,hi,.241],toe=[edge,spring,.241]
   face(r,[toe,apex,[0,hi,-3.45],[edge,spring,-.608]],charcoal,'roof')
   const barge=group(edge*.5,spring+.5*rise,.25,-.001,r)
   barge.rotation.z=-s*Math.atan2(rise,half)
   box(barge,0,0,0,run+.161,.162,.141,slate)
   box(barge,0,-.078,.073,run+.113,.041,.053,mist)
   box(barge,0,.073,-.043,run+.22,.047,.273,belt)
   box(r,s*1.412,spring-.081,.146,.703,.152,.426,slate)
   box(r,s*1.404,spring+.018,.127,.763,.066,.483,belt)
   box(r,s*1.404,spring-.206,.117,.569,.088,.287,0x50617a)
  }
  for(let j=0;j<17;j++){
   const y=6.736+j*.137
   const span=y<spring?1.19:(hi-y-.112)/slope
   for(let k=-10;k<=10;k++){
    const x=k*.172+(j%2)*.086
    if(Math.abs(x)+.089>span||Math.abs(x)<.48&&y>7.311&&y<8.462)continue
    const pts=[]
    for(let n=0;n<7;n++){
     const t=n*pi/6
     pts.push([x-.087*Math.cos(t),y-.064*Math.sin(t),.129-.014*Math.cos(t)])
    }
    pts.push([x+.087,y+.127,.084],[x-.087,y+.127,.084])
    face(r,pts,pick([0x879eb9,0x8fa6c0,0x7b94ae,0x8ca6c1,0x86a6c6]))
   }
  }
  box(r,0,7.96,.133,.871,1.171,.163,slate)
  for(let y of [7.701,8.208])box(r,0,y,.229,.691,.457,.058,0x374253,'glass')
  box(r,0,7.391,.209,.991,.081,.153,slate)
  for(let j=-2;j<=2;j++)box(r,j*.119,8.382,.27,.039,.074,.021,0x8a948d)
 }
 shingledPeak(front,.028,9.162)
 shingledPeak(q,.092,9.282)
 const red=group(.233,0,-5.346,0,q)
 box(red,0,9.924,0,.691,1.811,.669,0xa75d46,'brick')
 box(red,0,10.812,0,.77,.094,.748,0x85483f)
 post(red,0,10.926,0,.093,.367,0x88817b)
 post(q,-2.36,9.046,-4.04,.049,.958,0x5f6465)
 function sash(e,x,y,width,h,opts='dark'){
  const f=group(x,y,.069,0,e)
  box(f,0,0,.017,width+.199,h+.217,.082,trim)
  box(f,0,0,.068,width+.071,h+.08,.041,slate)
  const col=opts==='peach'?0xbea296:opts==='blind'?0x86949f:opts==='curtain'?0x8d8981:0x313e48
  box(f,0,.248*h,.104,width,.48*h,.044,col,'glass')
  box(f,0,-.25*h,.104,width,.475*h,.044,opts==='curtain'?0x756c68:0x202b32,'glass')
  if(opts==='blind')for(let i=0;i<19;i++)box(f,0,h*(.478-i*.024),.133,width,.017,.012,0x949899)
  if(opts==='curtain'){
   for(let i=0;i<15;i++){
    const x=width*(i/15-.463)
    box(f,x,.012,.126,.066*width,h-.098,.027,i%2?0x908b84:0x77787b,'glass')
   }
   box(f,.041,.432*h,.159,.49,.035,.021,0xa78069)
  }
  for(let s of [-1,1])box(f,s*(width*.5+.02),0,.133,.052,h+.042,.043,mist)
  box(f,0,.012,.139,width+.14,.065,.049,trim)
  box(f,0,-h*.5-.113,.079,width+.249,.044,.182,mist)
  box(f,0,h*.5+.093,.077,width+.219,.066,.126,trim)
 }
 // Upper three sashes, paired curtains below, then the Weymouth side.
 for(let [x,h,mode] of [[2.439,1.537,'peach'],[-.634,1.389,'blind'],[-2.871,1.523,'dark']])sash(front,x,5.252,.769,h,mode)
 for(let x of [-2.819,-1.984])sash(front,x,2.247,.63,1.619,'curtain')
 for(let [x,y,w,h,mode] of [[2.551,2.398,.785,1.635,'dark'],[1.725,5.19,.801,1.559,'dark'],[-1.833,5.179,.826,1.539,'blind'],[-.864,1.934,.731,1.227,'curtain'],[.028,1.934,.723,1.237,'curtain']])sash(q,x,y,w,h,mode)
 sash(lane,-.427,4.785,.601,.919)
 sash(back,.234,4.936,.717,1.284)
 // INCLUDE fitzroy190Entry
 // INCLUDE weymouth190Porch
 // INCLUDE fitzroy190Lot
 seed=save
}
