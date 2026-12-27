// A trail bike built in the wheel plane, front wheel to the right.
const cycleTyre=new T.TorusGeometry(.339,.032,6,30)
const cycleRim=new T.TorusGeometry(.301,.011,5,26)
const brakeRing=new T.TorusGeometry(.089,.012,4,17)
function trailBike(p,x,z,yaw,tone=0x27292a,y=.029,lean=0){
 const b=group(x,y,z,yaw,p),steel=0x999088,rubber=0x242423
 const a=group(0,0,0,0,b)
 a.rotation.x=lean
 const spoke=0x696359
 for(let s of [1,-1]){
  let X=s*.567
  part(a,cycleTyre,X,.368,0,1,1,1,rubber)
  part(a,cycleRim,X,.368,0,1,1,1,0x494645)
  part(a,brakeRing,X,.368,-.032,1,1,1,0x95938a)
  beam(a,[X,.368,-.069],[X,.368,.069],.034,0x373432)
  for(let i=0;i<16;i++){
   const t=pi*i/8
   beam(a,[X+.301*Math.sin(t),.368+.301*Math.cos(t),0],[X+.024*Math.cos(t),.368-.024*Math.sin(t),i%2?.047:-.047],.003,spoke)
  }
 }
 for(let s of [-1,1]){
  beam(a,[-.567,.368,.056*s],[-.115,.298,.032*s],.013,tone)
  beam(a,[-.566,.368,.056*s],[-.241,.723,.021*s],.011,tone)
  beam(a,[.566,.367,.053*s],[.467,.653,.058*s],.023,iron)
  beam(a,[.469,.654,.058*s],[.424,.797,.054*s],.017,steel)
  beam(a,[.411,.763,0],[.424,.797,.054*s],.024,iron)
  beam(a,[.395,1.034,0],[.349,1.092,.236*s],.014,0x393834)
  beam(a,[.349,1.092,.236*s],[.348,1.084,.356*s],.023,rubber)
  beam(a,[-.119,.289,.083*s],[-.088+.088*s,.289+.122*s,.088*s],.014,iron)
  box(a,-.088+.088*s,.289+.122*s,.132*s,.086,.019,.101,0x171a1c)
 }
 beam(a,[-.116,.31,0],[.423,.758,0],.033,tone)
 beam(a,[.429,.737,0],[.361,.941,0],.036,tone)
 beam(a,[.42,.869,0],[-.244,.693,0],.026,tone)
 beam(a,[-.113,.295,0],[-.288,.839,0],.023,tone)
 beam(a,[-.276,.829,0],[-.327,.984,0],.017,steel)
 box(a,-.305,.991,0,.286,.052,.124,rubber)
 beam(a,[.37,.93,0],[.347,1.034,0],.019,rubber)
 beam(a,[.347,1.034,0],[.404,1.034,0],.019,rubber)
 part(a,brakeRing,-.118,.302,.066,.872,.872,1,0x393634)
 for(let s of [-1,1])beam(a,[-.571,.366+s*.039,.063],[-.117,.302+s*.075,.066],.006,steel)
 let line=[[.351,1.096,.179],[.515,.959,.078],[.529,.846,.064],[.373,.77,.04],[.129,.606,.034]]
 for(let j=1;j<line.length;j++)beam(a,line[j-1],line[j],.005,rubber)
 return b
}
function twinCharging(p,x,y,z){
 const hub=group(x,y,z,0,p)
 box(hub,0,0,0,.298,.558,.144,0x333d40)
 box(hub,0,.035,.085,.241,.335,.061,0x1c2026)
 box(hub,0,.109,.129,.148,.045,.038,0x6cba84,'lamp')
 post(hub,0,-.033,.121,.036,.056,white).rotation.x=pi/2
 for(let s of [-1,1]){
  let b=group(s*.443,-.302,.128,s*.13,hub)
  for(let k=0;k<3;k++)part(b,cycleRim,0,0,.022*k,.692+k*.081,.784+k*.044,1,0x2c2a27)
  beam(b,[-s*.367,.118,0],[-s*.261,-.203,0],.014,iron)
  beam(b,[-s*.261,-.203,0],[-s*.123,.163,.068],.014,iron)
  beam(b,[0,.21,-.161],[0,.21,.091],.037,iron)
  beam(b,[0,.21,.091],[s*.024,.327,.036],.035,0x282724)
 }
}

