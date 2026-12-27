// Street View source: Lantern over 184 (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=w_jKuugVT53gxBipEeA8xQ&heading=39&pitch=1&fov=28.25
// Brown porch with a shingled hip, two side lights, a white door and
// a little lamp directly above the numbers. The roof has a ridge offset
// toward the main wall, whereas the storm door sits close to the street.
{
 const p=weymouth,save=seed
 seed=400151
 const q=group(-151.008,0,12.929,pi,p)
 const sand=0xcac2ad,white=0xe5e6e3,dark=0x392925,plate=0x4a3830,black=0x222326
 const base=group(0,0,-1.033,0,q)
 box(base,0,.534,0,2.959,1.072,2.125,0x443934,'cement')
 box(base,0,1.459,0,2.961,.869,2.127,sand,'side')
 box(base,0,2.776,0,2.934,1.812,2.137,dark,'wood')
 box(base,0,1.909,0,3.066,.082,2.237,white)
 box(base,0,3.671,0,3.218,.087,2.284,0x715338,'wood')
 box(base,0,3.726,0,3.657,.062,2.531,0x473125)
 box(base,0,3.807,0,3.819,.104,2.636,0x503528)
 box(base,0,3.865,0,3.971,.046,2.689,0x35251f)
 const left=[-1.957,3.879,.299],right=[1.957,3.879,.299],tip=[.092,4.963,-1.32]
 face(q,[left,right,tip],0x483934,'roof')
 face(q,[left,tip,[-.062,4.968,-2.113],[-1.936,3.879,-2.113]],0x473533,'roof')
 face(q,[right,tip,[-.062,4.968,-2.113],[1.936,3.879,-2.113]],0x433732,'roof')
 for(let end of [left,right])beam(q,end,tip,.037,0x463431)
 function casement(a,x,w,h=1.643){
  const g=group(x,2.73,.073,0,a)
  box(g,0,0,.01,w,h,.144,white)
  box(g,0,0,.089,w-.118,h-.106,.032,0x2b2b2e,'glass')
  box(g,0,.393,.106,w-.125,.712,.028,0x685d55,'glass')
  box(g,0,.012,.129,w-.083,.049,.053,white)
  for(let x of [-1,1])box(g,x*w*.126,.402,.135,.012,.676,.018,0xc1c3c0)
  box(g,0,-.696,.125,w-.151,.056,.038,0x494441)
 }
 for(let s of [-1,1]){
  const side=group(1.459*s,0,-1.076,s*pi*.5,q)
  for(let x of [-.456,.456])casement(side,x,.775,1.633)
  casement(q,s*.947,.562)
  box(q,s*1.36,2.778,.074,.185,1.629,.131,0x392726,'wood')
  box(q,s*1.397,3.611,.086,.173,.073,.197,0x423029)
  beam(q,[s*1.392,3.55,.091],[s*1.597,3.731,.236],.072,plate)
 }
 post(q,1.377,1.918,.212,.046,3.441,plate)
 beam(q,[1.381,3.607,.213],[1.617,3.807,.274],.044,0x392728)
 for(let y of [1.161,2.61])post(q,1.378,y,.211,.051,.047,dark)
 const door=group(-.009,0,.133,0,q)
 box(door,0,2.374,.017,.975,2.109,.148,white)
 box(door,0,2.318,.097,.839,1.963,.044,0xc7ced1)
 box(door,0,2.328,.132,.793,1.908,.036,0xd9dede)
 box(door,0,2.818,.163,.61,.944,.046,0x808383)
 box(door,0,2.821,.193,.541,.857,.023,0x344244,'glass')
 box(door,0,1.327,.113,1.045,.081,.318,0x74635a)
 for(let x of [-.183,.183]){
  box(door,x,1.832,.158,.239,.588,.02,0xd2d7d7)
  box(door,x,1.832,.171,.205,.54,.013,0xe6e9e7)
 }
 post(door,-.349,2.349,.168,.036,.031,0x91806c).rotation.x=pi*.5
 post(door,-.353,2.199,.191,.039,.074,0x6e655c).rotation.x=pi*.5
 box(door,-.293,2.194,.237,.143,.026,.022,0x9f9789)
 // Notice in the left corner of the glass. No legible copy in the frame.
 box(door,-.11,2.525,.212,.258,.207,.012,0xe8e4cf)
 for(let i=0;i<4;i++)box(door,-.111,2.573-.022*i,.221,i===2?.093:.179,.006,.006,0xa8a598)
 box(q,.567,2.154,.113,.106,.134,.064,0x807c71)
 box(q,.567,2.165,.15,.083,.069,.017,0x191919)
 post(q,.567,2.141,.159,.016,.027,0xbdbbb9).rotation.x=pi*.5
 box(q,.568,2.333,.133,.101,.139,.042,0x282428)
 sign(q,.567,2.716,.153,.146,.577,'rgba(0,0,0,0)',(g,t)=>{
  for(let i=0;i<3;i++)t('184'[i],.072,.094+.189*i,.159,.095,'#d5c8ac','normal')
 })
 const lamp=group(.566,3.105,.224,0,q)
 box(lamp,0,0,-.103,.124,.191,.084,black)
 post(lamp,0,0,0,.083,.157,0xcdbb87,'lamp')
 post(lamp,0,-.091,0,.098,.031,black)
 part(lamp,new T.CylinderGeometry(.036,.116,.089,6),0,.112,0,1,1,1,black)
 post(lamp,0,.172,0,.022,.066,black)
 for(let j=0;j<5;j++)post(lamp,.082*Math.cos(j*tau/5),0,.082*Math.sin(j*tau/5),.009,.167,black)
 luminaire(q,.571,3.134,.319)
 recordParcel(q,0,-1.038,2.975,2.096,false)
 seed=save
}
