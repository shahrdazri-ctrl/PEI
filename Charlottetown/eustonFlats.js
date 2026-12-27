// Street View source: Euston row (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=w8JM5PSRkmvUJwJ4-nTkOw&heading=339&pitch=11&fov=100
// The front railings, meters, roofs and back porches belong to one building.
// x is the distance along Euston. The backs are also visible between the
// leaning pickets and the projecting bay of Upper Hillsborough.
{
 const p=group(0,0,-6.527,0,euston)
 const trim=0xd7d4cb,charcoal=0x282931,top=0x949b9f,bottom=0xe6e4df,navy=0x364050
 const left=27.349,right=45.143,centre=(left+right)*.5,d=10.115,width=right-left
 box(p,centre,.307,-d*.5,width,.637,d,0x665c51,'cement')
 box(p,centre,2.356,-d*.5,width,3.564,d,bottom,'side')
 box(p,centre,5.518,-d*.5,width,2.831,d,top,'side')
 box(p,centre,4.098,.034,width,.18,.133,0x6b625b,'wood')
 for(let x of [left+.027,right-.027]){
  box(p,x,3.682,.044,.119,6.301,.088,0x404346)
  post(p,x-.119,3.523,.137,.043,6.842,charcoal)
  beam(p,[x-.119,.231,.137],[x-.094,.147,.588],.049,charcoal)
 }
 box(p,centre,6.961,-5.084,width+.374,.209,d+.696,0x47403a)
 box(p,centre,7.211,-5.181,width+.472,.13,d+.813,0x595451,'tin').rotation.x=-.018
 for(let z of [.257,-d-.397])box(p,centre,z>0?7.074:6.889,z,width+.495,.318,.174,trim)
 for(let x of [left-.18,right+.18])box(p,x,6.989,-5.076,.105,.324,d+.89,0xb7b0a6).rotation.x=-.018
 for(let j=0;j<44;j++){
  const x=left+.013+j*.409
  box(p,x,6.861,.075,.089,.153,.429,0x735744,'wood')
  if(j%4===0)box(p,x,7.066,.351,.017,.319,.018,0xb3a494)
 }
 const sash=(x,y)=>{
  pane(p,x,y,.033,.828,1.57,1,charcoal)
  box(p,x,y+.442,.156,.764,.662,.023,0x444b52,'glass')
  box(p,x,y+.023,.18,.841,.062,.051,charcoal)
  box(p,x,y-.874,.139,1.008,.055,.138,0x1d2026)
  box(p,x,y+.846,.085,.985,.076,.162,0x363338)
 }
 for(let x of [29.173,32.233,35.261,37.983,40.115,43.075])sash(x,5.715)
 for(let x of [29.173,35.261,43.075])sash(x,2.828)
 for(let [x,id,signDir] of [[32.233,'217',-1],[37.983,'',-1],[40.115,'221',1]]){
  const q=group(x,1.038,.067,0,p)
  box(q,0,1.139,0,.988,2.301,.169,charcoal)
  box(q,0,1.104,.093,.876,2.151,.083,navy)
  box(q,0,1.498,.14,.692,1.018,.048,0x262e34,'glass')
  for(let s of [-1,0,1])box(q,0,1.497+s*.36,.188,.644,.023,.021,0xa3a39a)
  for(let s of [-1,1]){
   box(q,s*.116,1.501,.182,.018,1.026,.023,0xabaab1)
   box(q,s*.205,.461,.147,.291,.713,.044,0x2d3846)
   box(q,s*.205,.456,.166,.223,.666,.035,0x3c4652)
  }
  box(q,0,.035,.146,.982,.059,.194,0xad9f8c)
  post(q,-signDir*.373,.995,.233,.032,.079,0xb69567)
  lightFixture(q,signDir*.733,2.17,.113)
  if(id)decal(q,signDir*.714,1.731,.117,.461,.233,id,'#d6d3cc','#252425')
 }
 // One narrow stoop at the first door, then a full-width twin landing.
 for(let [cx,w] of [[32.233,1.713],[39.046,3.605]]){
  const q=group(cx,0,.023,0,p)
  box(q,0,.509,.29,w,1.047,.603,0xb1967e,'cement')
  for(let j=0;j<4;j++){
   let y=.893-.206*j,z=.692+.296*j
   box(q,0,y*.5,z,w,y,.306,0xb6997d,'cement')
   box(q,0,y-.016,z+.015,w+.044,.041,.344,0xd1baa2,'cement')
  }
  for(let s of w<2?[-1]:[-1,1]){
   const x=s*(w*.5-.067)
   for(let u of [0,.561,1.631]){
    let y=u<1?.963:.158
    post(q,x,y+.407,u,.026,.946,0x504f4c)
   }
   for(let y of [1.239,1.857]){
    beam(q,[x,y,0],[x,y,.568],.023,iron)
    beam(q,[x,y,.568],[x,y-.83,1.677],.024,iron)
   }
   for(let j=0;j<9;j++)post(q,x,1.547-Math.max(0,j-3)*.137,.118+j*.179,.012,.667,iron)
  }
  borderPath(p,cx,1.86,cx,2.143,w,0xc6ae98,.053)
 }
 for(let x of [27.812,28.138])powerMeter(p,x,1.87,2.167)
 post(p,27.843,4.276,.186,.05,5.09,0xc3c1bb)
 box(p,28.342,1.694,.11,.288,.582,.204,0xa8a8a3)
 for(let [x,a] of [[29.932,-1.075],[42.697,.237]]){
  const q=group(x,0,.971,a,p)
  box(q,0,.827,0,.062,1.631,.062,trim)
  box(q,.325,1.438,0,.844,.049,.063,bottom)
  for(let ang of [0,pi]){
   const k=group(.372,0,0,ang,q)
   box(k,0,1.163,.026,.588,.429,.031,0x435b8a)
   box(k,0,1.016,.056,.577,.096,.031,trim)
   box(k,-.157,1.29,.047,.208,.037,.026,0xe7ebde)
  }
 }
 // Short space between 211 and the meters.
 apronLot(p,23.509,27.416,-11.331,2.287,0x927e6c,'lot')
 apronLot(p,27.326,45.151,-.123,1.967,0x8f7056,'lot',.0235)
 for(let j=0;j<81;j++){
  let x=range(27.351,45.132)
  if(Math.abs(x-32.244)<.963||Math.abs(x-39.06)<1.913)continue
  let z=range(.246,1.981)
  if(j%3===0)plant(p,x,z,.124,.185,0x5d6b2c)
  else box(p,x,.057,z,range(.069,.145),.067,.117,pick([0xab9a82,0x97856c,0x6b5c47])).rotation.y=r()*pi
 }
 gardenFringe(p,[27.396,1.885],[31.147,1.897],.151,.138,162,[0x7b833c,0x667130,0xb59047])
 gardenFringe(p,[41.129,1.891],[45.531,1.921],.16,.127,192,[0x647537,0x999433,0xa48642])
 // Back stair sheds have stepped eaves and just one small gable.
 const yard=group(0,0,-d,pi,p)
 for(let [l,r,depth,c] of [[37.726,45.147,2.187,0x888e90],[32.35,37.745,1.921,0x7c8086],[27.346,32.418,1.088,0x868688]]){
  const q=group(-(l+r)*.5,0,depth,0,yard),w=r-l
  walls(q,w,depth+.267,3.133,c,.213)
  const south=depth+.46
  box(q,0,3.531,-depth*.455,w+.156,.163,south+.07,0x35363c,'roof').rotation.x=.319
  box(q,0,3.161,.245,w+.216,.136,.143,0x544b49)
  for(let s of [-1,1])face(q,[[s*w*.5,3.125,0],[s*w*.5,3.136,-depth],[s*w*.5,3.831,-depth]],c,'side')
 }
 for(let [x,z] of [[42.077,2.187],[36.067,1.921]]){
  box(yard,-x,1.357,z+.051,.955,2.189,.083,0xe2e2db)
  post(yard,-x+.363,1.231,z+.183,.039,.067,iron)
  steps(yard,-x,z+.113,.261,1.015,2,.253,null)
  container(yard,-x+1.986,z+.442,0x262527)
 }
 for(let [x,z] of [[43.897,2.187],[40.331,2.187],[34.72,1.921]])pane(yard,-x,2.125,z+.025,.699,1.033,1,charcoal)
 for(let x of [42.991,40.559,32.783])pane(yard,-x,4.768,.068,.832,1.208,1,charcoal)
 const att=group(-32.949,0,.685,0,yard)
 box(att,0,4.333,-.463,3.357,2.207,1.021,0x898a89,'side')
 gable(att,3.357,1.587,5.341,.674,0x858687,0x5c5b59)
 pane(att,.102,4.629,.139,.828,1.197,1,charcoal)
 shade(p,centre,-5.447,23.174,17.504)
 shade(yard,-36.26,2.238,22.214,4.276)
}
