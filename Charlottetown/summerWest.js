// Street View source: The corner shops (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=rIy56-eFSakpT0GoYIoI_A&heading=65&pitch=5&fov=84.89
// On the corner one small building shows a cedar side to Summer Street and
// two differently fitted shopfronts, sharing a small rail, to University.
{
 const w=10.37,d=11.316,h=7.162,c=0xc3bfb7
 const a=group(19.458,0,7.092,pi,p)
 walls(a,w,d,h,c,.263)
 for(let child of a.children)if(child.userData.m==='side')child.userData.m='cedar'
 const f=group(w*.5+.008,0,-d*.5,pi/2,a)
 gable(f,d,w,h,3.259,0xe2e1df,0xbfc0b9)
 let back=group(-w*.5-.026,0,-d*.5,-pi/2,a)
 for(let [x,y,b,r] of [[-2.913,2.524,.863,1.603],[.026,2.516,.868,1.585],[3.107,2.508,.849,1.608],[-.795,5.386,.562,1.069]]){
  box(a,x,y,.098,b+.197,r+.243,.113,0x524c48)
  pane(a,x,y,.149,b,r,1,white)
  if(y<4)box(a,x,y-.299,.266,b-.087,.124,.015,0xe6e2d7)
 }
 meterRail(a,-4.297,2.146,4,6.051)
 post(a,-4.749,3.192,.118,.038,6.183,0x686967)
 for(let j=0;j<3;j++)beam(a,[-4.796,5.791-j*.113,.116],[-5.028,5.904-j*.133,.813],.017,iron)
 notice(a,-3.897,2.709,.229,.554,.752,'DANGER','#ae221c','#e6e7e3')
 drain(a,5.178,6.899)
 drain(a,-5.161,6.907)
 // Hand-lettered shop panels. No photographic textures from Street View.
 function nails(q,x,y,z,size){
  let a=group(x,y,z,0,q)
  box(a,0,0,-.068,size*2.947,size*.912,.113,0x5a464f)
  sign(a,0,0,0,size*2.924,size*.908,'#b94870',(g,t)=>{
   g.scale(size,size)
   t("PROTIK",.708,.351,.403,1.222,'#42202a','900')
   t("Nails",1.892,.364,.544,.987,'#f6e1e3','700')
   t("& SPA",2.602,.408,.211,.517,'#f9e0e1')
   g.fillStyle='#edd9d6';g.fillRect(.314,.679,2.148,.023)
   g.fillStyle='#ffefdf';g.beginPath();g.arc(1.463,.694,.057,0,2*pi);g.fill()
  })
 }
 nails(a,3.738,3.891,.263,.898)
 nails(f,-3.629,4.422,.233,.882)
 for(let x of [-3.756,-1.415,1.335,3.711]){
  box(f,x,6.029,.036,.849,1.547,.097,0x544f47)
  pane(f,x,6.04,.089,.596,1.284)
 }
 for(let u of [-3.533,3.637]){
  pane(f,u,3.131,.083,2.296,1.283,3)
  for(let k=0;k<(u<0?3:6);k++)sign(f,u+(k%3-1)*.716,3.46-.657*Math.floor(k/3),.218,.694,.588,'#ece9e6',(g,t)=>{
   let primary=u<0?['#a46178','#8c514d','#b7717f'][k]:['#628049','#c9bc79','#a44831','#ddcc9f','#4c7349','#b76234'][k]
   g.fillStyle=primary
   if(u<0){
    for(let j=0;j<4;j++){
     g.beginPath()
     g.ellipse(.182+.108*j,.316-.100*Math.sin(j*.782),.053,.123,.286*j,0,tau)
     g.fill()
    }
    t('NAILS',.365,.523,.083,.434,'#87454c')
   }else{
    g.beginPath();g.ellipse(.347,.317,.289,.237,.131,0,tau);g.fill()
    for(let j=0;j<11;j++){
     let ang=2.4*j,r=.024+.0147*j
     g.fillStyle=['#a83f1c','#6b8524','#f1d7a4','#db9e32'][j%4]
     g.beginPath();g.arc(.357+r*Math.cos(ang),.308+r*Math.sin(ang),.062,0,tau);g.fill()
    }
   }
  })
 }
 sign(f,2.756,4.425,.215,4.12,.929,'#6ca04b',(g,t)=>{
  t('BIMBEN GROCERY',2.366,.342,.421,3.263,'#fff3d3','800')
  t('FRESH VEGETABLES & ASIAN FOOD',2.352,.737,.168,3.087,'#f3efdc')
  g.strokeStyle='#fff8dc';g.lineWidth=.042
  for(let a of [-.56,0,.51]){
   g.beginPath();g.ellipse(.437+.19*a,.424,.064,.222,a,0,tau);g.stroke()
  }
 })
 entryGlass(f,-1.503,1.362,.078,0xefede8)
 box(f,-.594,2.443,.103,.81,2.481,.135,0xebe9df,'side')
 coldSign(f,-.617,4.308,.084,.811,.331,'362','#353536','#eeeadc')
 arcade(f,1.032,.052,1.586,2,[0],{base:1.283,high:3.799,head:2.797,trim:0xefece3})
 lightFixture(f,.284,3.316,.195)
 let deck=group(-.734,.571,.802,0,f)
 box(deck,.503,.411,.051,4.291,.747,1.824,0x8b817b,'wood')
 for(let u of [-1.511,1.433]){
  for(let z of [-.516,.947])box(deck,u,1.209,z,.118,.978,.124,white)
 }
 for(let h of [.881,1.681])box(deck,-.045,h,.941,3.026,.093,.112,white)
 for(let i=0;i<12;i++)box(deck,-1.427+i*.249,1.277,.936,.071,.829,.083,white)
 const stairs=group(2.093,.397,1.006,0,deck)
 steps(stairs,0,0,.371,1.376,2,.285,null)
 // Elevated entry and walkway taper down to the verge at University.
 function grade(x,z){
  let v=softstep(10.689,14.628,x)*softstep(3.03,6.084,z)*softstep(19.21,16.337,z)*softstep(25.63,23.736,x)
  return [1.112*v]
 }
 gardenSurface(p,10.689,25.63,3.08,19.21,grade,.24)
 pathSlope(p,10.733,15.271,12.091,14.231,.929,(x,z)=>grade(x,z)[0]+.011,'cement',0xbea88e,7)
 function placard(x,z,yaw,bg,word,colour){
  let y=grade(x,z)[0]
  let s=group(x,y,z,yaw,p)
  for(let i of [-1,1]){
   let t=group(0,.622,0,i<0?pi:0,s)
   t.rotation.order='YXZ';t.rotation.x=-.362
   box(t,0,0,.198,.738,1.239,.059,colour)
   sign(t,0,.066,.237,.714,1.049,bg,(g,u)=>{
    u(word,.357,.192,.133,.654,'#ffefd9')
    for(let j=0;j<4;j++){
     g.fillStyle=j%2?'#efe3c7':'#c9c895';g.fillRect(.066,.43+j*.127,.577-j*.043,.072)
    }
   })
  }
 }
 placard(12.05,9.629,-.011,'#b9526c','NAILS',0x473939)
 placard(11.773,14.653,pi-.39,'#588440','GROCERY',0x29421b)
 onSite(p,12.214,5.897,(u,s)=>mapleCrown(u,s,1.249,2.557,.317,[0x57672e,0x3c5626,0x456122,0x738138]))
 for(let j=0;j<18;j++)plant(p,range(10.977,15.24),range(4.099,6.823),.326,range(.357,1.016),pick([0x354521,0x596228,0x494423]))
 gardenFringe(p,[12.391,5.011],[15.224,4.042],.562,.616,682,[0x99894d,0x827231,0x5b6932],(x,z)=>grade(x,z)[0])
 // Looking down the rear alley, the purple service door appears just short
 // of the projecting gallery and the large gable.
 box(back,3.214,1.517,.097,1.112,2.535,.159,0x895e83)
 box(back,3.241,.166,.384,1.227,.309,.976,0xb9b5ac,'cement')
 pane(back,3.087,4.637,.073,.816,1.216,1,0xa99fa4)
 for(let u of [1.836,-1.816,-4.433]){
  pane(back,u,4.424,.062,1.535,1.34,2)
  if(u<0)pane(back,u,1.679,.061,1.567,1.471,2)
 }
 entryGlass(back,.926,.25,.101,0xddd6ce)
 let oak=0x9f907a
 box(back,-1.464,3.322,.91,8.542,.207,1.882,oak,'wood')
 for(let x of [2.736,-.146,-2.991,-5.584])box(back,x,2.829,1.824,.151,5.644,.146,oak,'wood')
 for(let y of [3.493,4.479])box(back,-1.426,y,1.814,8.544,.132,.152,oak,'wood')
 for(let i=0;i<51;i++)box(back,2.672-i*.165,3.943,1.813,.057,.947,.062,oak,'wood')
 box(back,-1.418,5.576,.961,8.528,.218,2.116,0xaba9a6,'roof').rotation.x=.177
 let stairs2=group(-5.765,0,1.114,-pi*.5,back)
 steps(stairs2,0,0,3.366,1.458,17,.267,0x877967,0x9b8874)
 for(let [x,c] of [[1.869,0x555557],[-.259,0x294731],[-3.356,0x33392d]])container(back,x,1.376,c)
 for(let i=0;i<7;i++)box(back,3.194-i*.317,.215,2.167,.304,.296,.359,i%2?0x9b916d:0xd9b789)
}
// Lane between the clipped house and the shop, with worn grass on the bank.
{
 apronLot(p,25.622,36.613,3.018,34.537,0xcebbab,'washed',.025)
 apronLot(p,38.769,42.139,3.016,33.751,0xb3a997,'lot',.027)
 apronLot(p,34.519,38.867,17.474,34.188,0xc3af9e,'washed',.024)
 park(p,40.523,11.743,-.011,0xe2e4e7,1)
 park(p,40.496,17.499,.06,0x343537,2)
 park(p,33.916,9.27,pi*.5+.026,0x3266a0,2)
 park(p,39.191,25.511,pi*.478,0xbec3c3,0)
 park(p,39.186,29.026,pi*.469,0x85868b,0)
 function grade(x,z){let y=softstep(36.093,37.538,x)*softstep(39.032,37.593,x)*softstep(3.083,6.77,z)*softstep(18.474,15.224,z);return [.331*y]}
 gardenSurface(p,36.093,39.032,3.083,18.474,grade)
 for(let k=0;k<18;k++)plant(p,range(36.792,38.42),range(4.897,18.104),.39,range(.243,.948),pick([0x525324,0x77733b,0x434a2c]))
 gardenFringe(p,[37.441,4.127],[37.893,16.208],.82,.622,1266,[0x95784a,0xa59158,0x5b752f],(x,z)=>grade(x,z)[0])
 for(let i=0;i<23;i++){
  let x=range(25.722,35.804),z=range(3.12,20.146)
  let line=[[x,z]]
  for(let k=0;k<10;k++)line.push([x+=range(-.156,.183),z+=range(.063,.271)])
  pavedPath(p,line,.013,0x635548,'plain',.031)
 }
 for(let i=0;i<11;i++)plant(p,range(23.531,26.305),range(4.338,6.93),.479,range(.694,1.987),pick([0x3f5223,0x6b6231,0x513920]))
 privacyPanels(p,41.637,27.852,-pi*.5,7.787,2.339,0x916452)
}

