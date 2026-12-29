// Street View source: Shingles rising to the sill of the college (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=ioEcLOhlShb86gQw48_P3Q&heading=335.54&pitch=3.49&fov=25.5
// This is a single roof running up to the brick. The white rake
// extends past the end wall. The lower fascia in the shadow beside
// the door shows the natural colour of the timber.
{
 const old=seed
 seed=251445
 const p=group(0,1.2,0,0,euston)
 const front=345.374,back=337.063,high=253.849
 const lip=z=>251.446+(front-z)*.029
 const upper=(x,z)=>2.943+(front-z)*.0007+(x-lip(z))*.325
 const incline=Math.atan(.325),slant=1/Math.cos(incline)
 function rafter(z,l,r,y,d,h,c,m='wood'){
  const x=(l+r)*.5
  box(p,x,upper(x,z)+y,z,(r-l)*slant,h,d,c,m).rotation.z=incline
 }
 const colours=[0x575551,0x545452,0x515151,0x635e5a,0x56555a,0x605e5c,0x605c56]
 const pt=(u,z,y)=>{
  const x=lip(z)+(high-lip(z))*u
  return [x,upper(x,z)+y,z]
 }
 // A dark substrate below the tabs. Vary the breaks on alternate
 // courses. Keep the tabs' long dimensions parallel with the eave.
 for(let k=0;k<9;k++){
  const a=back+k*(front-back)/9,b=back+(k+1)*(front-back)/9
  face(p,[pt(0,a,-.026),pt(0,b,-.026),pt(1,b,-.026),pt(1,a,-.026)],0x35312e,'roof')
  for(let i=0;i<10;i++){
   const l=i/10,r=(i+1)/10
   face(p,[pt(l,a,-.082),pt(r,a,-.082),pt(r,b,-.082),pt(l,b,-.082)],pick([0x856246,0x895f45,0x865e49]),'wood')
  }
  face(p,[pt(0,a,0),pt(0,b,0),pt(0,b,-.082),pt(0,a,-.082)],0x453d36,'roof')
 }
 for(let j=0;j<18;j++){
  const l=j/18,r=(j+1)/18-.0013
  for(let z=back-(j%2?.163:0);z<front;z+=.317){
   const a=Math.max(z,back),b=Math.min(z+.314,front)
   if(b-a<.009)continue
   const y=range(-.003,.001)
   face(p,[pt(l,a,y),pt(l,b,y),pt(r,b,y-.009),pt(r,a,y-.009)],pick(colours),'roof')
   face(p,[pt(l,b,y),pt(l,a,y),pt(l,a,y-.025),pt(l,b,y-.025)],0x3f3a38,'roof')
   face(p,[pt(l,a,y),pt(r,a,y-.009),pt(r,a,y-.025),pt(l,a,y-.025)],0x47433e,'roof')
  }
 }
 for(let j=0;j<=14;j++){
  const z=back+.072+j*(front-back-.141)/14
  rafter(z,lip(z)+.061,high,-.151,.047,.139,0x866346)
  if(j===0||j===14)rafter(z,lip(z)+.068,high,-.109,.099,.099,0x714f3a)
 }
 // White metal at both rakes, with the lighter end turning onto
 // the eave. A narrow shadow separates its trim from the shingles.
 for(const d of [-1,1]){
  const z=d>0?front:back,c=d>0?0xebe9df:0xbcb8ad
  const end=lip(z)
  rafter(z,end+.02,high,-.079,.041,.142,d>0?0xb5936a:0x84684c)
  rafter(z+.022*d,end+.006,high,-.027,.016,.043,c,'plain')
  rafter(z+.026*d,end+.033,end+1.927,-.084,.014,.109,d>0?0xdad9d1:0xb7b5ae,'plain')
  rafter(z,end-.005,high,-.003,.078,.012,c,'plain')
  rafter(z+.029*d,end+.031,high,-.142,.008,.012,0x96795a)
  for(let i=0;i<6;i++){
   const x=end+.115+.348*i
   post(p,x,upper(x,z)-.031,z+d*.033,.006,.009,0xa1998c).rotation.x=pi/2
  }
 }
 const length=Math.hypot(front-back,lip(back)-lip(front))
 const q=group(lip(front),0,front,Math.atan2(lip(front)-lip(back),front-back),p)
 for(const [x,y,w,h,c,m]of [[.026,2.862,.046,.148,0x9f7a54,'wood'],
  [.038,2.938,.079,.018,0x68615b,'roof'],[.024,2.794,.054,.017,0x70543e,'wood']])
  box(q,x,y,-length/2,w,h,length,c,m).rotation.x=.0007
 // The boarding follows a slightly different angle to the roof.
 // Close the space between the top of the doorway and the decking.
 const rail=group(251.918,0,345.274,-.01986,p)
 for(const [x,y,w,h,c]of [[-.047,2.792,.106,.129,0x78583f],[-.048,2.868,.148,.046,0x926e51],[.027,2.931,.089,.168,0x825c43]])
  box(rail,x,y,-4.067,w,h,8.164,c,'wood')
 for(let i=0;i<14;i++){
  const z=-.324-i*.583
  const run=.367+z*.00914
  box(q,.028+run/2,2.799,z,run,.05,.056,0x946f4c,'wood')
  post(q,0,2.833,z,.006,.01,0x624734).rotation.z=pi/2
 }
 // The high edge ends beneath the conduit below the stone sills.
 const drip=upper(253.773,(front+back)/2)
 const pitch=Math.atan(.029*.325-.0007)
 box(p,253.773,drip+.004,(front+back)/2,.059,.097,front-back,0x4e4641).rotation.x=-pitch
 const flash=box(p,253.72,drip-.015,(front+back)/2,.131,.014,front-back,0x665f59)
 flash.rotation.set(-pitch,0,incline)
 seed=old
}
