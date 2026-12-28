// Street View source: Early Learning Centre from the white door (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=xKdHGWO1zpYzBDuMYnqFmw&heading=199&pitch=22&fov=100
// Early Learning Centre entrance on the Cumberland service lane.
// Origin below the door light. The glazed band is five lights wide
// between two sandstone piers with narrower paired sashes beyond them.
{
 const p=group(294.122,1.2,340.61,pi*.5+.011,euston)
 const stone=0xc3aa8d,cream=0xebe8df,steel=0x898782,brick=0xac664f
 box(p,-1.304,-.493,.086,11.293,1.718,.148,0x937c65,'cement')
 for(let [y,h] of [[2.717,.412],[7.091,.194]]){
  for(let i=0;i<10;i++)box(p,-6.386+i*1.129,y,.092,1.119,h,.155,stone,'cement')
 }
 for(let x of [1.302,-3.962]){
  box(p,x,-.531,.167,.738,1.79,.207,0x957962,'cement')
  for(let j=0;j<11;j++)box(p,x,.912+j*1.117,.158,.726,1.112,.189,j%3?stone:0xb9a283,'cement')
  box(p,x,12.612,.153,.778,.135,.211,0xc8c0a8,'sheet')
  box(p,x,11.864,.262,.742,.057,.094,stone)
  post(p,x,12.187,.263,.221,.047,0xbfa485,'cement').rotation.x=pi*.5
 }
 for(let x of [2.583,-5.24,-1.292]){
  const wide=x===-1.292
  for(let y of wide?[3.95,8.091]:[.428,3.95,8.091]){
   const a=group(x,y,0,0,p)
   const h=y<1?1.726:2.651,w=wide?3.819:1.247
   box(a,0,h/2,.071,w+.103,h+.135,.104,0x553c31)
   const divisions=wide?[-.5,-1/3,-1/6,1/6,1/3,.5]:y<1?[-.5,.5]:[-.5,0,.5]
   for(let k=0;k<divisions.length-1;k++){
    const m=w*(divisions[k]+divisions[k+1])/2,b=w*(divisions[k+1]-divisions[k])
    part(a,plane,m,h/2,.128,b,h,1,0x2b3947,'glass')
    const drop=(wide?[.46,.451,y>7?.85:.55,.58,.224]:[y<1?.115:.44,.511])[k]*h
    box(a,m,h-drop/2,.143,b-.05,drop,.016,0x819198)
    for(let j=1;j<drop/.122;j++)box(a,m,h-j*.122,.156,b-.057,.014,.014,0x6c7a81)
   }
   for(let i of divisions)box(a,i*w,h/2,.186,.064,h,.073,cream)
   for(let t of [0,.389,1])box(a,0,t*h,.187,w,.067,.069,cream)
   for(let t of [.624,.815])box(a,0,t*h,.162,w,.017,.015,0xb4b8ab)
   for(let i of wide?[-.432,-.252,-.055,.055,.252,.432]:[-.18,.18])box(a,i*w,h*.693,.162,.014,h*.588,.019,0xbdbeb7)
   box(a,0,-.078,.115,w+.218,.121,.252,stone,'cement')
   for(let i=0;i<Math.round(w/.098);i++)box(a,-w/2+.049+i*.098,h+.141,.09,.091,.179,.077,i%5?brick:0x8f503c)
  }
 }
 // The rectangular outline of the old opening survives around the
 // smaller door. Its face sits behind the raised course of bricks.
 box(p,-1.298,.528,.159,3.638,3.329,.028,brick,'redBlock')
 for(let j=0;j<41;j++)box(p,-3.164+j*.093,2.269,.154,.087,.213,.121,j%3?0x975039:0xa05e45)
 const door=group(.079,0,.14,0,p)
 box(door,0,-.97,.116,1.013,.14,.269,0xa3998b,'cement')
 box(door,0,.228,.021,.989,2.401,.069,0x81756b)
 box(door,0,.231,.069,.891,2.317,.067,cream,'sheet')
 for(let s of [-1,1])box(door,s*.462,.226,.099,.036,2.342,.064,0xd7d7cf)
 box(door,0,.666,.126,.627,.973,.027,0x90918b)
 part(door,plane,0,.667,.147,.576,.911,1,0x222a2d,'glass')
 box(door,-.462,.13,.163,.086,.088,.031,iron)
 post(door,-.339,.055,.21,.018,.368,steel)
 for(let y of [-.129,.239])beam(door,[-.339,y,.093],[-.339,y,.21],.017,steel)
 for(let y of [-.443,.246,1.075])post(door,.441,y,.116,.014,.143,steel)
 box(door,-.561,.103,.061,.098,.141,.039,iron)
 box(door,-.557,.391,.079,.062,.07,.031,steel)
 box(door,-.253,.245,.158,.051,.109,.022,0x333d69)
 box(door,-1.077,.856,.044,.814,.398,.058,0x9e8562)
 sign(door,-1.077,.856,.077,.801,.384,'#18171a',(g,t)=>{
  const c='#d5b481'
  t('H O L L A N D   C O L L E G E',.4,.058,.03,.644,c)
  t('EARLY LEARNING',.4,.151,.072,.722,c,'bold')
  t('CENTRE',.4,.236,.073,.398,c,'bold')
  t('P R I N C E  O F  W A L E S  C A M P U S',.4,.338,.027,.747,c)
 })
 // Surface-mounted cable and downward-tilted floodlight.
 beam(p,[-3.662,2.434,.192],[-.09,2.434,.192],.014,0x635f52)
 beam(p,[-.09,2.434,.192],[.052,2.332,.275],.02,iron)
 post(p,.051,2.462,.187,.052,.111,steel).rotation.x=pi/2
 const lamp=group(.064,2.349,.311,0,p)
 lamp.rotation.x=.715
 box(lamp,0,0,0,.207,.128,.087,iron)
 box(lamp,0,0,.046,.161,.093,.014,0xd2cfbb)
 luminaire(lamp,0,-.053,.062)
 box(p,3.681,.791,.132,.663,.513,.074,cream)
 sign(p,3.681,.791,.173,.647,.498,'#f4ede0',(g,t)=>{
  t('NO PARKING',.324,.083,.093,.596,'#201e1d','bold')
  t('PICK-UP & DROP OFF',.324,.192,.05,.581,'#202122','bold')
  t('- ONLY -',.324,.261,.074,.327,'#202122','bold')
  g.fillStyle='#bc4232'
  g.fillRect(.061,.321,.524,.073)
  for(let x of [.044,.602]){
   g.beginPath()
   g.moveTo(x,.357)
   g.lineTo(x<.1?.13:.519,.294)
   g.lineTo(x<.1?.13:.519,.414)
   g.fill()
  }
  t('15 MINUTES MAX',.324,.357,.044,.441,'#f5edda','bold')
  t('VIOLATORS WILL BE TOWED',.324,.429,.029,.483,'#35312a')
  t("AT OWNER'S EXPENSE",.324,.464,.028,.448,'#35312a')
 })
}
