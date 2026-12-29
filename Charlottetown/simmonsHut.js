// Street View source: Short timber gable under dark roofing (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=FhUciymOJuDeyF9zhVIFGw&heading=331.46&pitch=-0.52&fov=25.5
// The lower roof points across the path. The two rakes appear almost
// superimposed from the east. Join the marks with equal pitches and a
// level ridge. Grass and fence hide most of the lower walls.
{
 const old=seed
 seed=333689
 const p=group(244.386,1.2,333.689,-pi/2+.2153,euston)
 const w=.953,d=1.536,ridge=2.551,eave=1.967,band=1.823
 const h=.276,half=w-.081,len=d-.124,tan=(ridge-eave)/w
 const side=Math.atan(tan),pitch=Math.hypot(1,tan)
 const timber=[0x8e7155,0x907657,0x876c52,0x896f54,0x8b7356]
 const pine=[0xb28f73,0xb18c70,0xab896b,0xb18c6a,0xb39272]
 const trim=0x624c3b,dark=0x473423
 // The fence runs between this end of the roof and the concrete walk.
 box(p,0,.203,-d/2,2*half,.295,len,trim,'wood')
 box(p,0,h+.05,-d/2,2*half+.06,.103,len+.042,0x7e5c41,'wood')
 recordParcel(p,0,-d/2,2*half+.036,len+.036)
 function courses(q,a){
  box(q,0,(band+h)/2,-.039,a*2,band-h,.047,dark,'wood')
  for(let i=0;i<13;i++){
   const step=(band-h)/13,y=h+step*(i+.5)
   box(q,0,y,-.005,2*a,step-.004,.039,pick(timber),'wood')
   if(i%3===1)for(const x of [-a+.083,a-.083])
    post(q,x,y,.014,.006,.006,trim).rotation.x=pi/2
  }
  box(q,0,band-.023,.012,2*a,.064,.048,trim,'wood')
 }
 for(const f of [-1,1]){
  const q=group(half*f,0,-d/2,f*pi/2,p)
  courses(q,len/2)
  box(q,0,band+.052,.004,len+.04,.106,.074,0x805938,'wood')
  box(q,0,eave-.042,.019,d-.101,.109,.106,trim,'wood')
  for(const end of [-1,1]){
   box(q,end*(len/2-.027),(h+band)/2,.006,.078,band-h,.064,trim,'wood')
  }
  const end=group(0,0,f>0?-.062:.062-d,f>0?0:pi,p)
  courses(end,half)
  // Six exposed horizontal boards framed in charcoal at the upper edge.
  const top=ridge-.043
  face(end,[[-w,band,0],[w,band,0],[w,eave-.042,0],[0,top,0],[-w,eave-.042,0]],dark,'wood')
  for(let i=0;i<6;i++){
   const step=(top-band)/6,b=band+i*step+.004,t=b+step-.008
   const a=Math.min(w-.019,(top-b)/tan),c=Math.min(w-.019,(top-t)/tan)
   face(end,[[-a,b,.028],[a,b,.028],[c,t,.022],[-c,t,.022]],pick(pine),'wood')
  }
  for(const t of [-1,1]){
   const x=t*(w-.019)
   box(end,x,band+.061,.024,.038,.15,.049,trim,'wood')
   box(end,t*half,1.067,.014,.066,1.56,.057,0x705849,'wood')
  }
  const roof=(a,y,z,b,t,k,c)=>box(p,f*a,y,z,b*pitch,t,k,c,'roof').rotation.z=-f*side
  roof(w/2,(ridge+eave)/2-.038,-d/2,w+.008,.067,d,0x454343)
  // The ridges in the dark surface are much closer than those of the
  // shed roof. Lap the strips along the length with a short return.
  for(let i=0;i<10;i++){
   const span=w/10,x=(i+.5)*span
   roof(x,ridge-tan*x+.004,-d/2,span+.003,.022,d+.018,pick([0x484a4b,0x474c4e,0x41494c,0x484a4d]))
   roof(x+span*.46,ridge-tan*(x+span*.46)+.016,-d/2,.012,.01,d+.023,0x60676b)
  }
  box(p,f*(w-.017),eave-.033,-d/2,.036,.066,d,0x49453e)
  box(p,f*(w-.045),eave-.079,-d/2,.08,.042,d-.012,0x634b34,'wood')
  for(const z of [-d,.002])
   roof(w/2,(ridge+eave)/2-.01,z,w+.009,.04,.024,0x4a4441)
 }
 box(p,0,ridge+.01,-d/2,.079,.027,d+.033,0x373733,'roof')
 seed=old
}
