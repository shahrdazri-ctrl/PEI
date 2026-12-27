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