// Spoked cruiser. The wheel plane leans toward the prop stand.
function cruiser(p,x,z,angle,tank){
 const base=group(x,.024,z,angle,p)
 const ride=group(0,0,0,0,base)
 ride.rotation.x=-.164
 const black=0x1b1b22,silver=0xb8bdbe,steel=0x656670
 const ball=new T.SphereGeometry(1,16,9),rubber=new T.TorusGeometry(.247,.063,8,32),rim=new T.TorusGeometry(.194,.014,5,26)
 const body=(x,y,z,w,h,d,c,m='paint')=>part(ride,ball,x,y,z,w,h,d,c,m)
 const bar=(a,b,r,c=silver)=>beam(ride,a,b,r,c)
 const axle=(x,y,z,r,d,c)=>{post(ride,x,y,z,r,d,c,'sheet').rotation.x=pi*.5}
 for(let s of [1,-1]){
  let u=.784*s,v=.314
  part(ride,rubber,u,v,0,1,1,s<0?1.713:1.175,black)
  axle(u,v,0,.067,.208,steel)
  for(let k of [-1,1]){
   let d=k*.059
   part(ride,rim,u,v,d,1,1,1,0xbbbcb8,'sheet')
   for(let j=0;j<13;j++){
    let a=j*tau/13+k*.076
    bar([u+.194*Math.cos(a),v+.194*Math.sin(a),d],[u+.057*Math.cos(a+.917),v+.057*Math.sin(a+.917),d*1.392],.004,0x8d8c88)
   }
   part(ride,brakeRing,u,v,d*1.129,1.266,1.266,1.13,silver,'sheet')
  }
  const mudguard=new T.TorusGeometry(.341,.029,6,19,s===1?1.613:1.817)
  for(let k of [-1,0,1]){
   part(ride,mudguard,u,v,k*.051,1,1,2.285,tank,'paint').rotation.z=s===1?1.404:.717
  }
 }
 // Front forks, tank, headlamp, handlebars and mirrors.
 for(let k of [-1,1]){
  let z=k*.111
  bar([.784,.314,z],[.378,1.002,z],.028)
  bar([.784,.314,z],[.584,.667,z],.043)
  bar([.511,.67,z],[.452,.818,z],.022,0xf3a12c)
  bar([.379,1.002,z],[.218,1.189,.25*k],.014)
  bar([.218,1.189,.25*k],[.084,1.116,k*.348],.017)
  bar([.131,1.138,.317*k],[.006,1.075,.394*k],.027,black)
  bar([.157,1.132,k*.32],[.203,1.282,k*.413],.009)
  body(.214,1.302,k*.429,.063,.04,.023,steel,'sheet')
 }
 body(.532,.901,0,.113,.094,.123,silver,'sheet')
 post(ride,.627,.932,0,.078,.037,0xe3ddc7,'lamp').rotation.z=1.326
 bar([.358,1.012,-.142],[.358,1.012,.142],.023)
 body(.078,.843,0,.269,.123,.147,tank).rotation.z=.354
 body(.092,.817,0,.264,.086,.164,tank).rotation.z=.211
 body(.162,.973,0,.069,.013,.059,silver,'sheet')
 box(ride,.068,.874,.152,.129,.022,.012,0xb6a581).rotation.z=.173
 for(let [x,y,w,h,angle] of [[-.365,.702,.232,.072,.01],[-.579,.742,.164,.054,-.434],[-.775,.806,.207,.056,-.051]])body(x,y,0,w,h,.176,black,'plain').rotation.z=angle
 for(let k of [-1,1]){
  let z=k*.165
  bar([-.577,.669,z],[-.751,.312,z],.023)
  bar([-.562,.649,z],[-.684,.427,z],.045,0x514342)
  bar([-.775,.309,z],[-.165,.241,z],.024,black)
  bar([-.446,.624,z],[-.14,.571,z],.034,tank)
  body(-.269,.523,z,.109,.134,.044,tank)
  box(ride,-.754,.533,.204*k,.319,.247,.144,black)
  body(-.756,.663,.202*k,.171,.047,.088,0x25252b)
  for(let j of [-1,1])box(ride,-.752+j*.102,.591,.277*k,.024,.047,.012,steel)
  bar([-.924,.259,.191*k],[-.303,.238,.204*k],.046)
  bar([-.313,.238,.204*k],[.013,.206,.201*k],.034)
  bar([.019,.207,.204*k],[.256,.435,.189*k],.03)
  bar([.256,.435,.189*k],[.277,.572,.195*k],.026)
  bar([.277,.572,.195*k],[.158,.648,.179*k],.027)
 }
 box(ride,.044,.458,0,.375,.336,.294,0x292a2e)
 for(let j=0;j<7;j++)box(ride,.079,.472+j*.031,0,.276,.016,.324,j===6?steel:0x46474a)
 box(ride,.085,.681,0,.251,.064,.324,silver)
 body(.012,.341,0,.199,.112,.201,silver,'sheet')
 axle(-.973,.696,0,.042,.144,0xbd281b)
 box(ride,-1.132,.489,0,.025,.165,.155,0x87827b).rotation.z=-.157
 bar([-.069,.224,-.013],[-.192,0,-.313],.018,steel)
 shade(base,0,0,3.069,1.093)
 for(let k of [-1,1])shade(base,k*.797,.041,.518,.434)
 recordParcel(base,0,0,2.156,.653,false,1)
}
