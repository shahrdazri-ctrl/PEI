// Street View source: Fitzroy • brick chimney blue (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=Er0tpWBgXwnqLdFV87N7JQ&heading=327&pitch=9&fov=100
// The chimney dominates the shallow street gable at 193. The separate
// entrance, dormer, flower border and raised walk face the parked car.
{
 const p=euston,q=group(41.79,0,111.11,0,p),save=seed
 seed=15323961
 const w=5.71,d=12.784,h=6.26,blue=0x88a3bd,top=0x813d36,smoke=0x353b42
 box(q,0,.353,-d*.5,w,.711,d,0xccc7b5,'cement')
 box(q,0,.5*(h+.698),-d*.5,w,h-.698,d,blue,'cedar')
 gable(q,w,d,h,2.876,blue,top)
 for(let s of [-1,1]){
  let x=s*1.59
  pane(q,x,5.659,.063,.571,.956)
  box(q,x,5.881,.184,.528,.478,.067,0xd1d1cc)
  box(q,x,6.251,.139,.823,.118,.206,white)
  gableVent(q,s*.724,7.721,.182,smoke)
  const a=group(x,2.988,.041,0,q)
  const c=0xebe9de
  box(a,0,-.088,0,.792,.939,.124,c)
  box(a,0,-.094,.077,.617,.854,.096,0x273239,'glass')
  segmentLight(a,0,.322,.089,.62,.322,c,0x2a343d,.094,3)
  for(let k of [-1,1])box(a,k*.105,-.08,.143,.013,.837,.022,0xd9e0dd)
  for(let y of [-.277,-.05,.159,.33])box(a,0,y,.147,.636,.018,.022,0xd2dcdb)
  box(a,0,-.574,.079,.842,.08,.173,white)
 }
 const stack=group(.014,0,.008,0,q)
 const rings=[[0,.846,.59],[3.755,.846,.59],[4.366,.617,.483],[5.8,.617,.483],[6.386,.473,.36],[10.534,.473,.36]]
 for(let i=1;i<rings.length;i++){
  const ring=([y,b,z])=>[[-b,y,-.133],[-b,y,z],[b,y,z],[b,y,-.133]]
  const a=ring(rings[i-1]),b=ring(rings[i])
  for(let j=0;j<4;j++){
   let k=(j+1)%4
   face(stack,[a[j],a[k],b[k],b[j]],0xa15a42,'redBlock')
  }
 }
 box(stack,0,10.523,.114,.981,.122,.546,0x804a3b,'redBlock')
 const east=group(.5*w,0,0,pi*.5,q)
 pane(east,2.314,2.456,.046,.875,1.233)
 pane(east,5.941,2.257,.057,.44,.863)
 pane(east,5.287,5.512,.057,.823,.789,2,white,true)
 for(let x of [3.476,4.594])beam(east,[x,.253,.127],[x,6.196,.123],.066,0xe3decf)
 for(let x of [.939,1.399])powerMeter(east,x,1.579,2.866)
 beam(east,[.489,2.863,.121],[2.156,2.874,.117],.029,0xc0bdad)
 for(let x of [3.113,4.358,6.695,7.784])heatPump(east,x,1.176,.134)
 for(let x of [1.074,1.779,2.462])container(east,x,.763,x===1.074?0x3e572f:0x2e3334)
 drain(east,.118,h)
 const west=group(-w*.5,0,0,-pi*.5,q)
 const dormer=group(-6.237,0,.117,0,west)
 box(dormer,0,6.291,-1.221,4.734,2.109,2.461,blue,'cedar')
 pediment(dormer,0,7.346,.063,4.93,1.938,3.849,blue,white,top,'cedar')
 for(let x of [-.808,.808])pane(dormer,x,6.412,.107,.652,1.473)
 pane(west,-1.352,5.614,.047,.512,1.363)
 const ledge=group(-2.227,0,.612,0,west)
 box(ledge,0,2.696,-.301,2.689,2.659,.671,white)
 box(ledge,0,1.617,-.292,2.946,.155,.877,0xc9c6bd)
 box(ledge,0,3.98,-.282,2.897,.213,.836,white)
 for(let x of [-.828,0,.828])pane(ledge,x,2.826,.11,.699,1.974)
 for(let s of [-1,1])pane(group(s*1.349,0,-.227,s*pi*.5,ledge),0,2.826,.035,.465,1.969)
 porchRoof(group(0,0,-.79,0,ledge),0,4.037,3.069,1.021,.654,top)
 const r=group(36.308,0,102.706,0,p)
 house(r,5.382,4.445,3.44,1.32,blue,true,top,.443)
 pediment(r,-.794,3.433,.053,3.162,1.637,3.476,blue,white,top,'cedar')
 box(r,-.133,1.788,.066,2.291,2.307,.11,smoke)
 for(let s of [-1,1]){
  box(r,-.133+s*.51,1.78,.157,.933,2.189,.061,0x353941,'glass')
  drape(r,-.133+s*.51,1.889,.901,1.769,.123,0xc3b9b1,.468)
  lightFixture(r,-.133+s*1.597,2.601,.174)
 }
 decal(r,1.791,2.052,.076,.537,.256,'193','#879ab0','#f1f0e7')
 box(r,.113,.275,1.168,5.369,.514,2.402,0xc2c2be,'wood')
 box(r,-2.103,.253,5.895,1.129,.484,8.122,0xceccc9,'wood')
 for(let i=0;i<9;i++)box(r,-2.141,.462,2.611+i*.902,1.168,.073,.872,0xc4c1bd,'wood')
 steps(r,-2.098,9.939,.512,1.169,3,.316,0,0xb0aba7)
 for(let [x,z,a] of [[-1.891,1.147,.487],[-2.211,6.287,1.121]])redGardenSeat(group(0,.515,0,0,r),x,z,a,0xe8e7df)
 patch(p,36.637,110.037,2.996,10.012,0x666361,'road',.042)
 park(p,36.713,109.972,.034,0x9b2a2d,3)
 const border=group(0,0,0,0,p)
 const ht=(x,z)=>.136+.251*softstep(115.187,111.12,z)*softstep(45.337,44.424,x)
 gardenSurface(p,38.226,45.26,110.798,114.97,(x,z)=>[ht(x,z),.092+.041*Math.sin(x*1.046+z),0,0])
 for(let [x,z,w,h,c] of [[41.728,112.169,1.093,2.293,0x466028],[40.629,112.415,.753,1.345,0x45451c],[42.691,112.387,.768,1.528,0x464a21],[43.708,112.907,.784,.994,0x88904d],[40.025,113.196,1.009,.871,0x616938]])plant(p,x,z,w,h,c)
 gardenFringe(border,[39.105,112.555],[44.512,113.618],.678,.56,226,[0x678033,0x78803d,0x8b8d38],ht)
 for(let j=0;j<6;j++)hydrangea(west,-1.169-j*.766,1.01,.794,.431,0x495527,[0xae3225,0xd5422f,0xb42e23,0xd9a231])
 function stock(x,z,dx,dz,n){
  const width=Math.hypot(dx,dz)
  const a=group(x,0,z,-Math.atan2(dz,dx),p)
  for(let j=0;j<=n;j++)box(a,width*j/n,.625,0,.109,1.228,.115,0x817e70,'wood')
  for(let y of [.31,.64,.97])box(a,.5*width,y,.025,width,.115,.057,0x948d7d,'wood')
 }
 stock(38.694,114.26,6.047,.046,3)
 stock(44.738,114.294,.157,-5.225,3)
 post(p,44.689,1.383,114.604,.026,2.773,iron)
 sign(p,44.689,2.573,114.639,.361,.432,'#efebe5',(g,t)=>{
  t('P',.177,.189,.195,.189,'#242421')
  g.strokeStyle='#951b24';g.lineWidth=.027;g.beginPath();g.arc(.177,.187,.13,0,tau);g.stroke()
  g.beginPath();g.moveTo(.089,.097);g.lineTo(.271,.28);g.stroke()
  t('HERE',.182,.373,.047,.196,'#211e1b')
 })
 seed=save
}
