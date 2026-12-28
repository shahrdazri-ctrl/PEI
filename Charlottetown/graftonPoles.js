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
 const campus=shaft(160.576,349.793,159.848,348.998,9.187,0xb6a994)
 const lawn=shaft(160.434,325.251,159.876,324.898,10.555,0xa2927d)
 const south=shaft(159.586,398.076,159.559,398.076,7.258,0x79675a)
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
 for(let [y,r] of [[6.52,.012],[6.78,.014],[7.11,.02]]){
  serviceLine(p,lawn(y+.192),campus(y),.392,r)
  serviceLine(p,campus(y),south(y-.148),.814,r)
  beam(p,lawn(y+.13,0,-1.3),lawn(y+.192),.012,iron)
  beam(p,lawn(y+.13,0,-1.3),lawn(y+.163,0,-.69),.069,0x666865)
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
  const q=group(...at(2.96),rot,p)
  box(q,0,0,.16,.32,.553,.021,0x969591)
  sign(q,0,0,.172,.312,.544,'#eeeae2',(g,t)=>{
   t('P',.156,.148,.171,.14,'#2a2423')
   g.strokeStyle='#a52f29';g.lineWidth=.019
   g.beginPath();g.arc(.156,.151,.111,0,2*pi);g.stroke()
   g.beginPath();g.moveTo(.076,.075);g.lineTo(.236,.223);g.stroke()
   g.fillStyle='#ae4031';g.fillRect(.047,.436,.227,.015)
  })
 }
 const blade=group(163.852,0,356.762,.012,p)
 recordParcel(blade,0,0,.069,.069,false,2)
 post(blade,0,1.806,0,.035,3.612,iron)
 box(blade,.493,3.021,0,.981,.242,.029,0x464445)
 for(let side of [0,pi])sign(blade,.493,3.021,side?-.016:.016,.98,.239,'#322d32',(g,t)=>{
  g.fillStyle='#a64543';g.fillRect(.027,.017,.841,.023)
  g.strokeStyle='#efebe2';g.lineWidth=.009;g.beginPath();g.arc(.12,.12,.092,0,2*pi);g.stroke()
  t('C',.12,.122,.13,.113)
  t('GRAFTON',.565,.138,.112,.573)
 },side)
 // The double-sided campaign board has different artwork in older
 // captures. Keep the title, colour fields and supports without portraits.
 for(const [x,z,a] of [[164.713,355.329,-.804],[165.913,355.304,.851]]){
  const q=group(x,0,z,a,p)
  for(let u of [-.636,.636]){
   post(q,u,1.843,0,.028,3.686,0xb7b6ad)
   for(let y of [.364,.671])post(q,u,y,0,.03,.089,0x9f4139)
  }
  recordParcel(q,0,0,1.505,.066,false,2)
  box(q,0,2.498,.04,1.507,2.364,.055,0x302929)
  sign(q,0,2.498,.071,1.505,2.362,'#211e20',(g,t)=>{
   const paper=g.createLinearGradient(0,1.2,0,1.91)
   paper.addColorStop(0,'#211e20');paper.addColorStop(1,'#fff7e8')
   g.fillStyle=paper;g.fillRect(0,1.2,1.56,1.22)
   t('Anne of Green Gables is in love…',.78,.19,.082,1.34)
   t('Anne &',.665,.388,.221,1.18,'#ffedd3','italic bold')
   t('Gilbert',.837,.579,.229,1.21,'#ffedd3','italic bold')
   t('THE MUSICAL',.893,.746,.06,.748,'#dfb785')
   for(const [u,c] of [[.54,'#a95039'],[.998,'#efc296']]){
    g.fillStyle=c
    for(let j=0;j<7;j++)g.fillRect(u+.057*(j-3),1.023+.036*Math.abs(j-3),.044,.567)
   }
   for(let u of [.33,.78,1.23]){
    g.fillStyle='#664535'
    for(let j=0;j<5;j++)g.fillRect(u-.16,1.86+j*.052,.32,.013)
   }
   g.fillStyle='#362c25';g.fillRect(.148,2.222,1.264,.061)
  })
 }
}
