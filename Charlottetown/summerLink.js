// Street View source: Summer west (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=Xl73NeL2cfsofoNPu_HOMQ&heading=334&pitch=5&fov=100
 {
  // The westward line narrows in front of the community mailboxes.
  const ties=[[-255.79,-3.704,3.628],[-248.231,-4.061,2.967],[-241,-4.034,2.342],[-231.568,-4.118,2.247],[-217.579,-3.939,2.86],[-202.916,-3.884,3.518],[-187.701,-3.834,3.871],[-169.46,-3.971,4.055],[-156.871,-4.237,4.084]]
  function grade(x,i){
   let k=1
   while(k<ties.length-1&&ties[k][0]<x)k++
   let a=ties[k-1],b=ties[k]
   return a[i]+(b[i]-a[i])*(x-a[0])/(b[0]-a[0])
  }
  let access=[[-241.014,-229.621],[-213.496,-210.271],[-208.263,-204.099],[-203.275,-200.071],[-192.223,-189.119],[-178.122,-174.827],[-168.362,-165.182],[-144.192,-141.25]]
  const curb=x=>access.some(([l,m])=>x>=l&&x<=m)?.051:.134
  function cross(x,dy=0,dz=0){return [x,curb(x)+dy,grade(x,1)+dz]}
  for(let i=0;i<71;i++){
   let a=-249.17+i*1.301,b=a+1.292
   if(b>-156.51)b=-156.879
   let u=grade(a,1),v=grade(b,1)
   for(let [j,w] of [[0,-.159],[-.159,-1.286]]){
    face(p,[cross(a,0,j),cross(a,.006,w),cross(b,.006,w),cross(b,0,j)],j?pick([0xcdbfad,0xcfc1b6,0xcab99e]):0xaf9d8b,'cement')
    for(let t of j?[-1.286]:[0])face(p,[cross(a,.001,t),[a,.018,u+t],[b,.018,v+t],cross(b,.003,t)],0x99866f,'cement')
   }
  }
  walkStrips.push([axis(p,-156.861,-4.808),axis(p,-249.051,-4.62),1.256])
  for(let i=0;i<186;i++){
   let a=-255.77+i*.53172,b=a+.53181
   let u=grade(a,1),v=grade(b,1),k=grade(a,2),l=grade(b,2)
   let pt=(a,z,y=.035)=>[a,y,z]
   let fray=t=>Math.cos(t*4.3)*.052+Math.sin(t*9.616)*.038
   let edge=k+fray(a),end=l+fray(b)
   face(p,[pt(a,u),pt(a,edge),pt(b,end),pt(b,v)],a<-219?0xa09b94:0x8d8c88,'road')
   face(p,[pt(a,edge-.106,.029),pt(a,edge+range(.098,.206),.029),pt(b,end+.196,.029),pt(b,end-.112,.029)],0xb5a697,'washed')
   face(p,[pt(a,u,.038),pt(a,u+.358,.038),pt(b,v+.357,.038),pt(b,v,.038)],0xb2a397,'road')
  }
  for(let x of [-220.574,-205.149,-172.741,-168.024]){
   let y=grade(x,1)
   let z=x===-168.024?1.212:y
   face(p,[[x,.041,z],[x+.657,.041,z+.031],[x+.311,.041,grade(x,2)],[x-.433,.041,grade(x,2)-.316]],0xbcb2ac,'washed')
  }
  face(p,[[-218.67,.042,-3.597],[-217.009,.042,-3.733],[-217.217,.042,2.417],[-218.582,.042,2.448]],0xd0c1a7,'cement')
  for(let i=0;i<23;i++){
   let x=range(-247,-157.351),z=range(-3.446,2.224)
   let pts=[[x,z]]
   for(let k=0;k<14;k++)pts.push([x+=range(-.48,.276),z+=range(-.143,.148)])
   pavedPath(p,pts,.023,0x504840,'plain',.043)
  }
  // Curved verge to Queen and the opposite ramp with the tactile pad
  for(let s of [-1,1]){
   let z=s<0?-4.019:2.503,x=s<0?-247.451:-245.442,r=s<0?1.884:3.048
   for(let k=0;k<13;k++){
    let pt=(at,y=.038,w=0)=>[x-Math.sin(at)*(r+w),y,z+s*(r-(r+w)*Math.cos(at))]
    let u=k*pi/26,t=(k+1)*pi/26
    if(s<0)face(p,[pt(u,.112),pt(u,.128,-1.263),pt(t,.13,-1.263),pt(t,.113)],0xc7b59f,'cement')
    face(p,[pt(u),pt(t),[x-3.197,.038,z-s*.86]],0xb1a59a,'road')
   }
  }
  apronLot(p,-251.653,-245.991,-4.042,2.843,0xbfb4aa,'road',.039)
  for(let [x,z] of [[-248.518,4.859],[-249.341,-4.419],[-218.684,-3.194],[-141.072,-3.364],[-167.913,-3.598]])grate(p,x,z,.29)
  permitSign(p,-173.084,-5.356,.391)
  permitSign(p,-245.883,5.314,-pi*.5)
  signPost(p,-249.813,-5.87,0,'SUMMER')
  cornerStop(p,-249.748,-5.782,pi*.5)
  // Utility leads drop from the road line, then cross to each meter.
  powerRun(p,[[-138.76,-5.96,10.893,null],[-182.913,-5.27,10.791,false,true],[-220.428,-5.411,10.553,false],[-236.92,-4.428,9.981],[-248.95,-6.12,10.766,true]],[6.374,6.788,9.88,10.336],.591)
  for(let j=0;j<4;j++)serviceLine(street,[142.4,6.11+j*.637,7.31],[164.63,6.11+j*.637,7.414],.61+.068*j,.019)
  box(p,-220.489,4.111,-5.024,.536,1.014,.315,0xbcb8a9)
  for(let [x,z,u,h,v] of [[-182.913,-5.27,-187.063,3.916,-10.029],[-182.913,-5.27,-195.753,4.92,-8.255],[-220.428,-5.411,-216.38,3.739,-9.113],[-220.428,-5.411,-227.483,5.816,-11.39],[-138.76,-5.96,-139.228,3.873,-13.244],[-236.92,-4.428,-238.144,4.223,5.44]]){
   for(let j of [0,1])serviceLine(p,[x,6.981+.111*j,z],[u,h+j*.092,v],.413+j*.03,.016)
  }
  // Three community mail cabinets, with ganged small doors above the
  // parcel slots and separate recessed locks along the inner edges.
  for(let i=0;i<3;i++){
   let f=group(-228.014+i*.991,0,-5.986,-.104,p)
   box(f,0,.052,0,.946,.11,.802,0xc7b796,'cement')
   box(f,0,.271,0,.263,.442,.282,0xa39b89)
   box(f,0,1.048,-.031,.898,1.332,.426,0x94918b)
   box(f,0,1.681,.188,.899,.102,.046,0xb23631)
   box(f,.23,1.674,.213,.334,.075,.019,0x264372)
   for(let j of [-1,1]){
    box(f,.216*j,.687,.198,.41,.531,.039,0xc6c1b4)
    box(f,.216*j,.787,.221,.283,.074,.02,0x495967)
    for(let k=0;k<7;k++){
     let y=1.016+k*.09
     box(f,j*.217,y,.211,.416,.083,.032,k===4&&i===0?0xba3530:0xccc7bc)
     post(f,.084*j,y,.232,.018,.023,0x42423c).rotation.x=pi*.5
    }
   }
  }
 }
