// Street View source: Storm door from Cumberland (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=u9Aa9FcwwDzDigtRnHisQg&heading=209.5&pitch=-2&fov=50.18
// The glass door is open in both Fitzroy passes. Its rail runs
// outward from the hinge. Retain only the short visible return,
// including the red bucket, parcels and lit strip through the opening.
{
 const jamb=group(.013,0,.103,.744,entry)
 const plank=0xa98c6b,inside=0x2a2320
 box(jamb,0,1.072,-.007,1.315,.169,.386,bleached,'wood')
 box(jamb,0,1.158,.019,1.258,.041,.406,0xaba094,'wood')
 box(jamb,0,1.186,-.062,1.176,.023,.158,slate)
 box(jamb,0,1.204,-.048,1.076,.018,.161,aluminium)
 for(let i=0;i<3;i++)box(jamb,0,1.212,-.108+.044*i,1.076,.008,.013,iron)
 for(let s of [-1,1]){
  box(jamb,s*.558,2.266,-.087,.163,2.284,.279,plank,'wood')
  box(jamb,s*.483,2.273,-.141,.031,2.217,.222,inside,'wood')
  box(jamb,s*.528,2.283,.047,.079,2.266,.044,pearl)
  box(jamb,s*.588,2.321,.031,.038,2.343,.076,snow)
  box(jamb,s*.474,2.275,.016,.021,2.196,.073,iron)
  box(jamb,s*.585,2.295,-.378,.031,2.156,.412,inside,'wood')
 }
 box(jamb,0,3.418,-.027,1.172,.117,.23,slate)
 box(jamb,0,3.374,.062,1.172,.054,.062,pearl)
 box(jamb,0,3.326,-.155,1.036,.051,.122,soot)
 // The return is white against the side of the shop.
 const strip=group(.533,0,-.493,.534,entry)
 box(strip,0,2.262,-.007,.11,2.465,.423,gutter,'side')
 box(entry,.667,2.289,-.945,.097,2.551,.856,siding,'side')
 box(entry,.614,.654,-.946,.112,.793,.841,blue,'cement')
 box(entry,.67,2.286,-.778,.104,2.549,.109,snow)
 box(entry,-.403,2.245,.469,.078,2.495,.116,pearl)
 const storm=group(.417,1.228,-.256,-.536,entry)
 const steel=0xa4aaab
 for(let x of [.027,.86]){
  box(storm,x,1.054,0,.047,2.097,.049,steel)
  box(storm,x+(x<.1?.027:-.027),1.086,-.007,.015,1.984,.023,gutter)
 }
 box(storm,.445,.056,0,.881,.128,.052,aluminium)
 box(storm,.445,2.071,0,.879,.066,.053,steel)
 box(storm,.444,1.084,-.008,.797,1.947,.012,0x678184,'displayGlass')
 post(storm,.823,1.013,-.043,.043,.059,slate).rotation.x=pi/2
 for(let y of [.161,1.022,1.905])post(storm,.008,y,.018,.017,.082,slate)
 beam(storm,[.033,1.023,.048],[.843,1.023,.048],.014,slate)
 beam(storm,[.032,1.023,-.049],[.843,1.023,-.049],.013,zinc)
 for(let z of [-.037,.038]){
  beam(storm,[.753,1.022,z],[.753,1.184,2*z],.011,zinc)
  beam(storm,[.753,1.184,2*z],[.867,1.185,2*z],.011,zinc)
 }
 sign(storm,.796,1.374,.013,.071,.098,'#d5d2c1',g=>{
  g.fillStyle='#303d71';g.fillRect(0,.047,.071,.052)
  g.fillStyle='#d0d1c3';g.fillRect(.016,.063,.043,.009)
 })
 box(jamb,0,2.309,-1.144,1.562,2.328,.044,0x191716)
 box(jamb,0,1.166,-.581,1.165,.061,.982,0x413a30,'wood')
 box(jamb,0,3.445,-.659,1.166,.051,1.105,inside,'wood')
 for(let s of [-1,1])box(jamb,s*.522,2.264,-.828,.092,2.043,.669,inside,'wood')
 for(let [x,y,w,h,shade] of [[-.221,1.414,.368,.394,0x5a3e2a],[.199,1.385,.411,.349,0x5b493d],
  [.173,1.728,.375,.325,0x493a32],[-.163,1.776,.272,.339,0x312922],
  [.223,2.047,.335,.291,0x493528],[-.143,2.009,.215,.171,0x4b4135]]){
  box(jamb,x,y,-.934,w,h,.32,shade,'wood')
  box(jamb,x+.018,y,-.769,w*.083,h,.014,0x72604c)
 }
 const pail=group(.166,1.206,-.501,0,jamb)
 part(pail,new T.CylinderGeometry(.126,.103,.247,24),0,.131,0,1,1,1,0x963b39)
 post(pail,0,.248,0,.131,.024,0x9d4340)
 post(pail,0,.261,0,.116,.005,0x511f1e)
 part(pail,new T.TorusGeometry(.128,.004,4,21,pi),0,.213,.019,1,.983,1,zinc).rotation.x=2.43
 // Ceiling tube on the far side of the door opening.
 box(jamb,0,3.097,-.81,.805,.073,.069,slate)
 box(jamb,0,3.068,-.768,.741,.033,.037,0xfffaea)
 sign(jamb,0,3.079,-.739,.738,.035,'#fff9db',()=>{})
 luminaire(jamb,0,3.045,-.724,false)
}
