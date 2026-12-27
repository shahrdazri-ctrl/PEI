// Street View source: Red shield from the driveway (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=IGe7d0fdy7zH0X6cDYbXww&heading=65&pitch=6&fov=25.5
// White wall panel beside the brown porch. The porch eave covers
// the lower corner from three of the four views. Place the graphic
// behind the roof so the same portion disappears as the camera moves.
{
 const p=weymouth,save=seed
 seed=400162
 const q=group(-148.203,4.175,14.79,pi,p)
 box(q,0,0,-.094,1.271,.829,.243,0xece7df)
 sign(q,0,0,.033,1.248,.811,'#e9e9e6',(g,t)=>{
  g.strokeStyle='#c7c6c2';g.lineWidth=.009
  g.strokeRect(.028,.028,1.193,.755)
  for(let [label,x,y,w] of [['Bedford',.389,.253,.484],['MacDonald',.464,.378,.639],['House',.334,.504,.385]]){
   t(label,x,y,.125,w,'#4b4c57','normal')
  }
  g.fillStyle='#ac3530';g.fillRect(.347,.665,.547,.09)
  // Red shield on the right. The white banding is clear at a distance
  // where the small line of type under the name cannot be resolved.
  g.beginPath()
  for(let [x,y] of [[.902,.249],[.956,.264],[1.003,.221],[1.056,.261],[1.129,.246],
   [1.108,.443],[1.062,.513],[1.002,.546],[.929,.496],[.9,.443]])g.lineTo(x,y)
  g.fill()
  g.save();g.translate(1.014,.369);g.rotate(-.411)
  t('THE',0,-.067,.039,.094,'#edd3bd')
  t('SALVATION',0,-.012,.046,.192,'#fce7dc')
  t('ARMY',0,.055,.044,.124,'#f9e1d5');g.restore()
 })
 for(let x of [-.565,.56])for(let y of [-.35,.35])post(q,x,y,.04,.011,.014,0xbec2bd).rotation.x=pi*.5
 const b=group(-151.058,0,14.988,pi,p)
 // White light fittings and narrow conduit over the larger low windows.
 function fitting(a,x,y,z,yaw){
  const m=group(x,y,z,yaw,a)
  box(m,0,0,0,.116,.171,.071,0xb6b8b1)
  beam(m,[0,.012,.023],[0,.085,.109],.022,0xb0ada6)
  const tip=group(0,.046,.162,0,m)
  tip.rotation.x=.456
  post(tip,0,0,0,.039,.134,0xdddddb).rotation.x=pi*.5
  post(tip,0,0,.069,.033,.015,0x232626).rotation.x=pi*.5
  post(tip,-.101,-.016,.017,.051,.105,0xdedbd4).rotation.x=pi*.5
 }
 fitting(b,2.77,3.736,.068,-.427)
 fitting(b,-4.339,3.739,.068,.221)
 fitting(b,5.041,4.261,-.812,pi*.592)
 fitting(b,-1.541,3.599,2.311,-1.206)
 beam(b,[-4.33,3.708,.09],[-1.459,3.708,.09],.016,0xaca69e)
 beam(b,[-1.476,3.708,.105],[-1.512,3.668,2.28],.017,0xb0ada7)
 seed=save
}
