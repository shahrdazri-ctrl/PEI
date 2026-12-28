// Street View source: Orlebar apartment lot (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=hEqQ1pNihU5BsI3VmWJkhg&heading=89&pitch=-7&fov=100
// The patch across from 9 Orlebar flares at the roadway and expands
// again on the house side. Faint stall marks follow the slanted lawn.
{
 const save=seed
 seed=829217
 const fill=(x,u,z,a,b,t,c,y=.037)=>{
  face(root,[[x,y,z],[a,y,t],[b,y,t],[u,y,z]],c,'lot')
 }
 fill(-394.559,-382.201,604.534,-393.783,-383.862,606.473,0x8c827d)
 fill(-393.783,-383.862,606.473,-391.753,-385.602,609.191,0x8c827d)
 fill(-391.753,-378.996,609.191,-390.346,-377.411,619.764,0xada099)
 fill(-390.346,-377.411,619.764,-388.624,-376.279,625.858,0xa69890)
 // The eastern lip has broken away. Continue the gravel into the rut.
 fill(-383.543,-381.761,604.713,-385.78,-383.81,609.331,0xb49377,.0357)
 for(let i=0;i<260;i++){
  const s=r(),x=-382.81-1.996*s+range(-.766,1.091),z=604.933+4.426*s
  patch(root,x,z,range(.017,.092),range(.012,.048),pick([0x82654e,0xd4b494,0x81736b]),'plain',.0394).rotateZ(r()*pi)
 }
 for(let i=1;i<=5;i++){
  const z=609.18+2.703*i,x=-379.129+.16*(z-609.18)
  for(let j=0;j<44;j++){
   if(r()<.219)continue
   const u=x-.109*j
   ribbon(root,u,z,u-.122,z+.002,.069,0xd6cabb,'mark',.0416)
  }
 }
 // Branching fissures below the step between the two asphalt pours.
 for(let [a,b,c,d] of [[-393.62,605.59,-390.13,607.82],[-390.13,607.82,-389.62,615.64],
  [-388.41,604.953,-385.93,609.032],[-392.38,607.759,-386.53,606.33],[-390.13,607.82,-386.731,608.441]]){
  let x=a,z=b
  for(let j=1;j<=28;j++){
   const u=a+(c-a)*j/28+range(-.105,.105),t=b+(d-b)*j/28+range(-.069,.069)
   ribbon(root,x,z,u,t,range(.011,.031),0x534d4c,'plain',.042)
   if(j%4===0)ribbon(root,x,z,x+range(-.42,.41),z+range(-.45,.45),.012,0x645d5a,'plain',.0421)
   x=u;z=t
  }
 }
 // Separate fence runs where the boards step down behind the bins.
 const f=group(-396.751,0,627.883,.023)
 for(let [a,b,h] of [[0,11.53,1.863],[11.53,24.642,2.086]]){
  for(let i=a;i<b;i+=.153){
   box(f,i+.074,h*.5,0,.149,h+range(-.031,.019),.045,pick([0x95826f,0x877966,0x998678,0xa99079]),'wood')
  }
  for(let j=0;j<=5;j++)box(f,a+(b-a)*j/5,h*.498,-.081,.096,h+.037,.104,0x796952,'wood')
  for(let y of [.292,1.086,h-.084])box(f,(a+b)*.5,y,-.047,b-a,.083,.065,0x756956,'wood')
  recordParcel(f,(a+b)*.5,-.045,b-a,.139,false)
 }
 for(let j=0;j<5;j++){
  const x=-390.94+.187*j,z=619.843+.71*j
  bin(x,-z,[0x313636,0x333136,0x36513b,0x33533c,0x28412c][j],.018,pi*.47)
  recordParcel(root,x,z,.672,.607,false,1)
 }
 // Existing fence separating the two paved drives opposite the lot.
 recordParcel(root,-383.945,586.49,.168,12.146,false)
 seed=save
}
