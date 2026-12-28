// Street View source: Centre for Applied Science and Technology (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=nwc5XyyJmT5kEkUA4uhIMA&heading=132&pitch=15&fov=100
// 300 Kent. The table uses a datum another 1.20 m below the Montgomery
// measurements so even the lowest door stays above the foundation blend.
// Street-facing local +X runs west. The hidden back return is inferred.
{
 const p=group(366.3,1.2,265.82,pi-.025,euston)
 const brick=0xac796b,cap=0xe0d1b9,soffit=0xc5b598,trim=0xaca893
 box(p,0,7.006,-9.034,59.74,15.932,18.068,brick,'redBlock')
 box(p,0,7.011,.232,20.65,15.934,.693,0xaf776c,'redBlock')
 // Block jambs and flush stone base with a separate profiled water table.
 function base(q,x,z,w){
  const n=Math.ceil(w/1.12)
  box(q,x,.337,z,w,3.041,.195,0xc8bfb1,'cement')
  for(let j=0;j<6;j++)for(let i=0;i<n+(j&1);i++){
   const a=Math.max(0,i-(j&1)*.5),b=Math.min(n,i+1-(j&1)*.5)
   box(q,x+((a+b)/2/n-.5)*w,j*.424-.545,z+.117,(b-a)*w/n-.012,.414,.093,
    [0xded9d0,0xd8d1c6,0xe3dbcd,0xd5d0cb][(i+j*3)%4],'cement')
  }
  box(q,x,1.86,z+.068,w+.065,.189,.325,cap)
  box(q,x,1.95,z+.113,w+.069,.077,.272,0xf2e7cf)
 }
 function sash(q,x,y,z,w=1.204,h=2.234){
  const a=group(x,y,z,0,q)
  box(a,0,0,.033,w+.043,h+.084,.103,0x282d35)
  part(a,plane,0,0,.092,w-.054,h-.018,1,y>6?0x233552:0x393e41,'glass')
  for(let s of [-1,1]){
   box(a,s*(w-.042)/2,0,.11,.049,h,.076,trim)
   box(a,s*w*.166,h*.248,.121,.021,h*.501,.036,cap)
  }
  for(let t of [-.49,0,.243,.49])box(a,0,h*t,.124,w,t===0?.057:.028,.043,cap)
  box(a,0,h/2+.098,.081,w+.101,.196,.205,cap,'cement')
  box(a,0,-h/2-.273,.063,w+.084,.549,.197,soffit,'cement')
  box(a,0,-h/2-.264,.168,w-.151,.359,.033,cap)
  box(a,0,-h/2-.025,.172,w+.115,.071,.153,trim)
 }
 function cornice(q,x,z,w,y){
  for(let [dy,h,d,c] of [[-.327,.219,.359,soffit],[-.151,.156,.523,cap],[-.027,.079,.672,0xefe4d0],[.034,.047,.764,trim]])
   box(q,x,y+dy,z+d*.27,w+d*.81,h,d,c,'cement')
 }
 for(let s of [-1,1]){
  base(p,s*20.098,0,19.545)
  base(p,s*7.63,.593,5.38)
  for(let x of [7.23,12.18,14.986,17.787,22.293,25.103,27.874]){
   for(let y of [3.681,7.806,12.564])sash(p,x*s,y,x<10?.592:.006,1.197,y<10?2.257:2.079)
  }
  for(let x of [15.362,25.449]){
   box(p,x*s,5.621,.047,8.864,.157,.083,0x995445,'redBlock')
   box(p,x*s,5.456,.154,.172,.307,.141,trim)
  }
  for(let y of [10.243,15.026])cornice(p,s*20.08,0,19.719,y)
  cornice(p,s*8.094,.597,4.613,15.039)
 }
 function peak(q,z,width,eaves,top){
  const w=width/2,rise=top-eaves
  face(q,[[-w,eaves-.28,z],[w,eaves-.28,z],[0,top,z]],brick,'redBlock')
  for(let s of [-1,1]){
   const r=group(s*w*.5,(eaves+top)*.5,z,0,q)
   r.rotation.z=-s*Math.atan2(rise,w)
   box(r,0,-.231,0,Math.hypot(w,rise)+.213,.451,.441,cap,'cement')
   box(r,0,.027,.011,Math.hypot(w,rise)+.252,.145,.618,soffit)
   box(r,0,-.136,-1.592,Math.hypot(w,rise)+.193,.189,3.22,0xa49a8c,'tin')
  }
 }
 peak(p,.749,11.761,14.989,18.47)
 // Tall louvred roof vents occur in two pairs. Horizontal fins sit in
 // front of the dark recess, below the standing-seam caps.
 for(let s of [-1,1])for(let x of [17.2,26.42]){
  const q=group(s*x,14.87,-1.787,0,p)
  box(q,0,.995,0,3.646,2.09,2.811,soffit,'sheet')
  box(q,0,1.296,1.418,3.19,1.219,.055,0x222932)
  for(let j=0;j<10;j++)box(q,0,.788+j*.118,1.464,3.14,.039,.138,0x969488).rotation.x=.39
  box(q,0,1.321,1.501,.042,1.191,.06,cap)
  box(q,0,2.104,0,4.071,.169,3.264,trim,'tin')
 }
 box(p,0,16.069,-8.18,6.09,2.54,5.757,cap,'sheet')
 for(let i=-2;i<=2;i++)box(p,i*.961,16.148,-5.286,.539,1.475,.106,0x5a6470,'glass')
 box(p,0,17.436,-8.18,6.56,.19,6.137,trim,'tin')
 post(p,0,18.106,-8.18,.037,1.29,iron)
 // West end facing the pedestrian mall. Two vertical ribbed screens,
 // spaced off the wall, flank the circular inset and side entrance.
 const west=group(29.9,0,-9.02,pi/2,p)
 box(west,0,7.431,.212,5.357,15.063,.446,brick,'redBlock')
 for(let s of [-1,1]){
  box(west,s*5.53,8.571,.154,5.62,10.884,.282,0x554d49,'sheet')
  for(let j=0;j<34;j++)box(west,s*(2.816+j*.165),8.571,.339,.048,10.867,.122,0x736961,'sheet')
  cornice(west,s*6.051,0,6.001,15.026)
 }
 peak(west,.497,5.928,14.995,18.703)
 for(let y of [7.978,12.294])sash(west,0,y,.463,1.823,2.22)
 cornice(west,0,.474,5.404,10.181)
 for(let j=0;j<32;j++){
  const at=i=>[.883*Math.cos(i*pi/16),15.511+.883*Math.sin(i*pi/16),.556]
  beam(west,at(j),at(j+1),.074,cap)
 }
 box(west,0,3.408,.487,1.939,2.856,.143,0xfffaea,'cement')
 box(west,0,4.865,.481,2.113,.199,.296,cap,'cement')
 box(west,0,1.987,.558,1.929,.057,.263,0x9a9286)
 for(let x of [-.426,.426]){
  for(let [y,h] of [[2.62,1.055],[3.718,.932],[4.513,.439]])
   box(west,x,y,.588,.726,h,.042,0x37404a,'glass')
  for(let s of [-1,1])box(west,x+s*.386,3.143,.622,.061,2.217,.039,0xeae6da)
  box(west,x,3.183,.622,.811,.207,.047,0xf0ede3)
  for(let y of [2.924,3.268])box(west,x*.24,y,.656,.04,.039,.128,iron)
  box(west,x*.24,3.096,.711,.029,.373,.034,0x837967)
 }
 box(west,0,5.311,.563,.33,.146,.124,white,'lamp')
}
