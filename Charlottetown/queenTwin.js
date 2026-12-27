// Street View source: Brick duplex on Queen (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=dE_bQdIcJI7e3uOi1M_CEw&heading=61&pitch=10&fov=81.13
// Brick duplex near Eden. Pale upper right bay, smaller brick gable
// at the left, two side porches and the pair of black slatted chairs.
{
 const save=seed
 seed=436438
 const q=frontage(street,193.42,12.66,5.87,11.84,6.75,1.25,0xece9dd,false,0x676569)
 const brick=0x975844,trim=0xece9da,charcoal=0x232426
 box(q,0,1.819,.057,5.91,3.316,.139,brick,'redBlock')
 const front=group(-1.445,0,.351,0,q)
 box(front,0,3.427,-.16,2.966,6.573,.376,brick,'redBlock')
 gable(front,2.991,3.728,6.638,.943,brick,0x6c6d71)
 face(front,[[-1.487,6.573,.039],[1.488,6.573,.039],[0,7.548,.039]],brick,'redBlock')
 for(let s of [-1,1]){
  box(front,s*1.321,6.519,.169,.44,.077,.349,trim)
  box(q,s*2.677,6.673,.261,.571,.086,.44,trim)
 }
 box(q,1.509,3.533,.116,2.917,.121,.118,trim)
 post(q,.052,3.371,.399,.042,6.713,trim)
 function twinWindow(q,x,y,z,brick,mode){
  const w=.883,h=1.416,f=group(x,y,z,0,q)
  box(f,0,0,.032,w+.128,h+.136,.106,trim)
  box(f,0,0,.087,w,h,.044,0x22282c)
  for(let s of [-1,1])box(f,0,s*.356,.111,w-.038,h*.5-.056,.026,mode<3?0x1f292e:0x4e5557,'glass')
  if(mode===1){
   for(let k=0;k<18;k++)box(f,0,.627-.032*k,.142,.841,.022,.018,0x89857a)
   for(let k=0;k<11;k++)box(f,0,-.063-.029*k,.142,.841,.017,.018,0x625a51)
  }else if(mode===2){
   for(let k=0;k<17;k++){
    const b=k/16,h=.44+.096*Math.sin(pi*b)+.024*Math.sin(6*pi*b)
    box(f,-.4+k*.05,.687-h*.5,.139,.049,h,.023,k%2?0x9a9586:0x877e71)
   }
  }
  for(let a of [-1,1])box(f,.144*a,.355,.164,.024,.666,.022,trim)
  for(let y of [0,.359])box(f,0,y,.164,w,y?.024:.052,.021,trim)
  if(brick)for(let i=0;i<14;i++){
   const tx=-.471+i*.0725
   box(f,tx,.868,.087,.066,.188,.159,pick([0x744137,0x8b4941,0x773129,0x71352c]))
   box(f,tx,-.831,.107,.065,.099,.176,0x71332a)
  }
 }
 // Slight projection of the brickwork above the window heads.
 for(let s of [-1,1]){
  const x=s*1.471,z=s<0?.389:.143
  twinWindow(q,x,2.086,z,true,s<0?1:2)
  twinWindow(q,x,5.076,z,s<0,0)
  const wing=group(s*4.027,0,-1.338,0,q)
  house(wing,2.315,10.608,6.088,1.064,0xe7e3d7,true,0x686970)
  for(let y of [2.024,4.927])twinWindow(wing,.53*s,y,.011,false,3)
  const side=group(s*1.167,0,-5.244,s*pi/2,wing)
  for(let a of [-2.64,.932])pane(side,a*s,2.347,.004,1.083,.591,2)
  if(s===1)powerMeter(side,-4.453,1.541,2.87)
  door(wing,-.652*s,.569,.021,0xe3e3da,true)
  box(wing,-.653*s,1.839,.164,.456,1.232,.032,0x445052,'glass')
  box(wing,-.656*s,1.911,.193,.044,1.172,.024,trim)
  box(wing,-.647*s,2.143,.192,.467,.031,.024,trim)
  box(wing,.021*s,1.524,.203,.373,.184,.168,0x383637)
  box(wing,.021*s,1.59,.26,.421,.063,.104,0x232324)
  porchRoof(wing,0,3.343,2.947,2.114,.633,0x68696d)
  box(wing,0,3.157,1.048,2.691,.119,2.102,trim)
  box(wing,0,.256,.942,2.431,.513,1.897,0x75655c,'wood')
  for(let i=0;i<17;i++)box(wing,0,.546,.083+.111*i,2.47,.082,.109,0xa5917d,'wood')
  for(let i=0;i<3;i++){
   const y=.512-.187*i
   box(wing,.05,y-.091,1.918+.261*i,2.385,.197,.273,0x655749,'wood')
   box(wing,.05,y,1.97+.261*i,2.497,.072,.322,0x998574,'wood')
  }
  const postX=1.127*s
  box(wing,postX,1.906,1.832,.117,2.668,.134,0x554937,'wood')
  post(wing,postX+.092*s,1.607,1.858,.034,3.109,trim)
  beam(wing,[postX+.093*s,2.884,1.861],[postX+.106*s,3.298,2.103],.033,trim)
  if(s===1){
   for(let j=0;j<3;j++)decal(wing,postX,1.488-.144*j,1.907,.116,.153,'436'[j],'rgba(0,0,0,0)','#f7edd1')
  }
 }
 // Garden chairs have a low scoop seat, flared back and wide arms.
 for(let a of [-1,1]){
  const seat=group(-4.087+a*.414,.601,-.029,-a*.198,q)
  for(let s of [-1,1]){
   box(seat,.283*s,.257,.177,.052,.513,.058,charcoal)
   box(seat,.262*s,.208,-.206,.056,.448,.066,charcoal).rotation.x=-.247
   box(seat,.294*s,.539,.041,.114,.048,.662,charcoal)
   box(seat,.246*s,.267,-.064,.061,.081,.709,charcoal).rotation.x=-.191
  }
  for(let j=-3;j<=3;j++){
   const h=.781-.013*j*j
   box(seat,j*.078,.297+h*.491,-.296,.064,h,.056,charcoal).rotation.x=-.223
   box(seat,0,.352-.011*j,-j*.076,.595,.049,.068,charcoal).rotation.x=-.14
  }
  box(seat,0,.592,-.292,.599,.063,.061,charcoal)
 }
 // Beds and contrasting hosta margins are visible between the paths.
 patch(q,0,.837,6.32,1.023,0x44362b,'washed',.034)
 for(let x of [-2.718,-.036,2.716]){
  gardenFringe(q,[x-.094,.966],[x+.084,.931],.249,1.018,178,[0x67702d,0x7f733d,0xa38958,0x887045])
 }
 for(let x of [-2.091,-.84,.714,2.067])hostaClump(q,x,.039,.949,.544,.498,0x45632a,0xb3b876,37)
 for(let s of [-1,1]){
  function trace(t,a){return [s*(4.125+.826*softstep(0,.924,t)+a*(.54+.126*Math.cos(2*pi*t))),.071+.027*t,1.04+t*4.731]}
  for(let j=0;j<13;j++){
   let u=j/13,v=(j+.99)/13
   face(q,[trace(u,-1),trace(u,1),trace(v,1),trace(v,-1)],s<0?0x94887b:0xb3a997,'cement')
  }
 }
 for(let j=0;j<13;j++){
  const z=6.947+j*1.327
  ribbon(street,182.351,z,182.326,z+1.322,.129,0xb9ad9b,'cement',.097)
  box(street,182.303,.049,z+.661,.118,.106,1.33,0x968470,'cement')
 }
 seed=save
}
