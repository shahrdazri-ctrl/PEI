// Street View source: Ten spokes by the traffic cones (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=MyGhnbGPXUgig7nyU27Vlg&heading=121&pitch=-5&fov=25.8
// Ten broad spokes in pairs. The silver rim has a dark turned
// recess and the brake disc and five fasteners sit in shadow.
{
 const tyreSide=new T.TorusGeometry(.26,.062,11,38)
 const roll=new T.TorusGeometry(.212,.012,6,36)
 const line=new T.TorusGeometry(.246,.003,4,36)
 const cylinder=new T.CylinderGeometry(1,1,1,36)
 for(let s of [-1,1])for(let k of [-1,1]){
  const b=group(.738*s,R,k*axle,s*pi*.5,q)
  const disc=(r,z,t,col,m='plain')=>part(b,cylinder,0,0,z,r,t,r,col,m).rotation.x=pi*.5
  disc(.321,0,.102,tyre)
  for(let j of [-1,1])part(b,tyreSide,0,0,j*.05,1,1,1,tyre)
  disc(.224,.077,.047,tyre)
  disc(.208,.091,.021,black)
  disc(.157,.101,.008,metal,'sheet')
  disc(.149,.108,.011,0x393b3e)
  disc(.075,.116,.019,dark)
  disc(.067,.129,.038,rim,'sheet')
  disc(.026,.151,.009,metal,'sheet')
  disc(.021,.156,.006,seal)
  part(b,roll,0,0,.124,1,1,1,rim,'sheet')
  part(b,line,0,0,.113,1,1,1,0x313237)
  box(b,-.126,.063,.112,.046,.119,.022,metal).rotation.z=.442
  for(let i=0;i<5;i++){
   const turn=i*tau/5+s*.074+k*.182
   const a=group(0,0,0,0,b)
   a.rotation.z=turn
   post(a,0,.047,.151,.011,.009,seal).rotation.x=pi*.5
   post(a,0,.047,.156,.006,.011,metal).rotation.x=pi*.5
   for(let u of [-1,1]){
    const f=group(0,0,0,0,a)
    f.rotation.z=u*.253
    for(let j of [-1,1]){
     face(f,[[0,.055,.151],[.017*j,.047,.143],[.024*j,.204,.125],[0,.21,.136]],
      j<0?chrome:rim,'sheet')
     face(f,[[.017*j,.047,.143],[.023*j,.046,.114],[.027*j,.2,.11],[.024*j,.204,.125]],metal,'sheet')
    }
   }
  }
 }
}
