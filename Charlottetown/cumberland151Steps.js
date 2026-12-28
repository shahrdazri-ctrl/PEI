// Street View source: 151 Cumberland entrance (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=ap58T3ERBIIi0y0okj4nFg&heading=206&pitch=-5&fov=71.87
// White turned posts, an open flight and a closed skirt behind it.
// The concrete steps to the other entrance have a single metal rail.
{
 const p=group(296.041,1.2,190.234,pi/2-.011,euston)
 const edge=0xe6e3d8,slate=0x5c6573,tread=0x796554,black=0x211e22
 box(p,0,5.533,.077,1.074,2.218,.121,edge)
 box(p,0,5.526,.151,.91,2.073,.067,black,'wood')
 box(p,0,5.996,.193,.683,1.043,.04,edge)
 part(p,plane,0,5.996,.217,.622,.98,1,0x231c1c,'glass')
 for(let x of [-.108,.108]){
  box(p,x,5.997,.233,.017,.979,.018,edge)
  box(p,0,5.997+x*1.49,.236,.632,.017,.019,edge)
  box(p,x*1.89,5.008,.198,.337,.647,.027,0x2d2726)
  box(p,x*1.89,5.009,.216,.294,.602,.014,black)
 }
 post(p,.379,5.382,.235,.042,.083,0xa58149).rotation.x=pi/2
 box(p,0,6.834,.159,.059,.242,.146,black)
 post(p,0,6.802,.267,.082,.147,0xaf9879)
 post(p,0,6.907,.267,.109,.078,black)
 for(let [x,y,n] of [[.908,6.158,'151'],[-5.28,6.092,'147']]){
  decal(p,x,y,.069,.372,.218,n,'#657180','#17151a')
 }
 box(p,.839,5.901,.061,.071,.121,.113,iron)
 box(p,0,4.014,.779,2.103,.835,1.534,slate,'wood')
 box(p,0,4.423,.816,2.176,.089,1.647,tread,'wood')
 box(p,0,3.629,1.562,2.173,.072,.073,edge)
 for(let s of [-1,1]){
  recordParcel(p,s*1.021,.816,.094,1.591,false,2)
  recordParcel(p,s*.808,1.562,.495,.093,false,2)
 }
 for(let x=-.982;x<1;x+=.146)box(p,x,4.009,1.551,.012,.719,.025,0x414652)
 const finial=new T.SphereGeometry(1,10,7)
 function spindle(x,z,y,large){
  const r=large?.042:.021
  post(p,x,y+.479,z,r,.959,large?slate:edge)
  for(let [h,t] of [[.231,.061],[.719,.071],[.806,.059]])post(p,x,y+h,z,r*1.334,t,large?slate:edge)
  if(large){
   post(p,x,y+.962,z,.069,.054,edge)
   post(p,x,y+1.022,z,.031,.061,edge)
   part(p,finial,x,y+1.088,z,.052,.057,.052,edge)
  }
 }
 for(let s of [-1,1]){
  let x=s*1.021
  for(let j=0;j<=9;j++)spindle(x,.158+.156*j,4.454,j%9===0)
  for(let y of [4.496,5.307]){
   box(p,x,y,.865,.071,.047,1.477,slate)
   box(p,s*.801,y,1.562,.475,.047,.071,slate)
  }
  for(let u of [.715,.873])spindle(s*u,1.562,4.454,false)
  x=s*.568
  const rail=group(x,3.836,2.223,0,p)
  rail.rotation.x=.715
  box(rail,0,-.143,0,.103,.17,1.952,slate,'wood')
  beam(p,[x,5.301,1.551],[x,4.126,2.904],.031,slate)
  for(let j=0;j<=8;j++)spindle(x,1.552+j*.168,4.44-j*.147,j%8===0)
 }
 for(let j=0;j<6;j++){
  const y=4.249-j*.197
  box(p,0,y-.026,1.748+j*.229,1.176,.059,.238,tread,'wood')
  box(p,0,y-.008,1.868+j*.229,1.176,.026,.026,0xaea18d)
 }
}
