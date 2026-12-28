// Street View source: 233 Euston (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=N1FA2-pvDclx-i2_ojsxKA&heading=308&pitch=12&fov=100
// 233 Euston, between the street-name blades and the lot. The Euston
// walk rises to a different landing from the lower brown service door.
// Building X runs from the Euston face to the parking face. Local Z
// runs away from Orlebar towards the rear board fence.
{
 const q=group(-408.176,0,612.691,.1297),save=seed
 seed=233919
 const w=12.074,d=16.093,top=6.91
 const pale=0xe3d7bb,trim=0xf0eee5,ash=0x6b5951
 const front=group(w/2,0,0,pi,q)
 house(front,w,d,top,1.616,pale,false,0x6e6661,.202)
 const lot=group(w,0,0,pi/2,q),street=group(0,0,0,-pi/2,q)
 // Verge boards, eaves channels, elbows and leader discharging onto
 // the grass on the gable. Its narrow stack sits west of centre.
 for(const a of [street,lot]){
  const s=a===lot?-1:1
  box(a,s*d/2,top-.043,.224,d+.622,.113,.144,trim)
  for(let i=0;i<=22;i++)box(a,s*i*d/22,top-.123,.105,.06,.069,.201,trim)
  box(a,0,top*.5,.068,.169,top,.073,trim)
  box(a,s*d,top*.5,.068,.168,top,.076,trim)
 }
 for(let x of [-w*.5+.111,w*.5-.111]){
  box(front,x,3.392,.105,.092,6.615,.094,trim)
  beam(front,[x,6.615,.105],[x+Math.sign(x)*.31,top-.049,.242],.059,trim)
 }
 beam(front,[-5.926,.278,.123],[-6.861,.076,.672],.063,trim)
 pane(front,1.224,.901,.047,.991,.653)
 for(let y of [3.368,6.073])pane(front,1.224,y,.047,.925,1.164)
 pane(street,8.322,5.51,.048,.93,1.22)
 // Horizontal cellar lights, upper sashes and individual shades.
 for(const [i,x] of [-2.369,-5.089,-10.872,-14.334].entries()){
  if(i!==2)pane(lot,x,.798,.042,.956,.656,1)
  for(const y of [3.012,5.919]){
   pane(lot,x,y,.045,.918,1.409)
   if(i!==0||y>5){
    const drop=[.288,.661,.934,.392][(i+(y>5?1:0))%4]
    box(lot,x,y+.684-drop/2,.159,.844,drop,.012,0xbfb6a1)
    box(lot,x,y+.684-drop,.169,.875,.033,.021,trim)
   }
  }
 }
 pane(lot,-8.322,5.102,.044,.75,1.184)
 box(lot,-12.447,4.404,.181,.767,8.808,.473,0x834738,'redBlock')
 box(lot,-12.447,8.853,.181,.823,.108,.527,0x6e4640)
 box(lot,-12.447,8.944,.181,.73,.095,.393,0x593931)
 const rear=group(-8.28,0,0,0,lot)
 box(rear,0,1.399,.073,1.639,2.359,.173,trim)
 box(rear,0,1.399,.173,1.481,2.248,.074,0x503e3f)
 for(let x of [-.727,-.374,.714])box(rear,x,1.378,.222,.042,2.178,.031,0xbdbab2)
 box(rear,-.55,1.588,.231,.28,1.174,.036,0x20252a,'glass')
 for(let x of [-.691,-.406])box(rear,x,1.588,.245,.027,1.239,.021,trim)
 box(rear,.597,1.438,.279,.049,.531,.075,0xb6b3af)
 box(rear,.597,1.438,.323,.03,.388,.043,0x575454)
 box(rear,0,2.914,.64,2.804,.398,1.381,0xe2e1db,'side')
 box(rear,0,3.13,.64,2.872,.078,1.447,ash)
 box(rear,0,2.703,.669,2.673,.04,1.341,0xb8ad99)
 box(rear,0,2.664,.931,.381,.065,.24,0xe9e3c9,'lamp')
 const paving=(x,z)=>.038+.242*Math.max(0,1-z/4.62)
 pathSlope(rear,0,.086,0,4.62,1.431,paving,'cement',0xa49a8f,5)
 for(const s of [-1,1]){
  for(const z of [.747,2.771,4.495])box(rear,s*.787,paving(0,z)+.446,z,.092,.944,.097,ash,'wood')
  beam(rear,[s*.787,1.184,.633],[s*.787,.966,4.569],.055,ash)
 }
 for(let i=0;i<3;i++)for(let j=0;j<2;j++)
  box(rear,2.337+j*.57,.042,3.047+.56*i,.54,.053,.536,0x968b7a,'cement')
 for(let x of [-1.201,-1.12])post(rear,x,3.989,.184,.022,2.206,0x858079)
 box(rear,-1.192,4.607,.151,.228,.358,.179,0xa3a7a0)
 for(let j=0;j<2;j++){
  const a=[-9.47,5.012+j*.207,.213],u=[-4.974,4.993+j*.284,.205]
  serviceLine(lot,a,u,.158)
  const v=lot.localToWorld(new T.Vector3(...u))
  serviceLine(root,[v.x,v.y,v.z],[-389.831,7.475+j*.386,597.785],.43)
 }
 const notice=group(-.781,2.295,.127,0,lot)
 sign(notice,0,0,0,.551,.827,'#efefea',(g,t)=>{
  for(const [i,s] of ['PRIVATE','PARKING','ONLY'].entries())t(s,.275,.132+i*.151,.101,.497,'#a12b2f')
  for(let y of [.623,.677,.731])t('────────',.275,y,.039,.435,'#634a45')
 })
 // The windows on the Euston face are wider, with dark shutters.
 for(let x of [3.406,13.153]){
  pane(street,x,1.522,.046,1.937,.674,2)
  for(let y of [3.942,6.136]){
   pane(street,x,y,.048,1.819,1.286,2)
   shutterPair(street,x,y,.089,1.865,1.355,0x624e44)
  }
 }
 // Five cloth bands hanging over the upper right sill.
 for(let j=0;j<5;j++){
  const x=13.166+j*.171
  const at=(u,t)=>[u+t*.082,5.637-.791*t,.196+.118*t+.042*Math.cos(u*13+t)]
  face(street,[at(x,0),at(x,1),at(x+.172,1),at(x+.172,0)],
   [0x90cbe2,0xe7a1b6,0xefeade,0xe7a1b6,0x90cbe2][j])
 }
 const doorFrame=group(8.324,0,.06,0,street)
 box(doorFrame,0,2.062,.062,1.827,2.307,.147,trim)
 box(doorFrame,0,2.046,.154,.949,2.112,.084,0xd6d5cf)
 for(let s of [-1,1]){
  box(doorFrame,s*.649,2.031,.188,.236,1.89,.032,0x474843,'glass')
  for(let y of [1.207,2.139])box(doorFrame,s*.649,y,.229,.259,.031,.017,trim)
 }
 box(doorFrame,.34,2.015,.232,.054,.27,.071,0x726251)
 const cap=group(0,0,1.068,0,doorFrame)
 gable(cap,2.677,1.049,3.391,.522,pale,0x655e54)
 box(cap,0,3.341,-.489,2.706,.133,1.126,trim)
 lightFixture(doorFrame,0,3.213,.298)
 for(let j=0;j<3;j++)decal(doorFrame,1.063+j*.111,2.674-j*.111,.078,.117,.164,'233'[j],'#ddd1b5','#232420')
 shade(q,w/2,8.024,16.502,20.3)
 seed=save
}
