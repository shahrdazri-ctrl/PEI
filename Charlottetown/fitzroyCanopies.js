// Street View source: Twin hoods at 222 and 220 (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=k2lGLGd-mGcLPTO1tES_fA&heading=112&pitch=0.2&fov=34.99
// Three independently framed door hoods. The two nearest the pole
// almost touch at their inner corners. All handles face the same way.
{
 const fixtures=new Set()
 function lantern(u){
  for(let a of fixtures)if(Math.abs(u-a)<.37)return
  fixtures.add(u)
  const lamp=group(u,2.994,.155,0,q)
  box(lamp,0,0,-.051,.143,.372,.136,ink)
  box(lamp,0,.005,.05,.084,.271,.071,0xfbf1dc,'lamp')
  for(let s of [-1,1]){
   box(lamp,0,s*.176,.062,.148,.038,.189,ink)
   box(lamp,s*.063,0,.146,.012,.326,.012,ink)
  }
  luminaire(q,u,3.041,.219)
 }
 function entrance(x,number){
  const e=group(x,1.126,.071,0,q)
  box(e,0,1.065,0,1.016,2.181,.12,trim)
  box(e,0,1.046,.057,.911,2.087,.071,0x777e84)
  box(e,0,1.059,.094,.876,2.031,.041,0xdee2e1)
  for(let s of [-1,1]){
   box(e,s*.213,.765,.113,.326,1.063,.024,0xcdd4d6)
   box(e,s*.213,.763,.124,.267,.996,.012,0xe1e5e6)
  }
  box(e,0,1.717,.132,.627,.531,.024,trim)
  box(e,0,1.704,.154,.573,.452,.022,number===220?0x7e7e77:0x39414a,'glass')
  for(let u of [-.097,.097])box(e,u,1.713,.178,.022,.456,.023,trim)
  box(e,0,1.723,.182,.579,.027,.025,trim)
  box(e,.337,1.34,.148,.06,.156,.059,ink)
  for(let [y,r] of [[1.045,.058],[.887,.049],[.684,.025]])post(e,.344,y,.154,r,.066,ink).rotation.x=pi*.5
  for(let j=0;j<5;j++){
   const curve=k=>[.344,.883-k*.042,.181+.064*Math.sin(pi*k/5)]
   beam(e,curve(j),curve(j+1),.017,ink)
  }
  box(e,0,.012,.093,1.038,.038,.246,edge)
  const plaque=number===220?.779:-.74
  box(e,plaque,1.266,.013,.317,.147,.033,0x432e23)
  decal(e,plaque,1.266,.033,.291,.123,String(number),'#5b372d','#c89567')
  const rise=.276,half=number===224?.872:.889,depth=number===222?1.052:1.164
  const hood=group(0,2.064,-.075,0,e)
  face(hood,[[-half,.006,depth],[half,.006,depth],[0,rise,depth]],pine,'wood')
  box(hood,0,.011,depth*.5,half*2,.067,depth,0xb5916e,'wood')
  for(let s of [-1,1]){
   const angle=-s*Math.atan2(rise,half),len=Math.hypot(half,rise)
   const roof=group(s*half*.5,.036+rise*.5,depth*.5,0,hood)
   roof.rotation.z=angle
   box(roof,0,.013,0,len+.032,.097,depth+.061,0x363e44,'roof')
   box(roof,0,-.018,depth*.5+.037,len+.024,.112,.041,trim)
   box(hood,s*half,.019,depth*.5,.068,.102,depth+.07,edge)
   const u=.657*s
   box(hood,u,-.317,.105,.094,.681,.097,trim)
   box(hood,u,-.073,depth*.48,.091,.103,depth*.933,trim)
   const l=depth*.745
   box(hood,u,-.346,l*.5+.054,.079,.083,Math.hypot(l,.581),trim).rotation.x=-Math.atan2(.581,l)
  }
  for(let s of [-1,1])lantern(x+s*.941)
  const stoop=number===224?1.161:1.094
  box(e,0,-.163,.552,stoop,.253,1.041,0x91897d,'cement')
  box(e,0,-.309,1.237,stoop-.043,.282,.351,0x968e83,'cement')
  for(let t of [0,1]){
   box(e,0,-.033-.135*t,1.059+.343*t,stoop-.031*t,.045,.069,0xa7a295,'cement')
  }
  box(e,0,-.028,.271,.706,.019,.395,0x3b3330)
  if(number===224){
   const u=-.542
   for(let i=0;i<=9;i++){
    const y=i===9?-.213:-.063
    box(e,u,.388+y,.064+i*.123,.025,.838,.022,ink)
   }
   box(e,u,.741,.552,.031,.046,1.059,ink)
   beam(e,[u,.738,1.046],[u,.497,1.512],.027,ink)
   box(e,u,.085,.546,.036,.03,1.051,ink)
   // INCLUDE fitzroyHalloween
  }
  recordParcel(e,0,.716,stoop,1.432,false,1)
  shade(q,x,.784,1.956,2.357)
 }
 entrance(-4.026,224)
 entrance(2.028,222)
 entrance(3.899,220)
}
