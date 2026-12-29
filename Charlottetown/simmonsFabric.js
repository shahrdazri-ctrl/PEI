// Street View source: Blue fabric below the tilted ring (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=0-8xuxVgYjHyT2gmc0vwCw&heading=283.58&pitch=-0.47&fov=25.5
// From the path the high edge of the hoop almost coincides with
// the top of the posts. Look through the A frame from Grafton
// for the other side of the hoop and the small triangular bridle.
{
 const q=group(244.5,1.2,347.663,0,euston)
 const turns=2*pi,ink=0x17203e,cord=0x6e654f
 function rim(a){
  const x=.382*Math.cos(a),z=.382*Math.sin(a)
  return [x,2.432-.265*x+.086*z,z]
 }
 const hub=[-.098,2.557,-.168]
 for(let i=0;i<48;i++){
  const a=turns*i/48,b=turns*(i+1)/48
  beam(q,rim(a),rim(b),.012,i%5===1?0xbdb9ab:0x343841)
  if(i%16===0)beam(q,rim(a),hub,.0028,cord)
 }
 const tip=[-.083,2.755,-.173]
 beam(q,hub,tip,.0036,cord)
 // The line passes under leaves here. The height of the branch
 // tying it off above this last visible point is an estimate.
 beam(q,tip,[-.083,2.936,-.155],.0036,cord)
 // A loose pleat just below each loop, straightening below the
 // patterned strip. The hem folds in towards the inside of the yard.
 function cloth(a,v,offset=0){
  const r=softstep(.29,1.31,v),t=softstep(.014,.72,v)
  const ripple=.015*Math.sin(a*12+.54*v)+.007*Math.cos(a*7+v*3)
  // In the near view along the boards, one fold turns back under
  // itself. Keep the bottom inside the fence where the view is lost.
  const crease=v-.651-.157*Math.cos(a*2-4)-.049*Math.sin(5*a)
  const roll=Math.max(0,Math.cos(a-2.086))
  const fold=roll*softstep(.532,.627,v)*(.104*Math.exp(-86*crease*crease)-.054*Math.exp(-108*(crease-.142)**2))
  const radius=.361+ripple+.011*t-.046*r+offset+fold
  const h=rim(a)[1]-.066-v+.041*t*Math.cos(2*a)
  const x=Math.cos(a)*radius+.046*t+.053*r
  return [x+softstep(.376,.686,v)*Math.max(0,-.301-x),h-.117*softstep(.586,1.336,v)*Math.sin(a*3+.475),
   Math.sin(a)*radius-.051*t-.037*r]
 }
 // Keep the cut through each fold, border and printed circle on
 // the same curved surface. All colours are original geometry.
 function panel(color,u,v,sample){
  const xyz=[],ix=[]
  for(let j=0;j<=v;j++)for(let i=0;i<=u;i++){
   xyz.push(...sample(i/u,j/v))
   if(i&&j){
    const a=(u+1)*j+i
    ix.push(a-u-2,a-u-1,a,a-u-2,a,a-1)
   }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
  g.setIndex(ix);g.computeVertexNormals()
  part(q,g,0,0,0,1,1,1,color)
 }
 panel(0x1d2b50,96,36,(a,t)=>cloth(a*turns,t*1.387))
 for(let j=0;j<12;j++){
  const a=turns*j/12
  panel(ink,4,3,(u,t)=>{
   const b=a+(u-.5)*.14,x=rim(b),y=cloth(b,.019,.002)
   return x.map((v,i)=>v+(y[i]-v)*t)
  })
 }
 for(const d of [.003,1.353])
  panel(ink,96,1,(a,t)=>cloth(a*turns,d+t*.022,.003))
 // The three staggered rows show a pale centre, petals and a narrow
 // edge. The last row on the far side is partly in a deep fold.
 // Coordinates on the fabric. Follow the six measured centres,
 // letting the pattern narrow where a pleat rolls under the others.
 const centres=[
  [[2.869,.147],[1.919,.093]],[[2.464,.316],[1.73,.269]],[[2.143,.424],[1.592,.442]]
 ]
 for(let j=0;j<3;j++)for(let i=0;i<8;i++){
  const angle=2.864-i*turns/8-j*.337
  const [a,depth]=centres[j][i]??[angle,.122+j*.173+.023*Math.cos(angle+1)]
  const size=j===2?.837:.985
  if(j===2&&i===6)continue
  const ring=(tint,inside,outside)=>{
   panel(tint,24,2,(u,v)=>{
    const angle=-turns*u
    const d=inside+(outside-inside)*v
    const r=d*size*(1+.043*Math.cos(8*angle))
    return cloth(a+Math.cos(angle)*r/.36,depth+Math.sin(angle)*r,.004)
   })
  }
  ring(0x50658b,.071,.086)
  ring(0x394f76,.028,.071)
  ring(0x596f96,.001,.028)
  for(let k=0;k<8;k++){
   const t=turns*k/8
   panel(0x4c5e81,3,2,(u,v)=>{
    const b=t-(u-.5)*.42,d=(.036+v*.024)*size
    return cloth(a+Math.cos(b)*d/.36,depth+Math.sin(b)*d,.007)
   })
  }
 }
}
