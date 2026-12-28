// Street View source: Sidewalk at 186 Cumberland (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=299oVzkirMx9Kfg01iQTIg&heading=55.5&pitch=-9&fov=93.79
// The inner edge of the concrete flares out past the last tree root.
// Exposed slivers of the previous walk remain around the wood pole.
const widthAt=z=>1.219+.033*softstep(101,106,z)+.454*softstep(113.494,116.426,z)
const backEdge=z=>cut(z)+widthAt(z)
const topLevel=z=>rise(z)+.086-.026*softstep(98.42,95.13,z)-.039*softstep(114.49,116.42,z)
const grassLevel=(x,z)=>{
 const walk=backEdge(z),root=.117*softstep(110,107,z)*softstep(103,105.41,z)
 const bed=.218+.083*softstep(116.34,112.114,z)+.132*softstep(112,100,z)
 const slab=softstep(100,98.724,z)*softstep(95.417,96.871,z)
 const high=bed+root-.076*slab
 return topLevel(z)+.021+softstep(walk,walk+.312,x)*(high-topLevel(z)-.021)
   +softstep(walk+.225,319.836,x)*(.187+.087*softstep(111,107,z))
}
{
 const save=seed
 seed=186961
 const breaks=[93.343,94.672,95.928,97.092,98.353,99.67,101.017,102.398,103.742,105.057,106.421,107.8,109.136,110.468,111.795,113.138,114.425,115.637,116.425]
 const panel=(a,b,c,d,tone)=>{
  const pts=[a,b,c,d]
  face(p,pts,tone,'cement')
  for(let i=0;i<4;i++){
   const [x,y,z]=pts[i],[u,w,t]=pts[(i+1)%4]
   face(p,[[x,y,z],[u,w,t],[u,.005,t],[x,.005,z]],0xb5a898,'cement')
  }
 }
 const edge=z=>[cut(z),topLevel(z),z]
 const back=z=>[backEdge(z),topLevel(z)+.023,z]
 for(let i=1;i<breaks.length;i++){
  const a=breaks[i-1],b=breaks[i]-.011
  panel(edge(a),edge(b),back(b),back(a),pick([0xe5e1da,0xdfddd6,0xe2dcd5,0xe3ded7]))
  for(let t of [.023,.036]){
   const line=[edge(b-t-.006),edge(b-t),back(b-t),back(b-t-.006)]
   face(p,line.map(([x,y,z])=>[x,y+.0023,z]),0xafa99f,'cement')
  }
  if(i%6===1){
   const mid=z=>axis(p,cut(z)+widthAt(z)*.5,z)
   walkStrips.push([mid(a),mid(breaks[Math.min(i+5,breaks.length-1)]),1.221])
  }
 }
 panel([315.219,.064,116.433],[315.197,.051,117.512],[317.305,.085,117.641],[316.935,.104,116.431],0xd6cebc)
 panel([316.947,.093,116.421],[317.319,.081,117.626],[318.835,.087,117.67],[318.812,.11,116.439],0xb8a18a)
 // The inside bank is clay with leaf litter at the roots. Grass
 // runs up to the first house but gets thin in front of both steps.
 const lawn=xz=>[xz[0],grassLevel(...xz),xz[1]]
 const far=z=>319.3+1.01*softstep(103.854,105.09,z)
 const strip=[0,.046,.115,.18,.254,.34,.457,.6,.77,.96,1.21,1.49,1.79,2.117,2.49,2.931,3.371,3.775,4.221,4.669,5.2]
 let last,prior
 for(let j=0;j<=144;j++){
  const z=93.343+(116.432-93.343)*j/144
  const x=backEdge(z),underRoot=softstep(108,106.628,z)*softstep(104.399,105.944,z)
  const grass=.147+range(-.052,.079)+.084*underRoot
  const gravel=softstep(95.972,96.691,z)*softstep(99.739,98.895,z)
  const edge=grass+gravel*1.332
  const row=strip.map(t=>lawn([Math.min(x+t,far(z)),z]))
  if(last)for(let i=1;i<row.length;i++){
   if(row[i-1][0]===row[i][0])continue
   const bare=strip[i-1]<edge||underRoot>.685&&strip[i]<.995
   const turf=0x879859
   const clay=gravel>.7?0xb8afa2:0xa28361
   face(p,[last[i-1],row[i-1],row[i],last[i]],bare?clay:turf,bare?'road':'grass')
  }
  last=row
  const u=cut(z)
  const lo=[u-.382+.084*Math.sin(j*.79),rise(z)+.003,z]
  const hi=[u+.016,rise(z)+.012,z]
  if(prior)face(p,[prior[0],lo,hi,prior[1]],0xd5cdc1,'cement')
  prior=[lo,hi]
 }
 // Light scattered rock, crushed asphalt and orange leaves form two
 // seams. Keep all the little stones in one vertex-coloured mesh.
 const pos=[],tints=[],idx=[],tint=new T.Color()
 const stone=(x,y,z,w,d,col)=>{
  const p0=pos.length/3,dy=range(.003,.021)
  const a=range(0,pi),c=Math.cos(a),s=Math.sin(a)
  tint.set(col)
  for(let [dx,h,dz] of [[-w,.001,0],[0,.001,-d],[w,0,0],[0,0,d],[w*.12,dy,-d*.26]]){
   pos.push(x+c*dx-s*dz,y+h,z+c*dz+s*dx)
   const b=range(.342,.886)
   tints.push(tint.r*b,tint.g*b,tint.b*b)
  }
  for(let i=0;i<4;i++)idx.push(p0+(i+1)%4,p0+i,p0+4)
 }
 const chalk=[0xe8e1d5,0xd0cac1,0xc1b7ac,0xb5a897,0xb7afa8,0x8c817a]
 const earth=[0x8d6f48,0x6b4f36,0xc38446,0xc17933,0x984b24,0x99663f]
 for(let i=0;i<4466;i++){
  const z=range(93.363,116.409),inside=r()<.407
  const x=inside?backEdge(z)+r()**1.06*range(.208,.55):cut(z)-r()**1.393*range(.245,.758)
  const y=inside?grassLevel(x,z):rise(z)+.014
  stone(x,y,z,range(.006,.032),range(.005,.031),pick(r()<(inside?.699:.289)?earth:chalk))
 }
 // Extend the pale gravel below the rail and toward the old walk.
 face(p,[[314.436,.0355,116.974],[314.527,.0355,117.749],[315.081,.0355,118.212],
  [316.414,.0355,117.881],[317.441,.0355,118.392],[318.872,.0355,118.432],
  [318.902,.0355,117.421],[316.877,.0355,116.865]],0xb2a091,'lot')
 face(p,[[314.824,.037,116.86],[314.968,.037,117.934],[315.459,.037,118.081],[316.276,.037,117.952],[316.759,.037,117.552],[316.146,.037,116.751]],0xc5bdaf,'cement')
 for(let i=0;i<584;i++){
  const x=range(314.706,318.799),z=range(117.526,117.93)+.212*softstep(315.356,317.5,x)
  if(Math.hypot(315.803-x,118.233-z)<.389||Math.abs(315.957-x)<.123&&z>117.82)continue
  stone(x,.0381,z,range(.007,.038),range(.009,.029),pick(x<316.486&&r()>.248?chalk:earth))
 }
 const rock=new T.BufferGeometry()
 rock.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 rock.setAttribute('fields',new T.Float32BufferAttribute(tints,3))
 rock.setIndex(idx);rock.computeVertexNormals()
 part(p,rock,0,0,0,1,1,1,0xffffff,'tuft')
 for(let [a,b] of [[93.36,95.77],[99.66,102.42],[105.7,106.19],[106.48,109.98],[110.2,112.76],[112.76,115.404]]){
  gardenFringe(p,[backEdge(a)+.271,a],[backEdge(b)+.272,b],.142,.063,Math.ceil((b-a)*97),[0x758238,0x606c2d,0x896d36,0xa39c50],grassLevel)
 }
 // Dark step approaches interrupt the turf behind the two barriers.
 for(let [x,z,u,t] of [[316.936,103.084,317.98,104.834],[316.82,96.962,318.11,98.474]]){
  face(p,[[x,z],[x,t],[u,t],[u,z]].map(([a,b])=>[a,grassLevel(a,b)+.014,b]),0x9d8e7d,'cement')
 }
 seed=save
}
