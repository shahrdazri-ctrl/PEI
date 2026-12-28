// Street View source: Threshold and paved drive (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=59NQFZG2xJ5vxw5N-veIdg&heading=294.5&pitch=3.5&fov=87.38
// The drive falls to the existing cut in the sidewalk. The near
// concrete strip at the overhead door sits above the patched asphalt.
{
 const p=euston,old=seed
 walkLot(p,188.9,237.91,111.2,115.89)
 seed=232907
 function apron(x,z){
  const t=softstep(228.21,238,x),c=softstep(112.201,115.437,z)
  const near=.849+.064*softstep(106,93,z)-.514*t+.215*softstep(238,250,x)
  const far=softstep(89,71,z),y=near+(.817-near)*far
  const roll=(1-far)*.024*Math.sin(1.247*x-.6*z)*Math.cos(z*1.76)
  const edge=softstep(228.127,228.702,x)*(1-far)+far
  const kerb=softstep(collegeLeft(z)-1.18,collegeLeft(z),x)
  const inner=.009+edge*((y+roll)*(1-c)+c*(collegeWalk(x)[1]-.018))
  return inner+(collegeH(x,z)-inner)*kerb
 }
 for(let j=-78;j<85;j++){
  const loc=(k,t)=>{
   const z=76.812+k*.454
   const lo=228.104-9.15*softstep(90,76,z)
   const x=lo+(collegeLeft(z)-lo)*t
   const a=z>112.45?112.45+(z-112.45)*(collegeWalk(x)[0]-112.45)/2.952:z
   return [x,apron(x,a),a]
  }
  for(let i=0;i<44;i++){
   const a=i/44,b=(i+1)/44
   face(p,[loc(j,a),loc(j+1,a),loc(j+1,b),loc(j,b)],0x96949a,'road')
  }
 }
 banks.push({X:p.localToWorld(v(0,0,0)).x,Z:p.localToWorld(v(0,0,0)).z,ca:p.matrixWorld.elements[0],sa:-p.matrixWorld.elements[2],
  x1:228.57,x2:250.28,z1:41.4,z2:115.374,sample:(x,z)=>[apron(x,z)]})
 function repair(a,b,u,t,tone){
  for(let j=0;j<21;j++){
   const l=a+(b-a)*j/21,h=a+(b-a)*(j+1)/21
   const pt=(x,z)=>[x,apron(x,z)+.026,z]
   const z1=x=>u+.054*Math.cos(x*4.48)
   const z2=x=>t+.071*Math.sin(x*5.71)
   face(p,[pt(l,z1(l)),pt(l,z2(l)),pt(h,z2(h)),pt(h,z1(h))],tone,'road')
  }
 }
 repair(228.61,236.754,105.43,108.673,0x3b393e)
 repair(235.25,242.641,109.378,110.942,0x6e6864)
 for(let i=0;i<463;i++){
  const x=range(228.66,237.81),z=range(111.991,114.98)
  patch(p,x,z,range(.022,.213),range(.012,.115),pick([0x5c5b55,0x776f65,0x928578]),'lot',apron(x,z)+.015).rotateZ(range(0,pi))
 }
 gardenFringe(p,[228.785,111.994],[237.927,112.126],.152,.128,780,[0x566129,0x70762d,0x866f41],apron)
 seed=old
}
