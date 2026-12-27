// Street View source: Bedford MacDonald House (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=w_jKuugVT53gxBipEeA8xQ&heading=44&pitch=4&fov=82.26
// The two red brick stacks rise either side of a very short hip ridge.
// Only the stack facing the narrow driveway is outside the siding.
// The centre of the porch aligns with a single narrow sash upstairs.
{
 const p=weymouth,save=seed
 seed=400148
 const q=group(-151.058,0,15.003,pi,p)
 const w=9.794,d=8.619,a=w*.5,b=d*.5,base=1.046
 const clay=0xc9c2ac,trim=0xeee9df,brown=0x44332c,lead=0x48474a,roof=0x473c36
 box(q,0,base*.5,-b,w,base,d,0x4b3934,'cement')
 box(q,0,3.918,-b,w,5.784,d,clay,'side')
 shade(q,0,-b,w*1.512,d*1.711)
 for(let s of [-1,1]){
  box(q,a*s,3.884,.013,.084,5.734,.088,0xc3bcaa)
  box(q,0,6.68,-b+b*s,w+.899,.146,.167,0x685143)
  box(q,0,6.673,-b+(b+.439)*s,w+1.121,.182,.143,brown)
  box(q,0,6.801,-b+(b+.519)*s,w+1.196,.098,.147,0x51403b)
  box(q,0,6.59,-b+(b+.302)*s,w+1.129,.049,.678,0x705b4c)
  box(q,(a+.487)*s,6.675,-b,.124,.169,d+1.167,brown)
  box(q,(a+.321)*s,6.59,-b,.588,.056,d+1.128,0x69584c)
  box(q,(a+.545)*s,6.785,-b,.146,.083,d+1.127,lead)
 }
 const cap=group(0,6.792,-4.223,0,q)
 const h=3.17,half=a+.61,run=4.843,peak=.766
 for(let s of [-1,1]){
  face(cap,[[-half,.035,s*run],[half,.035,s*run],[peak,h,0],[-peak,h,0]],roof,'roof')
  face(cap,[[half*s,.035,-run],[half*s,.035,run],[peak*s,h,0]],roof,'roof')
  for(let f of [-1,1])beam(cap,[half*s,.052,f*run],[s*peak,h+.026,0],.047,0x473a36)
 }
 box(cap,0,h+.014,0,1.579,.083,.193,0x373236,'roof')
 // Brick courses around the projecting stack and two metal flues.
 const chimney=(x,z,start,y,w,d,vent)=>{
  const u=group(x,0,z,0,q)
  box(u,0,(start+y)/2,0,w,y-start,d,0x875541,'redBlock')
  box(u,0,y-.211,0,w+.05,.056,d+.061,0x815f4b)
  box(u,0,y-.045,0,w+.069,.091,d+.072,0x988474,'cement')
  if(vent){
   for(let [v,rise] of [[-.137,.224],[.153,.147]]){
    post(u,v,y+.049,0,.066,rise,0x918679)
    post(u,v,y+rise-.081,0,.078,.091,0x3f4140)
    post(u,v,y+rise-.029,0,.108,.037,0xb1ada0)
   }
  }
 }
 chimney(-5.136,-3.583,.116,9.935,.584,.717,true)
 chimney(2.251,-4.313,7.486,10.224,.497,.543,false)
 // Divided upper lights, clear lower lights, gathered fabric or
 // half-drawn blinds. All four small muntins stop at the meeting rail.
 const bedfordSash=(wall,x,y,w,h,splits,shade=0,frame=trim)=>{
  const u=group(x,y,.038,0,wall)
  box(u,0,0,.007,w,h,.086,frame)
  box(u,0,h/2-.018,.07,w+.046,.054,.092,0xc6c7c3)
  box(u,0,-h/2+.026,.073,w+.045,.063,.129,0xdedfd9)
  let l=-w*.5+.071
  for(let j=0;j<splits.length;j++){
   const k=(w-.142)*splits[j],b=k-.061,ox=l+k*.5
   l+=k
   const g=group(ox,0,.072,0,u),v=h-.176
   box(g,0,0,.01,b,v,.024,0x28333c,'glass')
   box(g,0,v*.242,.023,b-.01,v*.468,.023,shade===1?0xbbae92:0x637888,'glass')
   if(shade===1){
    for(let k=0;k<17;k++)box(g,0,.064+k*(v*.411/17),.044,b-.039,.012,.016,0xb9af9f)
   }
   if(shade===2)for(let side of [-1,1]){
    // Tapered, folded curtains tied back above the centre bar.
    if(side>0&&j===0||side<0&&j===splits.length-1)continue
    const x=side*(b*.5-.013)
    for(let k=0;k<4;k++){
     const a=x-side*k*.053,c=x-side*k*.022
     face(g,[[a,.487*v,.048],[a-side*.056,.487*v,.048],[c-side*.022,.108*v,.048],[c,.108*v,.048]],k%2?0xccbfaa:0xe0d3bd)
    }
   }
   box(g,0,-.003,.062,b+.039,.062,.061,frame)
   box(g,0,-.473*v,.051,b-.009,.028,.042,0x47413a)
   for(let s of [-1,1])box(g,s*b*.171,v*.251,.063,.014,v*.447,.016,0xd5d2c5)
  }
 }
 for(let s of [-1,1]){
  bedfordSash(q,s*2.834,5.729,s===1?1.81:1.837,1.646,[.5,.5],s===1?1:0)
  bedfordSash(q,s*2.832,2.752,2.376,1.764,[.266,.468,.266],s===1?1:2)
 }
 bedfordSash(q,-.004,5.756,.936,1.606,[1])
 const darkSide=group(a,0,0,pi*.5,q)
 bedfordSash(darkSide,3.741,2.986,.66,1.275,[1],0)
 bedfordSash(darkSide,5.628,2.977,.624,1.241,[1],0)
 bedfordSash(darkSide,4.857,5.827,.703,.796,[1],0)
 bedfordSash(darkSide,2.131,.679,.906,.478,[.5,.5],0,0xaba79f)
 const left=group(-a,0,0,-pi*.5,q)
 for(let [wall,x,width] of [[darkSide,1.559,1.779],[left,-1.886,1.971]]){
  box(wall,x,3.219,.072,width,.894,.148,0x302b2c)
  box(wall,x,3.21,.156,width-.171,.728,.041,0x1d242d,'glass')
  box(wall,x,3.205,.186,.049,.822,.047,0x393331)
  for(let j=-4;j<=4;j++)box(wall,x+width*j/9.66,3.211,.198,.018,.805,.031,0x232123)
  box(wall,x,2.753,.148,width+.079,.083,.216,0x3d342f)
 }
 // A dark downpipe at the driveway side and adjacent service meters.
 box(q,-4.564,3.393,.083,.091,6.159,.116,brown)
 beam(q,[-4.564,6.447,.082],[-4.565,6.69,.536],.054,0x483630)
 box(left,-.531,4.263,.09,.068,4.481,.071,0x615951)
 for(let x of [-.616,-1.254]){
  box(left,x,1.924,.092,.415,.631,.17,0x6c7270)
  post(left,x,2.008,.253,.115,.217,0xa0aaa4).rotation.x=pi*.5
  post(left,x,2.008,.366,.095,.032,0x686e64).rotation.x=pi*.5
  beam(left,[x,1.644,.138],[x,.673,.104],.029,0x676261)
 }
 box(darkSide,.356,4.029,.045,.483,.193,.04,0x666460)
 for(let x of [.229,.46])post(darkSide,x,4.036,.085,.043,.043,0x312e2d).rotation.x=pi*.5
 seed=save
}
