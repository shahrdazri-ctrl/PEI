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
 for(let [x,z,w] of [[455.593,258.387,2.751],[462.845,258.356,2.125],[465.024,258.334,2.149]]){
  const q=group(x,0,z,.017,p)
  box(q,0,.148,0,w,.251,.714,0x8e877a,'cement')
  box(q,0,.554,0,w-.042,.661,.356,0xb1a595,'cement')
  for(let s of [-1,1]){
   face(q,[[-w/2,.266,s*.358],[w/2,.266,s*.358],[w/2,.566,s*.168],[-w/2,.566,s*.168]],0xb9aa9b,'cement')
   box(q,s*.62,.109,0,.223,.139,.726,0x4d483d)
  }
  recordParcel(q,0,0,w,.697,false,2)
 }
 for(let x of [456.214,456.749,461.282,462.424]){
  const z=x>461?257.746:257.961
  post(p,x,.567,z,.049,1.043,0xdf4b29)
  for(let h of [.861,1.016])post(p,x,h,z,.051,.054,0xe5dfd6)
  post(p,x,.087,z,.156,.097,iron)
  recordParcel(p,x,z,.171,.171,false,2)
 }
 const q=group(460.351,0,256.802,pi+.273,p)
 for(let i=0;i<3;i++)beam(q,[0,.305,0],[.586*Math.cos(i*tau/3),.049,.586*Math.sin(i*tau/3)],.029,iron)
 post(q,0,.621,0,.04,1.159,iron)
 box(q,0,1.225,0,1.021,1.021,.048,0x2b2723).rotation.z=pi/4
 box(q,0,1.225,.031,.994,.994,.025,0xdc6328).rotation.z=pi/4
 for(let t of [-1,1]){
  const b=group(0,1.225,t*.055,t>0?0:pi,q)
  decal(b,0,.094,0,.577,.163,'ROAD','#dc6328','#191914')
  decal(b,0,-.112,0,.743,.186,'CLOSED','#dc6328','#191914')
 }
 recordParcel(q,0,0,1.233,.314,false,2)
 for(let x of [457.952,459.681]){
  beam(p,[x,.034,257.687],[x,.821,258.19],.034,0x8f887c)
  beam(p,[x,.034,258.667],[x,.821,258.19],.034,0xa8a091)
 }
 box(p,458.832,.769,258.139,2.296,.121,.071,white)
 for(let j=0;j<4;j++)box(p,457.848+.534*j,.767,258.094,.233,.102,.026,0xb14837)
 recordParcel(p,458.832,258.165,2.29,.883,false,2)
 utility(p,453.078,260.766,10.52)
 utility(p,454.647,220.59,10.321)
 for(let a of [-1,0,1]){
  serviceLine(p,[454.647,9.834,220.59+a*.623],[453.078,10.094,260.766+a*.623],.59)
  const y=7.974+.451*a
  post(p,454.647+a*.602,8.552,220.34,.224,.742,0xb2b1a7)
  post(p,454.647+a*.602,8.934,220.34,.247,.058,0xd0cdc1)
  serviceLine(p,[454.65,y,220.59],[453.078,y+.19,260.766],.87,.022)
 }
}
