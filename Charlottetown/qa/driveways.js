// Check the lowered concrete separately from the 1.04 m shoulder
// allowance. C at a clear crossing needs a positive reading directly
// under the player, even when both tyres can already roll across.
export default function drivewayTest(root,surfaceAt,vehicleClear){
 let panels=0,readings=0,clear=0,missing=0
 const files=new Set()
 root.traverse(o=>{
  const {driveways,geo,modelFile}=o.userData
  if(!driveways)return
  const pos=geo.attributes.position,m=o.matrixWorld.elements
  if(pos.count!==4)throw Error('Unexpected driveway shape in '+modelFile)
  files.add(modelFile)
  panels++
  const left=pos.getX(0),right=pos.getX(3)
  for(const [lo,hi]of driveways){
   if(lo<left-.001||hi>right+.014||hi<=lo)throw Error('Driveway bounds in '+modelFile)
   for(let x=lo+.17;x<hi-.149;x+=.216){
    const u=(x-left)/(right-left)
    const inner=pos.getZ(0)*(1-u)+pos.getZ(3)*u
    const outer=pos.getZ(1)*(1-u)+pos.getZ(2)*u
    const yaw=Math.atan2(m[8],-m[10])
    for(const f of [.24,.42,.62,.76]){
     const z=inner+(outer-inner)*f
     const X=m[0]*x+m[8]*z+m[12],Z=m[2]*x+m[10]*z+m[14]
     const value=surfaceAt(X,Z)
     // Shared asphalt can be higher than the ramp.
     const y=(1-f)*(pos.getY(0)*(1-u)+pos.getY(3)*u)+f*(pos.getY(1)*(1-u)+pos.getY(2)*u)
     if(!value||value*.001-1<y-.022){
      if(!missing)console.error('Driveway gap',modelFile,X,Z,value,y)
      missing++
     }
     readings++
     if(vehicleClear(X,Z,yaw,false))clear++
    }
   }
  }
 })
 console.log('Lowered driveway crossings',files.size,'files',panels,'panels',readings,'readings',clear,'clear poses',missing,'missing')
 if(missing||panels<410||readings<8000||clear<6500)throw Error('Check driveway registration')
}
