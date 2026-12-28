// Street View source: Turquoise door and flag (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=VpLiV70JKKPU8dCcDS1k0Q&heading=52&pitch=6&fov=100
// Dark cedar duplex with the blue door, standing seams and narrow balcony.
// The attic lights and the side landing are clearest from the south.
{
 const q=group(-334.139,0,16.6,pi,p)
 const trim=0x25242c, cedar=0x292833,glassBlue=0x6e8094,teal=0x156a7b
 const d=10.168,w=9.728,H=6.203,rise=4.802
 box(q,0,.164,-d*.5,w,.304,d,0x776e65,'cement')
 box(q,0,(H+.312)*.5,-d*.5,w,H-.312,d,cedar,'cedar')
 for(let i of [-1,1]){
  const pitch=group(0,H+rise*.5,-d*.5+i*d*.25,0,q)
  pitch.rotation.x=i*Math.atan2(rise,d*.5)
  const length=Math.hypot(rise,d*.5)+.462
  box(pitch,0,0,0,w+.65,.158,length,0x6e7379,'tin')
  for(let j=-19;j<=19;j++)box(pitch,j*.266,.089,0,.036,.052,length,0x9b9487)
  for(let k of [-1,1])box(pitch,k*5.146,-.016,0,.102,.211,length,trim)
  box(pitch,0,-.041,i*(length*.5-.03),w+.566,.154,.094,trim)
  if(i>0)for(let s of [-1,1]){
   box(pitch,s*1.716,.159,-.248,.964,.172,1.266,trim)
   box(pitch,s*1.716,.249,-.248,.88,.042,1.19,0x718699,'glass')
  }
  const g=group(i*w*.5,0,-d*.5,i*pi*.5,q)
  face(g,[[-d*.5,H,0],[0,rise+H,0],[d*.5,H,0]],cedar,'cedar')
  box(g,0,H,.032,d+.117,.138,.128,trim)
  box(q,i*(w*.5-.051),H*.5,.037,.157,H,.134,trim)
  post(q,i*(w*.5-.322),H*.496,.164,.044,H*.98,0x7c7c7b)
  beam(q,[i*4.548,.231,.164],[i*4.579,.067,.548],.044,0x717371)
  if(i<0)continue
  pane(g,-1.827,8.028,.056,.711,1.27,1,trim)
  pane(g,2.012,7.713,.046,.647,1.176,1,trim)
  pane(g,.956,4.838,.046,.865,1.458,1,trim)
  const side=group(3.699,0,.055,0,g)
  entryGlass(side,.007,1.093,.02,trim)
  box(side,0,1.012,.629,1.789,.163,1.238,trim,'wood')
  steps(side,0,1.193,1.092,1.471,6,.262,trim,0x3e393b)
  for(let s of [-1,1]){
   post(side,.839*s,1.533,1.156,.063,3.035,trim)
   apartmentRail(side,.853*s,1.104,.581,1.101,pi*.5,trim)
  }
  porchRoof(side,0,3.383,2.206,1.638,.312,trim)
  // A trailing vine has climbed to the ridge. Each twig follows the side wall.
  for(let stem=0;stem<6;stem++){
   let x=-.912+range(-.117,.238),lim=range(6.414,10.467)
   for(let j=0;j<28;j++){
    let y=j*lim/28,t=y+lim/28,u=x+range(-.152,.184)-Math.max(0,j-18)*x*.024
    beam(g,[x,y,.125],[u,t,.125],.021,0x534833)
    for(let k=0;k<6;k++){
     let a=u+range(-.207,.199),b=t+range(-.23,.081),c=range(.144,.289)
     face(g,[[u,t,.129],[a-.071,b,c],[a,b-.102,c+.018],[a+.066,b,c]],pick([0x3e542c,0x585f29,0x6a722d,0x344c2c]))
    }
    x=u
   }
  }
 }
 post(q,0,H+rise+.087,-d*.5,.085,w+.692,0x706863).rotation.z=pi*.5
 chimneypot(q,-1.387,12.108,-5.226,.41,1.982,0x675351)
 const sash=(u,y,width,height,col,open=false)=>{
  box(q,u,y,.036,width+.218,height+.222,.092,trim)
  box(q,u,y,.109,width+.082,height+.074,.086,0x151719)
  const g=group(u-width*.5,y,.161,open?-.432:0,q)
  box(g,width*.5,0,0,width,height,.048,trim)
  box(g,width*.5,0,.027,width-.059,height-.067,.014,col,'glass')
  box(q,u,y-height*.5-.096,.123,width+.217,.061,.181,trim)
 }
 for(let k of [-1,1]){
  const u=2.504*k
  sash(u,2.447,.933,1.768,k>0?0x525a56:0x666863)
  for(let i=0;i<19;i++)box(q,u,3.259-i*.049,.201,.873,.009,.008,0x90908a)
  sash(u,5.129,.941,1.531,k>0?glassBlue:0x8495a9,k>0)
  sash(k*.279,5.077,.43,1.485,0x606e7b)
 }
 // Full-height turquoise storm door, a separate transom and two tall planters.
 box(q,0,2.027,.083,1.199,2.914,.164,trim)
 box(q,0,1.909,.184,.943,2.154,.073,teal)
 box(q,0,1.954,.233,.628,1.746,.046,0x81867f,'glass')
 box(q,0,3.214,.189,.878,.342,.043,0x8e9b99,'glass')
 post(q,.386,2.016,.251,.038,.151,0xcbc4af)
 box(q,0,.612,.763,1.953,.33,1.446,0x2a2931,'wood')
 for(let j=0;j<3;j++){
  box(q,0,.347-j*.094,1.583+j*.249,1.883,.623-j*.192,.253,trim,'wood')
 }
 for(let s of [-1,1]){
  box(q,s*.918,2.061,1.341,.153,2.964,.151,trim)
  box(q,s*.924,3.381,1.341,.198,.227,.191,0x363338)
  let x=s*.683
  part(q,new T.CylinderGeometry(.187,.13,.642,8),x,1.104,.643,1,1,1,0x302d36)
  const f=q.localToWorld(v(x,1.471,.648))
  for(let j=0;j<18;j++){
   let a=tau*r(),t=range(.039,.272)
   spray(f.x+Math.sin(a)*t,1.503+range(-.091,.142),f.z+Math.cos(a)*t,.093,.144,.088,pick([0x7c722b,0x6e6125,0xb2973f,0x793324]))
  }
  apartmentRail(q,.9*s,3.898,.771,1.399,pi*.5,trim)
  post(q,s*.913,4.368,1.473,.064,1.118,trim)
 }
 meterRail(q,-4.037,1.734,3,5.514)
 lightFixture(q,-.798,2.816,.238)
 for(let [y,w,h,d,c] of [[3.59,2.176,.255,1.534,trim],[3.726,2.291,.097,1.596,0x302e35],[3.811,2.413,.099,1.663,trim],[3.894,2.468,.057,1.697,0x746d66]])box(q,0,y,d*.5,w,h,d,c)
 apartmentRail(q,0,3.901,1.479,1.827,0,trim)
 for(let i=0;i<9;i++){
  let x=.198*(i-4)
  post(q,x,3.433,1.19,.01,.073,trim)
  post(q,x,3.381,1.19,.019,.049,0xf0c781)
 }
 // Cloth is pinned to the last 77 cm of the projecting staff. Rotate the
 // free edge downward, with pleats and a slight sideways curl at the hem.
 const bracket=group(.03,3.607,1.646,0,q)
 beam(bracket,[0,0,0],[-.237,1.562,1.115],.019,0x323339)
 const banner=mapleFlag(bracket,1.54,.77)
 if(banner){
  let cloth=new T.PlaneGeometry(1,1,24,12)
  const coords=cloth.attributes.position
  for(let j=0;j<coords.count;j++){
   let u=coords.getX(j)+.5,v=.5-coords.getY(j),a=.962-.392*v
   let fold=Math.sin(7.83*u+4.59*v)*(.037+.103*u)
   let wind=Math.min(1,u*7)
   coords.setXYZ(j,-.237*a-.165*u-.12*u*u+fold*wind,1.562*a-1.136*u+.066*wind*Math.sin(8.5*u+v*2.34),1.115*a+.553*u+.085*wind*Math.cos(10*u+v*3.27))
  }
  banner.scale.set(1,1,1)
  banner.geometry=cloth
 }
 apronLot(q,-5.03,5.013,.01,2.599,0x56412e,'mulch')
 for(let j=0;j<4;j++){
  let b=1.603+j*.278
  ribbon(q,-1.126,b,1.091,b,.269,0xcabeb0,'cement',.039)
 }
 plant(q,-4.619,1.347,1.095,2.12,0x69762c)
 plant(q,-3.68,.973,1.31,3.666,0x773938)
 plant(q,2.91,1.379,1.346,2.317,0x5c3942)
 plant(q,3.506,1.715,.896,2.06,0x683943)
 plant(q,2.313,1.618,.814,1.995,0x62424b)
 plant(q,3.864,.838,.831,1.148,0x494421)
 for(let s of [-1,1])for(let k=0;k<6;k++){
  let x=(1.428+k*.604)*s,z=range(1.91,2.271)
  fountainGrass(q,x,z,range(.311,.712),.473,[0x52632d,0x797b35,0x5b7226,0x9e903d],84)
 }
 // Sloping pickets, asphalt drive and two rows of trees visible beyond.
 apronLot(p,-346.227,-339.1,12.679,36.226,0x8b7771,'road')
 apronLot(p,-357.723,-346.2,14.374,36.241,0x948172,'lot')
 apronLot(p,-358.8,-351.76,12.987,27.927,0x877468,'road',.024)
 const fence=group(-351.532,0,14.648,-.022,p)
 for(let j=0;j<23;j++){
  const lean=.103+.043*Math.sin(j*.464)
  box(fence,j*.274+.118,1.047,0,.164,1.932,.052,0xd9d8cf,'wood').rotation.z=-lean
 }
 for(let y of [.399,1.766])box(fence,3.103+y*.105,y,.072,6.261,.131,.063,0xb5afa8,'wood')
 for(let j=0;j<=3;j++)box(fence,.09+j*2.024,1.013,.135,.126,2.032,.143,0xddd9cf,'wood').rotation.z=-.111
 gardenFringe(p,[-351.449,14.751],[-345.167,14.712],.296,.514,368,[0x506528,0x879446,0x425e28])
 park(p,-341.711,19.776,.063,0x373744)
 park(p,-342.31,26.162,.119,0xdeddd3,3)
 park(p,-348.52,17.979,pi-.192,0x25262e,3)
 grove(p,[[-344.421,15.844,4.712,1.526,0x889436],[-345.379,24.281,7.051,3.019,0x66832f],[-346.614,30.503,10.131,3.737,0x88672b],[-336.544,35.774,12.657,3.697,0x567431],[-350.013,36.397,9.861,3.983,0x384e28]])
 for(let j=0;j<8;j++)plant(p,-344.714,15.287+1.421*j,.883,2.217,0x485924)
}
