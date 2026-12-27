// Street View source: Hillsborough • blue flat cornice (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=k2SgR_TgVmAYVrmVpBq0PQ&heading=193&pitch=8&fov=85.48
// The 181–183 number plate is centred over a single door. The blue
// clapboard wall and the six-light porch sit on separate measured planes.
{
 const p=hillsborough,save=seed
 seed=4121981
 const blue=0x91a6bd,ash=0x878787,navy=0x24385c,sash=0xefece5,cap=0x424544
 const w=9.01,d=10.134,h=7.54,home=group(-162.14,0,-14.19,0,p)
 const rise=(x,z)=>{
  const a=Math.max(0,Math.min(1,(-z-9.044)/4.489))
  const b=softstep(-167.217,-165.37,x)*(1-softstep(-158.228,-157.495,x))
  return (.083+a*.817*b)*softstep(-26.495,-24.388,z)
 }
 gardenSurface(p,-167.088,-157.496,-26.495,-9.044,(x,z)=>{
  const track=1-softstep(.309,.75,Math.abs(x+162.21))
  return [rise(x,z),.15+track*.255,.046+.158*track]
 })
 pathSlope(p,-162.239,-9.003,-162.211,-11.23,.986,rise,'cement',0xb3afa4,3)
 apronLot(p,-169.932,-166.78,-26.338,-9.023,0xa29e9b,'lot',.079)
 for(let j=0;j<3;j++){
  const x=-166.708+j*.053
  box(p,x,.346,-13.241,.094,.611,2.047,0x766953,'wood')
 }
 ribbon(p,-166.79,-9.224,-166.79,-24.181,.067,0x3e3c3b,'wood',.103)
 walls(home,w,d,h,blue,1.046)
 box(home,0,h+.097,-5.006,9.413,.206,10.803,cap,'roof')
 for(let [y,b,z,l] of [[7.381,.227,.085,.232],[7.535,.097,.111,.426],[7.662,.107,.173,.411],[7.75,.082,.226,.441]]){
  box(home,0,y,z,9.296+(y-7.381)*.638,b,l,sash)
 }
 for(let i=-10;i<=10;i++){
  const x=.434*i
  box(home,x,7.384,.249,.081,.229,.199,0xe6e1d7)
  box(home,x,7.325,.248,.087,.076,.163,sash).rotation.x=-.497
 }
 for(let s of [-1,1]){
  box(home,s*4.511,7.573,-5.137,.193,.247,10.602,sash)
  box(home,s*4.428,4.219,.05,.134,6.52,.071,sash)
 }
 function windowLight(q,x,y,z,wide,tall,lower=false){
  box(q,x,y,z,wide+.161,tall+.162,.09,sash)
  box(q,x,y,z+.059,wide+.043,tall+.045,.041,0x6e7c84)
  box(q,x,y,z+.085,wide,tall,.04,0x1e2a31,'glass')
  box(q,x,y+tall*.246,z+.122,wide-.053,tall*.456,.032,0x415363,'glass')
  for(let s of [-1,1]){
   box(q,x+s*wide*.48,y,z+.138,.043,tall,.046,sash)
   box(q,x+s*wide/6,y+tall*.249,z+.157,.019,tall*.488,.022,0xe5e6e3)
   if(lower)box(q,x+s*wide/6,y-tall*.247,z+.119,.018,tall*.493,.019,sash)
  }
  box(q,x,y+tall*.246,z+.157,wide,.018,.021,0xe9e8e4)
  const blinds=y>5&&x<.5
  if(blinds)for(let j=0;j<(x<-1?19:8);j++)box(q,x,y+tall*.447-.036*j,z+.148,wide-.041,.031,.01,0xa9b0b1)
  if(x>2&&y>5)drape(q,x,y+.405,wide-.045,.845,z+.055,0xacaebd,.193)
  if(lower)drape(q,x,y,wide,tall,z+.048,0x7b7878,x<0?.129:.075)
  box(q,x,y,z+.158,wide,.049,.051,sash)
  box(q,x,y-tall*.5-.067,z+.068,wide+.202,.057,.221,sash)
 }
 for(let x of [-2.978,-.04,2.726]){
  windowLight(home,x,6.215,.037,.943,1.586)
  shutterPair(home,x,6.215,.087,.998,1.586,navy)
 }
 for(let x of [-2.734,2.809])windowLight(home,x,3.205,.032,.95,1.783)
 // A small air conditioner fills the base of the northern top sash.
 const ac=group(2.732,5.636,.253,0,home)
 box(ac,0,0,0,.923,.323,.163,0xbabec0)
 box(ac,0,0,.149,.473,.317,.329,0xc2c7c8)
 box(ac,0,0,.321,.421,.271,.021,0x505458)
 for(let j=-4;j<=4;j++)box(ac,0,.028*j,.343,.423,.009,.013,0x979a9c)
 for(let k=-2;k<=2;k++)box(ac,k*.082,0,.349,.006,.261,.014,0x888e91)
 const sunroom=group(-162.17,0,-12.57,0,p)
 walls(sunroom,4.12,1.64,4.12,blue,.889)
 pediment(sunroom,0,4.11,.076,4.347,.739,1.81,blue,sash,cap,'side',.133)
 for(let s of [-1,1]){
  windowLight(sunroom,s*1.213,2.941,.043,1.205,1.35,true)
  const end=group(s*2.064,0,-.812,s*pi*.5,sunroom)
  windowLight(end,0,2.941,.046,1.264,1.362,true)
  box(end,0,4.044,0,1.791,.156,.154,sash)
  box(end,-.723*s,2.511,.04,.113,3.182,.138,sash)
 }
 const entry=group(-.04,0,.065,0,sunroom)
 box(entry,0,2.552,0,1.127,2.322,.195,sash)
 box(entry,0,2.566,.104,.935,2.174,.07,0x212632)
 box(entry,0,2.56,.136,.876,2.099,.054,0x243a61)
 for(let x of [-.193,.193])for(let [y,l] of [[3.336,.208],[2.873,.567],[2.093,.644]]){
  box(entry,x,y,.167,.324,l,.013,0x1e3050)
  box(entry,x,y,.181,.274,l-.053,.026,navy)
 }
 post(entry,.364,2.429,.227,.037,.11,0x947749).rotation.x=pi*.5
 box(entry,0,1.464,.131,1.196,.083,.363,sash)
 box(entry,0,3.728,.088,1.178,.095,.179,sash)
 box(entry,0,3.895,.034,.467,.207,.083,0x433e39)
 decal(entry,0,3.895,.08,.427,.174,'181-183','#292934','#daba74')
 // White drain turns away from the side of the house near the cedar.
 const pipe=[[-166.589,7.561,-14.009],[-166.589,.988,-14.009],[-166.376,.741,-13.766],[-166.161,.634,-12.25],[-165.588,.614,-11.928]]
 for(let i=1;i<pipe.length;i++)beam(p,pipe[i-1],pipe[i],.063,sash)
 for(let a of [1.366,3.224,5.844])box(p,-166.589,a,-14.009,.158,.057,.152,0xccccbf)
 for(let i=0;i<12;i++){
  box(p,-166.345+i*.172,7.329,-13.921,.084,.122,.129,i%2?0x80735f:0x91806d)
 }
 stackCones(p,-165.776,-12.767,.888,5.021,0x476431)
 stackCones(p,-165.146,-13.173,.594,3.322,0x38502e)
 const shrub=group(-160.674,0,-11.793,0,p)
 for(let j=-1;j<=1;j++){
  const tip=[j*.31,1.793,.206*j]
  beam(shrub,[.039,.444,0],tip,.031,0x735c41)
  for(let k=0;k<24;k++){
   const a=2.4*k,w=range(.17,.423)
   const end=shrub.localToWorld(v(tip[0]+w*Math.sin(a),range(1.236,2.212),w*Math.cos(a)))
   const origin=shrub.localToWorld(v(tip[0]*.79,end.y-.486,0))
   pushFrond(origin,end,range(.351,.533),pick([0x3f6129,0x65873d,0x58772b]),range(.78,1.62),2,range(-1.34,1.34))
  }
 }
 onSite(p,-160.674,-11.793,(x,s)=>spray(x,1.735,-s,.587,.587,.46,0x557735))
 plant(p,-160.709,-11.735,.513,1.634,0x395d27)
 for(let j=0;j<4;j++)plant(p,-159.738+.539*j,-13.172,.517,1.485,0x446035)
 for(let [x1,x2,z] of [[-166.799,-164.23,-12.211],[-160.125,-157.786,-12.835]]){
  const len=x2-x1
  box(p,(x1+x2)*.5,.454,z,len,.556,.131,0x999389,'wood')
  box(p,x1,.446,(z-14.216)*.5,.087,.614,14.216+z,0x87857a,'wood')
  gardenFringe(p,[x1+.088,z+.051],[x2-.103,z+.051],.137,.126,87,[0x577525,0x675e36,0x7b8831],rise)
 }
 const stoop=group(-162.209,0,-12.376,0,p)
 box(stoop,0,.996,.359,2.71,.774,.821,0xb8aea3,'cement')
 box(stoop,0,1.398,.337,2.761,.093,.889,0xccc6bb,'cement')
 for(let k=0;k<4;k++){
  let y=1.262-k*.199,z=.886+.284*k,w=2.599+.022*k
  box(stoop,0,y-.063,z,w,.13,.298,k<2?0x8b8172:0xaf8055,'wood')
  box(stoop,0,y-.156,z+.104,w-.121,.097,.046,k<2?0x716860:0x855c45,'wood')
  box(stoop,0,y,z+.126,w+.013,.047,.065,k<2?0x554f48:0xc39461,'wood')
 }
 box(stoop,0,.481,1.988,1.279,.242,.564,0x928d88,'cement')
 for(let s of [-1,1])beam(stoop,[1.218*s,.577,1.911],[1.218*s,1.207,.673],.078,0x896445)
 // A single wood distribution pole stands between the crossover and
 // the uphill garage drive. Both cable bundles turn into the porch side.
 const x=-159.054,z=-7.818
 powerRun(p,[[-129.27,-7.123,10.758,null],[x,z,10.41,true,true]],[6.004,6.149,6.846,9.761],.452,1)
 const pole=group(x,0,z,.805,p)
 box(pole,0,1.946,.155,.327,.345,.023,0x9a9d99)
 sign(pole,0,1.946,.171,.315,.328,'#ecebe2',(g,t)=>{
  t('P',.16,.142,.178,.224,'#2a2c2e')
  g.strokeStyle='#ab2221';g.lineWidth=.023;g.beginPath()
  g.arc(.158,.141,.118,0,tau);g.stroke()
  g.beginPath();g.moveTo(.073,.057);g.lineTo(.242,.224);g.stroke()
  g.fillStyle='#363636';g.fillRect(.025,.272,.096,.019)
 })
 decal(p,-159.054,2.408,-7.661,.191,.064,'181940','#e3e2d8','#313744')
 for(let [y,t] of [[5.665,7.195],[5.853,7.234],[6.308,7.29]])serviceLine(p,[x,y,z],[-166.428,t,-13.829],.353)
 for(let t of [5.631,5.877,6.902])box(pole,.069,t,.164,.296,.167,.211,0x3c3d3c)
 park(p,-162.112,-6.454,-pi*.5-.046,0xe9eaee,1)
 seed=save
}
