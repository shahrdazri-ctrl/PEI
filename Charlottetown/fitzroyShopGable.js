// Street View source: White gable beyond the shop (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=9ji-KmVbFna8zmuhnRvtxQ&heading=124&pitch=6&fov=30.9
// White three-level gable above the back of the storefront. The top
// row comes into view from near 242. The two lower windows can be
// seen only through the lane. Rear depth is concealed and estimated.
{
 const keep=seed
 seed=69435
 const q=group(257.648,0,162.139,pi,euston)
 const half=5.029,depth=7.469,h=10.049,peak=12.36
 const cloud=0xe6ebe9,frost=0xdde4e6,trim=0xf5f6f4,zinc=0xbcbec1
 const shingle=0x40444c,louvre=0x91999a,slate=0x3c4246
 box(q,0,.741,-depth*.5,2*half-.163,1.606,depth-.09,0x726d65,'cement')
 box(q,0,(1.526+h)*.5,-depth*.5,half*2,h-1.526,depth,cloud,'side')
 for(let z of [.001,-depth]){
  for(let j=0;j<7;j++){
   const lo=j/7,hi=(j+1)/7
   const pt=(u,t)=>[half*u*(1-t),h-.022+(peak-h+.027)*t,z]
   for(let k=-7;k<7;k++){
    const a=[pt(k/7,lo),pt((k+1)/7,lo),pt((k+1)/7,hi)]
    if(j<6)a.push(pt(k/7,hi))
    face(q,z>0?a:a.reverse(),frost,'side')
   }
  }
 }
 const reach=half+.347,rise=peak-h+.079,span=Math.hypot(reach,rise)
 for(let s of [-1,1]){
  box(q,s*half,5.767,.031,.157,8.555,.117,trim)
  const slope=group(s*reach*.5,peak-rise*.5,-depth*.5,0,q)
  slope.rotation.z=-s*Math.atan2(rise,reach)
  box(slope,0,.036,0,span+.065,.131,depth+.667,shingle,'roof')
  box(slope,0,-.062,0,span+.059,.078,depth+.631,zinc)
  const gable=group(0,0,depth*.5+.314,0,slope)
  box(gable,0,-.031,0,span+.103,.223,.124,trim)
  box(gable,0,.061,.072,span+.071,.065,.063,zinc)
  box(gable,0,-.126,-.049,span+.049,.051,.223,0xcacfce)
  box(q,s*(reach+.03),h-.134,-depth*.5,.139,.191,depth+.712,trim)
  box(q,s*(reach+.051),h-.056,-depth*.5,.152,.056,depth+.738,zinc)
 }
 box(q,0,peak+.09,-depth*.5,.148,.068,depth+.759,0x828989)
 const attic=group(.022,11.682,.068,0,q)
 for(let j=0;j<22;j++){
  const at=k=>[.382*Math.cos(k*pi/22),.365*Math.sin(k*pi/22),.014]
  face(attic,[[0,0,.012],at(j),at(j+1)],louvre)
  beam(attic,at(j),at(j+1),.034,trim)
 }
 for(let k=1;k<9;k++){
  const y=k*.042
  box(attic,0,y,.039,2*Math.sqrt(.374**2-y*y),.031,.046,0xd6dadb)
 }
 box(attic,0,.004,.047,.864,.069,.104,trim)
 function light(x,y,w,t,low=false){
  const p=group(x,y,.021,0,q)
  box(p,0,t*.5,0,w+.042,t+.044,.073,zinc)
  box(p,0,t*.5,.059,w,t,.067,trim)
  box(p,0,t*.5,.097,w-.096,t-.107,.041,0x34424b,'glass')
  for(let j of [-1,1])box(p,j*w*.456,t*.5,.116,.039,t-.061,.048,trim)
  box(p,0,t*.5,.13,w-.058,.042,.056,trim)
  box(p,0,0,.139,w+.091,.051,.16,trim)
  if(!low){
   box(p,0,t*.749,.121,w-.119,t*.398,.018,0xb2b1a8)
   for(let j=0;j<12;j++)box(p,0,t*.952-.047*j,.137,w-.124,.009,.011,0xa4a9a4)
  }
  if(low)for(let s of [-1,1]){
   box(p,w*.146*s,t*.753,.143,.018,t*.426,.022,zinc)
   box(p,0,t*.747,.142,w-.095,.017,.023,zinc)
  }
 }
 light(-1.539,8.492,1.016,1.386)
 light(1.561,8.483,.997,1.389)
 light(-.029,5.689,.939,1.348)
 light(-.052,2.837,.977,1.348,true)
 // Narrow timber return partly visible behind the brick flue.
 const deck=group(-2.251,5.595,.577,0,q)
 box(deck,0,.017,.009,1.589,.138,1.268,0x8e7655,'wood')
 box(deck,0,1.074,.587,1.682,.102,.093,0x9c815f,'wood')
 for(let s of [-1,1]){
  box(deck,.743*s,-1.53,.577,.118,5.237,.134,0x8b765a,'wood')
  box(deck,.743*s,1.092,.154,.152,.107,.961,0x967a59,'wood')
  box(deck,.743*s,1.177,.578,.157,.059,.161,0x434743)
 }
 for(let j=0;j<9;j++)box(deck,-.612+j*.153,.548,.611,.071,1.031,.054,0xb29a74,'wood')
 const lantern=group(-1.897,6.838,.131,0,q)
 box(lantern,0,0,0,.127,.184,.117,slate)
 post(lantern,0,.053,.102,.069,.183,0xc6b383,'lamp')
 post(lantern,0,.169,.102,.103,.045,slate)
 // The dark slope beyond the narrow metal flue meets the high wall.
 const wing=group(-7.856,0,-2.374,0,q)
 box(wing,0,3.787,-3.986,6.063,7.502,7.992,frost,'side')
 // A short hip to the left and a wide shingled face to the street.
 const a=[-3.401,7.503,.373],b=[3.218,7.503,.373]
 const c=[3.218,10.852,-3.892],d=[-1.789,10.852,-3.892]
 face(wing,[a,b,c,d],shingle,'roof')
 face(wing,[d,c,[3.217,7.503,-8.37],[-3.401,7.503,-8.37]],shingle,'roof')
 face(wing,[a,d,[-3.401,7.503,-8.37]],shingle,'roof')
 box(wing,-.104,7.431,.356,6.652,.162,.137,trim)
 box(wing,-.104,7.512,.439,6.705,.067,.103,zinc)
 beam(wing,a,d,.066,0x55585a)
 beam(wing,c,d,.063,0x45464e)
 const stack=group(2.029,10.841,-2.869,0,wing)
 box(stack,0,.121,0,.424,2.731,.56,0x905941,'redBlock')
 box(stack,0,1.508,0,.496,.07,.62,0x756c66)
 post(stack,0,1.603,0,.119,.169,0x584e45)
 // INCLUDE fitzroyShopLawn
 seed=keep
}
