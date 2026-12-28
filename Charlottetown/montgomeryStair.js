// Street View source: Montgomery Hall fire lane entrance (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=ap58T3ERBIIi0y0okj4nFg&heading=55&pitch=-2&fov=39.33
// Stair entrance at the west end of the rear window wall. The wide
// roof wraps around the recessed glass doors to the fire lane.
{
 const p=euston,metal=0x595853,enamel=0xd6d4c8,stone=0xb6b0a2,brick=0x73382c
 const sill=2.613
 // The projecting brick return and planter are separate from the
 // column and bicycle rack, leaving the approach open at the doors.
 box(p,323.796,3.685,195.071,.831,2.746,2.811,brick,'redBlock')
 recordParcel(p,323.796,195.071,.828,2.804,false,2)
 for(let j=0;j<31;j++){
  const y=2.581+j*.077
  face(p,[[323.376,y,193.671],[323.376,y,196.071],[323.376,y+.007,196.071],[323.376,y+.007,193.671]],0xa47258)
  for(let u=193.761+.107*(j%2);u<196.046;u+=.214)
   face(p,[[323.376,y,u],[323.376,y,u+.006],[323.376,y+.077,u+.006],[323.376,y+.077,u]],0x996a53)
 }
 const roof=group(321.891,5.012,194.972,0,p)
 box(roof,0,0,0,3.617,.162,3.082,0xe2e1d7,'sheet')
 box(roof,0,-.077,0,3.517,.044,2.973,0x908979)
 for(let s of [-1,1]){
  box(roof,s*1.782,.034,0,.078,.176,3.112,enamel)
  box(roof,0,.034,s*1.524,3.623,.187,.065,enamel)
 }
 for(let i=0;i<13;i++)box(roof,-1.67+i*.28,-.103,0,.009,.011,2.991,metal)
 const entrance=group(320.101,0,196.173,pi,p)
 box(entrance,-1.643,3.741,.015,3.294,2.373,.207,brick,'redBlock')
 for(let [x,w] of [[-.409,.723],[-1.264,.88],[-2.189,.882]]){
  const door=group(x,0,.121,0,entrance)
  box(door,0,3.73,0,w,2.234,.088,enamel)
  box(door,0,3.764,.056,w-.106,2.055,.042,0x302f2b)
  part(door,plane,0,3.749,.084,w-.148,2.001,1,0x494846,'displayGlass')
  box(door,0,2.709,.083,w-.074,.155,.042,0x9a9386)
  if(x<-1){
   const u=x<-2?.321:-.321
   box(door,u,3.634,.143,.026,.424,.036,metal)
   for(let j of [-1,1])box(door,u,3.634+j*.186,.115,.034,.029,.091,metal)
   box(door,0,3.718,.102,w-.152,.033,.028,0x999284)
  }
 }
 for(let x of [-.813,-1.724,-2.669])box(entrance,x,3.743,.221,.054,2.226,.057,0xb3aa97)
 box(entrance,-1.317,2.604,.243,2.679,.071,.403,0x978e81)
 box(entrance,-.719,3.691,.248,.087,.194,.052,0x353131)
 const planter=group(322.986,0,194.064,0,p)
 box(planter,0,2.863,0,.815,.722,1.297,brick,'redBlock')
 box(planter,0,3.217,0,.857,.063,1.329,0x766357)
 box(planter,0,3.249,0,.679,.011,1.138,0x342f29)
 for(let x of [-.377,.377])box(planter,x,3.365,-.548,.089,.328,.188,brick,'redBlock')
 recordParcel(planter,0,0,.82,1.303,false,2)
 box(p,323.294,4.079,195.319,.154,.303,.206,iron)
 box(p,323.207,4.19,195.319,.121,.087,.226,0xf8e8c3,'lamp')
 const postX=320.119,z=193.585
 box(p,postX,3.722,z,.087,2.444,.088,0x434240)
 box(p,postX,sill,z,.136,.104,.128,metal)
 for(let j=0;j<9;j++){
  const u=postX+.137+j*.183
  post(p,u,2.966,z,.017,.776,metal)
 }
 for(let h of [2.616,3.329])beam(p,[postX,h,z],[321.754,h,z],.019,metal)
 recordParcel(p,320.934,z,1.71,.071,false,2)
 trailBike(p,324.681,193.618,.029,0x414e78,sill-.016,.133)
 recordParcel(p,324.684,193.623,1.812,.391,false,2)
 // The white plates have different lettering and restriction symbols.
 function plate(x,y,z,w,h,fire){
  const q=group(x,y,z,-pi/2,p)
  box(q,0,0,0,w,h,.027,white)
  sign(q,0,0,.019,w,h,'#f5f2e9',(g,t)=>{
   const red='#93211b'
   const u=w/2,v=fire?.742*h:.351*h,r=fire?.126*h:.201*h
   g.lineWidth=.016
   g.strokeStyle=red
   g.strokeRect(.006,.006,w-.012,h-.012)
   if(fire){
    t('FIRE',u,.163*h,.081,w*.739,'#201d19')
    t('LANE',u,.378*h,.081,w*.814,'#201d19')
   }else t('TOW ZONE',u,.768*h,.071,w*.874,red)
   t('P',u,v,r*1.321,r,'#181612')
   g.beginPath();g.arc(u,v,r,0,tau);g.stroke()
   g.beginPath();g.moveTo(u-r*.757,v-r*.757);g.lineTo(u+r*.757,v+r*.757);g.stroke()
  })
 }
 plate(319.776,4.526,196.906,.431,.317,false)
 plate(323.357,4.216,193.797,.291,.487,true)
}
