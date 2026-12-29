// Street View source: Grafton blade and cables on the leaning pole (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=_X5x3W83DDmDsxBOBUL-Iw&heading=300&pitch=8&fov=58.13
// The two pale shafts lean in different directions. Chain the spans
// between the measured bases and crowns, including the low black bundles.
{
 const p=euston
 function shaft(x,z,tx,tz,h,c){
  const at=(y,u=0,v=0)=>[x+(tx-x)*y/h+u,y,z+(tz-z)*y/h+v]
  for(let j=0;j<5;j++){
   const a=at(h*j/5),b=at(h*(j+1)/5)
   beam(p,a,b,.139-.01*j,c)
  }
  recordParcel(p,x,z,.262,.262,false,2)
  for(let y of [5.91,6.367,7.06])beam(p,at(y-.036),at(y+.036),.146,0x555556)
  return at
 }
 // The intermediate leaning pole and its three splices are now in
 // simmonsLines. Bring the wires across Grafton to the same straps.
 const campus=(y,u=0,v=0)=>[160.54-.765*y/9.26+u,y,349.57-.67*y/9.26+v]
 for(const [l,h,c] of [[.007,.691,0x846c55],[.691,2.976,0x9c8873],[2.976,5.138,0xada08c],[5.138,7.68,0xb7ad9c],[7.68,9.26,0xc7bdad]]){
  const a=v(...campus(l)),b=v(...campus(h)),d=b.clone().sub(a)
  const log=part(p,new T.CylinderGeometry(.148-.006*h,.148-.006*l,d.length()+.009,16,3),...a.lerp(b,.5).toArray(),1,1,1,c,'barkpole')
  log.quaternion.setFromUnitVectors(v(0,1,0),d.normalize())
 }
 recordParcel(p,160.481,349.519,.404,.321,false,2)
 recordParcel(p,160.481,349.519,.301,.386,false,2)
 for(const h of [7.062,7.359,7.645]){
  beam(p,campus(h-.017),campus(h+.017),.121,0x49413b)
  beam(p,campus(h,-.164),campus(h,.157),.012,0x65564a)
  post(p,...campus(h,-.128),.023,.045,0x735f53).rotation.z=pi/2
 }
 const south=shaft(159.586,398.076,159.537,397.817,7.195,0x79675a)

 const west=shaft(141.625,372.785,142.756,372.069,12.995,0xa59782)
 const shop=shaft(146.284,383.129,146.621,382.816,11.35,0x998771)
 const east=shaft(183.67,372.91,184.055,373.101,13.5,0x968777)
 for(const at of [east,west]){
  const y=at===east?13:12.5
  for(let side of [-1,1]){
   beam(p,at(y-.16),at(y,.23,side*.83),.028,iron)
   post(p,...at(y+.086,.23,side*.83),.05,.21,0x76645a)
  }
  beam(p,at(y-1.46),at(y-1.34,0,.572),.028,iron)
  post(p,...at(y-1.275,0,.572),.051,.213,0x75685a)
 }
 for(const [height,z] of [[12.68,-.83],[12.68,.83],[11.31,.572]]){
  const x=height>12?.23:0
  serviceLine(p,west(height,x,z),east(height+.5,x,z),.594,.012)
 }
 for(let [y,r] of [[5.91,.021],[6.367,.017],[7.06,.013],[7.984,.01]]){
  const tee=[146.61,y-.164,372.34]
  serviceLine(p,west(y),tee,.018,r)
  serviceLine(p,tee,east(y),.465,r)
  serviceLine(p,shop(y),tee,.155,r)
  if(y<7){
   serviceLine(p,tee,[146.23,y-.273,372.01],.189,.01)
   serviceLine(p,[146.23,y-.273,372.01],west(y),.087,.01)
  }
 }
 // The heaviest wire leaves the traffic light below the three thin
 // ones. Keep the crossing profiles separate for the Street View fit.
 for(const [name,h,k,r,sag] of [['high',7.648,7.037,.007,.541],['upper',7.453,6.737,.007,.591],
  ['middle',7.357,6.652,.006,.614],['lower',7.062,6.342,.022,.554]]){
  const line=group(0,0,0,0,p)
  line.name='cross '+name
  serviceLine(line,campus(h),south(k),sag,r)
 }
 for(let side of [-1,1]){
  beam(p,shop(10.75),shop(10.75,side*.857),.038,iron)
  beam(p,shop(10.201),shop(10.75,side*.684),.023,iron)
  post(p,...shop(10.856,side*.857),.05,.24,0x78675b)
 }
 const tx=146.896,tz=382.644
 post(p,tx,9.263,tz,.282,.838,0xbababa)
 for(let y of [8.85,9.55,9.7])post(p,tx,y,tz,.298,.054,0x73726a)
 for(let j of [-1,1]){
  post(p,tx+.135*j,9.801,tz,.046,.212,iron)
  serviceLine(p,shop(10.98,.86*j),[tx+.135*j,9.887,tz],.404,.013)
 }
 for(let i=0;i<6;i++){
  const a=t=>shop(8.08+.659*Math.sin(t*pi*.65),t*2.113)
  beam(p,a(i/6),a((i+1)/6),.034,0x969a9a)
 }
 box(p,...shop(8.655,2.235),.504,.114,.256,0x999f9e)
 box(p,...shop(8.591,2.238),.397,.043,.215,0xebe7d9)
 luminaire(p,...shop(8.568,2.238))
 for(let [at,rot] of [[campus,-.86],[east,-2.65]]){
  const q=group(...at(at===campus?2.746:2.96),rot,p)
  if(at===campus)q.scale.set(.846,.797,1)
  box(q,0,0,.16,.32,.553,.021,0x969591)
  sign(q,0,0,.172,.312,.544,'#eeeae2',(g,t)=>{
   t('P',.156,.148,.171,.14,'#2a2423')
   g.strokeStyle='#a52f29';g.lineWidth=.019
   g.beginPath();g.arc(.156,.151,.111,0,2*pi);g.stroke()
   g.beginPath();g.moveTo(.076,.075);g.lineTo(.236,.223);g.stroke()
   if(at===campus){
    // The arrow points toward the crossing. The small print over
    // it does not resolve in either of the Grafton panoramas.
    g.fillStyle='#555352'
    for(const [x,w] of [[.047,.042],[.102,.063],[.178,.082]])g.fillRect(x,.328,w,.016)
    g.fillStyle='#222225';g.fillRect(.078,.455,.154,.013)
    g.beginPath();g.moveTo(.208,.428);g.lineTo(.263,.461);g.lineTo(.208,.492);g.fill()
   }else{
    g.fillStyle='#ae4031';g.fillRect(.047,.436,.227,.015)
   }
  })
 }
 // The two street blades point north and east. The round end is
 // always at the post, including for the lettering on the back.
 const blade=group(163.852,0,356.762,0,p)
 recordParcel(blade,0,0,.069,.069,false,2)
 beam(blade,[0,0,0],[-.064,3.692,-.132],.031,iron)
 for(let h of [3.137,3.349])post(blade,-.056,h,-.116,.041,.028,0x817f79)
 function namePlate(rot,w,word){
  const q=group(-.054,3.265,-.121,rot,blade)
  box(q,.038+w/2,0,0,w,.217,.025,0x362f34)
  post(q,.198,.04,0,.126,.029,0x423e40).rotation.x=pi/2
  for(let side of [0,pi]){
   sign(q,.038+w/2,0,side?-.014:.014,w,.215,'#322d32',(g,t)=>{
    g.fillStyle='#a64543'
    g.beginPath();g.moveTo(side?.052:.158,.086)
    g.lineTo(side?w-.158:w-.052,.018);g.lineTo(side?w-.158:w-.052,.051);g.fill()
    g.fillStyle='#f9ead6';g.fillRect(.023,.193,w-.046,.004)
    const x=side?(w-.294)/2:.294+(w-.294)/2
    t('RUE',x-(w-.294)*.407,.129,.044,.072)
    t(word,x+.016,.117,.098,w-.489,'#f6f3e9','bold')
    t('ST',x+(w-.294)*.424,.129,.052,.057)
   },side)
   sign(q,.198,.04,side?-.017:.017,.243,.243,'rgba(0,0,0,0)',(g,t)=>{
    g.strokeStyle='#efebe2';g.lineWidth=.007
    g.beginPath();g.arc(.121,.121,.098,0,2*pi);g.stroke()
    t('C',.121,.119,.128,.116)
    g.fillStyle='#f6f3e9';g.fillRect(.063,.101,.119,.025)
   },side)
  }
 }
 namePlate(.018,.784,'GRAFTON')
 namePlate(pi/2-.073,.897,'WEYMOUTH')
 // The double-sided campaign board has different artwork in older
 // captures. Keep the title, colour fields and supports without portraits.
 for(const [x,z,a] of [[164.713,355.329,-.804],[165.913,355.304,.851]]){
  const q=group(x,0,z,a,p)
  for(let u of [-.636,.636]){
   post(q,u,1.787,0,.028,3.574,0xb7b6ad)
   for(let y of [.364,.671])post(q,u,y,0,.03,.089,0x9f4139)
  }
  recordParcel(q,0,0,1.505,.066,false,2)
  box(q,0,2.387,.04,1.507,2.364,.055,0x302929)
  sign(q,0,2.387,.071,1.505,2.362,'#211e20',(g,t)=>{
   const paper=g.createLinearGradient(0,1.2,0,1.91)
   paper.addColorStop(0,'#211e20');paper.addColorStop(1,'#fff7e8')
   g.fillStyle=paper;g.fillRect(0,1.2,1.56,1.22)
   t('Anne of Green Gables is in love…',.78,.19,.082,1.34)
   t('Anne &',.665,.388,.221,1.18,'#ffedd3','italic bold')
   t('Gilbert',.837,.579,.229,1.21,'#ffedd3','italic bold')
   t('THE MUSICAL',.893,.746,.06,.748,'#dfb785')
   // Original cut-paper theatre costumes. Suggest the silhouettes,
   // not the performers, and let the waistlines fade into the cast list.
   const shape=(colour,...xy)=>{
    g.fillStyle=colour;g.beginPath()
    for(let i=0;i<xy.length;i+=2)g.lineTo(xy[i],xy[i+1])
    g.closePath();g.fill()
   }
   const arc=(x,y,w,h,c)=>{
    g.fillStyle=c;g.beginPath();g.ellipse(x,y,w,h,0,0,tau);g.fill()
   }
   arc(.882,.978,.097,.164,'#8a4934')
   arc(.868,.955,.092,.122,'#e3b184')
   arc(.897,.903,.099,.098,'#5a3326')
   shape('#efe4d5',.673,1.603,.728,1.192,.823,1.064,.927,1.092,1.172,1.222,1.208,1.576)
   shape('#664537',.755,1.174,.814,1.064,.936,1.276,.976,1.107,1.089,1.185,1.033,1.637,.729,1.637)
   shape('#403331',.802,1.108,.826,1.057,.919,1.201,.944,1.097,.974,1.131,.935,1.336)
   shape('#c7aa93',1.094,1.207,1.109,1.471,.823,1.559,.856,1.637,1.178,1.527)
   arc(.46,1.102,.115,.171,'#a64026')
   arc(.474,1.108,.081,.122,'#eac39d')
   shape('#af502e',.368,1.061,.419,.961,.536,.975,.582,1.149,.524,1.032)
   shape('#bdc4ae',.189,1.655,.278,1.344,.414,1.203,.511,1.209,.662,1.263,.758,1.679)
   shape('#a1ac9c',.232,1.618,.297,1.338,.393,1.254,.455,1.623)
   shape('#f4d9af',.381,1.228,.468,1.333,.551,1.23,.51,1.197,.41,1.203)
   for(let s of [-1,1])for(let j=0;j<12;j++)
    arc(.461+s*(.107+.003*j)+.009*Math.sin(j*2),1.128+j*.027,.029-j*.001,.036,s<0?'#a94026':'#bc5b36')
   for(let j=0;j<4;j++)arc(.947,1.352+j*.068,.009,.01,'#d0ae7c')
   g.fillStyle='#e4c591';g.fillRect(.416,.046,.673,.035)
   for(let u of [.223,1.266])g.fillRect(u-.161,.934,.322,.013)
   const haze=g.createLinearGradient(0,1.434,0,1.679)
   haze.addColorStop(0,'rgba(234,208,177,0)');haze.addColorStop(1,'#e6cfb5')
   g.fillStyle=haze;g.fillRect(.149,1.434,1.161,.249)
   for(let u of [.317,.752,1.187]){
    g.fillStyle='#553429'
    for(let j=0;j<9;j++){
     const w=.177+.089*Math.cos(j*2.7)+.042
     g.fillRect(u-w/2,1.72+j*.047,w,j%3?.009:.016)
    }
    g.fillStyle=u<.65?'#af3f35':u>.96?'#a67637':'#667ba6'
    g.fillRect(u-.129,1.846,.258,.035)
   }
   g.fillStyle='#362c25';g.fillRect(.142,2.154,1.228,.058)
   t('Holland College',.754,2.306,.042,.391,'#604331')
  })
 }
}
