// Street View source: Dairy Queen East (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=pdyMVlJCBNWROK0sOCc8gg&heading=245&pitch=0&fov=100
// The Summer face has a second entrance in blue and a low band of
// red tile. Lettering and dessert posters are drawn locally on canvas.
{
 const pane=0x28343c
 box(south,-4.996,3.089,.517,20.732,5.113,1.127,0xd8bf9e)
 box(south,-4.983,.473,.525,20.736,.781,1.178,0x977b60,'brick')
 const front=group(-1.792,0,1.065,0,south)
 box(front,.047,5.109,.128,12.438,1.087,.217,0x2555a3,'tin')
 box(front,.013,4.513,.604,12.803,.321,1.426,0xe9e0d4)
 box(front,.02,4.428,.421,12.636,.143,.791,0x897a6d)
 panels(front,0,.479,.203,12.478,.519,0xbe4540,41,2,'plain',0xae7863)
 box(front,0,.187,.19,12.57,.098,.151,0xe9ddd0)
 for(let x of [-4.727,2.634]){
  arcade(front,x,.028,2.976,3,[],{base:1.053,high:2.989,head:1.936,trim:pane,tint:0x202a32})
  box(front,x,1.741,.198,1.08,.733,.046,0x25272b,'glass')
 }
 arcade(front,5.23,.021,1.463,1,[0],{base:.739,high:2.989,head:2.196,trim:pane})
 sign(front,5.23,1.956,.259,.827,.934,'#202347',(g,t)=>{
  g.fillStyle='#efdfbc';g.beginPath();g.arc(.426,.533,.236,0,tau);g.fill()
  t('FALL MENU',.421,.134,.116,.726)
  t('DQ',.441,.546,.221,.486,'#b6322f')
 })
 for(let k=0;k<3;k++){
  const x=-12.949+1.53*k
  box(south,x,2.211,1.133,.978,1.553,.114,0x533c2e)
  sign(south,x,2.211,1.198,.901,1.477,['#5598c0','#204a87','#3f739c'][k],(g,t)=>{
   t(['COOKIE','MIX','TREAT'][k],.45,.218,.149,.852)
   g.fillStyle='#e5c480';g.beginPath();g.arc(.451,.783,.284,0,tau);g.fill()
   for(let j=0;j<22;j++){
    let a=j*2.4,u=.055+.168*(j%5)/4
    g.fillStyle=j%2?'#765639':'#f4e6cf';g.beginPath();g.arc(.45+Math.sin(a)*u,.765+Math.cos(a)*u,.022+(j%7)*.006,0,tau);g.fill()
   }
   t('BLIZZARD',.45,1.242,.152,.813,'#eee5d8')
  })
  gooseneck(south,x,3.359,1.09)
 }
 for(let u of [7.888,14.328]){
  post(south,u,.605,1.514,.314,1.04,0x313030)
  post(south,u,1.16,1.523,.35,.134,0x242625)
 }
 // Seven steel loops of the bike rack
 for(let k=0;k<7;k++){
  let x=5.047+k*.234
  for(let z of [1.556,2.086])post(south,x,.632,z,.019,.966,iron)
  beam(south,[x,1.115,1.555],[x,1.114,2.086],.021,iron)
 }
 apronLot(south,-15.764,14.921,.633,3.336,0xdcd6c9,'cement',.142)
 box(south,-.453,.127,3.386,30.813,.112,.129,0xa09a8b,'cement')
 for(let u of [-3.106,-.881,2.686])roofPack(south,u,6.154,-3.241,1.049,.462,1.443)
}
