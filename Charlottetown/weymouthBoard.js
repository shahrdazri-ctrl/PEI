// Street View source: Roadwork trailer (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=LeRxSVBWtS4UFAGtARL92g&heading=280&pitch=-9&fov=100
// Portable message board at the park corner. From the square we see
// three lines of amber lights. The two views farther down Weymouth
// show the frame, tongue, outriggers and storage box behind the panel.
{
 const save=seed
 seed=392745
 const q=group(147.353,.119,209.785,pi-.049,euston)
 const paint=0xca5f2d,dark=0x272929,steel=0x9e9991,red=0x9d3223
 recordParcel(q,-.254,0,3.681,1.764,false,2)
 // The tow bar extends toward the curb. A pair of wheels is set back
 // toward the concrete walk, inside the far legs of the frame.
 for(let d of [-1,1]){
  box(q,.071,.461,.411*d,3.167,.122,.113,paint)
  beam(q,[-1.436,.473,.416*d],[-2.062,.453,.016*d],.046,paint)
  const tire=group(.768,.304,d*.656,0,q)
  part(tire,new T.TorusGeometry(.223,.088,9,24),0,0,0,1,1,1.34,0x232322)
  post(tire,0,0,0,.165,.167,0x1c1b1a).rotation.x=pi*.5
  post(tire,0,0,d*.091,.141,.029,steel).rotation.x=pi*.5
  post(tire,0,0,d*.124,.066,.079,dark).rotation.x=pi*.5
  for(let i=0;i<6;i++)post(tire,.106*Math.cos(tau*i/6),.106*Math.sin(tau*i/6),.113*d,.018,.013,0x473731).rotation.x=pi*.5
  for(let i=0;i<12;i++){
   const a=.119+(i+.5)*(pi-.238)/12
   box(tire,Math.cos(a)*.376,Math.sin(a)*.376,0,.111,.034,.301,paint).rotation.z=a-pi*.5
  }
  box(q,.063,.541,d*.434,2.953,.046,.184,0xad5831)
  for(let a of [-1.314,-.645,.223,1.472]){
   box(q,a,.481,d*.475,.178,.051,.017,0xe9ddc0)
   box(q,a+.16,.481,d*.475,.138,.051,.017,red)
  }
  for(let s of [-1,1]){
   const u=s*1.629,z=.857*d
   box(q,u,.448,d*.62,.086,.077,.549,paint)
   post(q,u,.27,z,.023,.502,steel)
   post(q,u,.029,z,.078,.031,0x6c6e6d)
   post(q,u,.453,z,.038,.164,0x544940)
   beam(q,[u-.059,.537,z],[u+.067,.537,z],.014,dark)
  }
 }
 box(q,-1.924,.447,0,.876,.098,.104,paint)
 box(q,-2.344,.455,0,.263,.086,.148,0x4a4946)
 post(q,-2.353,.513,0,.048,.022,steel)
 for(let i=0;i<13;i++){
  const a=i/12
  post(q,-1.91-.446*a,.415-.279*Math.sin(pi*a),.123,.031,.046,0x4c4a45).rotation.x=i%2?pi*.5:0
 }
 box(q,-1.346,.746,-.454,.928,.333,.449,paint)
 box(q,-1.346,.922,-.454,.982,.068,.481,0xaa4928)
 for(let u of [-1.519,-1.218])box(q,u,.826,-.687,.047,.113,.027,0x4e4c46)
 box(q,0,1.344,-.227,.173,1.746,.218,paint)
 post(q,0,2.34,-.231,.091,.477,steel)
 box(q,0,1.599,-.009,3.154,1.735,.194,0x363537)
 box(q,0,1.605,-.116,3.049,1.647,.068,0x1c1e20)
 for(let s of [-1,1]){
  const u=s*1.523
  box(q,u,1.607,-.163,.067,1.779,.048,0x151a1d)
  for(let y of [.848,2.374])box(q,u,y,-.192,.121,.031,.026,0xccc8b4)
  box(q,s*.407,1.57,-.181,.066,1.663,.053,0x8e482c)
  decal(q,s*1.018,1.943,-.166,.649,.157,'VER-MAC','#1b1d20','#ece6cc',pi)
  box(q,s*1.017,1.778,-.172,.493,.099,.027,0xd6ad79)
  box(q,s*1.017,1.773,-.191,.336,.061,.021,red)
 }
 const panel=group(0,2.514,-.182,0,q)
 panel.rotation.x=.042
 box(panel,0,0,0,2.816,.056,1.127,0x999690)
 for(let i=-6;i<=6;i++)for(let j=-2;j<=2;j++)box(panel,i*.212,.034,j*.207,.205,.013,.201,0x2d3940)
 for(let u of [-1.493,-.528,.528,1.493])box(q,u,1.607,.096,.026,1.632,.042,0x292526)
 const glyphs={
  R:[30,17,17,30,20,18,17],O:[14,17,17,17,17,17,14],A:[14,17,17,31,17,17,17],D:[30,17,17,17,17,17,30],
  W:[17,17,17,21,21,21,10],K:[17,18,20,24,20,18,17],H:[17,17,17,31,17,17,17],E:[31,16,16,30,16,16,31]
 }
 sign(q,0,1.597,.116,3.087,1.666,'#272626',(g,t)=>{
  for(let [row,line] of ['ROAD','WORK','AHEAD'].entries()){
   for(let i=0;i<line.length;i++)for(let j=0;j<7;j++)for(let l=0;l<5;l++){
    const a=1.544+(i-(line.length-1)*.5)*.412+(l-2)*.068
    const y=.274+row*.551+j*.062-.186
    const on=glyphs[line[i]][j]&(1<<(4-l))
    if(on){
     g.fillStyle='#6c4833';g.beginPath();g.arc(a,y,.039,0,tau);g.fill()
    }
    g.beginPath();g.fillStyle=on?'#ffac52':'#333030';g.arc(a,y,.027,0,tau);g.fill()
    if(on){
     g.fillStyle='#ffd88a';g.beginPath();g.arc(a,y,.014,0,tau);g.fill()
    }
   }
  }
 })
 seed=save
}
