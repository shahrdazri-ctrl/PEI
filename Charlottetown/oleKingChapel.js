// Street View source: Ole King • MacLean west pediment (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=acirODW0pvo1hxXiyQEJOA&heading=355&pitch=4&fov=100
// MacLean Funeral Home, Swan Chapel. Screen picks on both pairs of red
// doors put the facade on one line. The two projecting colonnades have
// different eave levels, spans and column spacing. All dimensions are
// estimates. The rear extent follows the return beside the parking lot.
{
 const p=euston,save=seed
 seed=451213
 const wall=0xe2e2df,trim=0xf8f7ef,shadeTrim=0xd3d0c6,iron=0x474442
 const front=181.852,left=45.747,right=65.223,ridge=57.559,len=20.119
 const centre=(left+right)*.5
 box(p,centre,.455,front-len*.5,right-left,.929,len,0xa19a91,'cement')
 box(p,centre,2.852,front-len*.5,right-left,4.151,len,wall,'side')
 box(p,59.394,5.752,front-len*.5,11.658,1.723,len,wall,'side')
 shade(p,centre,front-len*.5,28.156,27.352)
 // The lower gable continues the high roof across the west wing.
 for(let z of [front,front-len]){
  face(p,[[left,4.926,z],[ridge,9.332,z],[ridge,6.612,z],[53.565,6.612,z],[53.565,4.926,z]],wall,'side')
  face(p,[[ridge,6.611,z],[ridge,9.332,z],[right,6.611,z]],wall,'side')
  for(let [x,h] of [[left,4.931],[right,6.638]]){
   box(p,x,h*.5,z,.143,h,.149,trim)
   box(p,x+(x===left?.183:-.176),h*.5,z+.031,.067,h,.173,shadeTrim)
  }
 }
 for(let [a,b,h,k,edge] of [[left,ridge,4.926,9.332,-1],[ridge,right,9.332,6.635,1]]){
  const w=Math.hypot(b-a,k-h)
  const cover=group((a+b)*.5,(h+k)*.5,front-len*.5,0,p)
  cover.rotation.z=Math.atan2(k-h,b-a)
  box(cover,edge*.122,.05,0,w+.327,.208,len+.783,0x7c7d7e,'roof')
  box(cover,edge*.102,.071,len*.5+.39,w+.349,.193,.114,trim)
  box(cover,edge*.1,-.147,len*.5+.296,w+.381,.245,.167,shadeTrim)
  box(cover,edge*.104,-.168,len*.5+.386,w+.369,.175,.081,trim)
  box(cover,edge*.117,-.308,len*.5+.265,w+.215,.058,.105,0xc4c1b8)
  const x=edge===-1?a-.298:b+.308
  box(p,x,(edge===-1?h:k)-.121,front-len*.5,.124,.228,len+.778,trim)
  box(p,x,(edge===-1?h:k)-.24,front-len*.5,.189,.073,len+.846,0xdbd9d1)
 }
 for(let [z,x] of [[163.945,48.611],[166.112,49.778],[167.604,48.86],[169.125,49.592],[171.057,48.656],[172.6,49.392],[174.755,48.867],[176.349,49.247],[178.303,48.473]]){
  const y=4.938+(x-left)*.373
  box(p,x,y+.161,z,.651,.111,.728,0x45484b).rotation.z=.354
  box(p,x,y+.259,z,.58,.071,.691,0x807e78).rotation.z=.354
 }
 const q=group(0,0,front,0,p)
 function fan(q,x,y,w,h,depth){
  // A second inset triangle throws a thin shadow below the sloping trim.
  face(q,[[x-w*.5,y,depth],[x+w*.5,y,depth],[x,y+h,depth]],trim,'side')
  box(q,x,y-.089,depth-.011,w+.044,.214,.328,trim)
  box(q,x,y-.197,depth+.039,w+.049,.061,.169,shadeTrim)
  for(let s of [-1,1]){
   const v=group(x+s*w*.25,y+h*.5,depth,0,q)
   v.rotation.z=-s*Math.atan2(h,w*.5)
   const r=Math.hypot(h,w*.5)
   box(v,0,.029,.125,r+.144,.171,.169,trim)
   box(v,0,.127,.137,r+.112,.047,.184,shadeTrim)
   box(v,-s*.011,-.104,.071,r-.438,.063,.088,0xcccac1)
   box(v,-s*.015,-.174,.103,r-.657,.084,.075,trim)
  }
 }
 function portico(x,w,y,rise,depth,posts){
  const deck=group(x,0,0,0,q)
  // Full soffit from the building to the outside face of the returns.
  box(deck,0,y-.254,depth*.5,w-.245,.144,depth+.106,0xe1e0db)
  box(deck,0,y-.119,depth*.5,w+.043,.218,depth+.115,trim)
  for(let s of [-1,1]){
   const high=group(s*w*.25,y+rise*.5,depth*.5,0,deck)
   high.rotation.z=-s*Math.atan2(rise,w*.5)
   const d=Math.hypot(rise,w*.5)
   box(high,0,.027,0,d+.177,.111,depth+.181,0x696b6d,'roof')
   box(high,0,0,-depth*.5,d+.024,.162,.126,trim)
   box(deck,s*w*.499,y-.175,depth*.5,.139,.191,depth+.021,trim)
  }
  fan(deck,0,y,w,rise,depth)
  box(deck,0,y-.04,depth+.141,w+.128,.066,.145,trim)
  for(let [j,u] of posts.entries()){
   const z=depth-.369,base=.992
   post(q,u,base+(y-base-.469)*.5,z,.154,y-base-.465,trim)
   post(q,u,base+.052,z,.203,.116,shadeTrim)
   post(q,u,base+.132,z,.179,.067,trim)
   box(q,u,base+.022,z,.407,.091,.424,trim)
   for(let [dy,r,h] of [[.544,.17,.094],[.483,.195,.061],[.437,.223,.073]])post(q,u,y-dy,z,r,h,trim)
   box(q,u,y-.332,z,.524,.249,.512,trim)
   box(q,u,y-.201,z,.587,.069,.564,shadeTrim)
   if(j>0){
    const m=(u+posts[j-1])*.5
    post(q,m,y-.354,.739,.147,.056,0xb5b1a6)
    post(q,m,y-.387,.739,.117,.024,0xffe6b6,'lamp')
   }
  }
 }
 portico(49.433,8.038,5.157,1.372,1.752,[45.978,47.963,50.914,52.872])
 portico(60.614,9.641,6.636,1.633,1.867,[56.292,59.221,62.106,64.928])
 // Six-over-six sashes and flat mitred surrounds. The narrower panes
 // upstairs sit between the taller portico's columns.
 function sash(a,x,hi,w=.883,h=1.527,cap=true){
  const y=hi-h*.5
  box(a,x,y,.047,w+.172,h+.176,.113,trim)
  box(a,x,y,.089,w+.036,h+.048,.076,0x73716b)
  box(a,x,y,.138,w,h,.042,0x817e75,'glass')
  for(let t of [-1,1]){
   box(a,x+t*w/6,y,.167,.017,h,.027,0xd1d1c8)
   box(a,x,y+t*h*.25,.168,w,.02,.026,0xd9dbd6)
  }
  box(a,x,y,.18,w+.026,.056,.043,trim)
  box(a,x,hi-h-.035,.124,w+.209,.085,.185,trim)
  if(cap){
   box(a,x,hi+.168,.104,w+.444,.157,.163,trim)
   box(a,x,hi+.268,.106,w+.54,.049,.248,trim)
  }
 }
 for(let a of [46.784,52.011,54.592,57.605,63.601])sash(q,a,3.045)
 for(let a of [54.59,57.657,60.635,63.584])sash(q,a,6.308,.834,1.087,false)
 const red=0x8d2731
 function entry(a,x,high,small=false){
  const u=group(x,0,0,0,a),w=1.764
  box(u,0,high-1.069,.051,w+.324,2.383,.144,trim)
  box(u,0,high-1.056,.147,w+.01,2.132,.09,0x552327)
  for(let s of [-1,1]){
   const panel=group(s*.439,high-2.137,.193,0,u)
   box(panel,0,1.063,0,.863,2.108,.092,red,'wood')
   for(let i of [-1,1]){
    const t=i*.191
    box(panel,t,1.493,.061,.292,1.132,.049,trim)
    box(panel,t,1.491,.096,.221,1.065,.031,0x514541,'glass')
    for(let z of [1.214,1.744]){
     beam(panel,[t-.084,z,.119],[t,z+.181,.119],.009,0xba9861)
     beam(panel,[t+.084,z,.119],[t,z+.181,.119],.009,0xba9861)
     beam(panel,[t-.084,z,.119],[t,z-.181,.119],.009,0xb79a65)
     beam(panel,[t+.084,z,.119],[t,z-.181,.119],.009,0xb79a65)
    }
    box(panel,t,.491,.061,.341,.765,.043,0x79212d,'wood')
    box(panel,t,.486,.083,.28,.706,.032,red,'wood')
   }
   post(panel,-s*.356,.989,.126,.027,.141,0xac875c)
  }
  if(!small){
   box(u,0,high+.231,.12,2.23,.384,.251,trim)
   box(u,0,high+.474,.168,2.333,.09,.264,trim)
   box(u,0,high+.227,.263,.252,.133,.034,0x876b45)
   face(u,[[-1.129,high+.521,.248],[-.351,high+.876,.248],[.354,high+.876,.248],[1.129,high+.521,.248]],trim)
   box(u,0,high+.896,.174,.777,.074,.237,trim)
   for(let k of [-1,1]){
    box(u,k*.733,high+.724,.176,.92,.069,.224,trim).rotation.z=-k*.427
   }
  }
 }
 entry(q,49.504,3.137)
 entry(q,60.631,3.172)
 box(q,61.898,2.393,.172,.343,.171,.164,iron)
 box(q,61.898,2.473,.185,.383,.063,.207,0x393d3f)
 const side=group(left,0,front,-pi*.5,p)
 for(let centre of [-5.884,-9.976,-14.109]){
  for(let u of [-.568,.568])sash(side,centre+u,2.941,.743,1.597,false)
  box(side,centre,3.191,.074,2.404,.193,.167,trim)
  box(side,centre,3.328,.092,2.532,.071,.232,trim)
 }
 entry(side,-17.256,2.995,true)
 box(side,-17.267,3.582,.237,.252,.177,.324,0x393938)
 box(side,-17.267,3.474,.28,.175,.081,.224,0xf8e2a6,'lamp')
 // Applied wall lettering. The background stays transparent on the siding.
 sign(side,-2.587,3.654,.086,4.196,1.865,'rgba(0,0,0,0)',(g,txt)=>{
  const type=(s,y,font,width)=>{
   g.fillStyle='#27262b';g.font=font
   g.textAlign='center';g.textBaseline='middle';g.fillText(s,2.098,y,width)
  }
  type('MacLean',.282,'bold .571px Georgia, serif',3.3)
  type('Funeral Home',.873,'bold .557px Georgia, serif',4.016)
  type('Swan Chapel',1.54,'italic bold .527px Georgia, serif',3.428)
 })
 for(let x of [left,right]){
  post(p,x,2.35,181.99,.055,4.712,trim)
  beam(p,[x,.198,181.993],[x,.087,182.457],.063,trim)
 }
 seed=save
}
