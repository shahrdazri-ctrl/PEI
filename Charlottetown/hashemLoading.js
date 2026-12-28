// Street View source: Loading zone on Fitzroy (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=MyGhnbGPXUgig7nyU27Vlg&heading=323&pitch=2.5&fov=25.87
// The post leans towards the street, clear of the planter. The sign
// faces slightly towards Cumberland, with just one arrow at bottom right.
{
 const steel=0x888d91,shadow=0x474849
 const upright=group(289.599,0,115.941,0,euston)
 upright.rotation.x=.108
 upright.rotation.z=.012
 const pole=group(0,0,0,.251,upright)
 box(pole,0,1.677,0,.049,2.694,.023,steel)
 for(let s of [-1,1])box(pole,s*.024,1.677,-.013,.009,2.694,.051,steel)
 for(let i=0;i<77;i++){
  const y=.431+i*.027
  post(pole,0,y,.011,.006,.003,0x252527).rotation.x=pi*.5
  if(i%2===1)post(pole,0,y,-.012,.006,.003,0x27282b).rotation.x=pi*.5
 }
 post(pole,0,1.026,0,.046,.024,0x9c9e9b)
 box(pole,-.037,1.028,.012,.042,.017,.016,steel)
 const plate=group(0,2.762,.025,0,pole)
 box(plate,0,0,-.004,.314,.424,.012,0xcbcdcc)
 box(plate,0,0,-.004,.269,.461,.012,0xcbcdcc)
 for(let x of [-.137,.137])for(let y of [-.208,.208])post(plate,x,y,-.004,.021,.012,0xcbcdcc).rotation.x=pi/2
 sign(plate,0,0,.004,.318,.466,'rgba(0,0,0,0)',(g,t)=>{
  g.beginPath();g.roundRect(0,0,.318,.466,.022)
  g.fillStyle='#dededb';g.fill()
  const ink='#222834',red='#be4842'
  t('P',.163,.143,.178,.132,ink)
  g.beginPath();g.arc(.159,.127,.086,0,tau)
  g.lineWidth=.019;g.strokeStyle=red;g.stroke()
  g.beginPath();g.moveTo(.102,.063);g.lineTo(.218,.192);g.stroke()
  t('LOADING',.159,.277,.061,.226,ink)
  t('ZONE',.159,.331,.061,.132,ink)
  t('8a.m.-5p.m.',.159,.394,.043,.236,ink,'normal')
  g.beginPath()
  for(let [x,y] of [[.228,.413],[.253,.413],[.253,.408],[.275,.43],[.253,.452],[.253,.447],[.228,.447]])g.lineTo(x,y)
  g.fillStyle=ink;g.fill()
  g.fillStyle='#8f9093';g.fillRect(.021,.436,.168,.002)
 })
 for(let y of [-.208,.207]){
  post(plate,0,y,.006,.014,.008,0x8b7467).rotation.x=pi/2
  post(plate,0,y,.012,.008,.01,shadow).rotation.x=pi/2
 }
 recordParcel(euston,289.599,115.98,.062,.069,false,1)
}
