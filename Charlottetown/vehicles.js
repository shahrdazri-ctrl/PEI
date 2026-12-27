// Original road vehicles. The park list records model space placements and materials.
// A lightweight proxy casts indirect light during the offline bake. The client draws
// the curved meshes using instances that share wheels, glass, and paint programs.
const cars=[],autoBatches=new Map(),tireGeo=new T.CylinderGeometry(1,1,1,16)
// Some parked vehicles are built from their own panels and wheels. They
// belong to the same location index without a fleet mesh or design number.
const builtVehicles=[]
function parkCustom(q,body,width,length,height,paint){
 recordParcel(q,0,0,width,length,false,3)
 builtVehicles.push({q,body,modelFile,height,color:new T.Color(paint)})
}
const designs=[
 // length, half width, tire radius, wheelbase, sill height, roof height, cabin rear/front at sill, roof rear/front
 [4.67,.914,.337,2.767,.962,1.466,-1.821,1.105,-1.073,.363], // sedan
 [4.642,.946,.369,2.744,1.02,1.73,-2.099,1.157,-1.762,.409], // crossover
 [5.708,1.011,.416,3.564,1.258,1.924,-1.001,1.302,-.921,.768], // crew cab
 [4.139,.883,.318,2.506,.95,1.518,-1.902,.914,-1.482,.232], // hatchback
 [5.021,.988,.367,3.051,1.046,1.801,-2.348,1.532,-2.16,.664], // minivan
 [5.241,1.031,.386,3.185,1.084,2.317,-2.469,1.758,-2.349,.995], // panel van
 [4.62,.97,.423,2.849,1.221,1.914,-2.183,.938,-2.114,.661], // off-road
 [4.69,.954,.359,2.886,1.021,1.579,-2.192,1.26,-1.235,.209], // fastback
 [4.896,1.005,.401,2.932,1.153,1.835,-2.221,1.016,-1.926,.562], // utility
 [4.178,.899,.328,2.535,.907,1.477,-1.752,1.183,-1.022,.265], // compact with a canvas roof
 [4.539,.927,.337,2.89,.946,1.438,-2.021,1.341,-.914,.344] // glass-roof electric sedan in weymouthEV.js
]
function car(x,s,a,c,kind=0,owner=root){
 const q=group(x,.032,-s,a,owner)
 let top=owner
 while(top.parent)top=top.parent
 const moving=top!==root
 const [L,B,R,W,S,H,back,bow]=designs[kind]
 if(!moving){
  shade(q,0,0,B*3.91,L*1.597)
  shade(q,0,0,B*3.01,L*1.353)
  part(q,cube,0,.56*S,0,B*1.933,S*.71,L*.963,iron,'carproxy')
  part(q,cube,0,(S+H)/2,(back+bow)/2,B*1.718,H-S,(bow-back)*.852,iron,'carproxy')
  for(let a of [-1,1])for(let b of [-1,1])part(q,cube,B*.89*a,R,b*W*.5,.209,1.88*R,1.72*R,iron,'carproxy')
 }
 const item={q,kind,moving,modelFile:moving?null:modelFile,color:new T.Color(c),matrix:new T.Matrix4(),spin:0}
 q.userData.vehicle=item;cars.push(item)
 return q
}
function lockVehicles(){
 for(let o of cars)if(!o.moving)o.matrix.copy(o.q.matrixWorld)
}
// INCLUDE coachwork
// INCLUDE garageShader

