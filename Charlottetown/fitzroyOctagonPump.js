// Street View source: Raised heat pump below the lean-to (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=MyGhnbGPXUgig7nyU27Vlg&heading=156&pitch=-2&fov=26.72
// Raised condenser on the flank by the rear addition. The insulated
// pipe turns horizontally into its back, with a second short rain
// hood set farther along the grey siding.
{
 // The grille faces the road. The two ends of the casing fit a
 // street-parallel plane more closely than a side-facing one.
 const ac=group(-5.585,1.529,.496,1.514,left)
 ac.scale.x=.913
 box(ac,0,.004,0,.937,.551,.302,0xb6b9b3)
 box(ac,0,.272,0,.958,.033,.332,0xd0d2c8)
 box(ac,0,-.265,0,.959,.024,.336,zinc)
 for(let s of [-1,1]){
  box(ac,s*.474,-.009,.002,.023,.469,.238,ash)
  for(let k=0;k<18;k++)box(ac,s*.49,.211-.025*k,0,.013,.009,.238,lead)
  box(ac,s*.326,-.303,-.016,.046,.032,.463,frost)
  for(let z of [-.213,.172]){
   box(ac,s*.332,-.628,z,.039,.639,.043,frost)
   box(ac,s*.329,-.938,z,.087,.033,.121,lead)
   box(ac,0,-.336,z,.693,.043,.047,frost)
  }
 }
 const grille=group(-.101,0,.154,0,ac)
 part(grille,new T.CylinderGeometry(.239,.239,.026,32),0,0,.008,1,1,1,0x383e42).rotation.x=pi*.5
 for(let i=0;i<4;i++){
  const blade=group(0,0,.026,0,grille)
  blade.rotation.z=i*pi*.5
  box(blade,.052,.117,0,.121,.147,.008,0x4f5654).rotation.z=-.543
 }
 for(let i=-10;i<=10;i++){
  const x=i*.0226
  const h=2*Math.sqrt(.239*.239-x*x)
  box(grille,x,0,.046,.006,h,.011,steel)
  if(i%2===0)box(grille,0,x,.05,h,.006,.012,grey)
 }
 post(grille,0,0,.042,.042,.047,zinc).rotation.x=pi*.5
 box(ac,.308,0,.158,.232,.487,.017,zinc)
 post(ac,.265,.117,.177,.042,.015,0xa43b56).rotation.x=pi*.5
 sign(ac,.354,.114,.179,.079,.078,'rgba(0,0,0,0)',(g,t)=>{
  t('LG',.039,.04,.061,.078,'#50575e')
 })
 for(let y of [.016,-.018,-.048])box(ac,.358,y,.183,.082,.015,.013,steel)
 beam(left,[-5.883,1.695,.095],[-5.699,1.626,.373],.04,lead)
 box(left,-6.544,2.438,.057,.122,1.416,.114,zinc)
 box(left,-6.54,3.084,.071,.141,.099,.167,frost)
 box(left,-6.199,1.689,.096,.716,.111,.114,zinc)
 box(left,-6.506,1.744,.087,.128,.121,.141,zinc).rotation.z=-.65
 box(left,-5.497,1.865,.091,.136,.272,.127,grey)
 box(left,-5.493,1.89,.166,.103,.184,.041,steel)
 const hood=group(-7.725,2.362,.039,0,left)
 box(hood,0,0,.046,.259,.214,.117,lead)
 box(hood,0,.018,.137,.263,.095,.211,zinc).rotation.x=.639
 box(hood,0,-.072,.139,.222,.022,.148,ash)
 for(let x of [-.109,.109])box(hood,x,-.035,.123,.028,.146,.137,grey)
 beam(left,[-9.941,.656,.085],[-5.677,.61,.065],.047,frost)
 for(let j of [0,1])post(left,-2.159-.188*j,.811,.096,.024,.328+.223*j,ash)
}
