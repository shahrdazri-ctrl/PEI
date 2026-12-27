// Street View source: Garden gate at 232 (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=59NQFZG2xJ5vxw5N-veIdg&heading=132&pitch=-1&fov=25.5
// The screen is visible broadside from the middle of the drive.
// Two gates fit under a trellis and gabled cap. The privacy fence
// beyond nearly disappears end-on when seen from the street.
{
 const x=5.535,z=17.223,y=courtGround(x,z)
 const gate=group(x,y,z,pi,court)
 const stile=0x736c5e,wet=0x625b52,worn=0x8d8172
 const tones=[0x776f65,0x7f776a,0x847b6b,0x706960,0x8f8577]
 const line=(g,u,l,v,h,w,d,c,b=0)=>{
  const post=box(g,(u+v)*.5,(l+h)*.5,b,w,Math.hypot(v-u,h-l),d,c,'wood')
  post.rotation.z=-Math.atan2(v-u,h-l)
 }
 // Clip each board individually to the gate, brace or triangular top.
 // Alternating two depths leaves genuine openings between the strips.
 function lattice(g,shape,step,width){
  for(let s of [-1,1]){
   const heights=shape.map(([u,v])=>v-s*u)
   for(let t=Math.min(...heights)+step;t<Math.max(...heights);t+=step){
    const hits=[]
    for(let i=0;i<shape.length;i++){
     const j=(i+1)%shape.length,[a,b]=shape[i],[c,d]=shape[j]
     const l=heights[i],h=heights[j]
     if((l<=t)===(h<=t))continue
     const f=(t-l)/(h-l)
     hits.push([a+(c-a)*f,b+(d-b)*f])
    }
    if(hits.length!==2||Math.hypot(hits[0][0]-hits[1][0],hits[0][1]-hits[1][1])<.036)continue
    line(g,...hits[0],...hits[1],width,.014,pick(tones),s*.009)
   }
  }
 }
 const eave=2.379,peak=2.936,span=.834
 for(let s of [-1,1]){
  const u=s*span
  for(let b of [0,-.456]){
   box(gate,u,1.196,b,.107,2.447,.111,stile,'wood')
   box(gate,u,2.434,b,.137,.049,.146,worn,'wood')
  }
  for(let height of [.11,1.224,2.37])box(gate,u,height,-.242,.098,.116,.557,wet,'wood')
  const side=group(u,0,-.226,pi*.5,gate)
  lattice(side,[[-.203,.163],[.203,.163],[.203,1.193],[-.203,1.193]],.131,.029)
  // Slim lattice spandrels under each end of the lintel.
  const brace=group(0,0,.006,0,gate)
  lattice(brace,[[u,1.839],[u,2.325],[s*.402,2.325]],.117,.029)
  line(brace,u,1.838,s*.403,2.334,.048,.067,wet)
  const leaf=group(s*.403,.059,.006,s*.043,gate)
  for(let k of [-1,1]){
   box(leaf,k*.342,.569,0,.075,1.168,.073,pick(tones),'wood')
   box(leaf,0,.573+k*.549,0,.719,.081,.082,stile,'wood')
  }
  lattice(leaf,[[-.328,.055],[.328,.055],[.328,1.102],[-.328,1.102]],.207,.042)
  for(let b of [.228,.91]){
   box(leaf,s*.365,b,.051,.148,.043,.018,0x383735)
   post(leaf,s*.389,b,.071,.013,.087,0x45423d)
  }
  for(let v of [0,-.451])line(gate,0,peak,s*.963,eave,.119,.12,worn,v)
  for(let i=0;i<=5;i++){
   const a=i*.163
   box(gate,s*a,peak-(peak-eave)*a/.963,-.226,.056,.087,.573,stile,'wood')
  }
 }
 box(gate,0,1.052,.058,.187,.069,.043,0x403c39)
 for(let v of [.038,-.441])box(gate,0,eave,v,1.933,.089,.097,stile,'wood')
 lattice(gate,[[-.847,2.406],[0,2.903],[.847,2.406]],.169,.042)
 box(gate,0,2.964,-.232,.083,.079,.727,wet,'wood')
 recordParcel(gate,0,-.197,1.804,.526,false,2)
 // Closely spaced weathered boards. Shorten the run gradually where
 // the ground comes up to the bottom of the shed roof.
 const run=9.528
 const fence=group(.909,0,-.379,.005,gate)
 const foot=t=>courtGround(x-.909,z+.379+t)-y
 const top=t=>1.648+.302*softstep(1.071,9.389,t)
 for(let i=0;i<67;i++){
  const len=run/67,t=(i+.5)*len,base=foot(t)-.048
  const height=top(t)+range(-.053,.043)-base
  const panel=box(fence,range(-.011,.011),base+height*.5,-t,.042,height,len-.006,pick([0x918677,0x998c81,0x9f9487,0x8d887f,0x938a80]),'wood')
  panel.rotation.x=range(-.009,.009)
 }
 for(let j=0;j<=5;j++){
  const t=j*run/5,low=foot(t),h=top(t)-low+.044
  box(fence,.008,low+h*.5,-t,.108,h,.105,stile,'wood')
  if(j===5)continue
  for(let d of [-1.164,-.243]){
   const end=t+run/5
   const rail=box(fence,-.071,(top(t)+top(end))*.5+d,-(t+end)*.5,.074,.108,run/5+.029,wet,'wood')
   rail.rotation.x=Math.atan2(top(end)-top(t),end-t)
  }
 }
 recordParcel(fence,0,-run*.5,.153,run,false,2)
 // A short cross panel and the light grey end of the shed can be
 // seen through the two halves of the gate.
 for(let k=0;k<14;k++){
  const x=-.902+k*.133
  box(gate,x,.598,-1.119,.125,range(1.124,1.251),.047,pick(tones),'wood')
 }
 for(let h of [.276,1.025])box(gate,0,h,-1.082,1.864,.088,.049,wet,'wood')
 const shed=group(5.968,0,25.784,pi,court)
 box(shed,0,1.624,0,2.127,1.997,1.984,0x9aabbc,'side')
 for(let s of [-1,1]){
  const side=group(s*1.063,0,0,s*pi*.5,shed)
  face(side,[[-.993,2.574,.002],[.993,2.574,.002],[0,3.17,.002]],0xc1c7cb,'side')
  box(shed,s*1.028,1.784,.991,.077,1.612,.031,0xbbc0c2)
  const roof=group(0,2.903,s*.532,0,shed)
  roof.rotation.x=s*Math.atan2(.552,1.064)
  box(roof,0,.018,0,2.396,.077,1.274,0x899097,'roof')
  for(let k of [-1,1])box(roof,k*1.172,-.023,0,.098,.127,1.291,0x323339)
  for(let j=0;j<4;j++)box(roof,0,.061,-.48+j*.294,2.309,.016,.021,0x606571)
 }
 box(shed,0,3.209,0,2.441,.054,.106,0xbbc6ca)
 box(shed,0,2.587,1.084,2.394,.085,.064,0x434547)
 recordParcel(shed,0,0,2.128,1.983,false,2)
}
