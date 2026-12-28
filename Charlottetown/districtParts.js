// A primitive only needs its transform and geometry until it is merged into
// a local draw batch. Keeping a renderer object and listeners for each picket,
// pipe and shingle costs much more than the transformations themselves.
// Actual scene nodes, lights, labels and moving objects remain Three objects.
// Preserve the source of a static fragment until it joins a draw batch.
let modelFile=null
const locationStack=[]
function beginLocation(file){locationStack.push(modelFile);modelFile=file}
function endLocation(){modelFile=locationStack.pop()}
const partTransform=new T.Matrix4(),partRotation=new T.Quaternion(),partIdentity=new T.Quaternion()
class DistrictPart{
 constructor(parent,geo,x,y,z,w,h,d,c,m){
  this.parent=parent
  this.position=v(x,y,z)
  this.scale=v(w,h,d)
  this._angles=null
  this._axis=null
  this.matrixWorld=null
  // Keep the render material and batch of planted beds and stair
  // paths without adding them to the vehicle surface.
  this.userData={geo,c,m,modelFile}
  if(m==='mulch'||m==='footpath'){
   this.userData.m=m==='mulch'?'lot':'road'
   this.userData.paved=false
  }
  parent.children.push(this)
 }
 get rotation(){return this._angles??=new T.Euler()}
 get quaternion(){return this._axis??=new T.Quaternion()}
 rotateZ(a){
  this.quaternion.setFromEuler(this.rotation).multiply(partRotation.setFromAxisAngle(v(0,0,1),a))
  return this
 }
 rotateY(a){
  this.quaternion.setFromEuler(this.rotation).multiply(partRotation.setFromAxisAngle(v(0,1,0),a))
  return this
 }
 dispatchEvent(){}
 traverse(f){f(this)}
 updateMatrixWorld(){
  const m=this.matrixWorld??=new T.Matrix4()
  const q=this._axis||(this._angles?partRotation.setFromEuler(this._angles):partIdentity)
  partTransform.compose(this.position,q,this.scale)
  m.multiplyMatrices(this.parent.matrixWorld,partTransform)
 }
 updateWorldMatrix(parents){
  if(parents)this.parent.updateWorldMatrix(true,false)
  this.updateMatrixWorld()
 }
 localToWorld(a){
  if(!this.matrixWorld)this.updateWorldMatrix(true)
  return a.applyMatrix4(this.matrixWorld)
 }
}
