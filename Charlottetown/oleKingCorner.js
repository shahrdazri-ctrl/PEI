// Street View source: Park-side pole and traffic sign (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=0jqWKH2iv-mXRV9Q7KsPaw&heading=137&pitch=0&fov=100
// The same eastbound sign seen from the park and from No. 3. The black
// post stands clear of the guy wire. Its two street blades cross above it.
{
 const p=euston,save=seed
 seed=469602
 const dark=0x27282a,galv=0x969593,white=0xe2dfd5
 const q=group(8.021,0,197.554,.041,p)
 post(q,0,1.55,0,.033,3.129,dark)
 box(q,0,2.309,0,1.182,.561,.057,white)
 for(let k of [0,1]){
  sign(q,0,2.309,k?-.032:.032,1.119,.51,'#131313',(g,t)=>{
   g.beginPath();g.fillStyle='#f6f2e8'
   for(let [u,y] of [[.043,.255],[.29,.037],[.29,.12],[1.062,.12],[1.062,.392],[.29,.392],[.29,.474]])g.lineTo(k?u:1.119-u,y)
   g.fill()
   t('ONE WAY',k?.681:.438,.268,.139,.665,'#141414')
  },k*pi)
  const blade=group(k?.505:0,2.818+.201*k,0,k?0:pi*.5,q)
  box(blade,0,0,0,1.175,.205,.055,0x312424)
  for(let side of [0,pi])sign(blade,0,0,.032*Math.cos(side),1.143,.181,'#492b27',(g,t)=>{
   g.fillStyle='#e4d7c5';g.beginPath();g.arc(.08,.092,.067,0,tau);g.fill()
   g.fillStyle='#395344';g.beginPath();g.arc(.08,.092,.054,0,tau);g.fill()
   t(k?'HILLSBOROUGH':'OLE KING SQ.',.637,.097,.125,.976)
  },side)
 }
 const post2=group(22.773,0,186.226,.09,p)
 post(post2,0,1.34,0,.027,2.667,galv)
 for(let y of [2.396,1.908]){
  const green=y>2
  box(post2,0,y,.024,.354,.488,.029,galv)
  sign(post2,0,y,.042,.342,.473,'#f8f6f0',(g,t)=>{
   t('P',.171,.13,.167,.182,'#242329')
   g.strokeStyle=green?'#106842':'#a03221';g.lineWidth=.023
   g.beginPath();g.arc(.171,.13,.103,0,tau);g.stroke()
   if(!green){g.beginPath();g.moveTo(.096,.052);g.lineTo(.241,.201);g.stroke()}
   t(green?'2 hr':'DRIVEWAY',.171,.329,green?.083:.064,.31,'#252629')
   t(green?'←':'→',.171,.421,.125,.269,'#1b191a')
  })
 }
 // Transformer, telephone leads and brace wire beside the crossing.
 powerRun(p,[[11.01,197.332,10.578,true],[38.622,196.872,10.963,false,true]],[6.548,6.746,8.129,10.163],.537,-1)
 powerRun(hillsborough,[[-159.054,-7.818,10.41,null],[-197.09,-8.32,10.76,false,true]],[6.004,6.149,6.846,9.761],.482,1)
 for(let [x,z,h,rot] of [[11.01,197.332,10.578,0],[38.622,196.872,10.963,0],[-8.32,197.09,10.76,pi*.5]]){
  const arm=group(x,h-.518,z,rot,p)
  box(arm,0,0,0,.128,.121,2.649,0x867156,'barkpole')
  for(let t of [-1,1]){
   beam(arm,[0,-.455,0],[0,-.054,.827*t],.028,0x73706a)
   for(let u of [.917,1.194])post(arm,0,.13,t*u,.046,.157,dark)
  }
 }
 for(let y of [6.548,6.792,10.092])serviceLine(p,[-8.318,y+.182,197.091],[11.02,y,197.342],.391,y>8?.013:.022)
 for(let y of [6.413,6.49])serviceLine(p,[11.006,y,197.349],[17.44,6.039,182.137],.327)
 const coil=group(17.427,5.967,182.338,0,p)
 for(let i=0;i<2;i++)for(let j=0;j<16;j++){
  const at=k=>[(.103+.048*i)*Math.cos(k*tau/16),.181*Math.sin(k*tau/16),.021*i]
  beam(coil,at(j),at(j+1),.012,0x313337)
 }
 beam(p,[11.032,8.115,197.336],[9.127,.034,197.788],.014,0x716f66)
 beam(p,[9.654,2.251,197.662],[9.124,.082,197.78],.036,0xe0b74f)
 const transformer=group(-8.32,0,197.088,pi*.5,p)
 box(transformer,0,2.019,.142,.359,.434,.029,0xc38930)
 sign(transformer,0,2.019,.161,.346,.422,'#ebb334',(g,t)=>{
  t('NO',.173,.076,.086,.286,'#262521')
  t('DUMPING',.173,.166,.097,.311,'#262521')
  t('Violators will be',.173,.288,.058,.31,'#262521')
  t('Prosecuted',.173,.362,.059,.273,'#262521')
 })
 permitSign(transformer,0,.178,0,true)
 decal(p,38.481,2.036,196.884,.393,.443,'2 HR','#d7d2c8','#2f3837',-pi/2)
 grate(p,32.919,191.654,.271)
 // Parked vehicles follow the curb, leaving the eastbound lane open.
 for(let a of [[3.114,200.606,pi+.005,0xf1f0ed,1],[3.076,206.232,pi-.025,0x23262e,0],
  [-6.931,188.948,.012,0xa6b0bc,4],[13.798,189.65,pi*.5+.021,0xedece6,1],
  [15.377,195.873,pi*.5-.036,0xebeae3,0],[20.908,195.928,pi*.5+.014,0x565965,0],
  [27.761,196.031,pi*.5-.018,0x202637,0],[34.075,195.947,pi*.5+.03,0x484853,0]])park(p,...a)
 seed=save
}
