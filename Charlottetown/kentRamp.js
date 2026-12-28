// Street View source: Holland College wellness sign (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=a6ChVf4apMu3K73PCUOfLA&heading=329&pitch=0&fov=52.67
// The turn in the accessible path sits just below the downpipe at
// the west corner of 277. Two separate runs return to the lower steps.
// Coordinates are the same level metres as the adjacent front doors.
{
 const p=group(0,1.2,0,0,euston),stone=0xc9bba6,steel=0xa8a399,dark=0x383435
 // Give the walker the same sloping deck as the renderer. Local
 // clearances at both ends of each run are measured above the lawn.
 // Corner clearances from the campus grade in metres, left to right,
 // back then front. Include the entire landing in each direction.
 function walking(l,r,a,b,bl,br,fl,fr){
  walkLot(euston,l,r,a,b)
  const [X,Z]=axis(euston,0,0),m=euston.matrixWorld.elements
  banks.push({X,Z,ca:m[0],sa:-m[2],x1:l,x2:r,z1:a,z2:b,sample:(x,z)=>{
   const t=(z-a)/(b-a),u=(x-l)/(r-l)
   return [(bl+(br-bl)*u)*(1-t)+(fl+(fr-fl)*u)*t]
  }})
 }
 function deck(l,r,a,b,h,k,...rise){
  const at=x=>h+(k-h)*(x-l)/(r-l)
  const q=group((l+r)/2,(h+k)/2-.055,(a+b)/2,0,p)
  q.rotation.z=Math.atan2(k-h,r-l)
  box(q,0,0,0,Math.hypot(r-l,h-k),.112,b-a,stone,'cement')
  for(let z of [a+.037,b-.037]){
   beam(p,[l,at(l),z],[r,at(r),z],.026,steel)
   for(let i=0;i<=3;i++){
    const x=l+(r-l)*i/3
    post(p,x,at(x)-.387,z,.037,.709,steel)
   }
  }
  walking(l,r,a,b,...rise)
 }
 function rail(x,z,h,u,t,k,n,col=steel){
  const at=(i,y)=>[x+(u-x)*i/n,h+(k-h)*i/n+y,z+(t-z)*i/n]
  for(let i=0;i<=n;i++){
   const [a,b,c]=at(i,.5)
   post(p,a,b,c,.025,1.021,col)
   box(p,a,b-.476,c,.113,.038,.102,col)
   if(i===n)continue
   for(let y of col===steel?[.151,.789,.968]:[.968])beam(p,at(i,y),at(i+1,y),.023,col)
  }
  const len=Math.hypot(t-z,u-x),q=group(x,0,z,Math.atan2(z-t,u-x),p)
  recordParcel(q,len/2,0,len,.055,false,2)
 }
 deck(201.239,202.791,230.999,233.707,4.807,4.807,.468,.494,.682,.709)
 deck(202.791,206.983,232.321,233.707,4.807,4.475,.555,.255,.709,.409)
 deck(206.983,208.24,232.321,236.262,4.475,4.475,.255,.219,.679,.66)
 deck(202.896,206.983,234.939,236.262,4.067,4.475,.134,.574,.23,.679)
 deck(201.66,202.896,234.939,236.262,4.067,4.067,.112,.134,.208,.23)
 for(let z of [232.358,233.669])rail(202.79,z,4.807,206.984,z,4.475,4)
 for(let z of [234.978,236.221])rail(202.893,z,4.067,206.984,z,4.475,4)
 for(let z of [232.358,236.221])rail(206.984,z,4.475,208.202,z,4.475,1)
 rail(208.202,232.358,4.475,208.202,236.221,4.475,3)
 rail(207.021,233.671,4.475,207.021,234.978,4.475,1)
 rail(201.273,232.403,4.806,201.273,233.653,4.806,1)
 // Two short flights on the direct walk. The lower rail ends before
 // the last tread and the concrete changes to square pavers.
 for(let i=0;i<4;i++){
  box(p,202.033,4.612-i*.154,233.841+i*.31,1.431,.156,.314,stone,'cement')
  box(p,202.258,3.952-i*.083,236.432+i*.348,1.225,.164,.351,stone,'cement')
 }
 rail(201.277,233.657,4.801,201.481,234.979,4.093,2)
 rail(202.779,233.709,4.801,202.892,234.971,4.093,2)
 rail(202.84,236.215,4.087,202.871,237.417,3.786,2)
 // Smooth the eye path over the tread noses.
 walking(201.41,202.836,233.707,234.939,.682,.709,.112,.134)
 walking(201.65,202.873,236.262,237.65,.208,.23,.109,.113)
 walkLot(euston,201.142,203.045,231,240.56)
 // Black campus nameboard, gold type and the two pale concrete feet.
 const q=group(199.124,4.061,234.939,-.015,p)
 for(let s of [-1,1]){
  post(q,s*.681,-.051,0,.113,.192,0xb7aa98)
  box(q,s*.681,.708,0,.073,1.53,.076,dark)
 }
 box(q,0,1.214,0,1.36,.614,.06,0x282322)
 sign(q,0,1.214,.033,1.339,.593,'#211e1b',(g,t)=>{
  for(let [label,y,size] of [['HOLLAND COLLEGE',.057,.079],['CENTRE FOR',.19,.087],['STUDENT WELLNESS',.287,.087],['AND ACADEMIC SUCCESS',.38,.087],['PRINCE OF WALES CAMPUS',.53,.063]]){
   t(label,.67,y,size,1.274,'#f8d895','bold')
  }
  g.fillStyle='#bf995c'
  for(let y of [.124,.445])g.fillRect(.112,y,1.119,.006)
 })
 recordParcel(q,0,0,1.473,.075,false,2)
 // The projection of the broad landing at 277 is independent of
 // the narrow path and its single lower rail.
 deck(211.337,216.271,231.055,232.82,5.011,5.011,.56,.466,.669,.575)
 for(let s of [-1,1]){
  const x=213.802+s*2.431,u=213.802+s*1.482
  rail(x,231.091,5.01,x,232.791,5.01,2,dark)
  rail(x,232.791,5.01,u,232.791,5.01,1,dark)
  rail(u,232.791,5.01,u,234.55,4.399,3,dark)
  for(let j=1;j<8;j++)post(p,x+s*(-.119)*j,5.505,232.791,.013,.906,dark)
 }
 for(let j=0;j<5;j++){
  const y=4.921-.134*j,z=232.99+j*.347
  box(p,213.814,y-.122,z,2.931,.236,.35,0xbfb4a7,'cement')
  box(p,213.814,y,z+.141,2.991,.041,.086,0xddd0b9,'cement')
 }
 walking(212.353,215.287,232.82,234.562,.631,.568,.218,.188)
 walkLot(euston,212.209,215.398,232.81,240.341)
}
