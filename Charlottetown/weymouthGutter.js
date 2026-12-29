// Street View source: No parking roundel and yellow corner on Weymouth (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=ZcG9Mq4i52_CFyQqvYmvNw&heading=18.7&pitch=-17.47&fov=36.01
// Faded paint and the narrow strip of fallen leaves against the
// curb by the mailboxes. The white ring sits north of the yellow
// corner. Both marks are on the drivable surface.
{
 const save=seed,p=euston
 seed=270682
 const q=group(160.487,0,270.682,-pi*.5,p)
 const paint=()=>pick([0xb0aba2,0x97928c,0xb0aca3,0x99958b])
 // Curved strokes need the same UV channel as rectangular paint.
 function mark(owner,points,c){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(points.flat(),3))
  g.setAttribute('uv',new T.Float32BufferAttribute([0,0,0,1,1,1,1,0],2))
  g.setIndex([0,1,2,0,2,3])
  g.computeVertexNormals()
  part(owner,g,0,0,0,1,1,1,c,'mark')
 }
 const rim=(i,r,y=.044)=>[r*Math.cos(i*tau/48),y,r*Math.sin(i*tau/48)]
 for(let i=0;i<48;i++){
  if(i===7||i===35)continue
  const r=range(.512,.523),a=range(.412,.419)
  mark(q,[rim(i,a),rim(i,r),rim(i+.998,r),rim(i+.998,a)],paint())
 }
 const stripe=(p,x,z,u,t,w,color,h,n)=>{
  const length=Math.hypot(u-x,t-z),a=w*(t-z)*.5/length,b=w*(x-u)*.5/length
  const point=(i,s)=>[x+(u-x)*i/n+s*a,h,z+(t-z)*i/n+s*b]
  for(let j=0;j<n;j++){
   mark(p,[point(j,-1),point(j,1),point(j+.998,1),point(j+.998,-1)],color())
  }
 }
 stripe(q,-.197,-.288,-.197,.314,.086,paint,.045,6)
 stripe(q,-.236,-.243,.06,-.243,.09,paint,.046,4)
 stripe(q,-.227,.031,.046,.031,.083,paint,.046,4)
 for(let i=0;i<10;i++){
  const bow=(k,r)=>[.041+r*Math.sin(k*pi/10),.047,-.103-r*Math.cos(k*pi/10)]
  mark(q,[bow(i,.099),bow(i,.178),bow(i+1,.178),bow(i+1,.099)],paint())
 }
 stripe(q,-.382,-.353,.368,.365,.103,paint,.048,9)
 const gold=()=>pick([0xa59366,0xa59169,0xaa9b81,0xa19879])
 stripe(p,161.049,273.534,159.653,273.565,.128,gold,.043,14)
 stripe(p,159.652,273.624,159.643,273.18,.114,gold,.044,6)
 for(let i=0;i<193;i++){
  const x=range(159.654,161.01),z=273.566-(x-159.65)*.022+range(-.069,.068)
  patch(p,x,z,range(.018,.061),range(.008,.023),pick([0x90857a,0x928476,0x9d9083]),'plain',.045).rotateZ(r()*pi)
 }
 const edge=z=>z<=272.34?161.165+(272.34-z)*.01926:161.165-(z-272.34)*.01865
 // Weed tufts at joints, the grass at the broad crack and the spall
 // immediately above the no-parking stencil.
 for(const [z,w] of [[262.423,.086],[265.455,.051],[274.591,.089]]){
  const x=edge(z)
  for(let j=0;j<62;j++){
   const u=x+range(.018,1.402),t=z+range(-w,w),h=range(.122,.173)
   face(p,[[u,.113,t],[u+.038,.119,t+.014],[u+range(-.03,.064),h,t+range(-.04,.04)]],pick([0x7a7133,0x5c672e,0x536022,0x3e4a18]))
  }
 }
 const x=edge(271.586)-.013
 face(p,[[x,.12,271.018],[x+.176,.121,271.183],[x+.087,.12,271.513],[x,.119,271.598]],0x988c81,'cement')
 for(let j=0;j<29;j++){
  const z=range(271.057,271.583)
  patch(p,edge(z)+range(.004,.094),z,.018,.049,pick([0x867b6e,0xb4aba2,0xc9bcb0]),'plain',.121).rotateZ(r()*pi)
 }
 // Broken windrows, with the deepest pocket across from the poster.
 const soil=[0x765032,0x544234,0x846040,0x523b2c,0x493325,0x714c32]
 for(let i=0;i<154;i++){
  const z=259.63+i*.124,x=edge(z)
  const w=.167+.081*Math.sin(z*1.83)+.038*Math.cos(z*3.6)+.113*Math.exp(-(((z-270.5)/2.59)**2))
  if(w<.052)continue
  const h=z<272.34?.04:.037
  const k=range(.066,.19)
  patch(p,x-.021-w*.38,z,w*.83,k+.104,pick(soil),'plain',h).rotateZ(range(-.32,.31))
  for(let j=0;j<8+23*w;j++){
   const u=x-.021-range(0,w)*(r()<.091?4.46:1.39),t=z+range(-.12,.11)
   const a=range(.018,.064),b=a*range(.37,.86),dir=r()*tau,c=Math.cos(dir),s=Math.sin(dir)
   const pt=(i,l,dy)=>[u+a*i*c-b*l*s,h+dy,t+a*i*s+b*l*c]
   const color=pick([0x90622f,0x655132,0xb38347,0x775232,0x643921,0x81512a,0x452e1d,0x966032])
   face(p,[pt(-1,0,.006),pt(-.24,-1,.01),pt(.95,0,.004),pt(.01,0,.02)],color)
   face(p,[pt(-1,0,.006),pt(.01,0,.02),pt(.95,0,.004),pt(.2,1,.012)],color)
  }
 }
 seed=save
}
