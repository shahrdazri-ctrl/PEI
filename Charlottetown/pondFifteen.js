// Street View source: 15 Pond Street (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=XC_8YZb6rgeb97WMWRILUA&heading=344&pitch=2&fov=73.77
// The number comes from the plaque beside the door. Four Street View
// stations show the broad shingle courses, white gable and detached shed.
{
 const save=seed
 seed=8615731
 const p=pondHomes,green=0x62a88e,ivory=0xeae8dc,slate=0x989897
 const q=group(-26.683,.934,-103.361,.028,p)
 const depth=7.665,width=9.87,top=3.008
 box(q,0,-.141,-depth*.5,width,1.024,depth,0x999491,'cement')
 box(q,0,1.749,-depth*.5,width,top-.369,depth,green,'cedar')
 // A second, wider exposure than the small shakes on the taller houses.
 function shakes(parent,w,count,light){
  for(let j=0;j<count;j++){
   const y=.43+.314*j
   box(parent,0,y,.026,w,.019,.046,0x346651)
   box(parent,0,y+.017,.042,w,.017,.019,light)
   for(let x=-w*.5+range(.046,.291);x<w*.5;x+=range(.211,.517)){
    box(parent,x,y+.166,.032,.008,.282,.024,0x407a6d)
   }
  }
 }
 const right=group(width*.5,0,-depth*.5,pi/2,q)
 const left=group(-width*.5,0,-depth*.5,-pi/2,q)
 shakes(q,width,8,0x58937c)
 for(let e of [left,right]){
  shakes(e,depth,8,0x549380)
  for(let j=-9;j<=9;j++){
   const x=j*.38,h=1.691*(1-Math.abs(x)/(depth*.5))
   box(e,x,top+h*.5,.067,.018,h,.049,0xcfcfc3)
  }
  box(e,0,top,.046,depth,.111,.074,white)
  for(let s of [-1,1])box(e,s*(depth*.5-.039),1.671,.064,.097,2.822,.074,ivory)
 }
 gable(left,depth,width,top,1.679,0xe6e4d8,slate)
 for(let z of [.453,-depth-.415]){
  box(q,0,top-.04,z,width+.557,.198,.18,0xf1eddf)
  box(q,0,top-.149,z>0?.194:-depth-.197,width+.544,.061,.559,ivory)
 }
 for(let s of [-1,1]){
  const x=4.61*s
  post(q,x,1.561,.143,.047,2.959,ivory)
  beam(q,[x,2.741,.143],[x,2.939,.404],.044,ivory)
  beam(q,[x,.206,.143],[x,.125,.574],.052,ivory)
 }
 chimney(q,-2.976,4.579,-3.14,1.15)
 // The middle pane is twice as wide. White rails stop at each mullion.
 const window=group(2.693,2.151,.068,0,q)
 box(window,0,0,.017,2.588,1.467,.095,ivory)
 for(let j of [-1,1]){
  box(window,j*.907,0,.069,.626,1.278,.053,0x283435,'glass')
  box(window,j*.907,.016,.121,.634,.044,.034,ivory)
  box(window,j*.553,0,.113,.079,1.39,.143,ivory)
 }
 box(window,0,0,.071,1.063,1.281,.044,0x414b4e,'glass')
 for(let j=-5;j<=5;j++)box(window,.091*j,0,.099,.09,1.216,.014,j<2?j%2?0x746f61:0x8e8b7f:0x2c3031,'glass')
 box(window,0,-.731,.118,2.622,.079,.196,ivory)
 pane(q,-3.062,2.282,.071,.941,.984)
 // Fanlight above the six panels and a small black plaque carrying 15.
 const entry=group(-.04,.697,.067,0,q)
 box(entry,0,1.093,.036,1.036,2.22,.11,ivory)
 box(entry,0,1.068,.114,.879,2.131,.076,0xeae9e5)
 const panes=[[0,1.737,.16]]
 for(let j=0;j<=16;j++){
  const a=j*pi/16
  const end=[.27*Math.cos(a),1.737+.251*Math.sin(a),.161]
  panes.push(end)
  if(j%4===0)beam(entry,panes[0],end,.011,0xeae9e2)
 }
 face(entry,panes,0x4c524c,'glass')
 for(let x of [-.201,.201])for(let [y,h] of [[.362,.43],[.978,.612],[1.504,.185]]){
  box(entry,x,y,.154,.318,h,.015,0xe2e1db)
  box(entry,x,y,.169,.286,h-.032,.018,0xe8e7e3)
 }
 for(let y of [.889,1.037])post(entry,.362,y,.227,.036,.06,0x625644).rotation.x=pi/2
 lightFixture(q,.694,2.526,.052)
 box(q,.694,2.269,.101,.253,.271,.087,0x252322)
 decal(q,.694,2.263,.149,.228,.243,'15','#302827','#eeeecc')
 // Weathered wood treads over the three risers, narrow iron railings.
 const stairs=group(-.038,0,.16,0,q)
 for(let j=0;j<4;j++){
  const y=.674-.179*j,z=j*.311
  box(stairs,0,y-.12,z+.162,1.456+j*.049,.209,.329,0xbebbb5,'wood')
  for(let k=0;k<3;k++)box(stairs,0,y,z+.061+k*.108,1.487+j*.049,.053,.103,0xc7c3bb,'wood')
  for(let k=0;k<13;k++)box(stairs,range(-.647,.647),y-.115+range(-.045,.055),z+.331,range(.023,.182),.011,.007,0x887968)
 }
 for(let s of [-1,1]){
  const x=s*.743
  for(let j=0;j<=7;j++)post(stairs,x,.974-.068*j,.094+j*.128,.012,.793,0x2b3034)
  for(let y of [.587,1.352])beam(stairs,[x,y,.069],[x,y-.491,1.062],.019,iron)
  post(stairs,x,.519,1.047,.023,.817,iron)
 }
 for(let j=0;j<13;j++){
  const x=-26.63+.044*j+.079*Math.cos(.765*j),z=-101.517+j*.682
  const slab=box(p,x,fifteenBank(x,z)+.01,z,.554,.051,.435,0xa99a8c,'cement')
  slab.rotation.y=range(-.102,.131)
  slab.rotation.x=(fifteenBank(x,z-.22)-fifteenBank(x,z+.22))/.44
 }
 for(const [x,w,h,c] of [[-3.009,3.778,1.107,0x25481e],[-1.479,1.124,.896,0xa4a337],[2.071,1.949,.965,0x304622],[4.057,1.653,1.102,0x264022]]){
  const [u,z]=axis(q,x,1.134)
  clippedShrub(q,x,fifteenBank(z,-u)-1.017,1.134,w,h,1.21,c,.629)
  gardenFringe(q,[x-w*.447,1.443],[x+w*.445,1.522],.22,.262,120,[0x636329,0x355120,0x405023],()=>-.119)
 }
 // The broad maple behind the shed and the returning plank fence
 // are visible over the left eave from three positions on Pond.
 tree(116.863,37.211,10.191,5.487,0x3c5525,28,1.08,.051)
 tree(121.173,22.084,8.811,4.438,0x858330,21)
 for(let i=0;i<=95;i++){
  const x=-49.761+i*.157
  box(p,x,1.072,-116.064-.029*x,.151,1.981,.056,pick([0x8f8375,0x918572,0x867769]),'wood')
  if(i%15===0)box(p,x,1.067,-116.011-.029*x,.125,2.163,.126,0x62533d,'wood')
 }
 for(let y of [.441,1.668])beam(p,[-49.761,y,-114.528],[-34.861,y,-115.007],.062,0x786754)
 // Small landing on the garage side, with a meter on the jamb.
 door(right,.139,.684,.071)
 for(let j=0;j<4;j++)for(let k=0;k<2;k++)box(right,.024+.241*k,1.754+j*.212,.241,.02,.217,.018,white)
 box(right,.121,2.019,.242,.642,.043,.024,white)
 steps(right,.142,.171,.739,1.331,4,.249,iron,0xbcb6ac)
 powerMeter(right,1.206,1.722,3.009)
 // Green shed set back behind the bungalow. Its far wall is hidden.
 const hut=group(-34.212,.986,-110.164,.053,p)
 box(hut,0,-.112,-1.263,2.728,.363,2.526,0x706c5e)
 house(hut,2.726,2.536,1.962,.726,green,false,slate,.075)
 box(hut,0,1.004,.088,.89,1.922,.076,ivory)
 box(hut,0,1.565,.152,.652,.514,.076,0x485457,'glass')
 box(hut,.321,1.026,.183,.054,.133,.058,iron)
 for(let k=0;k<6;k++)box(hut,0,.186+k*.291,.133,.814,.012,.036,0xd9dad5)
 seed=save
}
