// Street View source: Mint residence (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=lU8nTH6m94EJmGo1GQTfwQ&heading=335&pitch=0&fov=100
// The pale green house and deck. Yellow steel mower, black tube rails,
// retracted awning, folded umbrella, screen door and striped furniture.
const mint=home(108.786,14.836,1,.034)
{
 const p=mint,w=6.744,d=14.117,h=3.329,c=0xcee2d0
 walls(p,w,d,h,c,.383)
 box(p,0,.266,.069,w-.12,.418,.073,0x4a4238)
 for(let x of [-3.312,-1.897,-.342,1.439,3.243])box(p,x,.272,.125,.12,.381,.14,0x8b7460)
 longRoof(p,w,d,h,1.807,0xece7e0,0xa2afb2)
 box(p,0,3.357,.035,w-.105,.143,.095,0xe5e4dd,'side')
 chimney(p,-1.34,4.732,-5.225,1.831)
 const back=group(-.119,0,-d+.126,0,p)
 house(back,6.298,4.894,3.041,1.153,0xe0eddb,false,0xbf3329,.529)
 for(let a of [-1,1]){
  const face=group(a*w*.5,0,-d*.5,pi*.5*a,p)
  for(let [x,ww] of [[-4.69,1.157],[-.029,1.022],[4.26,1.009]])
   pane(face,x,2.355,.022,ww,.724,2,0xf7f0e4)
  let e=group(a*3.143,0,-2.326,pi*.5*a,back)
  pane(e,.312,2.149,.058,.959,.921,2)
  drain(p,3.292*a,h+.033)
 }
 let side=group(w*.5,0,-d*.5,pi*.5,p)

 // The rear entrance is at the end of the side elevation, beside the gravel.
 let entry=group(3.168,0,-3.751,pi*.5,back)
 door(entry,-.025,.473,.011,0xf1eee5)
 for(let i=0;i<3;i++)box(entry,0,.363-.143*i,.137+i*.279,1.079,.149,.299,stone,'cement')

 pane(p,-1.944,2.37,.029,1.057,1.537)
 for(let i=0;i<11;i++)box(p,-2.449+i*.099,2.317,.151+.02*Math.sin(i*2.829),.105,1.392-r()*.083,.021,i%2?0x959384:0xbeb99e,'drape')
 door(p,-.338,.93,.041,0xd4d2ca)
 box(p,-.337,2.214,.188,.636,1.038,.03,0x7c8281,'glass')
 box(p,-.331,2.21,.213,.638,.056,.029,white)
 box(p,-.339,2.711,.218,.573,.142,.027,0xaaa69a)
 for(let y of [1.764,1.804,2.091])box(p,-.34,y,.213,.651,.027,.026,0xd8d6ce)
 housePower(p,1.103,5.721,2.389,0x9e9f9d)
 box(p,1.322,2.429,.15,.176,.339,.099,0xb2afa6)
 box(p,1.352,2.493,.213,.111,.083,.034,iron)
 post(p,-1.272,3.481,.213,.057,3.59,0x5d5854).rotation.z=pi*.5
 for(let i=0;i<23;i++){
  let w1=.14+range(-.019,.022),ht=i<4?.584+r()*.084:range(.089,.257)
  let m=box(p,-2.947+i*.15,3.459-ht*.5,.251,w1,ht,.064,i%3===1?0xd8c6ad:0xf4e8ce)
  m.rotation.x=range(-.127,.067);m.rotation.z=range(-.18,.23)
 }
 wire([14.557,5.698,-107.803],[-.218,7.553,-108.14],.401)
 // Separate boards and open railing panels with vertical pickets.
 const deck=group(.031,0,0,0,p),cl=0x242423
 for(let x of [-1.439,1.359])for(let z of [.21,2.914])box(deck,x,.426,z,.148,.838,.148,0x826851)
 for(let i=0;i<22;i++)box(deck,0,.748,.094+.143*i,2.964,.081,.136,i%4?0xaaa090:0x92826c,'wood')
 for(let i=0;i<18;i++)box(deck,-1.398+i*.164,.627,3.16,.16,.236,.081,pick([0xbeb8ac,0x9c9289,0xaea399]),'wood')
 for(let x of [-1.465,1.465])box(deck,x,.562,1.587,.111,.334,3.154,0x998578,'wood')
 function gate(x,z,width,angle){
   let q=group(x,0,z,angle,deck)
   for(let k of [-1,1]){
    box(q,k*width*.5,1.33,0,.049,1.104,.053,cl)
    box(q,k*width*.5,1.896,0,.067,.067,.072,cl)
   }
   for(let y of [.909,1.054,1.665,1.872])box(q,0,y,0,width,.043,.035,cl)
   for(let i=-4;i<=4;i++)box(q,width*.104*i,1.378,0,.015,.931,.023,cl)
 }
 gate(-.741,3.111,1.326,0)
 gate(.728,3.111,1.288,0)
 gate(-1.414,.822,1.542,pi*.5)
 gate(-1.414,2.354,1.541,pi*.5)
 gate(1.395,2.262,1.692,pi*.5)
 for(let i=0;i<4;i++)box(deck,1.568+.247*i,.622-.167*i,.703,.289,.158,1.313,0x8e7d68,'wood')
 // Closed umbrella with cloth folds and dark navy bands
 const umb=group(-1.076,.784,1.621,0,deck)
 post(umb,0,1.349,0,.029,2.698,iron)
 post(umb,0,.062,0,.21,.113,iron)
 for(let i=0;i<14;i++){
   let a=i/14,t=(i+1)/14,shade=[0xe4e4d8,0x61778c,0x2b445a,0xd2d5c9][i%4]
   const vert=(k,h)=>{
    let r=(.19-.166*h+.039*Math.sin(h*pi))*(1+.16*(k%2))
    return [Math.cos(k*pi/8)*r,1.059+h*1.503,Math.sin(k*pi/8)*r]
   }
   for(let j=0;j<16;j++)face(umb,[vert(j,a),vert(j,t),vert(j+1,t),vert(j+1,a)],shade)
 }
 for(let z of [.796,2.536]){
  let seat=group(-.907,.799,z,pi*.48,deck)
  for(let x of [-.259,.259])for(let side of [-1,1])beam(seat,[x,0,side*.273],[x,.478,-side*.233],.017,0x263656)
  for(let j=0;j<6;j++)box(seat,-.229+j*.092,.51,.039,.089,.053,.49,j%2?0x468891:0x1a4481)
  box(seat,0,.773,-.231,.561,.565,.06,0x2d487a).rotation.x=-.19
  box(seat,0,.753,-.176,.257,.18,.075,0xe0892e)
 }
 const mower=group(11.978,.043,-106.917,.168)
 box(mower,0,.164,0,.464,.164,.604,0x303232)
 box(mower,0,.315,0,.359,.185,.341,0xe19429)
 for(let a of [-1,1]){
  for(let b of [-1,1]){
   post(mower,a*.259,.145,b*.221,.139,.081,0x171619).rotation.z=pi*.5
   post(mower,a*.314,.144,b*.221,.071,.031,0xeaaa29).rotation.z=pi*.5
  }
  beam(mower,[a*.21,.21,.143],[a*.205,1.016,.968],.021,0x2c2a26)
 }
 beam(mower,[-.205,1.016,.968],[.205,1.016,.968],.021,0x292825)
 // dark gravel, adjoining asphalt and the steel-clad outbuilding
 forecourt(root,21.346,-101.597,29.795,4.997,0xcfc0ae,.037)
 patch(root,27.485,-102.826,20.21,8.416,0xded1bb,'lot',.042)
 let workshop=home(105.963,37.785,1,-.019)
 box(workshop,0,2.13,-5.737,8.57,4.24,11.474,0x719b91,'tin')
 gable(workshop,8.57,11.473,4.213,2.043,0x739990,0x9faca7)
 studioDoor(workshop,.217,.216,.041,3.632,3.457,0xf1ede1)
 box(workshop,.217,1.981,.309,.922,.311,.078,0x343837,'glass')
 pane(workshop,-2.817,2.391,.051,1.075,.639,2)
}
