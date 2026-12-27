// Upper Hillsborough, travelling away from the T on Hillcrest. The
// north-south axis is shared with both other views of Geneva Villa.
const upperHill=group(-59.982,0,531.884,.0097)
const hillCuts=[[-120.164,-1.144,6.886],[-111.186,-1.359,6.605],[-101.988,-1.422,6.284],[-89.671,-1.667,5.829],[-78.014,-1.978,5.479],[-68.293,-2.259,5.306],[-59.821,-2.512,4.989],[-50.613,-2.771,4.71],[-42.464,-3.093,4.49],[-35.116,-3.289,4.463],[-21.194,-3.403,4.297],[-15.981,-3.44,4.049],[-9.211,-3.429,3.535],[-6.01,-3.397,3.164]]
{
 const p=upperHill,save=seed
 seed=512128
 const streetSection=curvingRoad(p,hillCuts,0xb2a7a1,.0322,[true,false],[[[-53.997,-21.228],[-63.6,-58.56],[-79.841,-72.219],[-96.211,-88.122],[-109.97,-105.768]],[]])
 streetSection.walk(1,-120.164,-5.881,x=>1.236+Math.min(1,Math.max(0,(x+29.4)*.15))*.198,[[-111.07,-106.14],[-96.128,-91.224],[-72.402,-64.441],[-52.348,-45.156],[-36.773,-31.628],[-22.553,-19.443]])
 // Surface cracks along the old longitudinal join and transverse patches.
 let a=-118.02
 while(a<-8){
  let n=Math.round(range(13,62))
  let start=range(-1.646,1.624),z=start,pts=[]
  for(let i=0;i<n&&a<-6.49;i++){
   a+=range(.109,.334);z+=range(-.073,.067)
   let q=[a,z+(streetSection.edge(a,1)+streetSection.edge(a,2))*.5]
   pts.push(q)
   if(r()<.08){
    let dir=pick([-1,1]),[u,d]=q,arm=[q]
    for(let j=0;j<8;j++)arm.push([u+=range(-.055,.183),d+=dir*range(.03,.11)])
    pavedPath(p,arm,.018,0x706561,'plain',.0378)
   }
  }
  if(pts.length>1)pavedPath(p,pts,range(.012,.029),pick([0x736763,0x8a796d,0x8b776e]),'plain',.037)
  a+=range(.41,3.816)
 }
 for(let [x,z,r] of [[-26.54,.71,.231],[-52.44,2.047,.293],[-83.044,.481,.218],[-113.05,2.659,.238]])grate(p,x,z,r)
 powerRun(p,[[-95.973,-2.215,9.838],[-56.781,-3.081,10.62,true],[-15.969,-4.024,10.278]],[6.071,6.451,7.418,9.801],.436)
 permitSign(p,-15.966,-3.821,.297,true)
 limitBoard(p,-56.561,2.915,-3.077,pi*.5,40)
 box(p,-56.765,1.372,-2.797,1.165,.882,.059,0xe0dbcb)
 box(p,-56.754,1.557,-2.758,1.076,.025,.021,0xbeb7a5)
 for(let i=0;i<4;i++){
  let x=-56.999-i*1.411
  beam(p,[x,5.865,-2.98],[x-.846,5.874,-2.983],.134,iron)
  for(let j=0;j<8;j++)beam(p,[x-j*.088,5.866,-2.983],[x-j*.088-.024,5.865,-2.982],.142,0x26272a)
  let start=[x-.811,5.865,-2.983]
  for(let j=1;j<=10;j++){
   let to=[x-.811-j*.057,5.861-.217*Math.sin(pi*j/10),-2.983]
   beam(p,start,to,.017,iron);start=to
  }
 }
 for(let [x,z,t,b] of [[-58.036,-4.061,-56.787,7.929],[-60.026,-5.768,-56.776,9.14]]){
  beam(p,[x,0,z],[t,b,-3.087],.016,0x82776a)
  beam(p,[x,0,z],[x+(t-x)*.31,b*.31,z+(-3.087-z)*.31],.04,0xd9b84c)
 }
 for(let [x,z,y,u,w,h] of [[-15.969,-4.024,6.036,-15.292,11.68,6.423],[-15.969,-4.024,5.529,-22.935,13.572,5.936],[-56.781,-3.081,6.137,-55.39,13.287,6.645],[-95.973,-2.214,6.168,-82.069,12.52,6.213],[-95.973,-2.214,6.844,-94.21,-11.331,5.969]]){
  serviceLine(p,[x,y,z],[u,h,w],.498,.016)
 }
 park(p,-26.91,3.091,pi*.5-.02,0x121928,0)
 park(p,-41.384,3.292,pi*.5+.062,0x696969,1)
 // INCLUDE genevaRear
 // INCLUDE upperHillEast
 seed=save
}
