// Street View source: Grey shingles at 147 and 151 Cumberland (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=ap58T3ERBIIi0y0okj4nFg&heading=222&pitch=3&fov=87.44
// Cross-gabled shingle house opposite Montgomery Hall. Both numbers
// belong on the front, but the steps to 147 turn around the corner.
// The forward slope terminates at the sides of the projecting gable.
// Split the decking and gutter, keeping the full rear slope.
function cumberlandRoof(p,width,depth,h,rise,wall,shingle,left,right){
 const run=depth/2,trim=0xeeeade
 for(let s of [-1,1]){
  const side=group(s*width/2,0,-run,s*pi/2,p)
  face(side,[[-run,h,0],[run,h,0],[0,h+rise,0]],wall,'cedar')
  const angle=Math.atan2(rise,run)
  const len=Math.hypot(run,rise)
  const rafter=group(0,h+rise/2,-run+s*run/2,0,p)
  rafter.rotation.x=s*angle
  for(let x of [-1,1])box(rafter,x*(width/2+.241),.018,0,.083,.193,len+.214,trim)
  for(let [a,b] of s<0?[[-width/2-.232,width/2+.232]]:[[-width/2-.232,left],[right,width/2+.232]]){
   box(rafter,(a+b)/2,.045,0,b-a,.149,len+.176,shingle,'roof')
   box(p,(a+b)/2,h-.048,-run+s*(run+.103),b-a,.146,.157,trim)
  }
  if(s>0){
   const centre=(left+right)/2
   if(right-left<2)face(rafter,[[left,.12,-len/2],[left,.12,len*.188],[right,.12,len*.188],[right,.12,-len/2]],shingle,'roof')
   face(rafter,[[left,.119,-len/2],[left,.119,len/2],[centre,.119,-len/2]],shingle,'roof')
   face(rafter,[[centre,.119,-len/2],[right,.119,len/2],[right,.119,-len/2]],shingle,'roof')
  }
 }
}
function cumberlandLight(p,x,y,w,h,style=0){
 const q=group(x,y,0,0,p),ivory=0xece9df,a=w-.216,b=h-.219
 box(q,0,0,.041,w,h,.097,ivory)
 box(q,0,0,.091,a+.029,b+.033,.031,0x938d7e)
 part(q,plane,0,0,.112,a,b,1,style===1?0x77726e:0x302f2f,'glass')
 if(style===1){
  for(let j=0;j<15;j++)box(q,0,b*(.468-.045*j),.119,a,.015,.007,0x9b9b95)
 }
 if(style===2){
  for(let s of [-1,1])for(let k=0;k<7;k++){
   box(q,s*a*(.483-k*.032),0,.118,a*.032,b,.009,k%2?0x958e7f:0x716c62)
  }
 }
 box(q,0,.012,.138,a,.044,.032,ivory)
 box(q,0,-h/2,.081,w+.039,.052,.167,0xd8d5c7)
}
{
 const p=group(296.042,1.2,190.235,pi/2-.011,euston),d=8.634,w=11.116
 const trim=0xeceade,grey=0x596678,cap=0x595759
 box(p,0,1.433,-d/2,w+.019,5.521,d+.023,0x888996,'block')
 box(p,0,6.018,-d/2,w,3.749,d,grey,'cedar')
 const end=group(w/2,0,-d/2,pi/2,p)
 cumberlandRoof(p,w,d,7.946,3.829,grey,cap,-3.94,3.94)
 // The ridge over the door dies into the cross ridge. The short
 // horizontal eave returns stop at the two inside valleys.
 const rise=3.808,run=4.131
 face(p,[[-run,7.87,.006],[run,7.87,.006],[0,11.833,.006]],grey,'cedar')
 for(let s of [-1,1]){
  const q=group(0,0,0,0,p)
  face(q,[[s*run,7.921,.314],[0,7.921+rise,.314],[0,7.921+rise,-d/2],[s*run,7.921,-.069]],cap,'roof')
  const rake=group(s*run/2,9.824,.306,0,p)
  rake.rotation.z=-s*Math.atan2(rise,run)
  box(rake,0,0,0,5.742,.181,.128,trim)
  for(let j=0;j<51;j++)box(rake,(j-25)*.107,-.107,.01,.057,.059,.078,0xcac6ba)
  for(let [y,l,t] of [[7.818,.209,.326],[7.936,.09,.411],[7.672,.069,.24]])
   box(p,s*4.793,y,.108,2.172,l,t,trim)
  box(p,s*5.494,6.002,.034,.13,3.795,.092,trim)
  post(p,s*5.526,5.958,.137,.048,3.616,trim)
  beam(p,[s*5.526,4.15,.137],[s*5.53,3.932,.678],.048,trim)
  const g=group(s*w/2,0,-d/2,s*pi/2,p)
  box(g,0,4.195,.055,d+.126,.147,.125,trim)
  box(g,s*(d/2-.08),6.077,.066,.132,3.802,.113,trim)
  box(p,3.175*s,12.264,-4.234,.443,1.376,.519,0x864837,'redBlock')
  box(p,3.175*s,12.958,-4.234,.487,.079,.564,0x6c4135,'redBlock')
 }
 box(p,0,4.194,.036,w,.141,.12,trim)
 for(let [x,style] of [[-4.174,2],[-1.962,1],[1.928,0],[4.186,2]])cumberlandLight(p,x,5.943,1.048,1.695,style)
 for(let x of [-1.292,1.227])cumberlandLight(p,x,8.742,1.034,1.483)
 for(let x of [-3.027,3.053]){
  box(p,x,3.991,.041,.721,.347,.083,trim)
  for(let s of [-1,1])part(p,plane,x+s*.15,3.99,.094,.27,.235,1,0x504d4a,'glass')
 }
 for(let [x,y,b,h] of [[-1.926,8.61,.814,1.412],[2.014,8.629,.762,1.357],[-1.907,6.456,.813,.677],[2.363,5.892,.898,1.167]]){
  cumberlandLight(end,x,y,b,h)
 }
 const side=group(-w/2,0,-d/2,-pi/2,p)
 post(side,.54,6.234,.113,.04,4.136,trim)
 box(side,.217,5.687,.194,.981,.072,.582,trim).rotation.x=.391
 box(side,.208,4.553,.052,.824,2.038,.103,trim)
 part(side,plane,.208,5.136,.111,.664,.655,1,0x292933,'glass')
 for(let x of [-1.88,1.628])cumberlandLight(side,x,8.717,.783,1.342,2)
 for(let x of [-2.863,-2.547]){
  box(end,x,4.668,.129,.173,.252,.148,0x8b8d8b)
  post(end,x,4.28,.111,.025,.692,iron)
 }
 for(let [q,x] of [[side,.676],[end,.529]]){
  post(q,x,6.846,.154,.024,5.706,0x4a4742)
  beam(q,[x,9.64,.154],[x-.186,9.708,.154],.023,iron)
 }
}
