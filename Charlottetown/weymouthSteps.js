// Street View source: Rear stairs by the car park (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=w_jKuugVT53gxBipEeA8xQ&heading=188&pitch=1&fov=64.23
// The white flight runs along the back wall. The weathered flight
// turns across the parking area. Between them the landing wraps around
// a projecting vestibule with a diamond-glazed door facing Weymouth.
{
 const p=euston,save=seed
 seed=390745
 const q=group(143.04,0,167.495,pi,p),trim=0xedece7,woodwork=0xcac3b6
 const back=q
 const entry=(x,y,z,upper,dark,q=back)=>{
  const c=dark?0x302d2d:0xd7c9b8
  box(q,x,y+1.094,z,1.122,2.253,.145,trim)
  box(q,x,y+1.067,z+.092,.938,2.094,.081,c)
  box(q,x,y+1.379,z+.157,.721,.98,.046,0x57616b,'glass')
  if(dark)for(let k=-2;k<=2;k++){
   box(q,x+k*.136,y+1.356,z+.196,.031,.741,.027,0xcfcbab).rotation.z=.417
   box(q,x+k*.136,y+1.386,z+.199,.034,.741,.028,0xe7e0c6).rotation.z=-.416
  }
  else box(q,x,y+1.382,z+.194,.734,.052,.039,trim)
  if(upper)box(q,x,y+2.186,z+.187,1.063,.154,.096,0xb3aaa1)
  post(q,x-.401,y+.881,z+.186,.039,.083,0x9b907a).rotation.x=pi*.5
 }
 entry(3.006,3.468,.032,true,false)
 entry(4.291,.409,.032,false,false)
 for(let [x,y,w,h,n] of [[5.243,4.941,1.56,1.093,2],[9.176,4.957,1.153,.932,2],[5.866,2.117,.958,1.028,2]])pane(q,x,y,.061,w,h,n)
 for(let u of [4.268,8.264]){
  box(q,u,5.796,.108,.193,.11,.115,0x373a34)
  post(q,u,5.687,.198,.067,.178,0x949281)
 }
 // At the corner the white railing jogs out two metres. The door
 // and window were measured looking down the length of this wall.
 box(q,9.092,1.661,1.591,3.102,3.231,3.186,0xe0ca98,'side')
 const side=group(7.542,0,0,-pi*.5,q)
 entry(2.299,.452,.012,false,true,side)
 pane(side,.964,2.253,.015,.819,1.069,2)
 pane(q,9.076,2.332,3.241,1.098,.968,3)
 box(q,7.57,1.774,3.214,.088,3.218,.111,trim)
 box(side,1.617,2.443,.073,.077,.286,.139,0x4d4941)
 post(side,1.617,2.507,.145,.071,.223,0x2a2b26)
 post(side,1.617,2.522,.152,.061,.13,0xc2b396,'lamp')
 box(q,5.021,3.357,.738,4.711,.207,1.546,0xae9a80,'wood')
 box(q,8.527,3.357,1.751,2.463,.207,3.599,0xb19379,'wood')
 for(let j=0;j<36;j++){
  if(j<15)box(q,5.033,3.478,.049+j*.095,4.751,.062,.089,0xb4a485,'wood')
  box(q,8.548,3.478,.049+j*.095,2.463,.062,.089,0xb4a485,'wood')
 }
 box(q,4.088,.228,1.074,5.961,.453,2.012,0xa19a81,'wood')
 for(let x of [2.706,4.526,6.191,7.329]){
  box(q,x,1.862,1.258,.128,2.904,.128,trim)
  if(x===6.191)beam(q,[x,2.325,1.268],[x+1.073,3.281,1.271],.056,0xe1e0d9)
 }
 function guard(x,y,z,w,a,n,c){
  const o=group(x,y,z,a,q)
  for(let j=0;j<=n;j++){
   let b=j===0||j===n||j%14===0?.093:.046
   box(o,w*(j/n-.5),.525,0,b,1.037,b,c,'wood')
  }
  for(let h of [.092,1.053])box(o,0,h,0,w+.036,.078,.094,c,'wood')
 }
 guard(5.002,3.466,1.294,4.756,0,34,trim)
 guard(7.323,3.466,2.401,2.207,pi*.5,16,trim)
 guard(8.027,3.466,3.427,1.403,0,10,trim)
 guard(9.746,3.466,1.682,3.402,pi*.5,24,trim)
 guard(3.806,3.466,.403,.696,pi*.5,5,0x8a806f)
 const steps=(a,b,span,height,direction,n,rails)=>{
  const o=group(a,0,b,direction,q),run=span/n
  for(let i=0;i<n;i++){
   let y=height-(height-.286)*i/n
   box(o,0,y-.045,(i+.5)*run,1.098,.094,run+.037,0x857969,'wood')
   box(o,0,y-.128,i*run,1.076,.169,.063,0x686458,'wood')
  }
  for(let s of [-1,1]){
   const x=.547*s
   for(let j=0;j<=n*2;j++){
    let t=j/(n*2),h=height+(.306-height)*t
    box(o,x,h+.452,t*span,j%10===0?.086:.044,1.036,.052,rails,'wood')
   }
   const a=group(x,(height+.306)*.5,span*.5,0,o)
   a.rotation.x=Math.atan2(height-.306,span)
   const len=Math.hypot(span,height-.306)
   box(a,0,-.037,.014,.104,.174,len+.091,rails,'wood')
   const rail=group(x,.995+(height+.306)*.5,span*.5,0,o)
   rail.rotation.x=a.rotation.x
   box(rail,0,0,0,.097,.089,len+.071,rails,'wood')
  }
 }
 steps(2.704,.783,3.446,3.46,-pi*.5,16,trim)
 steps(9.268,3.521,4.366,3.46,0,18,0x92846c)
 for(let i=0;i<9;i++)box(q,-.919-.468*i,.216-.012*i,.772,.409,.111,.912,0xb8a08c,'cement')
 box(q,6.922,.292,2.432,1.294,.298,1.43,0x948271,'cement')
 for(let i=0;i<6;i++)box(q,6.989,.334-.029*i,3.369+i*.495,.823,.094,.446,0x998875,'cement')
 for(let j=0;j<6;j++)onSite(q,8.54+.061*Math.sin(j*1.437),3.78+.643*j,(x,s)=>bin(x,s,[0x405534,0x363c45,0x345336,0x4a623b,0x2c3036,0x28272a][j],.122,2.849))
 const extension=group(12.811,0,5.774,-pi*.5,q)
 house(extension,5.257,3.949,3.361,1.372,0xada493,true,0x929195,.286)
 gardenPickets(q,12.342,6.471,12.346,9.281,1.917,trim,.147)
 seed=save
}
