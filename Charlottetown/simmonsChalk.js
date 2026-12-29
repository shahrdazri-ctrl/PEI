// Street View source: Pale rings to the left of the tall grille (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=ioEcLOhlShb86gQw48_P3Q&heading=322.53&pitch=-2.63&fov=25.5
// Visible only from the gap beside the painted maple. The board
// lines continue through both rings and the high point is level
// with the top of the vent. Take the formwork for the support.
// The little blue shapes read as strokes, not reliably as digits.
{
 const p=group(0,1.2,321.346,0,euston)
 const old=seed
 seed=249212
 const green=[0x88b3aa,0x99bbb0,0x8baea1,0x8fb9b5,0x9bbab4]
 const sky=[0x80a7bd,0x7e98b4,0x91acba,0x8ca8c2]
 // Vary the width of the traces. Leave breaks near the bottom
 // edge where part of the outline is hidden by the red vessel.
 function line(pts,width,ink,z=0){
  const left=[],right=[]
  for(let i=0;i<pts.length;i++){
   const [x,y]=pts[i],a=pts[i-1]||pts[0],b=pts[i+1]||pts[i]
   const dx=b[0]-a[0],dy=b[1]-a[1]
   const t=width*range(.34,.652)/Math.hypot(dx,dy)
   left.push([x-dy*t,y+dx*t,z])
   right.push([x+dy*t,y-dx*t,z])
  }
  for(let i=1;i<pts.length;i++)face(p,[right[i-1],right[i],left[i],left[i-1]],pick(ink))
 }
 function arc(x,y,w,h,a,b,n,width,ink,z=0){
  const pts=[]
  for(let j=0;j<=n;j++){
   const t=a+(b-a)*j/n
   const k=1+.021*Math.sin(5*t+.31)+.013*Math.cos(7*t)+range(-.008,.007)
   pts.push([x+w*k*Math.cos(t),y+h*k*Math.sin(t)])
  }
  line(pts,width,ink,z)
 }
 arc(249.212,1.406,.678,.646,-.402,3.914,56,.036,green)
 arc(249.212,1.406,.678,.646,4.014,4.311,6,.024,green)
 arc(249.212,1.406,.678,.646,5.382,5.833,7,.024,green)
 arc(249.155,1.456,.371,.38,-.331,4.606,44,.031,green)
 arc(249.155,1.456,.371,.38,5.42,5.91,6,.027,green)
 line([[248.897,1.993],[248.963,2.036],[249.019,2.062],[249.177,2.073]],.046,green,.003)
 for(const [x,y,t] of [[248.865,1.81,-.68],[249.62,1.606,.29],[248.952,1.302,.073]]){
  const a=Math.cos(t),b=Math.sin(t)
  const at=(dx,dy)=>[x+dx*a-dy*b,y+dx*b+dy*a]
  line([at(-.076,.037),at(-.047,.061),at(-.044,-.013),at(-.049,-.059)],.027,sky,.004)
  arc(...at(.032,0),.034,.048,-.23,5.936,13,.025,sky,.005)
 }
 line([[248.961,1.478],[248.982,1.542],[249.045,1.532],[249.099,1.51],
  [249.147,1.551],[249.251,1.579],[249.302,1.578],[249.356,1.677]],.043,sky,.003)
 line([[249.049,1.413],[249.031,1.463],[249.111,1.481],[249.246,1.564],
  [249.311,1.616],[249.277,1.646],[249.219,1.624]],.024,green,.006)
 seed=old
}
