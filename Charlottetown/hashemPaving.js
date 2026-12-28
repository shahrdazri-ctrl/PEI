// Street View source: Hose and open carton (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=u9Aa9FcwwDzDigtRnHisQg&heading=223&pitch=-7.5&fov=25.67
// The concrete wall is exposed below the hose. The dark patch
// starts under the ramp, meets the garden and tapers to the steps.
// The surrounding pavement is already in cumberlandNorthWalk.
{
 const p=service
 function grade(x,z){
  const toe=.363-.24*softstep(.233,3.416,x)
  const walk=toe+.119*softstep(8,1.49,z)*(.14+.86*softstep(.81,3.34,x))
  const wet=(1-softstep(-1.286,.718,x))*(1-softstep(2.411,3.523,z))
  return walk+.212*wet+.023*(1-softstep(1.384,2.14,z))+.0041
 }
 let last
 for(let i=0;i<=23;i++){
  const z=.129+i*3.264/23
  const row=[]
  for(let j=0;j<=22;j++){
   const x=-1.36+j*3.274/22
   row.push([x,grade(x,z),z])
   if(last&&j>0)face(p,[last[j-1],row[j-1],row[j],last[j]],0x9b8e85,'road')
  }
  last=row
 }
 for(let j=0;j<22;j++){
  const a=last[j],b=last[j+1]
  face(p,[[a[0],.284,a[2]],[b[0],.28,b[2]],b,a],0x67605a,'lot')
 }
 for(let j=0;j<118;j++){
  const x=range(-1.299,1.734),z=range(.366,3.156)
  if(x>-.316&&z>1.792)continue
  const flake=patch(p,x,z,range(.008,.046),range(.012,.06),
    pick([0x8b796a,0x5f5448,0x756963,0x95836a]),'lot',grade(x,z)+.003)
  flake.rotateZ(range(-1.5,1.5))
 }
}
