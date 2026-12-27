// Street View source: Ole King • cream front cornice (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=0jqWKH2iv-mXRV9Q7KsPaw&heading=317&pitch=0&fov=100
// The plaque above the black door names Ole King Square. From
// Hillsborough the mailbox banks and smaller rear wing hide that entrance.
{
 const save=seed,p=euston
 seed=441283
 const x=17.353,z=182.109,w=12.434,d=12.286,h=9.982
 const q=group(x,0,z,0,p)
 const cream=0xedd49b,casement=0xf6f2e8,cap=0x494a46,graphite=0x222121
 const ash=0xaaa297
 box(q,0,.524,-d*.5,w,1.046,d,0xab9c86,'cement')
 box(q,0,(h+.689)*.5,-d*.5,w,h-.689,d,cream,'side')
 box(q,0,h+.204,-d*.5,w+.027,.443,d+.036,casement)
 box(q,0,h+.461,-d*.5,w+.541,.095,d+.554,cap,'roof')
 const front=group(0,0,0,0,q),west=group(-.5*w,0,0,-pi*.5,q)
 const east=group(.5*w,0,0,pi*.5,q)
 function cornice(a,u,len){
  for(let [y,b,t] of [[10.006,.196,.181],[10.169,.163,.386],[10.288,.105,.463],[10.378,.081,.529]]){
   box(a,u,y,t*.47,len+t*2,b,t+.046,casement)
  }
  const n=Math.floor(len/.247),step=len/n
  for(let j=0;j<n;j++){
   let v=u-len*.5+(j+.5)*step
   box(a,v,9.991,.217,.118,.142,.143,0xe5ddce)
   if(j%6===0)box(a,v,9.932,.219,.068,.118,.125,casement).rotation.x=-.422
  }
  for(let k of [-1,1]){
   let v=u+(len*.5-.183)*k
   box(a,v,9.886,.194,.194,.47,.209,casement)
   box(a,v,9.741,.159,.127,.244,.133,0xe8e0d4).rotation.x=-.343
  }
  box(a,u,.917,.031,len,.141,.091,cream)
  for(let k of [-1,1])box(a,u+k*len*.5,h*.557,.007,.139,h*.957,.105,cream)
 }
 cornice(front,0,w)
 cornice(west,-d*.5,d)
 cornice(east,d*.5,d)
 // A low white rail with square finials runs above the cornice.
 for(let i=0;i<4;i++){
  const rail=group(0,0,-d*.5,i*pi*.5,q)
  const t=(i%2?w:d)*.5-.193,len=(i%2?d:w)-.431
  for(let j=-1.5;j<=1.5;j++){
   const u=j*len/3
   box(rail,u,10.705,t,.238,.521,.236,casement)
   box(rail,u,10.956,t,.189,.089,.197,casement)
  }
  for(let y of [10.561,10.769])box(rail,0,y,t,len,.069,.065,casement)
 }
 box(q,-4.806,10.224,-11.545,.614,1.649,.683,0x8e765e,'redBlock')
 box(q,-4.806,11.072,-11.545,.667,.084,.755,0x786858)
 function sash(a,u,y,b,l,light=.1,pair=1){
  box(a,u,y,.051,b+.142,l+.129,.099,casement)
  box(a,u,y,.108,b+.042,l+.033,.054,0x434340)
  for(let i=0;i<pair;i++){
   const v=u-b*.5+(i+.5)*b/pair
   const paneWidth=b/pair-.04
   box(a,v,y,.151,paneWidth,l-.013,.043,0x25272a,'glass')
   box(a,v,y+l*.247,.179,paneWidth-.025,l*.448,.021,0x485366,'glass')
   if(light>.12){
    const n=light>.32?14:5
    for(let j=0;j<n;j++)box(a,v,y+l*(.472-j*light/n),.196,paneWidth-.02,.81*l*light/n,.01,0xa4a29a)
   }
   if(i)box(a,v-b*.5/pair,y,.207,.072,l+.012,.061,casement)
  }
  box(a,u,y,.211,b,.047,.043,casement)
  box(a,u,y-l*.5-.062,.063,b+.213,.067,.216,casement)
  box(a,u,y+l*.5+.078,.089,b+.276,.104,.188,casement)
  box(a,u,y+l*.5+.153,.103,b+.331,.057,.216,casement)
 }
 for(let [u,j] of [[-4.316,0],[-1.81,1],[1.767,2],[4.272,3]]){
  sash(q,u,2.579,.792,1.445,j===2?.113:.075)
  sash(q,u,5.797,.811,1.497,[.263,.095,.184,.39][j])
  sash(q,u,8.79,.793,1.626,[.081,.113,.106,.122][j])
 }
 const ac=group(1.768,5.227,.345,0,q)
 box(ac,0,0,0,.746,.381,.374,casement)
 box(ac,0,0,.198,.545,.324,.041,0x747576)
 for(let k=-4;k<=4;k++)box(ac,0,.034*k,.224,.513,.014,.014,0xb7b9b1)
 const porch=group(.011,0,2.089,0,q)
 box(porch,0,.551,-1.044,2.417,1.097,2.131,0xe7dfcf,'side')
 box(porch,0,2.277,-1.044,2.396,2.426,2.138,casement)
 box(porch,0,1.159,-1.031,2.508,.09,2.248,casement)
 for(let s of [-1,1]){
  const end=group(1.207*s,0,-1.036,s*pi*.5,porch)
  for(let i of [-1,1])sash(end,i*.441,2.207,.741,1.967,.139)
  sash(porch,s*.817,2.197,.42,1.96,.221)
  box(porch,1.12*s,2.114,.072,.136,2.603,.172,casement)
 }
 pediment(porch,0,3.498,.056,2.642,.685,2.338,0xe0c68b,casement,cap,'side',.126)
 for(let k of [-1,1])box(porch,.469*k,1.998,.102,.12,2.324,.157,casement)
 box(porch,0,3.089,.098,1.079,.128,.206,casement)
 box(porch,0,1.976,.094,.819,2.125,.109,graphite)
 box(porch,0,2.611,.165,.582,.489,.043,0x535960,'glass')
 box(porch,0,2.614,.201,.593,.032,.033,0xf7eee1)
 for(let s of [-1,1]){
  box(porch,s*.104,2.613,.202,.026,.484,.022,casement)
  for(let [y,l] of [[1.291,.371],[1.891,.716]]){
   box(porch,s*.183,y,.154,.281,l,.025,0x121416)
   box(porch,s*.183,y,.171,.227,l-.059,.027,0x292a2b)
  }
 }
 post(porch,-.316,1.89,.197,.041,.103,0xbdafa3).rotation.x=pi*.5
 for(let k=0;k<3;k++)box(porch,0,.455-k*.078,.149+k*.306,1.327,.918-k*.156,.317,0xd5cebd,'cement')
 // The dark shield and two narrow lines of gold lettering are visible
 // in the view from the car parked just beyond the crosswalk.
 sign(porch,0,3.714,.12,.517,.606,'rgba(0,0,0,0)',(g,t)=>{
  g.fillStyle='#383233';g.strokeStyle='#ae9058';g.lineWidth=.017
  g.beginPath()
  for(let [u,v] of [[.258,.012],[.382,.109],[.497,.183],[.463,.312],[.411,.365],[.375,.51],[.26,.594],[.147,.51],[.098,.369],[.031,.311],[.014,.192],[.118,.099]])g.lineTo(u,v)
  g.closePath();g.fill();g.stroke()
  t('3',.259,.101,.085,.115,'#f4de9d')
  t('Ole King',.259,.204,.088,.394,'#f5dfa4')
  t('Square',.259,.311,.088,.352,'#f5dfa4')
  t('✥',.259,.458,.1,.145,'#d9b568')
 })
 post(porch,0,3.978,.15,.052,.088,0xb49d78)
 for(let u of [-5.415,-3.151,3.084,5.438])box(q,u,2.44,.089,.102,.234,.155,0x55534a)
 for(let [u,y] of [[-9.319,2.208],[-6.966,5.325],[-9.304,5.333],[-6.963,8.798],[-9.27,8.805]])sash(west,u,y,.896,1.031,u<-9&&y>7?.45:.062)
 sash(west,-6.509,2.301,.592,1.209)
 heatPump(west,-6.421,1.295,.117)
 beam(west,[-6.153,1.277,.191],[-5.121,1.276,.187],.074,0xebdfcf)
 beam(west,[-5.121,1.276,.187],[-5.12,3.195,.199],.071,0xeee5df)
 const back=group(x,0,165.843,pi,p)
 box(back,0,.463,-2.035,w,.927,4.15,0xa19880,'cement')
 box(back,0,3.999,-2.035,w,6.631,4.162,cream,'side')
 const addition=group(-.5*w,0,165.843-z,-pi*.5,q)
 box(back,0,7.371,-2.101,w+.548,.202,4.778,cap,'roof').rotation.x=-.046
 box(back,0,7.253,.27,w+.522,.193,.174,casement)
 sash(addition,2.043,2.615,1.599,1.411,.081,2)
 sash(addition,2.013,5.467,.783,1.455,.237)
 drain(addition,-.053,7.256)
 const antenna=group(1.381,5.144,.308,-.546,addition)
 post(antenna,0,0,0,.249,.075,0x999b9b).rotation.x=pi*.415
 beam(antenna,[0,-.429,0],[0,-.066,.293],.031,0x565556)
 beam(antenna,[0,-.365,-.289],[0,-.429,0],.037,0x7e7f7e)
 box(antenna,0,-.066,.293,.066,.064,.093,0x464748)
 // The ground floor entrances and upper windows sit behind the north-side
 // wooden stair. The stairs run parallel to the car park and the pickets.
 box(back,0,8.642,-3.961,w,2.821,.166,cream,'side')
 for(let u of [-2.571,-.352,2.414]){
  sash(back,u,5.616,.806,1.412)
  sash(group(0,0,-3.831,0,back),u,8.616,.628,.981)
  door(back,u,.253,.064,0x8b7146)
 }
 // The open stair descends away from the building towards the big tree.
 // Sight lines through the pickets agree from both streets.
 box(back,-1.371,3.568,1.105,10.237,.194,2.15,casement)
 for(let i=0;i<6;i++){
  let u=-6.4+2.021*i
  box(back,u,1.784,2.079,.113,3.514,.117,casement)
  beam(back,[u,2.713,.144],[u,3.46,1.971],.071,0xc7bda7)
 }
 box(back,-.667,4.599,2.146,8.791,.107,.106,casement)
 box(back,-.667,3.771,2.146,8.791,.093,.079,casement)
 for(let j=0;j<=65;j++)box(back,-5.046+j*.135,4.184,2.134,.055,.905,.067,casement)
 for(let u of [3.726,-6.463]){
  for(let j=0;j<14;j++)box(back,u,4.184,.187+j*.143,.056,.905,.054,casement)
  box(back,u,4.595,1.097,.099,.105,2.239,casement)
 }
 const step=group(-5.782,0,2.169,0,back)
 steps(step,0,0,3.559,1.39,18,.249,casement,0xb6a894)
 for(let k of [-1,1]){
  beam(step,[.67*k,4.534,.003],[.67*k,.956,4.454],.065,casement)
  box(step,k*.663,1.797,.069,.135,3.631,.123,casement)
 }
 const flood=group(1.119,7.35,-.25,0,back)
 post(flood,0,.386,0,.033,.781,0x454543)
 for(let k of [-1,1]){
  beam(flood,[0,.454,0],[k*.284,.561,0],.026,0x514d49)
  const head=group(k*.298,.638,0,k*.37,flood)
  head.rotation.x=.716
  box(head,0,0,0,.317,.179,.209,0x333638)
  box(head,0,0,.117,.287,.138,.028,0xb4bab9)
 }
 // Parking-side return visible through the three narrow conifers.
 const bay=group(8.258,0,.679,0,east)
 box(bay,0,.683,0,6.433,1.383,1.408,0xb6aa94,'cement')
 box(bay,0,4.517,0,6.433,6.498,1.408,cream,'side')
 box(bay,0,7.729,0,6.812,.186,1.821,cap,'roof')
 for(let y of [2.483,5.763])sash(group(0,0,.708,0,bay),-.994,y,.873,1.333)
 sash(east,7.127,8.895,.841,1.041)
 const returnWall=group(-3.219,0,.016,-pi*.5,bay)
 for(let y of [2.457,5.689])sash(returnWall,0,y,.551,1.271)
 seed=save
}
