// Street View source: No Frills (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=d86cofjCbSD0DsQTB_qBww&heading=235&pitch=0&fov=33.25
// Direct views looking through the drive from University show dark
// fascia and a different store over the same sill and entrance.
{
 const front=frontageVersion(group(0,0,0,0,f),'University Avenue')
 box(front,-28.261,4.084,.171,56.541,2.142,.086,0x354542,'tin')
 for(let [x,w] of [[-10.841,21.514],[-47.596,17.477]])box(front,x,4.113,.218,w,2.153,.072,0x233830,'tin')
 const n=frontageVersion(shopBoard(-22.943,4.14,8.243,1.791),'University Avenue')
 sign(n,0,0,.362,8.238,1.79,'#202729',(g,t)=>{
  g.fillStyle='#fed02a';g.fillRect(.338,.424,1.074,.993)
  g.fillStyle='#23292b';g.beginPath();g.moveTo(.504,.838)
  g.quadraticCurveTo(.614,.538,.895,.855);g.quadraticCurveTo(1.138,.54,1.277,.848)
  g.quadraticCurveTo(1.183,1.147,.876,1.23);g.quadraticCurveTo(.598,1.147,.504,.838);g.fill()
  g.fillRect(.838,.539,.1,.36)
  t('NOFRILLS',4.609,.938,1.16,5.701,'#f6c326','900')
 })
 box(front,-35.044,2.648,.181,2.413,5.214,.181,0x263430)
 decal(front,-35.07,4.103,.322,1.173,1.179,'♦','#f1c51c','#282a2b')
 box(front,-42.732,4.023,.23,5.416,.985,.221,0x235038)
 sign(front,-42.732,4.023,.389,5.359,.961,'#2d6846',(g,t)=>{
  g.fillStyle='#f4ede7';g.fillRect(.752,.064,3.871,.815)
  t('GLOBEMART',2.683,.465,.604,3.757,'#94453f','italic 700')
 })
 decal(front,-51.397,4.043,.302,5.244,.927,'Fruits & Foods','#82a339','#fffedf')
 for(let [x,w] of [[-32.809,3.588],[-17.001,4.363],[-39.229,1.023]]){
  for(let j of [.714,1.866,2.599])box(front,x,j,.26,w,.036,.067,0x979890)
 }
 for(let s of [-1,1]){
  let x=-33.259+s*1.363
  post(front,x,1.122,4.241,.049,2.213,0x59595b)
  post(front,x,1.122,1.758,.042,2.214,0x59595b)
 }
 for(let j of [-1,1])box(front,-33.259+j*.802,2.498,3.106,1.753,.046,3.008,0xede9dc,'sheet').rotation.z=-j*.4
 for(let j=0;j<8;j++)box(front,-34.546+j*.373,.479,3.191,.348,.918,1.033,0x627f41,'tin')
}
