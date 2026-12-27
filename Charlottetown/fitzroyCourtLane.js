// Street View source: Looking down the shared drive (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=59NQFZG2xJ5vxw5N-veIdg&heading=137&pitch=1&fov=77.61
// The bins at the first fence and the thresholds at the back of the
// drive give two more heights beyond the curb. Leave only the observed
// worn line through the grass in front of the gable.
const court=group(235,0,130,0,euston)
const worn=z=>2.986+.513*softstep(32.214,24.133,z)+.109*Math.sin(z*.691)
function courtGround(x,z){
 const crest=softstep(-.33,7.086,z)
 let y=.087+.251*crest+.269*softstep(7.3,17.61,z)+.005*Math.sin((235+x)*4.28+(130+z)*2.143)*crest
 const seam=softstep(-5.234,-3.983,x),front=softstep(19.144,14.484,z)
 y+=front*(1-seam)*(.126-y)
 y+=.825*softstep(18.21,32.667,z)
 const fold=softstep(.02,5.16,z)*softstep(6.621,5.449,x)
 y+=fold*(.012*Math.sin(x*1.681+z*.671)+.008*Math.cos(x*.924-2.151*z))
 // Match the narrow fenced drive by 224 at the west edge. The table
 // beyond the cottage stands on the lower strip under the trees.
 y+=softstep(-11.887,-14.412,x)*softstep(17.616,21.914,z)*(1.028-y)
 return .132+(y-.132)*softstep(-15.339,-14.642,x)
}
{
 const split=6.56
 function gravel(x,z){
  const k=Math.abs(x-worn(z))
  const crest=softstep(26.2,21.821,z)
  const bed=softstep(.778,.242,k)*.641
  const side=softstep(6.461,5.547,x)*softstep(17.71,14.128,z)
  const trackA=.168*softstep(.604,.181,Math.abs(x+.287-.616*Math.sin(z*.17)))
  const trackB=.144*softstep(.694,.214,Math.abs(x-1.555-.633*Math.sin(z*.17)))
  const clean=.765+Math.sin(z*1.74+x*.87)*.088
  const mix=Math.min(1,bed+crest*clean)
  const path=.325*bed+crest*(.635+side*(trackA+trackB))
  const shoulder=.896+.125*Math.sin(z*1.81+x*.366)+.055*Math.sin(x*3.68-z*4.11)
  const nearGate=softstep(2.294,5.419,x)*softstep(12.115,16.687,z)
  const wall=softstep(5.843,6.514,x)*softstep(4.529,6.287,z)
  const verge=softstep(-3.141,-4.593,x)*softstep(14.841,9.504,z)
  const back=softstep(19.479,25.173,z)*softstep(-2.65,-9.463,x)
  const island=softstep(3.441,.219,Math.abs(x+.768))*softstep(21.372,11.151,z)
  const bare=1-Math.min(1,Math.max(nearGate,wall,verge)*shoulder)
  const spur=softstep(3.241,1.407,Math.abs(z-24.546+.21*Math.sin(x*.785)))*back
  const inner=bare*(1-island*.146)
  const spot=Math.max(0,crest*(.069*Math.cos(1.514*z-x)+.053*Math.cos(.688*z+x*1.63)))
  const approach=softstep(3.108,.6,z)*softstep(-2.685,-1.703,x)*softstep(.028,-.167,x)
  const sink=Math.max(0,-.218-z)*.637
  return [courtGround(x,z)-sink,(mix*(1-approach)*inner+spur*.631),Math.max(0,path-spot)*(1-approach)*inner+spur*.419,1.59]
 }
 // Both ranges touch at the far end of the narrower lane. Use the
 // same height function for the camera, the meshes and the planting.
 gardenSurface(court,-5.367,split,-.334,18.799,gravel,.228)
 gardenSurface(court,-15.339,11.73,18.799,38.67,gravel,.262)
 gardenSurface(court,-15.339,11.73,38.67,48.449,(x,z)=>[courtGround(x,z)*softstep(48.35,45.812,z),0,0,.77],.532)
 walkLot(court,-5.263,6.472,-.433,18.82)
 walkLot(court,-13.684,9.783,18.74,33.41)
 // Break up the tyre lines with small irregular flakes of loose gravel.
 const points=[],indices=[],shades=[]
 for(let i=0;i<1072;i++){
  const x=range(-5.043,6.422),z=range(.016,22.221)
  const [y,grit]=gravel(x,z)
  if(grit<.449)continue
  const a=r()*tau,w=range(.009,.046),len=range(.009,.029)
  const color=new T.Color(pick([0x9e9189,0x796b68,0x716b68,0x626165,0xc3b5a8,0x8c878c])).multiplyScalar(range(.833,1.07))
  const id=points.length/3
  for(let j=0;j<4;j++){
   const u=x+Math.sin(a+j*pi*.5)*w,v=z+Math.cos(a+j*pi*.5)*len
   points.push(u,y+.006+range(-.004,.006),v)
   shades.push(color.r,color.g,color.b)
  }
  indices.push(id,id+1,id+2,id+2,id+3,id)
 }
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute(points,3))
 geometry.setAttribute('fields',new T.Float32BufferAttribute(shades,3))
 geometry.setIndex(indices);geometry.computeVertexNormals()
 part(court,geometry,0,0,0,1,1,1,0xffffff,'tuft')
}
