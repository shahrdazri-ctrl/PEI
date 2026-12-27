// Street View source: Painted wall beside 240 (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=9ji-KmVbFna8zmuhnRvtxQ&heading=118&pitch=1&fov=33.43
// The six openings in the lane are at one head height, apart from
// the air conditioner. Viewed obliquely from Fitzroy, the last one
// falls beyond the black exit. The two windows opposite are higher.
{
 function highWindow(p,u,head,w,h,split,ac=false){
  const o=group(u,head-h*.5,.03,0,p)
  box(o,0,0,.005,w+.059,h+.026,.083,coal)
  box(o,0,0,.054,w-.034,h-.058,.029,0x202934)
  const x=w*.48,y=h*.46
  face(o,[[-x,-y,.071],[x,-y,.071],[x,y,.071],[-x,y,.071]],0x27313a,'displayGlass')
  for(let s of [-1,1]){
   box(o,s*(w*.5-.022),0,.054,.038,h-.016,.065,ink)
   box(o,0,s*(h*.5-.023),.064,w,.047,.062,0x262b32)
  }
  if(split)box(o,0,0,.082,.032,h-.044,.057,ink)
  box(o,0,-h*.5,.061,w+.081,.053,.116,0x4d5050,'cement')
  box(o,0,-h*.5-.027,.107,w+.086,.029,.028,0x393e44)
  if(ac){
   box(o,-.06,-.036,.138,.661,.385,.203,ink)
   box(o,-.06,-.029,.226,.629,.346,.042,0x34383d)
   for(let i=0;i<17;i++)box(o,-.348+i*.036,-.038,.255,.012,.323,.019,0x1e2228)
   for(let s of [-1,1])for(let k=0;k<9;k++){
    box(o,-.06+s*.331,.089-.032*k,.137,.009,.017,.129,0x323639)
   }
  }
 }
 for(let a of [[2.801,3.727,1.204,.675,true],[4.537,3.747,.873,.559,false,true],
  [6.313,3.724,1.122,.657,true],[8.399,3.723,.512,.671,false],
  [9.51,3.722,.505,.667,false],[12.168,3.719,.515,.663,false]])highWindow(wall,...a)
 highWindow(near,-2.827,3.872,1.202,.676,true)
 highWindow(near,-6.083,3.863,1.178,.662,true)
 const service=group(10.836,.831,.036,0,wall)
 box(service,0,1.21,-.019,.983,2.451,.126,ink)
 box(service,0,1.214,.058,.936,2.34,.06,0x34363b)
 box(service,0,1.502,.1,.774,1.597,.043,0x303740,'glass')
 for(let d of [-1,1])box(service,d*.409,1.203,.149,.058,2.324,.046,coal)
 for(let y of [.155,.648,1.584,2.344])box(service,0,y,.142,.852,.051,.041,midnight)
 box(service,-.302,1.102,.165,.084,.284,.063,steel)
 post(service,-.302,1.143,.227,.029,.067,blue).rotation.x=pi*.5
 box(service,0,.014,.145,1.07,.08,.456,0x41413e,'cement')
 box(service,0,-.062,.221,1.116,.113,.567,0x393b3b)
 const vent=group(2.404,0,-8.963,0,q)
 post(vent,0,5.085,0,.077,.676,0x2b3033)
 post(vent,0,4.81,0,.108,.109,graphite)
 post(vent,0,5.449,0,.093,.043,coal)
 // The upper masonry, flue pots and flashing can be seen beyond
 // the side eave. Their depth along the roof is approximate.
 const stack=group(2.998,4.371,-13.928,0,q)
 box(stack,0,.925,0,.557,1.839,.65,0x955344,'redBlock')
 for(let j=0;j<13;j++)box(stack,0,.077+.133*j,.001,.564,.014,.657,0x8d7061)
 box(stack,0,1.856,0,.714,.108,.771,0x64635d,'cement')
 box(stack,0,1.781,0,.666,.075,.726,0x534d4a)
 post(stack,0,1.967,0,.216,.123,0x794c42)
 post(stack,0,2.03,0,.239,.068,0x564240)
 box(stack,0,.432,.025,.61,.135,.782,0x77747a).rotation.z=-.372
 // INCLUDE fitzroyShopPaint
}
