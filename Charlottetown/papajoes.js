// Street View source: Papa Joe’s (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=UgOyBq9H-yhYToSeprptbw&heading=245&pitch=0&fov=68.24
// The charcoal front on University turns into a long grey wall on Pond.
// A narrow brick volume interrupts the eave line. The last seven metres
// have a flat roof with mechanical equipment and two high service doors.
{
 const p=university,save=seed
 seed=2207670
 const graphite=0x393e3d,charcoal=0x242a29,slate=0x515250,cedar=0xb89a73
 let q=group(-161.056,0,-16.401,.0427,p)
 const h=3.256,w=14.559
 box(q,0,h*.5,-13.773,w,h,27.546,0x636363,'side')
 box(q,0,.354,-13.783,w+.071,.731,27.652,0xa7a6a1,'cement')
 // The portico stands on four posts with black shoes.
 box(q,0,1.634,.032,w,3.224,.138,graphite,'tin')
 box(q,0,.338,.074,w+.055,.467,.146,0x464544,'side')
 pediment(q,0,h,.169,w+.175,2.844,27.759,graphite,charcoal,0x616565,'tin',.248)
 box(q,0,3.167,.083,w+.033,.117,.151,charcoal)
 for(let x of [-5.749,-2.866,2.786,5.77]){
  let f=group(x,0,.133,0,q)
  box(f,0,1.907,.042,1.856,1.657,.108,0x151c1a)
  box(f,0,1.954,.094,1.596,1.398,.064,0x4b5350,'glass')
  box(f,0,1.333,.097,1.638,.219,.054,0x3d3e36,'glass')
  box(f,0,1.446,.141,1.737,.058,.047,0x252c2b)
  box(f,0,1.078,.087,1.945,.128,.266,0x272825)
 }
 arcade(q,0,.117,2.296,2,[0,1],{base:.173,high:2.766,head:2.381,trim:0x222626,transom:0x273030})
 box(q,0,.149,1.051,9.069,.217,2.514,0xc8b89f,'cement')
 box(q,0,.155,1.39,2.267,.239,1.912,0x40403c)
 box(q,0,.166,2.308,8.981,.063,.051,0xd8ac45)
 for(let x of [-4.213,-1.386,1.386,4.213]){
  box(q,x,1.413,2.176,.147,2.48,.154,cedar,'wood')
  box(q,x,.261,2.177,.183,.252,.189,charcoal)
  box(q,x,2.667,2.179,.206,.108,.244,0x776653)
 }
 box(q,0,2.777,2.174,8.789,.224,.222,0x483d30,'wood')
 pediment(q,0,2.891,2.338,8.993,1.931,2.513,0x545654,0x252625,0x595b57,'tin')
 for(let j=0;j<18;j++)box(q,-4.13+.486*j,2.91,1.127,.478,.064,2.356,j%3?0x695341:0x634d39,'wood')
 for(let u of [-2.817,0,2.816])post(q,u,2.877,1.348,.113,.024,0xffebd8,'lamp')
 channelLetters(q,.01,3.333,2.606,3.481,.633,'PAPA JOE’S','#f8f5eb','bold',6)
 // A separate shingled gable end and the flat service area behind it
 const rear=group(0,0,-27.43,pi,q)
 face(rear,[[-7.28,h,0],[7.28,h,0],[0,6.114,0]],0x595c59,'side')
 box(q,0,1.859,-30.881,w,3.723,6.983,0x64676b,'side')
 box(q,0,.693,-30.92,w+.072,1.368,6.994,0xb5b0a7,'cement')
 box(q,0,3.735,-30.879,w+.202,.136,7.178,0x585859)
 for(let x of [-4.144,-.109,4.613])roofPack(q,x,3.824,-31.652,2.243,1.024,1.517)
 let a=group(w/2,0,0,pi/2,q)
 pane(a,3.474,2.013,.037,1.519,1.174,1,0x303330)
 box(a,14.617,3.087,-.039,5.916,6.069,.755,0xb15237,'redBlock')
 box(a,14.624,6.167,-.023,6.021,.109,.854,0x664e46)
 box(a,14.641,.391,.318,5.942,.759,.17,0xb4b1ae,'cement')
 for(let z of [.322,19.852,27.278,34.157]){
  post(a,z,1.775,.104,.063,3.347,0x333a3d)
  beam(a,[z,.294,.101],[z,.131,.295],.062,0x343638)
 }
 for(let x of [5.419,14.932,22.879,32.338])box(a,x,2.384,.38,.196,.156,.133,0x292b29)
 apronLot(a,.252,34.383,-.281,1.149,0x715840,'lot',.093)
 box(a,17.227,.094,1.126,34.355,.169,.173,0xb1a99a,'cement')
 for(let t of [3.88,5.098,7.272,10.383,19.815,21.748,23.893,26.623,28.746,29.525,32.446,33.273]){
  plant(a,t,.698,range(.281,.687),t<4||t===21.748?1.547:range(.298,.716),pick([0x344d31,0x652e28,0x435535]))
 }
 let back=group(0,0,-34.425,pi,q)
 for(let x of [-5.676,3.748]){
  entryGlass(back,x,1.424,.012,0x575e60)
  let d=group(x,0,.134,0,back)
  box(d,0,1.329,.551,1.712,.182,1.274,cedar,'wood')
  for(let s of [-1,1])post(d,.781*s,.681,1.052,.067,1.351,0x926e55)
  for(let j=0;j<11;j++)post(d,-.813+j*.161,1.928,1.167,.014,1.025,0x806a54)
  box(d,0,2.439,1.167,1.681,.059,.054,0x836b59)
  const ramp=group(.824,0,.633,pi*.5,d)
  steps(ramp,0,0,1.396,1.064,7,.259,0x8f724e,0x89654d)
 }
 container(back,6.315,1.172);container(back,5.77,1.826)
 const flank=group(-w*.5,0,0,-pi*.5,q)
 for(let u of [-3.16,-7.994,-12.993,-17.762]){
  pane(flank,u,2.037,.041,1.582,1.116,1,0x2f3636)
  wallLantern(flank,u-2.413,2.532,.057)
 }
 // INCLUDE papaLot
 seed=save
}
