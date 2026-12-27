// Street View source: Gerald front porches (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=2bzVPrtBAPFrWKIZPcbE1g&heading=154&pitch=8&fov=100
// 74 Gerald. The roof of the inset veranda runs around a shallow
// chamfered bay. Hang the planters from the fascia, above the railing.
{
 const c=0xa2a38f,trim=0xede8de,tile=0x5c5752
 const q=frontage(p,52.765,8.926,5.73,10.564,5.014,3.278,c,false,tile,.727)
 for(let s of [-1,1]){
  pane(q,s*1.179,4.797,.132,.714,1.295)
  drain(q,s*2.899,5.046)
 }
 pane(q,-.039,6.779,.116,.298,.411,1,trim)
 for(let j=-2;j<=2;j++)box(q,-.039,6.779+.073*j,.219,.311,.041,.022,trim)
 let doorstep=group(-1.693,0,1.59,0,q)
 walls(doorstep,2.249,1.621,3.329,c,.756)
 door(doorstep,.014,.739,.139,trim)
 for(let x of [-.827,.806])pane(doorstep,x,2.209,.126,.457,1.614)
 steps(doorstep,.045,.164,.767,1.083,4,.261,null,0x998d78)
 box(q,1.067,.422,.696,3.706,.689,1.818,trim,'wood')
 box(q,1.087,.811,.733,3.788,.098,1.817,0x897569,'wood')
 for(let i=-6;i<7;i++)for(let y of [.231,.472])box(q,1.216+i*.236,y,1.628,.085,.096,.041,0x403d37)
 porchRoof(q,0,3.479,6.277,1.917,.589,tile)
 for(let x of [-2.796,-.639,2.742])box(q,x,2.089,1.654,.146,2.636,.126,trim)
 for(let j=0;j<=23;j++)box(q,-.599+j*.143,1.151,1.619,.061,.695,.045,trim)
 for(let y of [.901,1.479])box(q,1.052,y,1.659,3.412,.083,.084,white)
 for(let x of [-.289,1.751]){
  let basket=group(x,2.465,1.434,0,q)
  part(basket,new T.CylinderGeometry(.213,.153,.238,9),0,-.057,0,1,1,1,0x3d3830)
  for(let k=0;k<8;k++){
   let a=k*pi*.25
   if(k%2===0)beam(basket,[.216*Math.sin(a),-.033,.216*Math.cos(a)],[0,.914,0],.008,iron)
   part(basket,new T.IcosahedronGeometry(1,0),.183*Math.sin(a),.11,.183*Math.cos(a),.135,.134,.117,0x4a6028)
   part(basket,new T.IcosahedronGeometry(1,0),.225*Math.sin(a),range(.068,.233),.225*Math.cos(a),.079,.071,.065,pick([0xd7aa36,0xe2e2db,0xb34c65]))
  }
 }
 let bay=group(.783,0,.568,0,q)
 for(let [x,z,a] of [[.022,0,0],[.91,-.331,pi*.242],[-.914,-.331,-pi*.242]]){
  let side=group(x,0,z,a,bay)
  box(side,0,2.124,.003,1.153,2.533,.225,c,'side')
  pane(side,0,2.149,.174,.913,1.637,1,white,true)
 }
 let flank=group(2.953,0,-4.867,pi*.5,q)
 pane(flank,-3.232,2.61,.106,1.108,.551)
 powerMeter(flank,-4.28,1.517,4.645)
 let e=group(-.289,0,1.049,0,flank)
 walls(e,2.901,1.107,3.479,c,.678)
 hip(e,2.901,1.107,3.491,.481,tile)
 for(let x of [-.906,0,.907])pane(e,x,2.493,.125,.711,1.41,1,trim)
 for(let s of [-1,1])pane(group(1.467*s,0,-.512,s*pi*.5,e),0,2.416,.141,.761,1.587)
 for(let [x,z,w,h,col] of [[52.684,6.083,.967,1.393,0x263f24],[55.763,6.927,.578,.524,0x597534],[56.519,7.53,.867,1.706,0x424a23],[51.788,6.442,.629,.948,0x3c5c2c]])plant(p,x,z,w,h,col)
 for(let x of [46.068,47.714])ribbon(p,x,4.485,x+.183,19.853,.951,0xa49a8a,'cement',.028)
 park(p,46.976,9.061,-.092,0xbd2025,9)
 park(p,46.655,14.477,-.072,0xc0c2c1,0)
 const garage=frontage(p,47.772,21.643,6.274,5.231,2.948,1.194,0x869088,true,0x65605d,.098)
 serviceBay(garage,.394,.053,.144,3.703,2.397,0x96938a,0)
 grove(p,[[41.164,20.531,7.099,2.139,0x70803c],[52.783,23.556,14.921,2.134,0x2e4831],[51.573,24.052,8.945,3.378,0x547434]])
}
