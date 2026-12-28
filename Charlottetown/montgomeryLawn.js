// Street View source: Montgomery Hall campus sign (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=KlGjQW30EZ8eEt5pNdHuRg&heading=45&pitch=-4&fov=25.5
// Bank between Cumberland and the lower entrance terrace, and the
// bowed walk from the parking spaces on Kent. Heights in pre-grade space.
{
 const p=euston,save=seed
 seed=327424
 const clip=t=>Math.max(0,Math.min(1,t))
 const smooth=t=>clip(t)**2*(3-2*clip(t))
 function lawn(x,z){
  const upper=.061+.21*smooth((x-314)/4)*(1-smooth((x-320)/7))
  const rise=.347*smooth((x-322)/11)+.078*smooth((z-216)/7)
  const foot=.695*smooth((x-320)/10)*(1-smooth((x-344)/6))*(1-smooth((z-209)/9))
  const hall=(upper+rise+foot)*(1-smooth((z-232)/7))+.041
  // The path falls behind the maple. Keep the step and pier bases exposed.
  const east=.026+.041*smooth((z-229)/10)+.086*smooth((x-389)/4)*smooth((z-224)/8)*(1-smooth((z-234)/5))
  return hall+(east-hall)*smooth((x-364)/6)
 }
 gardenSurface(p,314.17,398.474,208.14,239.18,(x,z)=>[lawn(x,z),0,0,.034+.024*Math.cos(x+z*.3)],.46)
 gardenSurface(p,314.35,319.85,195.66,208.15,(x,z)=>[lawn(x,z)+.245*(1-smooth((z-199)/9))],.274)
 const pts=[[332.34,239.93],[331.7,235.87],[332.69,233.01],[333.81,229.82],[335.36,226.31],[337.41,222.86],[339.89,219.66],[344.53,216.29],[347.46,214.41],[349.46,212.63],[351.09,210.14]]
 function walk(points,w){
  const slices=points.map(([x,z],i)=>{
   const [a,b]=points[Math.max(0,i-1)],[c,d]=points[Math.min(i+1,points.length-1)]
   const L=Math.hypot(c-a,d-b)
   return [-1,1].map(s=>[x+s*w*.5*(b-d)/L,z+s*w*.5*(c-a)/L])
  })
  for(let j=1;j<points.length;j++){
   const point=(s,t)=>{
    const [x,z]=slices[j-1][s].map((a,k)=>a*(1-t)+slices[j][s][k]*t)
    return [x,lawn(x,z)+.041,z]
   }
   for(let k=0;k<6;k++){
    const a=k/6,b=(k+.999)/6
    face(p,[point(0,a),point(1,a),point(1,b),point(0,b)],k===3?0xcabbab:0xd5c5af,'cement')
    if(!(k%3))face(p,[point(0,a),point(0,a+.006),point(1,a+.006),point(1,a)],0x776d63,'cement')
   }
  }
 }
 walk(pts,1.586)
 walk([[343,217.42],[348.32,215.44],[355,215.46],[364,215.45],[368.5,215.48],[372.52,215.488]],1.215)
 walk([[374.715,215.1],[374.956,216.75],[375.016,222.58],[375.102,228.72],[375.068,234.614],[375.023,239.102]],2.482)
 walkLot(p,373.12,398.21,212.36,240.73)
 // Sign faces diagonally towards the approaching pedestrian. The
 // reverse also carries the lettering visible from Kent.
 const signpost=group(319.887,lawn(319.887,234.67),234.67,-.979,p)
 const gold='#ead094'
 for(let x of [-.686,.686]){
  box(signpost,x,.874,0,.114,1.79,.118,0x353329,'wood')
  box(signpost,x,1.778,0,.123,.026,.125,0xc3b18c)
 }
 box(signpost,0,1.362,0,1.277,.749,.085,0x302728)
 for(let s of [-1,1]){
  sign(signpost,0,1.363,.046*s,1.249,.722,'#24201f',(g,t)=>{
   t('H O L L A N D   C O L L E G E',.624,.097,.077,1.046,gold)
   g.fillStyle='#f3ddac';g.textAlign='center';g.textBaseline='middle'
   g.font='bold 0.162px Georgia, serif'
   g.fillText('MONTGOMERY',.624,.277,1.139)
   g.fillText('HALL',.624,.447,.523)
   t('P R I N C E  O F  W A L E S  C A M P U S',.624,.624,.077,1.15,gold)
  },s===1?0:pi)
 }
 for(let y of [1,1.726])box(signpost,0,y,0,1.281,.025,.102,0xd0b782)
 recordParcel(signpost,0,0,1.45,.124,false,2)
 for(let [x,z,w,d,n] of [[320.42,234.18,1.91,1.24,11],[341.91,221.34,2.93,1.18,22],[364.126,224.581,3.15,1.613,31]]){
  for(let i=0;i<n;i++){
   const a=i*2.4,L=Math.sqrt(i/n),u=x+w*Math.cos(a)*L,v=z+d*Math.sin(a)*L
   const y=lawn(u,v)
   if(x>360){
    const h=.56+.497*(1-L)+.131*Math.sin(i*3.7)
    clippedShrub(p,u,y,v,1.12,.847,h,0x344318)
    plant(p,u,v,.964,h+.394,0x3e4d22)
   }
   else if(i<3)clippedShrub(p,u,y,v,.95,.67,.735,0x6e4934)
   else hostaClump(p,u,y,v,.635,.393,0x657c27,0xddd074,24)
  }
 }
 const flag=group(327.336,lawn(327.336,218.7),218.7,0,p)
 for(let [h,r,c] of [[.124,.27,0x846950],[.34,.161,0xeae7d4],[9.4,.049,0xd4ccc0]])post(flag,0,h/2,0,r,h,c)
 post(flag,0,9.444,0,.077,.094,0xbfa67c)
 beam(flag,[.042,9.237,0],[.122,1.14,0],.008,0xa9a289)
 const cloth=group(-.34,8.358,-.835,-1.193,flag)
 cloth.rotation.order='YXZ';cloth.rotation.z=.322
 mapleFlag(cloth,1.954,.978)
 // Square path lights, high parking restriction plate and sparse saplings.
 for(let [x,z] of [[335.76,232.409],[344.45,215.47]]){
  const q=group(x,lawn(x,z),z,0,p)
  box(q,0,.074,0,.306,.148,.297,iron)
  box(q,0,1.45,0,.106,2.81,.106,0x332e27)
  box(q,0,2.846,.166,.155,.094,.428,iron)
  box(q,0,2.787,.226,.119,.032,.254,0xffebc7,'lamp')
  luminaire(q,0,2.74,.238)
 }
 post(p,332.66,1.152,239.194,.034,2.312,0x8c8a7b)
 sign(p,332.66,2.034,239.234,.368,.641,'#deddda',(g,t)=>{
  for(let i of [0,1]){
   g.strokeStyle=i?'#36684e':'#af332d';g.lineWidth=.023
   const y=.166+i*.295
   g.beginPath();g.arc(.184,y,.114,0,tau);g.stroke()
   t('P',.184,y,.147,.114,'#272626')
   if(!i){g.beginPath();g.moveTo(.106,.088);g.lineTo(.262,.244);g.stroke()}
  }
 })
 for(let [x,z,h] of [[320.03,215.26,5.36],[327.43,222.48,4.14],[323.2,211.16,4.88]]){
  const q=group(x,lawn(x,z),z,0,p)
  beam(q,[0,0,0],[.183,h,.065],.029,0x4c3828)
  for(let j=0;j<17;j++){
   const a=j*2.4,y=h*(.28+.034*j),w=.89*(1-j/28)
   const tip=[w*Math.sin(a),y+.988,w*Math.cos(a)]
   beam(q,[y*.03,y,0],tip,.012,0x57432f)
   beam(q,tip,[tip[0]*1.26,tip[1]+.597,tip[2]*1.29],.007,0x665445)
  }
 }
 for(let [x,z,h,w,c,g] of [[337.42,238.66,14.67,6.44,0x414424,1.73],[371.11,234.59,16.09,6.935,0x535024,2.084],[315.999,175.458,11.85,4.29,0x41451b,1.19],[316.374,184.388,12.39,5.124,0x5d401e,1.26]]){
  onSite(p,x,z,(u,s)=>tree(u,s,h,w,c,31,g,z<190?.75:.48))
  recordParcel(p,x,z,x>370?1.128:.617,x>370?1.126:.61,false,2)
 }
 for(let [x,z,h] of [[366.007,214.07,1.326],[365.245,214.191,1.076],[367.453,214.188,1.241],[371.804,235.025,.449],[370.529,234.754,.392]])
  plant(p,x,z,h*.61,h,0x49551f)
 for(let j=0;j<16;j++){
  const a=2.4*j
  plant(p,371.11+.772*Math.cos(a),234.59+.739*Math.sin(a),.263,.259+.07*Math.sin(j),0x425120)
 }
 seed=save
}
