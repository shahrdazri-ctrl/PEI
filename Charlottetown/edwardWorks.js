// Street View source: Edward roadbed behind the barrier (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=PlBbzK7OAWwsXyCVbaf7Rg&heading=129&pitch=-3&fov=30.11
// South of the Kent crossing. The narrow red tracks sweep out around
// the gravel, leaving most of the old surface exposed by the walk.
{
 const p=euston,save=seed
 seed=462272
 const edge=z=>453.07-.012*(z-257.237)
 const verge=z=>466.316-.026*(z-258.637)+.054*Math.sin(.7*z)+.039*Math.sin(3.4*z)
 const fall=(d,w)=>Math.exp(-d*d/(w*w))
 // Colour the actual running surface. The ruts are shallow enough
 // to run a wheel across. Keep the loose shoulder out of the car grid.
 const grey=new T.Color(0xeee8e2),dust=new T.Color(0xffe5cd),earth=new T.Color(0xc37955)
 const tar=new T.Color(0x887f76),shade=new T.Color()
 // Soft-edged dust and wear belong to the running surface. Fade the
 // fine streaks into the wheel tracks before they reach the verge.
 const wear=[[458.13,262.11,.73,2.68],[457.61,284.5,.49,5.29],[463.38,294.13,.31,4.27],
  [459.84,303.61,.61,6.63],[454.68,280.84,.34,4.1],[461.81,334.34,.66,8.52]]
 function bed(begin,end){
  const points=[],fields=[],ix=[],columns=66,rows=Math.ceil((end-begin)*2.56)
  const mid=459,centre=(begin+end)*.5
  for(let j=0;j<=rows;j++){
   const z=begin+(end-begin)*j/rows,a=edge(z),b=verge(z)
   const swing=3.42*fall(z-274,10)-.58*Math.sin(z*.141)
   const drag=softstep(267,284,z)*(.67+.25*Math.sin(z*.289))
   for(let i=0;i<=columns;i++){
    const x=a+(b-a)*i/columns,k=x+swing
    const grooves=fall(k-461.8,.31)+fall(k-463.66,.35)+fall(k-456.34,.23)+fall(k-458.19,.27)
    const grit=.59*fall(k-462.64,1.67)+.28*fall(k-457.3,1.21)
    const loose=softstep(1.07,.02,b-x)*range(.33,.8)
    const spill=fall(x-461.96,2.42)*fall(z-272.91,2.56)+fall(x-454.48,3.52)*fall(z-344,3.16)
    let scuff=0
    for(let [a,b,w,d] of wear){
     const delta=z-b-d*.5
     if(Math.abs(delta)>d)continue
     scuff+=fall(x-a-.024*delta,w*.81)*fall(delta,d*.42)
    }
    const brown=Math.min(.91,(grit+.34*grooves)*drag*range(.44,1.17)+spill*.76+loose*.42+scuff*range(.08,.46))
    const dark=.33*fall(x-455.35,.81)*fall(z-287,2.45)+.36*fall(x-458.3,1.27)*fall(z-264,1.11)
    shade.copy(grey).lerp(dust,.23+.36*grit).lerp(earth,brown)
    shade.lerp(tar,Math.min(.75,dark+loose*.54+.1*grooves)).multiplyScalar(range(.91,1.075))
    const h=.033+softstep(258.637,260,z)*(range(-.002,.004)-.007*grooves+.012*loose)
    points.push(x-mid,h,z-centre)
    fields.push(shade.r,shade.g,shade.b)
    const n=points.length/3-1
    if(i&&j)ix.push(n-columns-2,n-1,n,n-columns-2,n,n-columns-1)
   }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(points,3))
  g.setAttribute('fields',new T.Float32BufferAttribute(fields,3))
  g.setIndex(ix);g.computeVertexNormals()
  part(p,g,mid,0,centre,1,1,1,white,'washed')
 }
 for(let j=0;j<9;j++)bed(258.637+10*j,268.637+10*j)
 walkLot(p,450.15,467.17,256.32,348.63)
 // Crumbled shoulder, exposed course and windrows against the park.
 let lip=.127
 for(let i=0;i<360;i++){
  const z=258.637+i*.25,t=z+.25,x=verge(z),u=verge(t)
  const h=.028,next=range(.072,.187)
  face(p,[[x-.018,h,z],[u-.018,h,t],[u+next,.011,t],[x+lip,.011,z]],pick([0x8f7961,0x977962,0x755d4e]),'mulch')
  lip=next
  for(let j=0;j<4;j++){
   const a=x+range(-.38,.193),b=z+r()*.25,d=range(.015,.064)
   face(p,[[a-d,.046,b],[a,.047,b+d],[a+d,.046,b],[a,.049,b-d*.76]],pick([0x85604b,0x685044,0x574b45,0xb39f84]),'mulch')
  }
 }
 seed=save
}
