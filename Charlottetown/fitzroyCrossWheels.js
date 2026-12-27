// Street View source: Grey crossover at 236 (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=PF4-XKFeupkkzjSz8T0aEQ&heading=187&pitch=-4&fov=40.32
// Five silver spokes sit just inside the tyre shoulder. There is a
// dark ring between the spokes and the brake disc further inside.
{
 const tyre=new T.CylinderGeometry(.346,.346,.157,32)
 const sidewall=new T.TorusGeometry(.289,.067,12,37)
 const disc=new T.CylinderGeometry(1,1,1,28)
 const rim=new T.TorusGeometry(.214,.013,7,31)
 const bead=new T.TorusGeometry(.255,.004,4,31)
 for(let s of [-1,1])for(let k of [-1,1]){
  const b=group(.803*s,R,hub(k),s*pi*.5,q)
  part(b,tyre,0,0,0,1,1,1,rubber).rotation.x=pi*.5
  for(let i of [-1,1])part(b,sidewall,0,0,i*.051,1,1,1,rubber)
  function drum(radius,z,depth,c,m='plain'){
   const ring=part(b,disc,0,0,z,radius,depth,radius,c,m)
   ring.rotation.x=pi*.5
  }
  drum(.229,.108,.027,seal)
  drum(.159,.125,.03,0x565c61,'sheet')
  drum(.13,.142,.012,ash)
  part(b,rim,0,0,.143,1,1,1,satin,'sheet')
  part(b,bead,0,0,.114,1,1,1,ash)
  drum(.069,.153,.052,satin,'sheet')
  drum(.04,.182,.017,0x65707d,'sheet')
  for(let j=0;j<5;j++){
   const a=group(0,0,0,0,b)
   a.rotation.z=j*tau/5+.13+k*.281
   face(a,[[-.031,.047,.174],[.031,.047,.174],[.047,.208,.141],[-.041,.209,.141]],satin,'sheet')
   for(let i of [-1,1]){
    face(a,[[i*.006,.061,.181],[i*.027,.061,.169],[i*.043,.204,.146],[i*.028,.199,.16]],i>0?chrome:0x879198,'sheet')
    beam(a,[i*.025,.059,.161],[i*.039,.198,.138],.009,satin)
   }
   post(a,0,.053,.185,.012,.014,ash).rotation.x=pi/2
  }
 }
}
