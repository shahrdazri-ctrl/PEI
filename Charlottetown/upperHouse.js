// Street View source: Upper Prince corner (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=FdFZqw-DcuOBsEypWXo_0A&heading=65&pitch=0&fov=98.48
// Two unlike white end buildings. The extra bay on the north side has
// a lower roof and individual meters. The south steps rise away from the road.
{
 const oak=0x9c8d79,pearl=0xece8db
 const a=frontage(p,120.857,-4.826,10.527,12.314,6.523,1.596,pearl,true,0x878a8a,.484)
 box(a,0,.295,.011,10.471,.352,.074,0xad7666,'redBlock')
 for(let i of [-1,1]){
  for(let y of [2.053,4.966])pane(a,i*3.134,y,.018,1.357,1.201,2)
  let side=group(i*5.28,0,-5.952,i*pi*.5,a)
  for(let y of [2.187,4.986])for(let u of [-3.677,1.164])pane(side,u,y,.02,1.469,1.146,2)
  box(a,i*5.153,3.275,.124,.093,6.544,.082,white)
  beam(a,[i*5.12,.119,.111],[i*5.147,.083,.741],.051,white)
 }
 porchRoof(a,0,2.978,1.577,.746,.411,0x6d6864)
 door(a,0,.573,.033,0x7e8b91,true)
 for(let i of [-1,1])gooseneck(a,i*.788,2.474,.005)
 decal(a,.751,1.935,.151,.246,.159,'21','#e4ddcf','#333')
 box(a,0,.28,.715,1.691,.574,1.443,oak,'wood')
 for(let j of [-1,1]){
  for(let i=0;i<3;i++)box(a,j*(.983+.273*i),.093*(3-i),.737,.282,.186*(3-i),1.43,oak,'wood')
  for(let k=0;k<8;k++){
   let u=.754+k*.118,h=1.286-k*.075
   box(a,j*u,h*.5,1.423,.086,h,.092,0x8e826f,'wood')
  }
  beam(a,[j*.736,1.31,1.429],[j*1.612,.766,1.429],.042,0x837865)
 }
 for(let i=-7;i<=7;i++)box(a,.106*i,.89,1.422,.084,.757,.078,oak,'wood')
 box(a,0,1.293,1.421,1.636,.062,.113,oak)
 meterRail(a,4.756,1.023,2,6.422)
 let slab=0xb5a796
 for(let j=0;j<7;j++)for(let k=0;k<2;k++)patch(p,119.543+j*.613,-3.998+k*.607,.592,.576,slab,'cement',.063)
 for(let k=0;k<20;k++)plant(p,range(115.72,119.166),range(-4.511,-4.247),.227,.371,0x617231)
 post(p,126.657,.46,6.791,.058,.92,0xe5e5df)
 const ext=frontage(p,129.936,-5.015,7.738,12.423,5.808,1.289,0xe9e6dd,true,0x797872,.322)
 for(let y of [1.999,4.736])for(let u of [-2.444,-.032])pane(ext,u,y,.026,.559,1.29)
 meterRail(ext,2.682,1.787,6,5.683)
 for(let k=-3;k<3;k++){
  let x=2.801+.269*k
  box(ext,x,.84,.144,.033,1.686,.04,0x666965)
 }
 const extWall=group(3.911,0,-6.118,pi*.5,ext)
 for(let u of [-4.837,-1.676,.866,3.717]){
   let w=u>3?1.037:.542
   pane(extWall,u,4.791,.027,w,1.076,u>3?2:1)
   if(u>0)pane(extWall,u,1.997,.027,w,1.089,u>3?2:1)
 }
 door(extWall,-4.869,.225,.075,0x565760,true)
 lightFixture(extWall,-4.045,2.15,.071)
 decal(extWall,-4.012,1.741,.162,.476,.235,'155','#edeee6','#333333')
 box(extWall,-4.495,.133,.573,1.799,.219,1.226,0xc8b8ac,'cement')
 for(let i=0;i<5;i++)post(extWall,-4.372+i*.276,.451-i*.059,1.094,.041,.903-i*.107,0x565b5f)
 beam(extWall,[-4.445,.967,1.098],[-3.067,.413,1.098],.052,0x575454)
 apronLot(p,134.057,139.061,-21.725,-3.363,0xd6c8b3,'washed',.028)
 stallRow(p,136.416,-4.713,6,2.764,4.813,pi*.5,0xddc693)
 for(let [u,c] of [[-12.881,0xb9272b],[-15.805,0x273e7c]])park(p,136.817,u,(u<-13?-.5:.5)*pi,c,3)
 const corner=group(134.964,0,7.986,pi,p)
 walls(corner,8.755,13.642,6.663,0xeaeae6,.106)
 // Shallow monopitch roof and dark metal trim.
 let e=0x3a424e
 box(corner,0,7.062,-6.614,9.443,.149,14.459,e,'tin').rotation.x=-.076
 for(let d of [-.014,-13.636]){
  let ht=d< -1?6.469:7.649
  box(corner,0,ht,-.021+d,9.485,.281,.172,e)
  if(ht>7)box(corner,0,6.995,d,8.756,1.219,.129,0xeaeae6,'side')
 }
 for(let s of [-1,1]){
  box(corner,s*4.429,3.959,-.082,.107,7.457,.131,e)
  box(corner,s*4.683,7.056,-6.696,.096,.234,14.542,e).rotation.x=-.076
  face(corner,[[s*4.385,6.463,0],[s*4.385,7.66,0],[s*4.385,6.463,-13.63]],0xf0eee5,'side')
 }
 // Taller white siding wraps around the low basement windows.
 for(let h of [.622,3.114,5.964]){
   let dh=h<1?.598:1.181
   pane(corner,2.431,h,.074,1.344,dh,2)
   pane(corner,.137,h,.071,.587,h<1?.555:.629)
 }
 meterRail(corner,-1.628,1.984,3,4.93)
 const side=group(4.392,0,-7.703,pi*.5,corner), end=group(-4.387,0,-7.703,-pi*.5,corner)
 // The entrance toward Upper Prince is a tall projecting box and two wood balconies.
 // From this wall +x points toward Allen Street.
 const trim=0x34383f
 box(end,.915,3.415,.021,13.518,6.699,.081,0xbfb9b6,'side')
 box(end,.937,7.114,.053,13.531,1.729,.118,trim,'tin')
 box(end,.927,7.955,.178,14.013,.171,.697,trim)
 box(end,.927,7.543,-.261,13.524,.794,.691,trim,'tin')
 const southWall=group(0,0,-13.647,pi,corner)
 pane(southWall,2.873,2.866,.073,.86,1.164)
 pane(southWall,2.873,5.786,.073,.93,1.176)
 for(let x of [-2.21,.145])pane(southWall,x,4.492,.073,.683,.85)
 for(let v of [.618,3.058,5.772]){
  pane(end,5.068,v,.107,1.434,v<1?.616:1.344,2)
  if(v<1)pane(end,.759,v,.113,1.664,.633,2)
  else{
   for(let dx of [-.411,.412]){
    let u=.719+dx
    box(end,u,v-.333,.147,.85,2.179,.137,white)
    box(end,u,v-.31,.234,.734,2.0,.084,0x3a464e,'glass')
   }
  }
 }
 const vestibule=group(-3.975,0,.327,0,end)
 box(vestibule,0,3.734,-.546,2.915,7.33,1.152,0x99bd3e,'tin')
 for(let y of [3.661,4.658,5.735])pane(vestibule,0,y,.065,1.798,.369)
 for(let u of [-.441,.441]){
  box(vestibule,u,1.166,.145,.871,2.172,.143,0xe3e0d9)
  box(vestibule,u,1.166,.231,.782,2.048,.053,0x485053,'glass')
  box(vestibule,u,1.11,.254,.781,.104,.062,0xdeddd4)
  box(vestibule,u*.289,1.077,.329,.034,.262,.074,0xd6d0c8)
  beam(vestibule,[u*2.91,2.751,1.161],[u*2.91,3.698,.135],.025,trim)
 }
 box(vestibule,0,2.507,.648,3.285,.227,1.327,trim)
 box(vestibule,.073,7.426,-.247,3.421,.176,2.051,trim).rotation.z=.211
 borderPath(p,139.809,19.615,142.877,19.619,2.054,0xe2dbd0)
 for(let y of [1.31,4.167]){
  const q=group(.67,y,.098,0,end)
  box(q,0,0,.775,2.983,.339,1.553,0xba9e7a,'wood')
  for(let k=0;k<17;k++)post(q,-1.387+k*.174,.704,1.544,.022,1.041,trim)
  for(let h of [.233,1.211])box(q,0,h,1.54,2.86,.058,.066,trim)
  for(let s of [-1,1]){
   box(q,s*1.373,.659,1.382,.124,3.031,.138,0xcbb7a0,'wood')
   box(q,s*1.418,1.211,.837,.057,.055,1.41,trim)
   for(let i=0;i<7;i++)post(q,s*1.418,.683,.167+.189*i,.017,1.04,trim)
  }
  if(y>4){
   box(q,.616,.606,.964,.63,.104,.493,0x6e543f,'wood')
   post(q,.616,.351,.964,.045,.54,0x383634)
   post(q,.641,.767,.949,.084,.261,0x956944)
  }
 }
 box(end,.584,7.193,.929,3.685,.229,1.9,trim).rotation.z=-.177
 box(end,.719,6.975,1.851,3.649,.579,.124,trim,'tin')
 door(side,-1.75,4.24,0)
 door(side,-1.75,.389,0)
 const landing=group(-1.88,0,.082,0,side)
 box(landing,0,4.184,.642,2.661,.16,1.334,oak,'wood')
 for(let x of [-1.228,1.222]){
  box(landing,x,2.137,1.204,.141,4.242,.113,oak)
  box(landing,x,4.737,1.204,.072,.988,.076,e)
 }
 for(let j=0;j<19;j++){
  let y=4.143-j*.222,u=-1.414-.289*j
  box(landing,u,y,.651,.304,.1,1.244,oak,'wood')
  for(let z of [.097,1.211])box(landing,u,y+.511,z,.034,1.008,.036,e)
 }
 for(let z of [.078,1.21]){
  beam(landing,[-1.24,5.239,z],[-6.71,1.011,z],.037,e)
  beam(landing,[-1.246,4.086,z],[-6.7,-.049,z],.092,oak)
 }
 for(let j=-8;j<9;j++)box(landing,.141*j,4.711,1.182,.028,1.023,.029,e)
 box(landing,0,5.219,1.182,2.56,.042,.045,e)
 pavedPath(p,[[123.713,22.791],[127.843,22.515],[131.182,24.456]],1.148,0xc5b9a6,'cement',.041)
}
