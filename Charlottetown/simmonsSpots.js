// Street View source: Low square lamp on the south lawn (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=1vfl4LcaEl0kWjY56IcIbw&heading=51.63&pitch=2.2&fov=25.5
// Two box-headed lawn lights, each beside a much shorter fitting.
// The lens side faces the hall and is poorly seen from Weymouth.
{
 const p=group(0,1.2,0,0,euston)
 const iron=0x272626,joint=0x444140
 function spot(x,y,z,s){
  const q=group(x,y,z,-pi/2-.012,p)
  post(q,0,-.103,0,.194,.203,0x938371,'cement')
  post(q,0,.023,0,.123,.052,iron)
  part(q,new T.CylinderGeometry(.049,.105,.093,12),0,.089,0,1,1,1,iron)
  post(q,0,.14,0,.056,.03,joint)
  part(q,new T.CylinderGeometry(.034,.042,2.328,14),0,1.315,0,1,1,1,iron)
  post(q,0,2.37,0,.054,.095,joint)
  post(q,0,2.48,0,.068,.062,iron)
  post(q,0,2.512,0,.106,.027,joint)
  const h=group(0,2.615,0,s*.091,q)
  box(h,0,0,0,.371,.174,.224,iron)
  box(h,0,.087,0,.388,.017,.24,joint)
  box(h,0,-.078,.002,.393,.019,.249,0x14191b)
  box(h,0,.003,.111,.329,.107,.011,0x1a1e22)
  for(let k of [-1,1]){
   box(h,k*.181,-.013,-.106,.025,.149,.04,joint)
   post(h,k*.183,-.012,.032,.017,.026,0x766554).rotation.z=pi/2
   for(let j=0;j<4;j++)box(h,k*.186,-.039+j*.026,.019,.009,.009,.117,0x16181c)
  }
  box(h,0,-.004,-.117,.341,.117,.017,0xc4c2ac,'lamp')
  luminaire(h,0,0,-.132,false)
  recordParcel(q,0,0,.166,.166,false,2)
  const r=group(s<0?.112:.237,0,s<0?-.106:0,0,q)
  post(r,0,.009,0,.017,.22,0x544739)
  box(r,0,.117,0,.059,.099,.091,0x3f3e39)
  box(r,-.039,.124,0,.037,.117,.126,0x8c9089)
  box(r,.037,.117,0,.02,.074,.072,iron)
  for(let d of [-1,1])post(r,0,.114,.047*d,.006,.01,0xb9ac98).rotation.x=pi/2
 }
 spot(171.905,3.942,286.964,-1)
 spot(171.337,3.919,326.74,1)
 // Only a short metal cylinder with a bright rim is resolved.
 const t=group(175.977,3.919,269.066,0,p)
 part(t,new T.CylinderGeometry(.104,.108,.658,18),0,.254,0,1,1,1,0x93968f)
 post(t,0,.562,0,.112,.017,0x4e534e)
 part(t,new T.CylinderGeometry(.116,.117,.033,18),0,.584,0,1,1,1,0xbdb8a8)
 for(let j=0;j<4;j++)post(t,.085*Math.cos(j*pi/2),.602,.085*Math.sin(j*pi/2),.007,.007,0x675f52)
 recordParcel(t,0,0,.206,.206,false,2)
}
