// Street View source: Leaded door at 154 Cumberland (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=DbO-0ywbB0arpTbadzer5Q&heading=55&pitch=0&fov=31.74
// Leaded door between glazed sidelights. Pale gable over an open
// timber truss. The number is on a round medallion under the collar.
{
 const p=group(326.513,0,170.251,-pi/2,euston)
 const wood=0xdd9b58,trim=0xf0e5cf,mould=0xedbc7e,postTone=0x634535
 box(p,0,4.188,.04,1.786,2.151,.127,0xb6804f)
 box(p,0,4.171,.102,.974,2.116,.065,0x4b3928)
 for(let s of [-1,1])box(p,s*.853,4.192,.129,.074,2.163,.053,mould)
 for(let [x,w] of [[-.646,.338],[0,.924],[.646,.338]]){
  const pane=group(x,0,.112,0,p)
  box(pane,0,4.183,.032,w,2.086,.056,wood)
  const a=x?.229:.573,b=.934
  box(pane,0,4.596,.071,a+.05,b+.044,.062,trim)
  box(pane,0,4.596,.107,a,b,.023,0x302f2a)
  part(pane,plane,0,4.596,.124,a,b,1,0x546167,'displayGlass')
  // Slim bevels, nested rings and pointed leaves.
  for(let s of [-1,1]){
   box(pane,s*(a/2-.022),4.596,.133,.009,b-.04,.008,mould)
   box(pane,0,4.596+s*(b/2-.022),.133,a-.034,.009,.008,mould)
  }
  for(let k of [.19,.247]){
   const at=t=>[k*a*Math.cos(t),4.596+.398*Math.sin(t),.137]
   for(let i=0;i<30;i++)beam(pane,at(tau*i/30),at(tau*(i+1)/30),.005,0xbaa889)
  }
  for(let s of [-1,1])for(let t of [-1,1])
   beam(pane,[0,4.596+t*.286,.136],[s*a*.208,4.596,.137],.004,0xe3dfcb)
  for(let t of x?[0]:[-1,1]){
   const span=x?.224:.278
   box(pane,t*.191,3.646,.064,span,.573,.032,0xb77843)
   box(pane,t*.191,3.646,.083,span-.031,.532,.023,wood)
  }
 }
 box(p,0,3.104,.19,1.737,.074,.347,0x685546)
 for(let y of [4.068,4.182])post(p,-.388,y,.232,.037,.056,iron).rotation.x=pi/2
 post(p,-.392,3.941,.274,.015,.214,0x8f8171)
 part(p,new T.CylinderGeometry(1,1,1,32),0,5.404,.114,.272,.071,.272,trim).rotation.x=pi/2
 sign(p,0,5.406,.153,.463,.312,'rgba(0,0,0,0)',(g,t)=>t('154',.231,.159,.226,.397,'#231c15'))
 for(let s of [-1,1]){
  const x=s*1.159
  box(p,x,4.742,.072,.178,.246,.129,0x312c28)
  box(p,x,4.698,.156,.128,.107,.05,0xffe7ae,'lamp')
  box(p,x,4.816,.162,.193,.091,.095,0x38332c)
  const pier=group(s*1.714,0,1.817,0,p)
  box(pier,0,3.454,0,.654,.878,.676,0x874333,'redBlock')
  box(pier,0,3.897,0,.741,.116,.762,0xa2674e,'redBlock')
  for(let j=1;j<10;j++){
   const y=3.015+.082*j
   box(pier,0,y,.339,.651,.008,.008,0xb8977c)
   for(let i=0;i<3;i++){
    const x=-.281+(j%2)*.107+i*.214
    box(pier,x,y-.041,.339,.009,.079,.008,0xa68169)
   }
  }
  for(let j=-4;j<=4;j++)box(pier,.081*j,3.964,0,.078,.039-.007*Math.abs(j),.746,0x9b513d)
  box(pier,0,4.593,0,.126,1.348,.139,postTone,'wood')
  box(pier,0,5.203,0,.177,.16,.172,trim)
  recordParcel(pier,0,0,.67,.684,false,2)
  box(p,s*1.712,5.296,1.154,.163,.192,2.363,trim)
  const rake=group(s*1.007,6.133,1.172,0,p)
  rake.rotation.z=-s*.721
  box(rake,0,.042,0,2.723,.118,2.421,0x514f45,'roof')
  box(rake,0,-.057,0,2.694,.09,2.342,trim,'sheet')
  box(rake,0,.003,1.216,2.766,.177,.091,trim)
  for(let i=0;i<16;i++)box(rake,-1.293+i*.169,-.107,0,.011,.016,2.329,0xb9af92)
 }
 box(p,0,6.148,2.146,2.043,.144,.142,trim)
 box(p,0,6.541,2.146,.148,.781,.141,trim)
}
