// Burgundy cruiser standing between two square parking posts. The centre
// of the wheel plane leans towards the prop; each spoked wheel retains a
// circular silhouette in side view.
{
 const base=group(-174.728,.024,15.839,pi-.042,p)
 const ride=group(0,0,0,0,base)
 ride.rotation.x=-.164
 const black=0x1b1b22,crimson=0x8a1623,silver=0xb8bdbe,steel=0x656670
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
   part(ride,mudguard,u,v,k*.051,1,1,2.285,crimson,'paint').rotation.z=s===1?1.404:.717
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
 body(.078,.843,0,.269,.123,.147,crimson).rotation.z=.354
 body(.092,.817,0,.264,.086,.164,crimson).rotation.z=.211
 body(.162,.973,0,.069,.013,.059,silver,'sheet')
 box(ride,.068,.874,.152,.129,.022,.012,0xb6a581).rotation.z=.173
 for(let [x,y,w,h,angle] of [[-.365,.702,.232,.072,.01],[-.579,.742,.164,.054,-.434],[-.775,.806,.207,.056,-.051]])body(x,y,0,w,h,.176,black,'plain').rotation.z=angle
 for(let k of [-1,1]){
  let z=k*.165
  bar([-.577,.669,z],[-.751,.312,z],.023)
  bar([-.562,.649,z],[-.684,.427,z],.045,0x514342)
  bar([-.775,.309,z],[-.165,.241,z],.024,black)
  bar([-.446,.624,z],[-.14,.571,z],.034,crimson)
  body(-.269,.523,z,.109,.134,.044,crimson)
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
 const picnic=group(-173.734,0,25.439,.067,p)
 for(let j=-2;j<=2;j++)box(picnic,0,.832,.167*j,2.493,.082,.154,0x9e8a72,'wood')
 for(let k of [-1,1]){
  box(picnic,0,.451,k*.782,2.353,.081,.35,0x998069,'wood')
  box(picnic,.793*k,.379,0,.142,.097,1.803,0xb8412a,'wood')
  for(let s of [-1,1])beam(picnic,[k*.793,.808,.226*s],[k*.793,.021,.633*s],.074,0xa64430)
 }
 shade(picnic,0,0,4.425,3.654)
}
