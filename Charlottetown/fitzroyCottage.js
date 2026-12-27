// Street View source: White cottage beside 232 (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=59NQFZG2xJ5vxw5N-veIdg&heading=146&pitch=2&fov=28.14
// The white gable is set well back, to the right of 232 Fitzroy.
// Only the exposed section of the stepped roof and side wall is
// constrained by the street views. The rear depth is an estimate.
{
 const keep=seed
 seed=164092
 const q=group(226.405,0,164.071,pi,euston)
 const white=0xf1f2ec,frost=0xe1e3e4,side=0xd5dbdd,aluminium=0xb8bfc0,grey=0x747a7b
 const roof=0x8f979d,slate=0x484b50,glazing=0x38424a,shadow=0x292e30
 const w=3.114,depth=8.266,h=5.278,peak=7.572
 const porch=group(0,0,2.802,0,q)
 const left=-2.869,right=2.731,top=4.264
 box(q,0,1.557,-depth*.5,2*w-.115,.654,depth-.052,0x69665e,'cement')
 box(q,0,(1.79+h)*.5,-depth*.5,w*2,h-1.79,depth,side,'side')
 for(let z of [.003,-depth])face(q,[[-w,h-.037,z],[w,h-.037,z],[0,peak,z]],frost,'side')
 for(let s of [-1,1]){
  const extent=w+.198
  const rise=peak-h+.064
  const len=Math.hypot(extent,rise)
  const sheet=group(s*extent*.5,peak-rise*.5,-depth*.5,0,q)
  sheet.rotation.z=-s*Math.atan2(rise,extent)
  box(sheet,0,.042,0,len+.058,.107,depth+.411,roof,'tin')
  box(sheet,0,-.039,0,len+.043,.077,depth+.349,aluminium)
  const fascia=group(0,0,depth*.5+.199,0,sheet)
  box(fascia,0,-.042,.017,len+.011,.143,.104,white)
  box(fascia,0,.061,.077,len+.097,.041,.062,grey)
  box(fascia,0,-.093,.071,len+.091,.04,.029,aluminium)
  box(q,s*w,(h+1.812)*.5,0,.129,h-1.812,.147,white)
  box(q,s*(w+.215),h-.126,-depth*.5,.102,.138,depth+.456,white)
  box(q,s*(w+.222),h-.05,-depth*.5,.137,.045,depth+.492,aluminium)
 }
 box(q,0,peak+.093,-depth*.5,.166,.077,depth+.482,grey)
 // The lean back roof and the two small, dark side lights are exposed
 // above the front eave just beyond the right chimney of 232.
 const high=group(0,0,-.134,0,q)
 const outer=group(-3.153,0,0,-pi*.5,high)
 // Two distinct eaves break the side profile. The nearer piece joins
 // the metal roof just to the left of the shutters.
 const upper=group(-2.038,0,0,0,high)
 box(upper,0,4.359,-3.385,2.221,4.974,6.775,side,'side')
 // The roof visible above the low side windows slopes into the
 // front apex. Its left edge runs back behind the far return.
 const upperRoof=group(-.008,6.981,-3.394,0,upper)
 upperRoof.rotation.x=-.0266
 const pitch=group(.382,.249,0,0,upperRoof)
 pitch.rotation.z=.177
 box(pitch,0,0,0,3.235,.124,6.96,roof,'tin')
 box(pitch,0,-.061,3.406,3.239,.126,.083,white)
 face(upperRoof,[[-1.265,-.138,3.368],[1.974,-.138,3.368],[1.974,.503,3.368]],side,'side')
 box(upperRoof,-1.242,-.036,0,.123,.199,6.997,white)
 const fill=[[-1.11,6.806,.001],[-1.11,7.064,.001],[-1.11,6.843,-6.766]]
 face(upper,fill,frost,'side')
 face(upper,[[-1.108,6.828,.002],[-1.108,7.068,.002],[1.009,7.068,.002],[1.009,6.828,.002]],frost,'side')
 // A second lip peeks out above the right rake, most clearly from
 // the gap between 228 and 236. Its back edge is hidden by the trees.
 const rightHigh=group(2.022,0,-2.934,0,q)
 box(rightHigh,0,4.471,-1.89,2.195,5.308,3.817,frost,'side')
 face(rightHigh,[[-1.103,7.086,.021],[1.116,7.086,.021],[-1.103,7.502,.021]],frost,'side')
 const returnLip=group(-.061,7.386,-1.872,0,rightHigh)
 returnLip.rotation.z=-.168
 box(returnLip,0,.013,0,2.585,.117,4.118,roof,'tin')
 for(let z of [2.062,-2.062]){
  box(returnLip,0,-.061,z,2.592,.159,.097,white)
  box(returnLip,0,.023,z,2.672,.05,.142,aluminium)
 }
 box(returnLip,1.264,-.019,0,.134,.192,4.214,white)
 box(rightHigh,1.099,6.467,.045,.086,1.341,.093,white)
 const rear=group(-.675,0,-6.735,0,high)
 box(rear,0,4.332,-2.423,7.441,4.979,4.876,frost,'side')
 box(rear,.048,1.607,-2.431,7.129,.538,4.826,0x504e50,'cement')
 const slope=group(0,6.993,-2.423,0,rear)
 slope.rotation.x=.046
 box(slope,0,.048,0,7.764,.118,5.203,roof,'tin')
 for(let s of [-1,1]){
  const x=s*3.72
  face(rear,[[x,6.801,0],[x,6.801,-4.86],[x,7.106,-4.86],[x,6.864,0]],frost,'side')
  box(slope,3.826*s,-.059,0,.111,.144,5.203,white)
 }
 box(slope,0,-.039,2.552,7.804,.154,.106,white)
 box(rear,-3.715,4.343,.044,.127,5.001,.147,white)
 // INCLUDE fitzroyCottageSashes
 // INCLUDE fitzroyCottagePorch
 // INCLUDE fitzroyCottageSteps
 // INCLUDE fitzroyCottageService
 seed=keep
}
