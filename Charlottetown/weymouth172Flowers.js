// Street View source: Yellow door and hydrangeas (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=AmgRchtqZ5VCTk6T0TWsxA&heading=55&pitch=-1&fov=40.8
// White and lime heads beside the yellow door, fading pink on the tall
// shrub near the left windows and a small red plant next to the path.
{
 const p=weymouth,save=seed
 seed=398717
 const ground=(x,z)=>.118+.189*softstep(9.383,14.965,z)+.017*Math.sin(2.131*x+z)
 gardenSurface(p,-183.621,-171.291,9.251,15.081,(x,z)=>[
  ground(x,z),.021,.114+.771*(1-softstep(.109,.657,Math.hypot(x+179.461,z-10.801)))
 ],.247)
 const lemon=[0xb4be68,0xbfc472,0xb4c77d,0xc9dca0,0xa2b75b]
 const rose=[0xcd989b,0xae6967,0xd8bfaf,0xbb9592,0xdecbab]
 const fall=[0xb55b45,0xc16f5a,0xb4885c,0x984f3c]
 const shrubs=[
  [-175.231,11.873,1.167,.792,lemon,0x41562b],[-178.04,11.979,1.01,.623,lemon,0x526126],
  [-178.587,13.222,2.574,.81,lemon,0x384c21],[-174.208,13.261,2.179,1.074,rose,0x415621],
  [-172.873,13.812,1.062,.874,fall,0x603d28]
 ]
 const petals=[],tints=[],idx=[]
 const color=new T.Color()
 for(let [x,z,H,R,tones,leaf] of shrubs){
  const base=ground(x,z)
  hydrangea(p,x,z,H+base,R,leaf,tones)
  const restore=seed
  for(let j=0;j<39;j++){
   const a=j*2.39996,t=range(.134,.874),r=R*range(.523,1.04)*Math.sqrt(1-t*t)
   const u=p.localToWorld(v(x+Math.sin(a)*r,base+t*H,z+Math.cos(a)*r))
   rosette(u.x,u.y,u.z,.237,.229,.219,leaf,9,2)
  }
  seed=restore
  // Extra globes towards the outside of the plants, on fine brown stems.
  for(let i=0;i<48;i++){
   const a=i*2.39996, t=range(.156,.984),rad=R*(.51+.466*Math.sqrt(1-t*t))
   const r=range(.074,.138),u=x+Math.sin(a)*rad,b=z+Math.cos(a)*rad
   const y=base+H*(.153+t*.731)+range(-.081,.031)
   const tint=pick(tones)
   if(!(i%3))beam(p,[x+.44*(u-x),base+.095,z+.42*(b-z)],[u,y,b],.01,0x635438)
   for(let k=0;k<24;k++){
    const phi=2.4*k+a,sy=k*.075-.76,fr=Math.sqrt(1-sy*sy),sx=fr*Math.cos(phi),sz=fr*Math.sin(phi)
    const px=u+r*sx,py=y+r*sy,pz=b+r*sz
    color.set(k%6?tint:pick(tones)).multiplyScalar(range(.68,1.16)*(.91+.164*sy))
    const l=range(.023,.047),m=petals.length/3
    petals.push(px,py,pz)
    tints.push(color.r*.711,color.g*.711,color.b*.711)
    for(let j=0;j<6;j++){
     const s=j*pi/3,dx=Math.cos(s)*l,dy=Math.sin(s)*l
     petals.push(px+dx*Math.sin(phi)+.214*sx*l,py+dy+.342*sy*l,pz-dx*Math.cos(phi)+.215*sz*l)
     const power=j%2?.996:1.218
     tints.push(color.r*power,color.g*power,color.b*power)
     idx.push(m,m+1+j,m+1+(j+1)%6)
    }
   }
  }
 }
 const blooms=new T.BufferGeometry()
 blooms.setAttribute('position',new T.Float32BufferAttribute(petals,3))
 blooms.setAttribute('fields',new T.Float32BufferAttribute(tints,3))
 blooms.setIndex(idx);blooms.computeVertexNormals()
 part(p,blooms,0,0,0,1,1,1,0xffffff)
 for(let [x,z,w,h] of [[-180.059,14.21,1.683,.752],[-181.504,14.128,1.392,.712]]){
  clippedShrub(p,x,.289,z,w,h,.926,0x445820,.696)
 }
 const bud=new T.IcosahedronGeometry(1,0)
 clippedShrub(p,-173.457,.154,11.127,.456,.326,.438,0x3f5728,.918)
 for(let i=0;i<18;i++){
  const a=i*2.39996,u=-173.452+.203*Math.sin(a),z=11.132+.161*Math.cos(a),y=range(.449,.582)
  beam(p,[-173.455,.244,11.124],[u,y,z],.004,0x5b6941)
  part(p,bud,u,y,z,.05,.042,.062,pick([0x8e172a,0xc52b38,0xaf2541]))
 }
 for(let [x,z,u,b] of [[-176.738,9.334,-176.731,10.466],[-176.731,10.466,-176.729,11.699]]){
  pathSlope(p,x,z,u,b,1.161,ground,'cement',0xb7aca4,2)
 }
 gardenFringe(p,[-181.756,14.518],[-179.474,14.372],.294,.176,233,[0x455d28,0x668040,0x597029],ground)
 gardenFringe(p,[-176.111,9.423],[-176.057,11.631],.061,.065,96,[0x42561e,0x5b6a20,0x684c24],ground)
 seed=save
}
