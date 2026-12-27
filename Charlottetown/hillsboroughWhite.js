// Street View source: Hipped roof and dormer (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=UMFbaBR3uwgeRO2B4jhLoA&heading=54&pitch=10&fov=79.98
// Last frontage before Fitzroy. The roof carries two stacks and a shallow
// gabled dormer. A continuous shadow board and small blocks run under it.
{
 const p=hillsborough,q=group(-102.73,0,14.13,pi,p),save=seed
 seed=10517223
 const w=13.56,d=11.187,h=7.046
 const clap=0xe4e3db,frame=0x494b4c,smoke=0x242a2d,slate=0x454347
 walls(q,w,d,h,clap,.382)
 // Two oblique views show the broad upper deck, with only a small
 // inward jog at each end. The eaves are much wider than the cornice.
 const lo=[[-7.121,h,.337],[7.121,h,.337],[7.121,h,-d-.337],[-7.121,h,-d-.337]]
 const hi=[[-5.635,11.194,-2.654],[5.693,11.194,-2.654],[5.693,11.194,-d+2.524],[-5.635,11.194,-d+2.524]]
 for(let i=0;i<4;i++){
  const j=(i+1)%4
  if(i===1){
   // Close the hip against the asymmetrical gable without a strip of
   // shingles below the attic windows viewed from the other street.
   const ridge=[7.121,11.329,-4.621],bend=[7.121,8.503,-8.124]
   for(let tri of [[lo[i],ridge,hi[i]],[ridge,hi[j],hi[i]],[ridge,bend,hi[j]],[bend,lo[j],hi[j]]])face(q,tri,0x5b5a5b,'roof')
  }else face(q,[lo[i],lo[j],hi[j],hi[i]],0x5b5a5b,'roof')
  beam(q,lo[i],hi[i],.042,0x676460)
 }
 face(q,hi,slate,'roof')
 for(let side of [-1,1]){
  const a=group(0,h,side>0?.175:-d-.175,side>0?0:pi,q)
  box(a,0,-.194,0,w+.161,.338,.392,0x383a3b)
  box(a,0,-.027,.158,w+.426,.129,.189,0xc1c1bf)
  for(let j=-13;j<=13;j++)box(a,j*.496,-.244,.187,.078,.271,.272,frame)
  if(side>0)continue
  const b=group(side*(w*.5+.139),h,-d*.5,side*pi/2,q)
  box(b,0,-.194,0,d+.472,.338,.346,0x383a3b)
  box(b,0,-.034,.148,d+.669,.129,.165,0xb8b7b4)
  for(let j=-11;j<=11;j++)box(b,j*.496,-.244,.168,.078,.268,.291,frame)
 }
 chimneypot(q,-3.993,11.982,-4.092,.432,3.691,0x945443)
 chimneypot(q,1.914,12.244,-4.219,.572,3.617,0x724937)
 const dormer=group(.083,7.759,-.174,0,q)
 box(dormer,0,.622,-1.643,2.741,1.416,3.361,clap,'side')
 pediment(dormer,0,1.239,.061,3.141,1.523,3.041,clap,frame,slate,'side',.197)
 for(let s of [-1,1]){
  box(dormer,s*1.203,.666,.072,.216,1.299,.163,clap,'side')
  pane(dormer,s*.803,.613,.09,.418,1.146)
  box(dormer,s*.786,.284,.209,.354,.471,.021,0x22272c,'glass')
 }
 box(dormer,0,.611,.097,1.143,1.249,.12,white)
 box(dormer,0,.611,.159,.96,1.127,.024,0x74838b,'glass')
 drape(dormer,0,.616,.99,1.127,.179,0xaba7a4,.273)
 box(dormer,0,-.024,.097,2.771,.095,.372,white)
 for(const [i,x] of [-4.664,-2.544,.149,2.831,5.12].entries()){
  for(let y of [5.674,2.784]){
   if(i===2&&y<4)continue
   const a=group(x,y,.048,0,q)
   box(a,0,0,0,1.047,1.746,.065,frame)
   pane(a,0,0,.015,.722,1.433,1,0xe1e4df)
   box(a,0,-.871,.067,1.139,.068,.168,frame)
   if(i<2&&y<4)drape(a,0,0,.703,1.385,.112,0x898583,.296)
   if(y>4&&i===0)beam(a,[-.275,.617,.139],[.286,.095,.132],.017,0xabb0a9)
   if(i===2)box(a,0,-.337,.124,.635,.599,.011,0x303639,'glass')
  }
 }
 const e=group(-.012,0,1.676,0,q)
 box(e,0,1.867,-.829,3.372,3.732,1.714,clap,'side')
 box(e,0,3.761,-.692,3.684,.236,2.135,frame)
 box(e,0,3.907,-.707,4.114,.102,2.344,0x353536)
 box(e,0,3.973,-.717,4.237,.054,2.423,0xcac9c0)
 box(e,0,1.934,.053,2.021,2.933,.109,frame)
 box(e,0,1.977,.114,1.872,2.698,.032,0x151b1e,'glass')
 box(e,0,2.831,.139,1.891,.093,.037,frame)
 for(let i of [-1,1]){
  pane(group(1.702*i,0,-.813,i*pi*.5,e),0,2.337,.04,.624,1.44,1,frame)
  box(e,i*.848,1.687,.152,.086,2.232,.034,frame)
  box(e,i*.553,1.922,.163,.086,2.789,.043,frame)
  box(e,i*.364,1.664,.188,.062,2.21,.042,clap)
  box(e,i*1.607,2.126,.036,.095,3.119,.046,white)
  for(let j=0;j<4;j++)box(e,i*.687,.912+j*.511,.186,.281,.044,.041,frame)
 }
 box(e,0,1.659,.18,.696,2.095,.044,0x252b2f,'glass')
 for(let y of [.62,1.681,2.751])box(e,0,y,.214,.864,.073,.046,white)
 post(e,.265,1.591,.239,.043,.092,0x8d7d5a).rotation.x=pi*.5
 lightFixture(e,-1.255,2.438,.077)
 box(e,1.278,2.511,.094,.177,.271,.17,0x222425)
 box(e,1.279,1.762,.091,.428,.193,.182,0x252523)
 box(e,1.279,1.874,.116,.476,.036,.254,0x3b3836)
 box(e,0,.331,.625,3.404,.621,1.156,0x878784,'cement')
 steps(e,1.013,1.181,.636,1.414,3,.315,0x31322f)
 for(let [a,b] of [[-1.619,.311],[1.622,1.716]]){
  const len=b-a,n=Math.max(1,Math.round(len/.146))
  for(let i=0;i<=n;i++)post(e,a+i*len/n,1.036,1.186,.015,.845,0x2f3031)
  beam(e,[a,1.454,1.186],[b,1.454,1.186],.029,0x252625)
 }
 pathSlope(e,1.036,2.046,1.663,4.93,1.224,.109,'cement',0x998777)
 for(let side of [-1,1]){
  for(let j=0;j<3;j++){
   plant(q,side*(2.692+1.649*j),1.274,1.351,2.215+range(-.166,.233),pick([0x344e1c,0x374621,0x3b5625]))
  }
 }
 const lawn=(x,z)=>.078+.035*Math.min((z-7.491)*.27,1)
 gardenSurface(p,-112.436,-96,7.501,14.391,(x,z)=>[lawn(x,z),.316+.114*Math.sin(2.433*x+z),0,0])
 for(let [u,t,b] of [[-.906,3.381,.685],[-.532,3.576,.618],[-.26,3.691,.459]]){
  hydrangea(q,u,t,b+.139,b,0x7d902b,[0x979b31,0x9ab23b,0xc7cc5f,0x95a741])
 }
 gardenFringe(q,[-1.561,3.742],[.382,3.773],.241,.327,176,[0x9ba734,0x687c25,0xbabe4e],()=>.127)
 container(p,-105.853,9.523,0x31352f)
 container(p,-106.578,9.574,0x383f32)
 const end=group(w*.5,0,0,pi*.5,q)
 drain(end,.137,6.835)
 box(end,3.012,3.696,.045,1.123,.719,.074,frame)
 pane(end,3.012,3.696,.101,.837,.481,1,0xbfc1bd)
 box(end,4.137,.249,.052,1.373,.356,.169,0x2a2c2b)
 for(let i=0;i<5;i++)box(end,3.654+i*.246,.213,.144,.021,.339,.029,0x656154)
 onSite(p,-112.674,10.493,(u,s)=>tree(u,s,16.382,5.166,0x596023,36,1.147,.381))
 seed=save
}
