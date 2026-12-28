// Street View source: Edward road closure facing south (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=PlBbzK7OAWwsXyCVbaf7Rg&heading=130&pitch=-4&fov=75.68
// The back of each eastbound stop carries a red no-entry panel.
// A folding sign and concrete blocks span the closed southern arm.
{
 const p=euston
 for(let [x,z,h,a] of [[450.147,242.777,2.178,-pi/2],[453.116,255.701,2.145,-pi/2],
  [454.539,235.364,2.143,pi],[472.86,237.422,2.035,pi/2]]){
  const q=group(x,0,z,a,p),tall=x>470,pole=z>255,top=tall?3.18:pole?3.22:2.546
  post(q,0,top*.5,0,pole?.132:.031,top,pole?0x897358:0x444242,pole?'barkpole':'plain')
  const d=pole?.155:.049
  cornerStop(group(0,h-2.03,d,0,q),0,0,0,true)
  box(q,0,h-.564,d,.32,.347,.026,0x8a817d)
  sign(q,0,h-.564,d+.018,.31,.335,'#f3eee2',(g,t)=>{
   for(let [i,s] of ['4','WAY','STOP'].entries())t(s,.155,.062+i*.105,.089,.26,'#ae3b34')
  })
  if(a<0){
   box(q,0,h,-d,.794,.794,.053,0x262832)
   box(q,0,h,-d-.036,.753,.753,.029,white)
   post(q,0,h,-d-.066,.341,.034,0xc5282c).rotation.x=pi/2
   box(q,0,h,-d-.091,.614,.112,.017,white)
  }
  if(pole)sign(q,-.164,2.813,0,1.108,.306,'#29282c',(g,t)=>{
   g.fillStyle='#eeeade'
   g.beginPath()
   for(let [x,y] of [[.024,.15],[.245,.013],[.245,.059],[1.064,.059],[1.064,.247],[.245,.247],[.245,.291]])g.lineTo(x,y)
   g.fill();t('ONE WAY',.639,.156,.118,.742,'#2a2624')
  },-pi/2)
  if(tall)for(let [i,n] of ['KENT','EDWARD'].entries()){
   const b=group(0,2.951+.214*i,0,i*pi/2,q)
   box(b,-.482,0,0,1.07,.188,.045,0x302e29)
   for(let s of [-1,1])decal(b,-.482,0,s*.027,1.041,.173,n,'#34302e','#f5f3e5',s>0?0:pi)
  }
  recordParcel(q,0,0,pole?.26:.069,pole?.26:.069,false,2)
 }
 for(let [x,z] of [[453.019,257.477],[469.853,234.707]]){
  hydrant(p,x,z)
  recordParcel(p,x,z,.417,.342,false,2)
 }
 // The western block stands on the higher shoulder. The other two
 // have a narrow join short of the edge of the park.
 for(let [x,z,w] of [[455.474,258.387,2.513],[462.496,258.51,2.342],[464.946,258.442,2.405]]){
  const q=group(x,0,z,.017,p)
  box(q,0,.147,0,w,.217,.691,0xa4988b,'cement')
  box(q,0,.525,0,w-.042,.653,.35,0xbcb2a8,'cement')
  for(let s of [-1,1]){
   face(q,[[-w/2,.248,s*.348],[w/2,.248,s*.348],[w/2,.476,s*.171],[-w/2,.476,s*.171]],0xb9aa9b,'cement')
   box(q,s*.62,.096,0,.185,.117,.693,0x615850)
   post(q,s*.62,.551,0,.027,.356,0x423c39).rotation.x=pi/2
   post(q,s*.62,.848,0,.076,.009,0x756f68)
  }
  recordParcel(q,0,0,w,.697,false,2)
 }
 for(let [x,z,lean] of [[456.246,257.937,.211],[456.478,257.882,.041],[461.662,258.024,-.079],[462.365,258.067,.036]]){
  const bollard=group(x,.069,z,0,p)
  bollard.rotation.z=lean
  post(bollard,0,.5,0,.046,1.017,0xda4927)
  for(let h of [.805,.959])post(bollard,0,h,0,.048,.056,0xeae1d7)
  post(bollard,0,1.022,0,.052,.036,0xe16b33)
  post(p,x,.071,z,.146,.079,iron)
  recordParcel(p,x,z,.171,.171,false,2)
 }
 const q=group(460.349,0,256.754,pi-.213,p)
 for(let i=0;i<4;i++)beam(q,[0,.186,0],[.674*Math.cos(i*pi/2+.43),.048,.664*Math.sin(i*pi/2+.43)],.022,iron)
 post(q,0,.31,0,.061,.507,iron)
 post(q,0,1.246,0,.021,2.264,0x65605d)
 box(q,0,1.337,0,.837,.837,.048,0x312c2c).rotation.z=pi/4
 box(q,0,1.337,.031,.802,.802,.025,0xef6b2c).rotation.z=pi/4
 for(let [y,label,w] of [[1.431,'ROAD',.415],[1.238,'CLOSED',.58]]){
  decal(q,0,y,.056,w,.186,label,'rgba(0,0,0,0)','#272324')
 }
 for(let h of [.834,1.84])post(q,0,h,.059,.017,.011,0xa79a85).rotation.x=pi/2
 recordParcel(q,0,0,1.164,.228,false,2)
 for(let x of [457.952,459.681]){
  for(let s of [-1,1]){
   beam(p,[x,.036,258.355+s*.491],[x,.839,258.355],.033,0xa59b8c)
   box(p,x,.05,258.355+s*.487,.121,.039,.177,0x8e857d)
  }
 }
 box(p,458.832,.79,258.304,2.296,.121,.071,white)
 for(let j of [-.678,-.328,.328,.678])box(p,458.832+j,.793,258.258,.208,.068,.019,0xb24030)
 decal(p,458.832,.796,258.253,.289,.115,'CITY','rgba(0,0,0,0)','#4b4641',pi)
 recordParcel(p,458.832,258.355,2.29,.932,false,2)
 utility(p,453.078,260.766,12.42)
 recordParcel(p,453.078,260.766,.282,.282,false,2)
 utility(p,454.647,220.59,10.321)
 recordParcel(p,454.647,220.59,.28,.28,false,2)
 for(let a of [-1,0,1]){
  serviceLine(p,[454.647,9.834,220.59+a*.623],[453.472,11.155+a*.98,260.766],.59)
  const y=7.974+.451*a
  post(p,454.647+a*.602,8.552,220.34,.224,.742,0xb2b1a7)
  post(p,454.647+a*.602,8.934,220.34,.247,.058,0xd0cdc1)
  serviceLine(p,[454.65,y,220.59],[453.078,y+.19,260.766],.87,.022)
 }
}
