// Street View source: Hamilton Gray (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=lFNF5IpUO2we4FdLlDik3A&heading=296&pitch=15&fov=100
 {
  const sat=t=>T.MathUtils.clamp(t,0,1),lin=(a,b,x)=>a+(b-a)*sat(x)
  const bank=(x,z)=>{
   let atWall=lin(.498,1.037,(x+9.34)/10.66)
   if(x<-16.99)atWall=lin(.243,.498,(x+21.58)/4.59)
   if(x>20.95)atWall=lin(1.037,.701,(x-20.95)/5.581)
   let edge=pondZ(-160.407+.99911*x+.185,-1)-61.932+.0421*x
   let low=.027
   return lin(atWall,low,z/edge)
  }
  gardenSurface(a,-24.722,26.833,-.018,5.289,(x,z)=>[bank(x,z),.015,.015,.08],.254)
  pathSlope(a,-12.739,-.105,-12.739,4.827,6.397,bank,'lot',0xada096,17)
  for(let j=0;j<20;j++){
   let pt=(x,z)=>[x,bank(x,z)+.027,z]
   let fillet=t=>pt(-7.977-1.546*Math.sin(t*pi*.5),3.727-1.706*Math.cos(t*pi*.5))
   face(a,[pt(-9.642,2.015),fillet(j/20),fillet((j+1)/20)],0xa3958a,'lot')
  }
  for(let j=0;j<24;j++){
   let s=-10.955+j*.57,e=s+.572,pt=(x,z)=>[x,bank(x,z)+.034,z]
   face(a,[pt(s,-.061),pt(s,2.021+.357*sat((-s-7.121)/2)),pt(e,2.021+.357*sat((-e-7.121)/2)),pt(e,-.061)],0xa69a92,'lot')
  }
  pathSlope(a,-21.747,-.016,-21.747,1.901,1.738,bank,'cement',0xe1c9b5,2)
  // Parking lanes beside each of the two end walls. Separate height fields
  // let the west garage meet the low aisle and the shop sit on a plinth.
  const service=(x,z)=>lin(.091,.026,(-x-20.933)/3.214)
  gardenSurface(a,-26.341,-20.912,-20.486,0,(x,z)=>[service(x,z),1,1,0])
  for(let i=0;i<7;i++){
   pathSlope(a,-21.726,-1.613-2.968*i,-21.726,1.336-2.968*i,1.61,service,'cement',0xccbbac,2)
  }
  box(west,-9.529,.142,1.642,.195,.262,.128,0xdac4ad)
  for(let x of [-17.713,-10.689])post(west,x,.532,1.128,.091,.982,0xe3ae32)
  apronLot(a,-41.354,-20.824,-30.352,4.932,0xbdb2aa,'washed',.0277)
  // Keep the aisle clear opposite the two rolling doors
  for(let [z,t,k,angle] of [[-1.571,0x22242b,0,.047],[-8.931,0x737579,0,-.034],[-10.736,0xb9c5cc,1,.027],[-21.807,0x32394c,1,-.083],[-24.817,0xedece4,0,.028],[-27.818,0x383939,3,-.051]]){
   let x=z<-20?-24.1:-25.221
   park(a,x,z===-10.736?-11.811:z,-pi/2+angle,t,k)
  }
  for(let i=0;i<11;i++){
   patch(a,-36.847,-28.972+i*2.791,5.044,.092,0xd7c6ae,'plain',.041)
   if(i===2||i===7||i>=9)continue
   park(a,-36.778+range(-.294,.251),-27.616+2.791*i,(i===6?pi*.5:-pi*.5)+range(-.06,.06),[0xe3dedc,0x393838,0x42413f,0x393f44,0xdedbd5,0xbcb6a2,0x31343a,0x30313a,0x333940][i],i%4)
  }
  patch(p,-198.493,62.699,6.576,5.946,0x999456,'grass',.1)
  fence(p,-201.77,63.661,-201.732,33.636,1.257,0x817465)
  fence(p,-201.746,63.661,-196.244,63.661,1.177,0x867c6e)
  for(let j=0;j<13;j++){
   let h=range(2.767,4.739)
   columnFir(p,-201.936+range(-.232,.21),33.298+j*2.501,range(.701,1.028),h,pick([0x52622f,0x424e22,0x535924]))
  }
  for(let k=0;k<13;k++)columnFir(p,-201.64+k*1.731,31.959,.951,range(2.57,3.67),0x49592d)
  for(let k=0;k<4;k++)columnFir(p,-201.617+k*1.735,63.887,.798,range(1.588,2.697),0x556a39)
  for(let j=0;j<7;j++)container(p,-202.89+range(-.137,.179),62.868-j*.923,j%3===1?0x354836:0x272730)
  part(p,new T.CylinderGeometry(.039,.203,.743,12),-200.424,.459,55.334,1,1,1,0xf86222)
  box(p,-200.424,.082,55.334,.475,.056,.475,0x3b3938)
  const high=(x,z)=>lin(.979,.228,(x-22.743)/12.872)-.115*sat(-z/22)
  const eastHeight=(x,z)=>lin(high(x,z),.063,(z-.197)/3.671)
  gardenSurface(a,20.912,36.292,-27.112,4.134,(x,z)=>[eastHeight(x,z),1,1,0],.423)
  for(let j=0;j<25;j++){
   let s=20.904+.599*j,e=s+.607
   pathSlope(a,(s+e)/2,-27.136,(s+e)/2,3.997,.612,eastHeight,'lot',0xc4b6ac,26)
  }
  pathSlope(a,21.711,-19.111,21.711,.287,1.672,(x,z)=>high(x,z)+.038,'cement',0xeacbb2,12)
  for(let x of [1.22,1.875,5.681,6.498]){
   let pot=group(x,1.021,.666,0,east)
   part(pot,new T.CylinderGeometry(.227,.143,.444,10),0,.184,0,1,1,1,0x212222)
   post(pot,0,.421,0,.241,.06,0x232321)
   floweringBorder(pot,[[-.147,0],[.17,.03]],.443,.44,0x46551b,[0xf4deac,0xe18881,0xf1eedc,0xdf9997])
  }
  for(let j=0;j<7;j++)pathSlope(a,28.577,-24.461+j*2.92,33.611,-24.461+j*2.92,.081,(x,z)=>eastHeight(x,z)+.017,'plain',0xe2d4c0,5)
  fence(a,35.559,1.851,35.559,-26.419,1.832,0x938777)
  fence(a,35.559,-26.419,19.314,-26.419,1.762,0x928477)
  for(let j=0;j<11;j++){
   plant(a,19.782+1.395*j,-25.631,.837,range(1.106,1.896),pick([0x7f792c,0x9b7046,0x836b34]))
  }
  for(let j=0;j<12;j++){
   let u=group(34.811,high(34.822,-2*j),-2*j,0,a)
   gardenFringe(u,[0,-.921],[0,.911],.249,.986,121,[0x5c7130,0xb8995d,0x8c8541])
   floweringBorder(u,[[0,-.819],[-.341,.28]],.397,.697,0x698039,[0xe68992,0xc9577a,0xead394,0xd69284])
  }
  for(let [x,z,side,height] of [[-23.06,1.834,-1,5.549],[24.095,2.917,1,6.156],[33.951,.492,-1,4.038],[-5.786,3.279,0,5.727],[8.685,3.078,0,6.218],[1.117,3.29,2,0]]){
   let level=x>23?eastHeight:bank,base=level(x,z)
   let spot=group(x,base,z,0,a)
   let pt=(th,radius)=>{
    let u=(side===2?1.544:side?1.477:.786)*radius*Math.cos(th)+side*(side===2?0:.567)
    let v=(side===2?.978:side?1.128:.651)*radius*Math.sin(th)
    return [u,level(x+u,z+v)-base+.062,v]
   }
   for(let j=0;j<30;j++){
    let l=j*pi/15,m=(j+1)*pi/15
    face(spot,[pt(l,0),pt(l,1),pt(m,1)],0x4c3930,'lot')
   }
   if(height){
    post(spot,0,.349*height,0,.061,height*.738,0x8e725c,'wood')
    for(let s of [-1,1]){
     post(spot,s*.555,.605,.125,.021,1.513,0x282a26)
     beam(spot,[s*.555,1.253,.122],[0,1.402,0],.008,0x303231)
    }
    for(let j=0;j<35;j++){
     let t=j/35,a=j*2.4,wide=range(.393,.794)*(.558+Math.sin(pi*.951*t)*.683)
     let y=(.288+.652*t)*height,u=wide*Math.cos(a),v=wide*Math.sin(a)
     beam(spot,[0,y*.758,0],[u,y,v],.019,0x765c47)
     onSite(spot,u,v,(x,s)=>sprigColumn(x,s,base+y,.397,.636,pick([0x787526,0x5f6929,0x73783d,0xb19242,0x606a28])))
    }
   }
   if(side===2){
    for(let j=0;j<7;j++){
     let u=-1.146+j*.392
     onSite(spot,u,0,(x,s)=>sprigColumn(x,s,base+.402,.369,.323,0x42502a))
    }
    for(let j=0;j<6;j++){
     onSite(spot,-.525+j*.216,.066,(x,s)=>sprigColumn(x,s,base+.725,.361,.41,pick([0xb4b470,0x9e9f61,0x909047])))
    }
   }else if(side){
    for(let i=0;i<3;i++){
     let u=(.518+i*.391)*side
     gardenFringe(spot,[u,-.498],[u+.078,.107],.229,range(.973,1.379),129,[0x827f35,0xbdb070,0x89773f,0x566b2c,0xbb874e],(a,b)=>level(x+a,z+b)-base+.043)
    }
   }
   let rock=new T.DodecahedronGeometry(1,0)
   let n=side===2?6:side?2:0
   for(let j=0;j<n;j++){
    let u=n===6?-1.221+.469*j:side*(.84+.514*j),v=n===6?.765-u*u*.21:.508
    let o=part(spot,rock,u,level(x+u,z+v)-base+.171,v,range(.247,.356),range(.223,.323),.264,pick([0xaf724a,0x916145,0xae7c55,0x9c5840]))
    o.rotation.set(range(-.481,.352),range(0,3),range(-.316,.278))
   }
  }
  hydrant(group(0,bank(14.566,2.96)-.051,0,0,a),14.566,2.96)
 }
