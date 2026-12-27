// Street View source: End porches (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=AAwnRgG3gqUp5pDnhYPvZA&heading=334&pitch=0&fov=100
// The four porches 28 through 34, with paired stairs on the outside.
{
 const w=27.343,d=9.067,hh=7.27,c=0xb3aaa8
 const p=home(160.104,4.022,1,.178)
 house(p,w,d,hh,2.318,c,true,0x7a7577,.919)
 for(let i=0;i<4;i++){
  let a=(1.5-i)*w/4,j=i%2?1:-1,b=1.034
  const dx=a+j*1.54
  let hand=group(dx,0,0,0,p)
  door(hand,0,b,.034,0xe5e3dc,true)
  pane(hand,0,5.486,.017,.917,1.361)
  for(let y of [2.526,5.439])pane(p,a-j*1.61,y,.018,1.741,1.355,2,white,false)
  pane(p,a-j*2.421,.47,.018,.591,.663,1,white,false)
  box(hand,-j*.811,2.736,.109,.472,.216,.084,white)
  label(hand,-j*.811,2.737,.156,.363,.178,String(28+2*i),'#ecece5','#303239')
  let xi=-j*.752
  for(let i=0;i<14;i++)box(hand,0,3.276,.055+i*.123,1.866,.035,.116,0xdfdbd2)
  box(hand,xi,3.07,.146,.101,.191,.228,iron)
  post(hand,xi,3.018,.26,.075,.151,0xebe5cb,'lamp')
  post(hand,xi,3.132,.26,.104,.064,0x353432)
  luminaire(hand,xi,3.051,.529)
  // porch roof and underside
  let top=group(0,0,1.812,0,hand)
  gable(top,1.757,1.741,3.419,.668,c,0x5e6065)
  box(hand,0,3.342,.874,1.947,.126,1.862,white)
  let weathered=[0x776257,0x826b5d,0x776457,0x695649,0x896f5d]
  for(let x of [-.766,.766])box(hand,x,1.668,1.548,.138,3.348,.14,pick(weathered),'wood')
  for(let z of [.128,1.546])box(hand,0,.918,z,1.752,.211,.135,weathered[1],'wood')
  for(let i=0;i<11;i++)box(hand,0,1.015,.114+i*.14,1.771,.043,.133,pick(weathered),'wood')
  for(let n=0;n<6;n++){
   let top=1.023-.169*n,x=(.956+n*.286)*-j
   for(let z of [.286,1.433])box(hand,x,top-.149,z,.287,.241,.056,pick(weathered),'wood')
   box(hand,x,top-.024,.871,.291,.056,1.279,pick(weathered),'wood')
  }
  for(let k=1;k<7;k++){
   box(hand,-.729+k*.207,1.462,1.565,.071,.777,.074,pick(weathered),'wood')
   box(hand,j*.755,1.462,.023+k*.219,.064,.792,.072,pick(weathered),'wood')
  }
  for(let y of [1.143,1.907]){
   box(hand,0,y,1.548,1.576,.092,.099,weathered[1],'wood')
   box(hand,j*.755,y,.78,.12,.097,1.521,weathered[1],'wood')
   let runner=box(hand,-1.62*j,y-.49,1.502,1.953,.103,.137,weathered[1],'wood')
   runner.rotation.z=.514*j
  }
  for(let k=1;k<=7;k++){
   const t=k/7
   box(hand,-j*(.733+1.741*t),1.448-.978*t,1.501,k===7?.112:.067,.843,.075,pick(weathered),'wood')
  }
  box(hand,-2.476*j,.494,1.501,.121,.984,.127,weathered[0],'wood')
  if(i!==2){
  const px=i===0?-.281:.051
  box(hand,px,1.529,1.673,.491,.221,.206,white)
  box(hand,px,1.658,1.666,.516,.062,.234,0xc4c7c3)
  label(hand,px,1.533,1.781,.39,.125,'P O S T','#e5e4d8','#363635')
  }
  if(i===3||i===0){
   // Sacks under the decks and the pair of dark tyres under the end porch.
   for(let k=0;k<2;k++){
    let bag=group(.416-k*.91,.383,.714+k*.153,k*.21,hand)
    let g=new T.SphereGeometry(1,12,9)
    let pos=g.attributes.position
    for(let v=0;v<pos.count;v++){
     let x=pos.getX(v),y=pos.getY(v),z=pos.getZ(v)
     let f=(1+.093*Math.sin(x*19+z*8+y*2.14))*(1-.45*Math.pow(Math.max(0,y),2))
     pos.setXYZ(v,x*f,Math.max(-.883,y),z*f)
    }
    g.computeVertexNormals()
    part(bag,g,0,0,0,.41,.378,.413,0xd2d4d6)
    post(bag,0,.36,0,.088,.107,0xc0c6c9)
    if(i===3)part(hand,new T.TorusGeometry(.25,.087,8,16),k?.315:-.276,.332,1.215+k*.19,1,1,1,0x222120).rotation.y=1.211
   }
  }
  if(i===1){
   box(hand,.18,5.047,.295,.557,.398,.529,0xa7a8a2)
   for(let k=0;k<6;k++)box(hand,.18,4.896+.051*k,.564,.49,.029,.012,iron)
  }
  for(let x of [-.683,.623])box(hand,x,1.195,1.596,.061,.19,.032,0x3e3530)
  patch(hand,-j*1.629,1.826,2.418,3.648,0xc4bdb2,"lane",.0408)
  shade(hand,0,1.105,3.645,3.273)
 }
 wheelie(4.301,153.091,1.512,0x272930,.97,.032)
 const shovel=group(4.682,.032,-154.102,.19)
 box(shovel,0,.164,0,.041,.289,.296,0x242421)
 beam(shovel,[0,.19,0],[.211,1.303,0],.019,0x28292c)
 beam(shovel,[.211,1.303,-.082],[.211,1.303,.082],.019,0x343437)
 for(let i of [-1,1])patch(p,i*6.981,.842,4.116,1.638,0xa69c8b,'lot',.044)
 for(let x of [-13.576,-.084,13.198,13.559])drain(p,x,hh)
 let end=group(w/2,0,-d/2,pi/2,p)
 for(let y of [2.465,5.541])pane(end,-1.621,y,0,.996,1.537)
 let q=group(1.945,0,1.024,0,end)
 house(q,3.051,1.139,7.098,1.158,c,false,0x777679,.973)
 for(let y of [2.465,5.491])pane(q,-.037,y,0,.856,y>3?1.549:.967)
 pane(q,-.037,.533,0,.673,.592,1,white,true)
 post(q,1.247,1.391,.097,.029,2.79,0x585a5d)
 box(q,1.247,1.525,.131,.215,.283,.161,iron)
 // Asphalt, parking pull-in, footpaths and short extension by end unit.
 patch(p,1.949,6.357,30.1,10.312,0xc4bdb2,'lane',.038)
 // The start of this row overlaps the single track. At the opposite end
 // the paving tapers before the last landing, leaving room for a grass strip.
 face(root,[[1.211,.037,-136.953],[-4.55,.037,-137.649],[-6.201,.037,-145.471],[.708,.037,-145.471]],0xcec4b5,'lane')
 face(root,[[-1.159,.037,-179.998],[-10.391,.037,-179.936],[-9.972,.037,-172.645],[.987,.037,-171.252]],0xc4bdb2,'lane')
 patch(p,17.129,-2.643,4.14,13.01,0xcbc3b2,'lane',.0395)
 for(let k=0;k<9;k++)patch(p,-16.285,1.138-k*.741,.731,.726,0xc4b9ae,'cement',.041)
 patch(p,14.462,-6.524,1.191,.829,0xbab4a1,'cement',.05)
 for(let x of [10.672,-10.52]){
  box(p,x,.189,.196,.22,.284,.111,0xa9a59b)
  post(p,x,.277,.248,.041,.151,iron).rotation.x=pi/2
 }
 for(let i=0;i<12;i++){
  let x=16.217-i*2.931
  let line=patch(p,x,10.788,.037,2.352,0xdfceaa,'lot',.0404)
  line.rotation.order='YXZ';line.rotation.y=.127
 }
}
