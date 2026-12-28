// Street View source: Octagon at the timber landing (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=ZpA53qO_0wRm2CtN0A0iaw&heading=34&pitch=-1&fov=28.75
// The storm door and octagon are visible down the lane. Their plane
// is inferred at the break behind the sash, not independently ranged.
{
 const p=side52,whitewash=0xedeae3,wooden=0xbaa18b
 storm52(p,-.724,-.524,2.127,.954,true)
 box(p,-.208,.69,.081,.043,.131,.083,iron)
 const w=group(.451,1.157,.054,0,p)
 for(let [r,z,c] of [[.372,0,whitewash],[.342,.021,0xb8b6b6],[.316,.034,whitewash],[.237,.047,0xb89c61]]){
  part(w,new T.CylinderGeometry(r,r,.023,8,1,false,pi/8),0,0,z,1,1,1,c).rotation.x=pi/2
 }
 for(let j of [-1,0,1])for(let s of [0,1])
  box(w,.126*j*s,.126*j*(1-s),.065,.017,j?.366:.464,.016,whitewash).rotation.z=(1-s)*pi/2
 const d=group(-1.33,0,0,0,p)
 for(let i=0;i<24;i++)box(d,1.269,-.624,.073+.145*i,2.537,.047,.14,i%3?wooden:0xb19985,'wood')
 bluePad(d,0,2.537,0,3.483,-.601)
 for(let x of [.046,1.265,2.49])box(d,x,-.696,1.736,.073,.159,3.478,0x8c7869,'wood')
 skirt52(d,2.51,-.672,3.43,0x938b83)
 skirt52(group(2.519,0,3.45,pi/2,d),3.445,-.672,0,0x948b7e)
 recordParcel(d,2.513,1.741,.047,3.471,false,2)
 for(let i=0;i<2;i++){
  const a=3.48+i*.319,h=-.802-.193*i
  box(d,1.731,h-.029,a+.161,.932,.058,.324,wooden,'wood')
  bluePad(d,1.265,2.197,a,a+.32,h)
  for(let x of [1.322,1.727,2.134])
   box(d,x,(h-1.255)/2,a+.116,.047,1.173+h,.189,0x847262)
 }
}
