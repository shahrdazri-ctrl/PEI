// Street View source: Community mail boxes by the east steps (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=ifgyJaTM-vsE-hBpCA65ng&heading=305&pitch=-2&fov=70.36
// Three community mail boxes beside the foot of the stair.
// Compartment numbers and collection text are unresolved in the views.
{
 const p=group(388.486,.791,238.907,-.241,euston),shell=0xb3b5b6
 for(let j=-1;j<=1;j++){
  const q=group(.929*j,0,0,.093*j,p)
  post(q,0,-.171,0,.117,.456,0x757775)
  box(q,0,-.356-.021*j,0,.624,.075,.318,0x888783)
  box(q,0,.542,0,.862,1.292,.481,shell,'sheet')
  box(q,0,1.176,0,.897,.059,.519,0x989896)
  box(q,0,1.101,.244,.854,.108,.021,j===1?0xc12430:0xb3a295)
  box(q,0,1.099,.257,.311,.074,.021,0x3a507e)
  for(let k=0;k<8;k++){
   const y=.978-k*.104
   box(q,0,y,.249,.807,.095,.032,0xc6c8c6,'sheet')
   post(q,-.327,y,.266,.019,.018,iron).rotation.x=pi/2
   box(q,-.241,y,.268,.087,.032,.008,0x96958a)
  }
  box(q,0,.072,.25,.796,.235,.036,0xc7c7c3,'sheet')
  box(q,0,.073,.274,.263,.063,.014,0x4c5b78)
  if(j===-1)box(q,0,.687,.269,.48,.098,.018,0x9f482f)
  if(j===1)sign(q,.433,.783,0,.372,.382,'rgba(0,0,0,0)',(g)=>{
   g.fillStyle='#b32128';g.beginPath();g.arc(.186,.191,.176,0,tau);g.fill()
   g.fillStyle='#eee';g.beginPath();g.moveTo(.037,.121);g.lineTo(.324,.121)
   g.lineTo(.204,.293);g.lineTo(.216,.203);g.fill()
  },pi/2)
  recordParcel(q,0,0,.875,.51,false,2)
 }
}
