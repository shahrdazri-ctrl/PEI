// Street View source: Silver wheels beside the short post (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=HzExHrZ_ecJ_LvdqBobLlw&heading=197&pitch=-4&fov=28.24
// Smaller silver wheels with individual recesses, a turned lip and
// a dark centre. Each tyre turns uphill with the car on the gravel.
{
 const cylinder=new T.CylinderGeometry(1,1,1,32)
 const rubber=new T.TorusGeometry(.231,.062,11,37)
 const alloy=new T.TorusGeometry(.186,.013,7,35)
 const trace=new T.TorusGeometry(.222,.0038,4,32)
 for(let s of [-1,1])for(let k of [-1,1]){
  const b=group(.707*s,R,hub(k),s*pi*.5,q)
  function disc(r,z,depth,c,m='plain'){
   part(b,cylinder,0,0,z,r,depth,r,c,m).rotation.x=pi*.5
  }
  disc(.291,0,.099,tyre)
  for(let j of [-1,1])part(b,rubber,0,0,j*.04,1,1,1,tyre)
  disc(.216,.082,.034,tyre)
  disc(.189,.1,.021,black)
  disc(.133,.117,.016,steel,'sheet')
  disc(.117,.124,.012,seal)
  part(b,alloy,0,0,.128,1,1,1,rim,'sheet')
  part(b,trace,0,0,.104,1,1,1,0x37393b)
  disc(.061,.141,.044,rim,'sheet')
  disc(.029,.164,.013,steel,'sheet')
  for(let i=0;i<8;i++){
   const a=group(0,0,0,0,b)
   a.rotation.z=tau*i/8+.161+s*.072+k*.346
   for(let j of [-1,1]){
    face(a,[[0,.039,.161],[.019*j,.047,.155],[.027*j,.183,.132],[.004*j,.187,.145]],
     j>0?0xb5c0ca:0x86949c,'sheet')
    face(a,[[.021*j,.046,.151],[.021*j,.056,.137],[.038*j,.182,.121],[.028*j,.181,.134]],steel,'sheet')
   }
   beam(a,[0,.051,.155],[.003,.184,.138],.006,chrome)
   if(i%2===0)post(a,.018,.044,.167,.008,.011,seal).rotation.x=pi*.5
  }
 }
}
