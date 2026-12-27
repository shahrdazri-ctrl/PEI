// Street View source: No exit at Maloney and Queen (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=GAtxRZ9XkEkmnGZToYUPmg&heading=206&pitch=-2&fov=55.8
// Two views of the same perforated post. The stop faces approaching
// traffic on Maloney. Its reverse carries the yellow NO EXIT plate.
{
 const q=group(-3.117,0,1.47,pi)
 box(q,0,1.545,-.043,.061,3.091,.043,0x868981)
 for(let j=0;j<29;j++)box(q,0,.089+j*.051,-.019,.014,.014,.005,0x343635)
 cornerStop(q,0,0,0,true)
 box(q,0,2.065,-.071,.572,.594,.018,0x5d5b50)
 sign(q,0,2.065,-.083,.556,.58,'#edbc47',(g,t)=>{
  g.lineWidth=.014;g.strokeStyle='#261f18';g.strokeRect(.014,.014,.528,.552)
  t('NO',.278,.175,.207,.363,'#211b1e')
  t('EXIT',.278,.402,.207,.434,'#211b1e')
 },pi)
 for(let [name,l,rgt,y,yaw] of [['MALONEY','DR','DR',2.666,-pi/2],['QUEEN','RUE','ST',2.916,.089]]){
  const blade=group(0,y,-.036,yaw,q)
  box(blade,0,0,0,1.16,.221,.048,0x2f644e)
  for(let s of [-1,1])sign(blade,0,0,.027*s,1.153,.213,'#20634f',(g,t)=>{
   t(l,.098,.111,.09,.141,'#d3ecde')
   t(name,.575,.111,.173,.755,'#e8ece4')
   t(rgt,1.054,.111,.09,.141,'#d3ecde')
  },s>0?0:pi)
 }
 // Sidewalk ends at the yellow panels. The white stripes are offset
 // from the centre of Maloney to the path toward the pharmacy.
 for(let i=-5;i<=5;i++)patch(street,-3.14,i*.932,2.455,.437,0xeeeae3,'plain',.058)
 for(let s of [-1,1]){
  box(street,-3.321,.065,6.121*s,1.813,.14,1.714,0xcdc4b6,'cement')
  box(street,-3.321,.144,5.824*s,1.132,.022,.61,0xe6b357)
  for(let j=0;j<8;j++)box(street,-3.793+j*.136,.158,5.824*s,.025,.009,.523,0xc49546)
 }
 function pedestrian(p,x,z,angle,y){
  const panel=group(x,y,z,angle,p)
  box(panel,0,0,.188,.582,.746,.043,0x898d8b)
  sign(panel,0,0,.214,.578,.742,'#e8e8e2',g=>{
   g.lineWidth=.013;g.strokeStyle='#181b1b';g.strokeRect(.016,.013,.546,.716)
   g.fillStyle='#171919'
   g.beginPath();g.arc(.311,.14,.054,0,tau);g.fill()
   g.lineWidth=.052;g.lineCap='round'
   for(let line of [[[.122,.359],[.209,.274],[.292,.222],[.266,.377],[.217,.571]],[[.287,.223],[.381,.333],[.381,.425]],[[.262,.358],[.408,.569]]]){
    g.beginPath();g.moveTo(...line[0]);for(let pt of line.slice(1))g.lineTo(...pt);g.stroke()
   }
   g.fillRect(.079,.642,.421,.026)
  })
  box(panel,0,-.441,.18,.128,.103,.03,white)
  decal(panel,0,-.441,.198,.123,.093,'B','#e4e4da','#283133')
 }
 pedestrian(root,-4.41,2.876,1.3,2.353)
 pedestrian(street,-4,6.23,-1.496,2.353)
 // Suspended pedestrian light between the two timber poles.
 const cable=[-4.41,6.17,2.876], far=[-3.43,6.397,15.642]
 serviceLine(root,cable,far,.506,.018)
 const fixture=group(-3.893,5.174,9.586,pi/2+.089)
 box(fixture,0,0,0,2.589,.77,.321,0x898d8c)
 for(let s of [-1,1]){
  post(fixture,s*.991,.459,0,.024,.19,iron)
  box(fixture,0,0,s*.175,2.455,.613,.033,0xe4e5df)
  box(fixture,0,-.395,s*.113,2.521,.038,.081,iron)
 }
 box(fixture,0,-.392,0,2.398,.036,.118,0xfde7bb,'lamp')
 luminaire(fixture,0,-.484,0,false)
}
