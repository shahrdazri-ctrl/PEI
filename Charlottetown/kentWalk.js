// Street View source: Holland College pedestrian mall (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=lhKy8q9p0mlKd9aFH4RgQQ&heading=94&pitch=5&fov=74.91
{
 const p=euston,save=seed
 seed=308954
 for(let j=0;j<21;j++)for(let i=0;i<5;i++)patch(p,304.85+i*1.48,263.84+j*1.52,1.469,1.507,0xd1c3ae,'cement',.089)
 // Carry the walk up to the plinths and along the base of the
 // brick wall. Keep the patch of grass by the service cabinet.
 for(let j=0;j<6;j++)for(let i=0;i<2;i++)patch(p,312.179+i*1.532,271.439+j*1.527,1.518,1.516,0xbba995,'cement',.082)
 for(let j=0;j<10;j++)for(let i=0;i<22;i++){
  const x=312.184+i*1.408,z=283.762+j*1.51+.029*(x-312.184)
  if(j>1&&j<8&&i<6)continue
  patch(p,x,z,1.402,1.504,j<8?0xbba995:0xc8b8a4,'cement',.091)
 }
 for(let j=0;j<2;j++)for(let i=0;i<3;i++)patch(p,312.179+i*1.532,280.602+j*1.528,1.518,1.516,0xbba995,'cement',.082)
 for(let j=0;j<3;j++)for(let i=0;i<5;i++)patch(p,304.85+i*1.48,295.76+j*1.52,1.469,1.507,0xd1c3ae,'cement',.094)
 walkLot(p,304.1,342.773,282.871,299.721)
 walkLot(p,290.871,306.372,278.938,281.719)
 onSite(p,314.067,261.107,(u,s)=>tree(u,s,7.42,2.399,0x566328,23,.79))
 // The rail follows the slope, turns along the narrow landing and
 // then bends back across it to the top of the blockwork.
 const stair=group(315.519,0,266.858,1.177,p)
 const grey=0x94928c
 for(let i=0;i<10;i++){
  const x=.595+i*.461,h=.231+i*.139
  box(stair,x,h/2,.657,.465,h,1.526,0xd6c6ac,'cement')
  box(stair,x-.211,h-.032,.657,.067,.064,1.545,0xc4b499,'cement')
 }
 box(stair,5.793,.741,.657,1.657,1.482,1.526,0xcaba9e,'cement')
 for(let x of [.594,2.814,4.989,6.521]){
  const y=.205+Math.min(x,4.989)*.258
  beam(stair,[x,y-.16,0],[x,y+.909,0],.022,grey)
  post(stair,x,y-.008,0,.047,.064,iron)
 }
 for(let h of [.503,.903]){
  const at=(x,z=0)=>[x,.205+Math.min(x,4.989)*.258+h,z]
  beam(stair,at(0),at(4.989),.024,grey)
  beam(stair,at(4.989),at(6.521),.024,grey)
  beam(stair,at(6.521),at(6.521,1.197),.024,grey)
 }
 beam(stair,[0,.708,0],[0,1.108,0],.024,grey)
 post(stair,6.521,1.923,1.197,.025,.954,grey)
 // Four intermediate rows of deep stone seating. Narrow caps
 // project beyond the warmer split faces below. The last two
 // sections on the building side form a separate flight of steps.
 function slab(a,b,j,n,step){
  const y=(r,k)=>.096+(r[2]-.096)*(1-k/n)
  const pt=(r,t,h)=>[r[0]+(r[3]-r[0])*t,h,r[1]+(r[4]-r[1])*t]
  const f=j/n,g=(j+1)/n
  const top=r=>y(r,j),toe=r=>y(r,Math.min(j+1,n))-.054
  const cap=r=>top(r)-(step?.059:.113)
  const lip=step?.005:.008
  const tone=step?0xd3c3ab:pick([0xbda78c,0xc3af92,0xbfa986,0xc8b392])
  const stone=step?0xb8a791:pick([0x987659,0x936f59,0x977d62,0x826851])
  function panel(t,h,u,v,c){
   face(p,[pt(a,t,h(a)),pt(a,u,v(a)),pt(b,u,v(b)),pt(b,t,h(b))],c,'cement')
  }
  panel(f,top,g+lip,top,tone)
  panel(g+lip,top,g+lip,cap,tone)
  panel(g+lip,cap,g,cap,0x8b715e)
  panel(g,cap,g,toe,stone)
  for(let r of [a,b]){
   face(p,[pt(r,f,top(r)),pt(r,g+lip,top(r)),pt(r,g+lip,cap(r)),pt(r,f,cap(r))],0xb59e7f,'cement')
   face(p,[pt(r,f,cap(r)),pt(r,g,cap(r)),pt(r,g,toe(r)),pt(r,f,toe(r))],stone,'cement')
  }
  if(!j)panel(0,top,0,()=>.114,stone)
 }
 for(let i=1;i<scienceTiers.length;i++){
  const n=i>17?14:5
  for(let j=0;j<n;j++)slab(scienceTiers[i-1],scienceTiers[i],j,n,n===14)
 }
 const rail=[[334.491,2.255,275.6],[332.546,2.206,274.739],[330.414,2.212,273.813],
  [328.647,1.607,275.233],[326.884,.854,276.653],[325.468,.233,277.789],[325.105,.233,278.087]]
 for(let i=0;i<rail.length;i++){
  const [x,y,z]=rail[i]
  const end=i===rail.length-1
  if(i)for(let h of [.487,.894]){
   const [u,v,w]=rail[i-1]
   beam(p,[u,v+h,w],[x,y+h,z],.024,grey)
  }
  beam(p,[x,y+(end?.487:-.173),z],[x,y+.894,z],.024,grey)
  if(!end){
   post(p,x,y,z,.046,.043,iron)
   recordParcel(p,x,z,.05,.05,false,2)
  }
 }
 // Fan the paving out to the pedestrian mall below the seats.
 // Continue the strip around to the four wheel stands.
 const feet=[[314.31,266.812],[315.58,266.812],...scienceTiers.map(r=>r.slice(3))]
 for(let i=1;i<feet.length;i++){
  const [x,z]=feet[i-1],[u,v]=feet[i]
  for(let k=0;k<9;k++){
   const at=(a,b,t)=>[a,.083,b-.091+(283.31-b)*t]
   face(p,[at(x,z,k/9),at(x,z,(k+.993)/9),at(u,v,(k+.993)/9),at(u,v,k/9)],i%3===1?0xcfc0aa:0xcebea8,'cement')
  }
 }
 seed=save
}
