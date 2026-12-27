// Street View source: Looking down the shop lane (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=PF4-XKFeupkkzjSz8T0aEQ&heading=145&pitch=-0.6&fov=26.63
// Flank facing the shop passage. The horizontal courses continue
// across the return, with a tall lower light and a higher, much
// smaller sash containing the window air conditioner.
{
 const extension=group(-half,0,-d,-pi*.5,q)
 box(extension,-1.998,3.006,-.616,4.057,4.946,1.238,frost,'side')
 box(extension,-2.011,.38,-.631,4.026,.753,1.137,0x545654,'cement')
 face(extension,[[-4.04,5.425,.002],[0,5.425,.002],[0,6.561,.002]],frost,'side')
 box(extension,-3.996,3.159,.031,.124,4.718,.122,white)
 const sheet=group(-2.061,6.041,-.29,0,extension)
 sheet.rotation.z=.268
 box(sheet,0,.032,0,4.764,.104,.987,slate,'roof')
 box(sheet,0,-.047,.201,4.629,.193,.119,silver)
 box(sheet,0,-.102,.228,4.63,.093,.123,white)
 // A thin upper air conditioner projects across the sill.
 const fan=sash236(west,-7.194,4.959,.843,.843,false,true)
 const room=group(-.032,.201,.342,0,fan)
 box(room,0,0,0,.593,.322,.419,0xb6b9b6)
 box(room,.047,0,.216,.422,.281,.026,0x424549)
 for(let j=0;j<11;j++)box(room,-.132+j*.036,0,.239,.012,.263,.02,0x989c9b)
 for(let s of [-1,1])for(let j=0;j<7;j++)box(room,.299*s,.096-.033*j,.062,.009,.018,.177,0x404448)
 box(room,-.232,-.003,.213,.099,.286,.021,0xe0e0d6)
 const lower=group(-9.165,1.612,.045,0,west)
 box(lower,0,.716,.024,1.054,1.445,.106,white)
 box(lower,0,.711,.067,.908,1.299,.057,0x343a43)
 box(lower,0,.711,.108,.834,1.236,.039,0x303948,'glass')
 box(lower,0,.708,.138,.876,.023,.051,0x82878a)
 box(lower,0,1.473,.064,1.142,.064,.143,silver)
 box(lower,0,.022,.054,1.129,.088,.172,0xe0e2de)
 const tap=group(-1.331,1.059,.078,0,west)
 post(tap,0,0,0,.048,.112,0x686968).rotation.x=pi*.5
 beam(tap,[0,.002,.04],[0,-.07,.177],.022,0x656459)
 beam(tap,[-.073,.041,.101],[.069,.041,.101],.017,0x564638)
 // Two small pipes next to the downspout and a splash pad near
 // the curb. One pipe has a pale, bent outlet higher than the other.
 for(let [x,h] of [[-4.065,.532],[-3.811,.843]]){
  post(q,x,.589+h*.5,.148,.044,h,0x252525)
  post(q,x,.621+h,.148,.05,.059,h>.6?0x847047:0x525951)
  box(q,x,.779,.071,.137,.036,.213,0x363636)
 }
 const tray=group(-4.287,.535,.576,0,q)
 tray.rotation.x=.148
 box(tray,0,0,0,.401,.065,.927,0x787670,'cement')
 for(let s of [-1,1])box(tray,.18*s,.058,0,.062,.112,.917,0x9e9c98,'cement')

}
