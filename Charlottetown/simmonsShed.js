// Street View source: Shingled roof and two grey doors below the terrace (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=fQPtcZ7yew7MRgEF-BBVig&heading=344.71&pitch=-0.78&fov=25.5
// The small grey-green shed backs up to the retaining wall, behind
// the low run of boards. Fit the ridge and both ends of the western
// eave together. The front at 280 Grafton has a lateral offset from
// the other three views. Keep the doors centred under the ridge.
{
 const old=seed
 seed=326334
 const p=group(246.238,1.2,326.334,-.0088,euston)
 const width=1.657,half=1.48,depth=4.615,lip=.249
 const run=depth-2*lip,eave=2.323,peak=3.047,door=.829
 const white=0xd9dcd7,shade=0x98988d,dark=0x564c42
 const wall=group(0,0,-lip,0,p)
 const timber=0x92846c
 // Narrow reveal between the lower trim and the timber base. The
 // fence masks the sill and lower leaf. Follow the grade beneath it.
 box(wall,0,-.149,-run/2,2*half,.372,run,0x736655,'wood')
 box(wall,0,.043,-run/2,2*half+.041,.081,run+.031,0x897969,'wood')
 recordParcel(wall,0,-run/2,2*half+.052,run+.062)
 function boards(q,a,b,lo,hi){
  const first=Math.floor((lo-.032)/.128),last=Math.ceil((hi-.032)/.128)
  box(q,(a+b)/2,(lo+hi)/2,-.063,b-a,hi-lo,.112,0x60594a,'wood')
  for(let i=first;i<last;i++){
   const y=Math.max(lo,.032+.128*i),h=Math.min(hi,.032+.128*(i+1))-y
   if(h<.003)continue
   const x=(a+b)/2
   box(q,x,y+h/2,.002,b-a,h,.024,pick([0x858777,0x7d8073,0x858678,0x808274]),'wood').rotation.x=-.086
   box(q,x,y+.006,.019,b-a,.011,.009,0x5a5a50)
  }
 }
 boards(wall,-half,-door,.071,eave)
 boards(wall,door,half,.071,eave)
 boards(group(0,0,-run,pi,wall),-half,half,.071,eave)
 for(const d of [-1,1]){
  boards(group(half*d,0,-run/2,d*pi/2,wall),-run/2,run/2,.071,eave)
  for(const end of [0,-run]){
   box(wall,d*(half-.033),1.202,end+(end?-.024:.024),.083,2.288,.044,white)
   box(wall,d*(half+.026),1.202,end+(end?.039:-.039),.044,2.288,.098,0xbfc3ba)
  }
 }
 const pitch=(peak-eave)/width,slope=Math.atan(pitch),oblique=1/Math.cos(slope)
 // The tapered top courses of siding and the dark return directly
 // below the white eaves show up clearly at 290 Grafton.
 for(const rear of [false,true]){
  const q=rear?group(0,0,-run,pi,wall):wall
  face(q,[[-half,eave,0],[half,eave,0],[0,peak-.064,0]],timber,'wood')
  for(let y=eave;y<peak-.078;y+=.128){
   const h=Math.min(y+.128,peak-.069)
   const a=Math.min(half,(peak-.062-y)/pitch),b=Math.min(half,(peak-.062-h)/pitch)
   if(h-y<.006)break
   face(q,[[-a,y,.018],[a,y,.018],[b,h,.007],[-b,h,.007]],pick([0x868777,0x7d8173,0x828473]),'wood')
   box(q,0,y+.005,.018,2*a,.008,.005,dark)
  }
 }
 for(const d of [-1,1]){
  const slopePanel=(u,y,z,w,h,k,tint,m)=>
   box(p,d*u,y,z,w*oblique,h,k,tint,m).rotation.z=-d*slope
  slopePanel(width/2,(peak+eave)/2-.006,-depth/2,width+.015,.086,depth,0x554d49,'roof')
  // Offset tabs at the ends of each shingle course.
  for(let j=0;j<13;j++){
   const a=j*width/13,b=(j+1)*width/13,x=(a+b)/2
   for(let z=-depth-.144*(j%2);z<0;z+=.318){
    const l=Math.max(z,-depth),r=Math.min(z+.315,0)
    if(r-l<.012)continue
    slopePanel(x,peak-x*pitch+.046,(l+r)/2,b-a-.003,.014,r-l,
     pick([0x655a56,0x615454,0x655957,0x615858,0x695f5e]),'roof')
   }
  }
  for(const [z,tone] of [[.006,white],[-depth-.006,shade]]){
   slopePanel(width/2,(peak+eave)/2+.008,z,width+.021,.109,.048,tone)
   slopePanel(width/2,(peak+eave)/2-.057,z-.013,width+.019,.022,.048,0x76726b)
  }
  box(p,d*(width-.006),eave-.002,-depth/2,.051,.091,depth,0xc6c9bf)
  box(p,d*(width-.08),eave-.034,-depth/2,.179,.036,depth,0x827967)
 }
 for(let i=0;i<16;i++)box(p,0,peak+.047,-(i+.5)*depth/16,.096,.028,depth/16-.002,0x65595a,'roof')
 post(p,0,peak-.051,.043,.047,.029,0xd8d9d4).rotation.x=pi/2
 post(p,0,peak-.061,.059,.027,.008,0x888476).rotation.x=pi/2
 // Double timber doors. The cut corners at the tops of the inset
 // boards are paired. Only the east view resolves the middle rail.
 const top=2.372,head=top-.145,foot=.089
 box(wall,0,top-.067,.019,door*2+.058,.135,.103,white)
 box(wall,0,head,.034,door*2,.038,.096,shade)
 box(wall,0,1.136,-.058,door*2,2.215,.113,0x463d36)
 for(const d of [-1,1]){
  const centre=d*door/2
  box(wall,d*door,1.185,.028,.044,2.291,.09,white)
  for(let j=0;j<7;j++){
   const x=.02+(.5+j)*(door-.044)/7
   box(wall,d*x,(foot+head)/2,.018,(door-.044)/7-.003,head-foot,.043,
    pick([0x97918a,0x908a85,0x938b84,0x958f89,0x8c8783]),'wood')
  }
  for(const x of [.035,door-.069])box(wall,d*x,(foot+head)/2,.055,.062,head-foot,.048,0x68615c,'wood')
  for(const y of [foot+.046,1.184,head-.047])
   box(wall,centre,y,.058,door-.127,.086,.052,0x6d655e,'wood')
  const a=door-.083,b=.418,h=2.143-1.849
  box(wall,d*(a+b)/2,(2.143+1.849)/2,.059,Math.hypot(a-b,h),.07,.047,0x655e59,'wood').rotation.z=-d*Math.atan2(h,a-b)
  for(const y of [.266,1.188,1.86]){
   box(wall,d*(door-.063),y,.087,.105,.035,.021,0x423e3d)
   post(wall,d*(door-.012),y,.093,.009,.062,0x59504a)
  }
 }
 box(wall,.079,1.363,.088,.045,.079,.018,0x48362a)
 post(wall,.081,1.374,.107,.023,.029,0xb09871).rotation.x=pi/2
 seed=old
}
