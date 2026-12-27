// Street View source: Grille in white line (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=HzExHrZ_ecJ_LvdqBobLlw&heading=283.5&pitch=-33.5&fov=76.39
// The west stripe goes across the slots at just one inlet. On the
// opposite side of the crossing the grille is clear of the paint.
{
 const ring=new T.CylinderGeometry(1,1,1,40)
 function ironwork(x,z,outer,angle,slots=0,band=false){
  const q=group(x,0,z,angle,p)
  const plate=(r,y,h,tone)=>part(q,ring,0,y,0,r,h,r,tone)
  plate(outer+.038,.039,.012,0x67605b)
  plate(outer+.018,.045,.008,0x9f9688)
  plate(outer,.048,.009,0x595353)
  if(!slots){
   plate(outer-.014,.051,.009,0x898784)
   for(let s of [-1,1]){
    post(q,.113*s,.056,-.019,.012,.003,0x3c3634)
    for(let j=-2;j<=2;j++)box(q,j*.027,.056,.187*s,.014,.003,.032,0x817c78)
   }
   return
  }
  plate(outer-.012,.052,.006,0x9b948e)
  const r=outer-.034,gap=2*r/slots
  for(let k=0;k<slots;k++){
   const w=(k+.5-slots*.5)*gap,span=Math.sqrt(r*r-w*w),thick=gap*.494
   box(q,w,.056,0,thick,.004,span*2,0x2b292a)
   for(let s of [-1,1])post(q,w,.056,span*s,thick*.504,.004,0x2e2b2a)
  }
  if(band){
   // Repaint the ribs within the crossing, leaving open dark slots.
   const offset=x-303.217
   for(let k=1;k<slots;k++){
    const w=(k-slots*.5)*gap
    const half=Math.min(.096,Math.sqrt((r+.036)**2-w*w))
    box(q,w,.059,-offset,gap*.507,.004,2*half,0xbdbbb8)
   }
   box(q,0,.061,0,r*1.933,.008,.033,0xc0b9ad)
  }
 }
 ironwork(303.197,118.307,.296,pi*.491,12,true)
 ironwork(303.492,128.373,.303,.072,10)
 ironwork(315.232,127.999,.302,.02,10)
 ironwork(315.803,118.233,.308,.087,11)
 const plug=group(298.238,0,126.794,0,p)
 for(let [radius,h,tone] of [[.119,.038,0x514e49],[.101,.043,0x89837e],[.082,.046,0x494848],[.076,.048,0x7f8083]]){
  part(plug,ring,0,h,0,radius,.007,radius,tone)
 }
 box(plug,.002,.051,.004,.044,.005,.021,0x565557)
 ironwork(309.649,125.177,.313,.051)
}
