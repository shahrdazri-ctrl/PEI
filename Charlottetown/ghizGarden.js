// Street View source: Twin flower baskets at the park (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=upSRkVHepN3QX3PBKuTr1Q&heading=128&pitch=-3&fov=30.92
// Hanging petunias and the two borders that turn in to meet the arch.
// Keep blossoms together in a single coloured mesh per clump.
{
 const p=euston,old=seed,dark=0x292830
 seed=481617
 function clump(q,x,y,z,w,h,col,count,fall=0){
  const vs=[],cs=[],ix=[]
  function point(x,y,z,c,k){
   vs.push(x,y,z)
   cs.push(c.r*k,c.g*k,c.b*k)
  }
  for(let j=0;j<count;j++){
   const t=j*2.39996,a=Math.cos(t),b=Math.sin(t),u=range(-.553,1),d=Math.sqrt(1-u*u)
   const rad=w*range(.897,1.071)*d
   const X=x+rad*a,Y=y+h*u-fall*d*d*Math.pow(.5+.5*Math.sin(t*5),3),Z=z+rad*b
   const size=range(.025,.045),out=vs.length/3
   const c=new T.Color(pick(col)).multiplyScalar(range(.716,1.25))
   point(X,Y,Z,c,.193)
   for(let i=0;i<10;i++){
    const r=(i%2?1:.767)*size,du=Math.sin(i*pi/5)*r,dv=Math.cos(i*pi/5)*r
    point(X+dv*b+(size*.45*d-du*u)*a,Y+du*d+size*.45*u,Z-dv*a+(size*.45*d-du*u)*b,c,1+.22*u)
    ix.push(out,out+i+1,out+(i+1)%10+1)
   }
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(vs,3))
  geo.setAttribute('fields',new T.Float32BufferAttribute(cs,3))
  geo.setIndex(ix);geo.computeVertexNormals()
  part(q,geo,0,0,0,1,1,1,0xffffff,'tuft')
 }
 for(let [x,z,h] of [[471.96,265.06,3.022],[478.591,258.794,2.897]]){
  const q=group(x,0,z,.768,p)
  post(q,0,h/2,0,.041,h,dark)
  post(q,0,.095,0,.083,.19,dark)
  for(let y of [.195,h-.83,h-.416,h-.202])post(q,0,y,0,.055,.05,0x38353a)
  part(q,new T.ConeGeometry(.056,.142,5),0,h-.019,0,1,1,1,dark)
  box(q,0,h-.391,0,1.112,.04,.039,dark)
  for(let s of [-1,1]){
   const l=s*.493
   post(q,l,h-.401,0,.024,.346,dark)
   const brace=t=>[l*(1-Math.cos(t)),h-.871+.455*Math.sin(t),0]
   for(let j=0;j<9;j++)beam(q,brace(j*pi/18),brace((j+1)*pi/18),.013,dark)
   part(q,new T.TorusGeometry(.077,.011,5,14),s*.168,h-.512,0,1,1,1,dark)
   part(q,new T.CylinderGeometry(.255,.109,.168,12),l,h-1.214,0,1,1,1,0x363534)
   for(let j=0;j<3;j++)
    beam(q,[l,h-.56,0],[l+.246*Math.cos(j*tau/3),h-1.141,.246*Math.sin(j*tau/3)],.005,0x797873)
   clippedShrub(q,l,h-1.24,0,.831,.359,.734,0x4f682c,.963)
   clump(q,l,h-1.064,0,.471,.221,[0xea81c0,0xc24fa1,0xf692c4,0xce61bc,0xb6539e],498,s===1?.217:.107)
  }
  recordParcel(q,0,0,.099,.099,false,2)
 }
 const red=[0xc74152,0xeb6d5f,0x952846],gold=[0xd77636,0xffb637,0xda6a24]
 const purple=[0xc8a2ee,0xa870ce,0xb580d9],pale=[0xfef6de,0xf6e5bf,0xe9e6db]
 function flowers(x,z,col,r=.267){
  plant(p,x,z,r,.283,0x546633)
  clump(p,x,.249,z,r,.167,col,101)
 }
 for(let [x,z,c] of [[476.854,266.16,purple],[476.526,266.313,gold],[476.211,266.523,red],
  [475.798,266.286,pale],[480.074,263.52,purple],[480.279,263.135,gold],[480.56,262.941,red],
  [480.736,262.55,pale],[481.49,260.408,pale],[481.927,261.443,gold]])flowers(x,z,c)
 for(let [x,z,a,w,d] of [[482.354,260.84,-1.99,3.614,1.063],[480.534,263.438,-.861,1.183,.733],[475.207,266.992,.23,3.597,.932]]){
  const q=group(x,0,z,a,p)
  for(let i=0;i<40;i++){
   const at=t=>[Math.cos(t)*w,.023,Math.sin(t)*d]
   face(q,[[0,.022,0],at(i*pi/20),at((i+1)*pi/20)],0x584437,'mulch')
  }
  gardenFringe(q,[-w*.71,0],[w*.71,0],.34,.464,214,[0x5c6036,0x643c39,0x803d32,0x738239])
 }
 for(let [x,z] of [[481.671,261.12],[481.436,261.89],[480.96,262.32],[475.323,266.51],[474.421,266.72],[473.926,266.619]]){
  gardenFringe(p,[x-.106,z],[x+.106,z],.102,.316,244,[0x71817a,0x5a7268,0x809088])
 }
 for(let [x,z,r,h,c] of [[482.031,259.552,.561,.59,0x743d43],[482.75,258.868,.484,.493,0x52612c],
  [482.873,261.745,.79,.681,0x5f3b35],[482.273,262.493,.678,.696,0x814232],[481.689,263.049,.619,.52,0x707836],
  [474.945,267.071,.524,.46,0x607139],[476.865,266.676,.692,.548,0x775936]])plant(p,x,z,r,h,c)
 for(let i=0;i<9;i++){
  const x=469.251+i*.483,z=267.927+i*.448
  plant(p,x,z,1.148,1.18,0x455939)
  for(let j=0;j<16;j++){
   const t=r()*tau,d=range(.327,1)
   clump(p,x+Math.cos(t)*d,1.145-.399*d*d+range(-.117,.097),z+Math.sin(t)*d,.116,.123,[0xc4b084,0xa59869,0xddd1a5,0xb69277],19)
  }
 }
 for(let [x,z] of [[483.15,258.216],[483.254,260.74],[483.259,261.242],[481.846,262.088],
  [476.294,267.216],[474.334,267.26],[473.436,266.939],[470.029,273.23],[469.791,274.88]]){
  plant(p,x,z,.68,.608,pick([0x4d5d37,0x512c29,0x69814d]))
 }
 for(let [x,z] of [[483.52,259.922],[482.829,258.638],[482.632,263.36],[476.172,267.133],[474.416,267.276]]){
  gardenFringe(p,[x-.46,z-.117],[x+.46,z+.09],.27,.57,171,[0x808844,0x475627,0x964c32,0x7b8b56])
 }
 plant(p,472.082,275.507,5.164,10.121,0xa3892e)
 recordParcel(p,472.082,275.507,.407,.407,false,2)
 seed=old
}
