// Street View source: Meters at 228 (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=mYlpYOO16eRRF8cdkCzS8A&heading=125&pitch=-1&fov=42.86
// The two sets of steps have different heights. A white drain spills
// past the lower landing at 226. The grass runs out at the gravel drive.
{
 const edge=x=>4.89-.005*x
 const centre=(s,z)=>s*(4.134-.135*softstep(1.392,4.687,z))
 function ground(x,z){
  const bank=softstep(-5.705,-4.413,x)*softstep(5.535,4.625,x)
  const rear=softstep(-12.22,-5.1,z)
  const slope=softstep(edge(x),-.74,z)
  const fall=softstep(-2.8,3.467,x)
  return .127+bank*rear*slope*(.434+.211*fall)+bank*.012*Math.sin(x+1.869*z)
 }
 gardenSurface(q,-5.616,5.483,-12.488,5.279,(x,z)=>{
  const path=Math.max(...[-1,1].map(s=>softstep(.507,.285,Math.abs(x-centre(s,z)))))
  const wear=softstep(4.985,5.421,-x)+softstep(4.428,5.476,x)
  return [ground(x,z)-Math.max(0,z-edge(x))*.616,wear*.256+path*.514,path*.314,.533]
 },.162)
 for(let s of [-1,1]){
  const x=s*4.117,w=s<0?1.301:1.223,stoop=group(x,0,.033,0,q)
  const stair=s<0?4:3,step=.158,tread=.262
  for(let j=0;j<=stair;j++){
   const z=j?.99+(j-.5)*tread:.487,base=.193,y=1.068-j*step
   const stone=pick([0x827d76,0x7a7871,0x70716f])
   const depth=j?tread+.012:1.007
   box(stoop,0,(base+y)*.5,z,w-j*.008,y-base,depth,stone,'cement')
   box(stoop,0,y-.034,z+.005,w+.014-j*.008,.073,depth+.021,0x96938b,'cement')
   box(stoop,0,y-.089,z+depth*.5,w-.072,.026,.01,0x4b4d46)
  }
  const start=stair*tread+.99,end=edge(x)
  for(let j=0;j<6;j++){
   const l=(end-start)/6,z=start+(j+.5)*l
   const u=centre(s,z)+range(-.091,.067),y=ground(u,z)
   const slab=group(u,y-.011,z,range(-.093,.098),q)
   slab.rotation.x=Math.atan2(ground(u,z-.216)-ground(u,z+.216),.432)
   box(slab,0,0,0,range(.534,.661),.081,l*range(.777,.957),pick([0x8d8880,0x9e968c,0x797970,0x958d81]),'cement')
   for(let v of [-1,1])gardenFringe(q,[u+v*.328,z-l*.463],[u+v*.296,z+l*.452],.115,.087,46,[0x39541e,0x355025,0x6e802b],ground)
  }
  const slabEnd=s===1?1.79:2.219
  recordParcel(q,x,.471,w,.949,false,2)
  for(let j=0;j<46;j++){
   const u=x+range(-.61,.61),z=range(slabEnd,edge(x)-.012)
   patch(q,u,z,range(.012,.089),.047,pick([0x657036,0x66553e,0x4d4e3a]),'plain',ground(u,z)+.036).rotateZ(range(-1,1))
  }
 }
 const pipe=group(a-.018,0,.069,0,q)
 post(pipe,0,3.602,0,.047,5.023,trim)
 const run=[[0,6.24,.23],[0,6.107,0],[0,1.104,0],[.092,.601,.436],[.087,.558,1.068],[.185,.367,1.755],[.682,.241,1.94]]
 for(let i=1;i<run.length;i++)if(i!==2)beam(pipe,run[i-1],run[i],.049,trim)
 for(let y of [1.141,2.983,4.91])box(pipe,0,y,-.019,.172,.032,.13,mist)
 box(end[1],.529,1.551,.082,.379,.496,.221,0xd6c2b5)
 box(end[1],.534,1.554,.203,.309,.395,.037,0xe4d5c9)
 // Conduits and meter sockets to the left of the tall lower sash.
 const bank=group(-2.943,0,.088,0,q)
 for(let i of [-1,1]){
  const x=.107*i
  post(bank,x,1.528,0,.029,1.422,0xd6c2b9)
  for(let y of [.969,1.946])box(bank,x,y,0,.091,.028,.061,0xc5aba0)
  box(bank,x,2.297,.047,.205,.239,.123,0x837872)
  for(let [z,r,c] of [[.114,.104,0x535a58],[.132,.088,0xacbcb6],[.153,.063,0x93a39f]])post(bank,x,2.316,z,r,.047,c).rotation.x=pi*.5
  box(bank,x,2.319,.178,.062,.033,.024,0x445154)
 }
 post(bank,-.11,3.931,.022,.029,3.159,cream)
 for(let y of [2.636,3.976,5.298])box(bank,-.11,y,.007,.094,.03,.086,0xcfb7ad)
 for(let j=0;j<3;j++){
  const ring=i=>[-.106+j*.044+.066*Math.cos(i*tau/9),5.627+.124*Math.sin(i*tau/9),.082+j*.053]
  for(let i=0;i<9;i++)beam(bank,ring(i),ring(i+1),.011,0x34383b)
 }
 const pole=bank.worldToLocal(fitzroy.localToWorld(v(234.661,7.418,8.116)))
 serviceLine(bank,[-.082,5.644,.147],[pole.x,pole.y,pole.z],.333,.013)
 for(let x of [-.879,-.757]){
  post(q,x,.891,.082,.028,.365,0xb9a498)
  box(q,x,1.081,.087,.073,.061,.117,0xb9a99b)
 }
 // Slender volunteer shrub at the exposed corner of the lawn.
 const shrub=group(-5.41,ground(-5.41,.094),.094,0,q)
 const leaf=[0x354924,0x42612a,0x384b29,0x2a421f,0x475929]
 const pt=(x,y,z)=>shrub.localToWorld(v(x,y,z))
 const base=pt(0,0,0),b=trunk(base.x,base.z)
 // A few long stems lean across the lane, the tallest reaching the
 // second clapboard above the door. Leave a few gaps at the outside.
 const leaders=[[-.31,2.852,-.531],[-.45,2.328,.125],[.091,2.484,.023],
  [-.384,1.8,-.146],[-.514,1.195,.319],[-.198,2.047,.524],[.275,1.976,.558],
  [.128,1.631,-.17],[.379,1.569,.427],[-.149,1.76,.041],[-.761,1.871,.221]]
 for(let i=0;i<leaders.length;i++){
  const [x,h,z]=leaders[i],start=pt(x*.19,-.131,z*.158)
  const mid=pt(x*.387,h*.566,z*.498),p=pt(x*.69,h*.882,z*.781),tip=pt(x,h,z)
  b.woodPath([start,mid,p,tip],[.024,.016,.008,.002],5)
  sprays.push([p.x,p.y-.148,p.z,.279,.429,.271,leaf[i%leaf.length]])
  for(let j=0;j<18;j++){
   const a=j*2.408+.433*i
   const u=j/18
   const base=u<.613?start.clone().lerp(mid,.243+u*1.19):mid.clone().lerp(p,(u-.613)*2.42)
   const w=range(.133,.461)*(1-.681*u)
   const end=base.clone().add(v(w*Math.sin(a),range(.131,.352),w*Math.cos(a)))
   if(j===17)end.copy(tip)
   b.woodPath([base,end],[.008,.0026],4)
   for(let k=0;k<3;k++){
    const from=base.clone().lerp(end,.059+.133*k)
    const to=end.clone().add(v(.093*Math.sin(a+k*2.28),range(-.109,.074),.14*Math.cos(a+k*2.28)))
    pushFrond(from,to,range(.141,.283),leaf[(i+j+k)%5],range(.63,1.427)+.19*u,2,range(-1.563,1.563))
   }
  }
 }
 b.place()
 gardenFringe(q,[-5.197,.161],[-5.173,4.427],.284,.121,373,[0x526028,0x354d1e,0x826d45],ground)
}