// Open yard behind the pizza shop. A low kerb and a single precast divider
// end at the transformer pole. The rest of the frontage is almost flush.
{
 const grey=0xd9c4b2
 apronLot(p,11.018,68.683,-30.981,-4.406,grey,'washed',.0231)
 apronLot(p,36.963,65.825,-38.392,-30.531,0xcbb9aa,'washed',.0227)
 apronLot(p,11.871,20.588,-12.332,-4.412,0xc3b9a9,'washed',.0263)
 const rear=unit(p,34.332,-24.214,5.088,5.457,5.581,.151,0x727d86,0xb7b7b6)
 box(rear,0,5.433,.056,5.186,.189,.114,0x545959)
 pane(rear,-.891,1.896,.076,.833,.97,2,white)
 entryGlass(rear,1.301,.173,.066,white)
 box(rear,1.327,.121,.413,1.231,.179,1.037,0x93908a,'cement')
 let right=group(2.59,0,-2.916,pi*.5,rear)
 serviceBay(right,.295,.119,.039,2.304,2.387,0xb6b6b2,0)
 let left=group(-2.556,0,-2.659,-pi*.5,rear)
 meterRail(left,.029,1.805,3,5.531)
 let bin=group(32.643,0,-22.447,.033,p)
 box(bin,0,.747,0,1.492,1.139,.903,0x282a2e)
 for(let j=-2;j<=2;j++)box(bin,j*.267,.757,.471,.054,1.09,.052,0x414545)
 box(bin,0,1.349,0,1.603,.118,1.074,0x393935).rotation.x=.091
 for(let i of [-1,1])for(let z of [-.381,.381])post(bin,.611*i,.138,z,.112,.078,iron).rotation.z=pi*.5
 for(let k=0;k<8;k++){
  let x=range(38.664,43.424),z=range(-36.114,-33.076)
  let s=group(x,0,z,range(-.058,.047),p)
  for(let j=0;j<k%4+1;j++)box(s,0,.214+j*.397,.014*j,1.091,.332,.976,pick([0x62abcd,0x417ea1,0x6b9cb0,0x416278]),'tin')
 }
 for(let [x,z,yaw,tint,kind] of [[17.418,-7.262,-.058,0xc3c6ce,4],[35.916,-18.811,pi-.063,0xe8e7e1,0],[49.835,-20.213,-pi/2-.054,0x202a39,1],[46.478,-30.617,-.08,0xf7f6f4,2],[50.466,-32.648,1.581,0x44464c,0],[63.997,-8.126,pi*.49,0xb4b4b2,0],[63.059,-13.594,-pi*.458,0x696d72,1],[60.329,-31.943,pi*.49,0xe9ecee,5],[61.183,-27.816,1.652,0xe0e1e3,1]]){
  park(p,x,z,yaw,tint,kind)
 }
 for(let j=0;j<6;j++){
  let x=12.431+j*2.949
  for(let k=0;k<4;k++)patch(p,x+range(-.074,.066),-5.358-k*1.146,.071,range(.533,1.087),pick([0xd1b982,0xc4ae83,0xbda87e]),'plain',.031)
 }
 for(let k=0;k<3;k++){
  let u=55.756+k*2.738
  box(p,u,.153,-5.278,2.687,.271,.684,0xcfbaa3,'cement').rotation.y=range(-.044,.044)
 }
 let barrier=group(64.844,0,-5.147,.014,p)
 const section=[[-.379,.046],[-.379,.226],[-.152,.564],[-.112,.996],[.121,.996],[.144,.561],[.382,.223],[.38,.046]]
 for(let i=1;i<section.length;i++){
  let [x,y]=section[i-1],[u,v]=section[i]
  face(barrier,[[-1.49,y,x],[1.49,y,x],[1.49,v,u],[-1.49,v,u]],0xe0d6c6,'cement')
 }
 for(let s of [-1,1]){
  face(barrier,section.map(([z,y])=>[s*1.49,y,z]),0xb7ae9d,'cement')
  for(let z of [-.159,.159])post(barrier,.956*s,.709,z,.036,.027,0x5b5955).rotation.x=pi/2
 }
 for(let i=0;i<24;i++){
  let x=range(12.891,64.369),z=range(-23.421,-4.987)
  let path=[[x,z]]
  for(let j=0;j<9;j++)path.push([x+=range(.081,.442),z+=range(-.253,.164)])
  pavedPath(p,path,.014,0x7c675b,'plain',.029)
 }
 for(let j=0;j<14;j++)plant(p,60.387+range(-.596,.371),range(-5.15,-4.416),.204,range(.129,.542),pick([0x7a6433,0x545623,0x604020]))
 gardenFringe(p,[59.854,-4.432],[60.963,-4.396],.28,.466,355,[0x786d35,0x713d27,0x76662d])
 grove(p,[[65.492,-25.581,10.521,4.944,0x737e38],[69.287,-31.343,8.326,4.72,0x83552b],[62.07,-34.319,9.868,4.213,0x455529]])
 // Utility trailer.
 let trailer=group(64.216,0,-18.493,-.037,p)
 box(trailer,0,.612,0,2.127,.221,4.36,0x817062,'wood')
 for(let s of [-1,1]){
  box(trailer,s*.992,.744,.023,.08,.126,4.526,iron)
  for(let z of [-.601,.227])post(trailer,s*1.069,.396,z,.359,.152,0x303234).rotation.z=pi/2
  beam(trailer,[s*.957,.61,-2.115],[0,.57,-3.765],.079,iron)
 }
 for(let j=0;j<12;j++)box(trailer,-.912+j*.167,1.112,2.19,.066,.981,.092,0x393937)
 for(let y of [.691,1.587])box(trailer,0,y,2.19,2.156,.073,.091,0x373b3e)
 // The orange barrow and push broom rest together at the curb.
 const wheel=group(68.392,.097,-3.781,1.472,p),orange=0xe78926
 post(wheel,0,.218,.573,.219,.116,0x252726).rotation.z=pi*.5
 for(let s of [-1,1]){
  post(wheel,s*.063,.219,.574,.121,.025,0x8e908b).rotation.z=pi/2
  beam(wheel,[s*.076,.241,.602],[s*.324,.819,-1.389],.028,0xc19d68)
  beam(wheel,[s*.308,.761,-1.228],[s*.322,.821,-1.423],.035,iron)
  beam(wheel,[s*.157,.488,.047],[s*.225,0,-.152],.023,iron)
  beam(wheel,[s*.221,0,-.167],[s*.256,.639,-.721],.023,iron)
 }
 let point=(i,j)=>[Math.sin(i*tau/16)*(.243+j*.165),.526+j*.321,Math.cos(i*tau/16)*(.356+j*.214)+.087]
 for(let i=0;i<16;i++){
  face(wheel,[point(i,0),point(i+1,0),point(i+1,1),point(i,1)],orange)
  beam(wheel,point(i,1),point(i+1,1),.014,0xf1a141)
 }
 face(wheel,Array.from({length:16},(_,i)=>point(i,0)),0xb55e1c)
 for(let j=0;j<36;j++)box(wheel,range(-.231,.227),range(.564,.656),range(-.201,.386),.142,.078,.051,pick([0x946634,0x7b743f,0xb3a04b])).rotation.y=range(-2,2)
 beam(wheel,[-.224,.077,-1.082],[.127,1.491,-1.443],.016,0xbc975d)
 box(wheel,-.182,.073,-1.084,.617,.126,.103,0x455c63)
}
