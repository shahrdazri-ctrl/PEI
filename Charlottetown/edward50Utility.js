// Street View source: Air conditioner in the attic at 50 (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=ZpA53qO_0wRm2CtN0A0iaw&heading=63&pitch=12&fov=42.88
// Attic air conditioner below a curtain, dark trim and the conduit
// that runs up beside the window before hooking out below the gable.
{
 const p=fifty,frame=0x28292b,whitewash=0xd4d1c6,metal=0x9b9b93
 for(let [x,base,h,w] of [[-.938,-.226,1.77,.868],[-.209,2.547,1.689,.843]]){
  const q=group(x,base,.069,0,p)
  box(q,0,h/2,-.015,w,h,.051,frame)
  part(q,plane,0,h/2,.018,w-.117,h-.121,1,base>0?0x647c9b:0x423f3d,'glass')
  for(let s of [-1,1]){
   box(q,s*(w/2-.031),h/2,.018,.062,h,.049,frame)
   for(let j=0;j<4;j++){
    let u=s*(w/2-.099-.037*j)
    box(q,u,h*.725,.026,.036,h*.457,.008,base>0?(j%2?0x8c9bb0:0x97a6b8):(j%2?0x686756:0x6c6e66))
   }
  }
  box(q,0,.026,.028,w+.023,.057,.085,frame)
  box(q,0,h*.5,.041,w-.069,.069,.052,frame)
  box(q,0,h*.712,.041,w-.103,.024,.023,base>0?0x526479:0x625f54)
 }
 const ac=group(-.207,2.589,.109,0,p)
 box(ac,0,.171,0,.694,.342,.112,whitewash)
 box(ac,.036,.171,.066,.427,.289,.038,metal)
 box(ac,.048,.166,.088,.363,.192,.015,0x363938)
 for(let j=0;j<9;j++)box(ac,.049,.085+j*.02,.099,.345,.008,.012,0x928d7e)
 for(let x of [-.268,-.193,.289])box(ac,x,.182,.07,.018,.305,.028,0x908f85)
 const mast=group(.406,0,.137,0,p)
 post(mast,0,1.839,0,.035,5.247,0x9faca5)
 for(let y of [-.352,.209,1.567,3.729,4.347]){
  box(mast,0,y,-.039,.176,.042,.108,0x666869)
  post(mast,0,y,0,.042,.067,metal)
 }
 const u=group(-.032,.355,0,0,mast)
 box(u,0,0,0,.222,.248,.152,metal)
 box(u,0,.119,0,.253,.024,.171,0x7a8588)
 post(u,0,0,.104,.092,.112,0x585851).rotation.x=pi/2
 post(u,0,0,.167,.073,.019,0xd6d7c9).rotation.x=pi/2
 box(u,-.216,-.249,-.028,.207,.278,.114,0x979d9e)
 box(u,-.216,-.103,-.023,.226,.021,.141,0x798280)
 for(let s of [-1,1]){
  const pt=a=>[.142+s*.173*Math.cos(a),4.388+.119*Math.sin(a),.021+.049*s]
  for(let j=0;j<16;j++)beam(mast,pt(j*.393),pt((j+1)*.393),.009,s<0?0x302e28:metal)
 }
 beam(mast,[.014,3.751,-.026],[.603,3.652,-.051],.008,0x252326)
 beam(mast,[.603,3.652,-.051],[1.587,3.846,-.057],.008,0x252326)
}
