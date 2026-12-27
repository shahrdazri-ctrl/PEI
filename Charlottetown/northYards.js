// Street View source: Dark shingled house (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=2ZjCMGicLt4i3l_Yfx7VZQ&heading=335&pitch=0&fov=100
// The rear driveway and four detached houses between Queen and the blue residence.
// Roof hardware is separate from the boards and eaves, so seams cast a real shadow.
function longRoof(p,w,d,h,rise,col,top,pts=null,rib=.418){
 const outline=pts||[[-w*.5,0],[0,rise],[w*.5,0]]
 for(let z of [0,-d])face(p,(z?outline:[...outline].reverse()).map(([x,y])=>[x,h+y,z]),col,'side')
 for(let i=1;i<outline.length;i++){
  const [a,b]=outline[i-1],[x,y]=outline[i],l=Math.hypot(x-a,y-b)
  let sheet=group((a+x)*.5,h+(b+y)*.5,-d/2,0,p)
  sheet.rotation.z=Math.atan2(y-b,x-a)
  box(sheet,0,.044,0,l+.12,.104,d+.471,top,'sheet')
  for(let k=0;k<=Math.ceil(d/rib);k++)box(sheet,0,.103,-d*.5+k*rib-.116,l+.11,.035,.025,top,'sheet')
  for(let k of [-1,1]){
   box(sheet,0,.017,k*(d*.5+.218),l+.144,.176,.096,white)
   box(sheet,0,-.056,k*(d*.5+.095),l+.061,.066,.193,white)
   box(sheet,0,.098,k*(d*.5+.267),l+.158,.017,.037,top)
  }
  if(i!==1)box(p,a,h+b+.077,-d*.5,.216,.069,d+.472,top)
 }
 for(let a of [-1,1]){
  box(p,a*(w*.5+.068),h,-d*.5,.147,.165,d+.477,white)
  box(p,a*(w*.5+.12),h+.061,-d*.5,.094,.061,d+.517,0xf0f1e8)
 }
}
function housePower(p,x,h,y,service=0x9a9993){
 post(p,x,h*.5,.123,.031,h,service)
 box(p,x,y,.122,.314,.452,.181,service)
 post(p,x,y+.039,.242,.119,.153,0x929388).rotation.x=pi*.5
 post(p,x,y+.039,.321,.092,.019,0xbdb7a9,'glass').rotation.x=pi*.5
 box(p,x,h,.13,.112,.137,.172,0x363736)
 for(let yy of [y+.316,h-.474,y-.57])box(p,x,yy,.111,.109,.051,.103,0x686964)
}
function studioDoor(p,x,y,z,w,h,c){
 box(p,x,y+h*.5,z,w+.272,h+.157,.172,white)
 box(p,x,y+h*.5,z+.099,w+.048,h+.018,.121,0x423f3c)
 const n=Math.ceil(h/.414)
 for(let i=0;i<n;i++){
  let dh=h/n
  box(p,x,y+(i+.5)*dh,z+.174,w,dh-.014,.065,c)
  for(let j=-1;j<=1;j++){
   const q=x+j*w/3.1
   box(p,q,y+(i+.5)*dh,z+.209,w*.297,dh*.756,.033,0xd9d7cc)
   box(p,q,y+(i+.5)*dh,z+.231,w*.27,dh*.669,.032,c)
  }
 }
}
function lampBox(p,x,y){
 box(p,x,y+.099,.091,.139,.167,.155,iron)
 post(p,x,y,.192,.082,.154,0xffde92,'lamp')
 box(p,x,y+.108,.199,.199,.067,.201,0x493f35)
 luminaire(p,x,y-.118,.324)
}
function forecourt(p,x,z,w,d,c=0xd2cbc6,level=.039){
 patch(p,x,z,w,d,c,'lane',level)
 for(let i=0;i<2;i++){
  const end=x+(i-.5)*w
  for(let j=0;j<d;j+=.301){
   const ww=.07+.218*r()
   patch(p,end-.061+r()*.122,z-d*.5+j,.061+r()*.183,.261+ww,c,'lane',level-.001)
  }
 }
}
{
 const p=home(46.05,17.747,1,.012),w=6.612,d=12.18,h=3.27
 house(p,w,d,h,1.095,0x474649,false,0x5f5b55,.16)
 pane(p,.876,1.97,.023,1.776,1.335,2)
 box(p,.876,1.97,.118,.041,1.335,.031,white)
 drain(p,3.023,3.325)
 drain(p,-3.241,3.267)
 for(let x of [-2.496,2.396])beam(p,[x,3.538,.041],[x*.986,3.285,.273],.039,white)
 box(p,0,3.778,.041,.373,.368,.132,0xb3afa0)
 for(let y=3.648;y<3.93;y+=.055)box(p,0,y,.118,.331,.025,.034,0x696758)
 for(let x of [-1.522,-.28,2.033]){
  box(p,x,1.175-x*.122,.029,.119,.167,.174,white)
  box(p,x,1.175-x*.122,.132,.068,.076,.046,0x8a816d)
 }
 post(p,2.554,1.859,.151,.038,2.881,white)
 beam(p,[2.554,1.612,.142],[2.031,1.611,.082],.043,white)
 const side=group(-w*.5,0,-6.103,-pi/2,p)
 pane(side,.786,2.019,.032,1.576,1.204,2)
 door(side,-2.044,.263,.038,white)
 // low steel pipe bumper, two short posts and a catch basin
 beam(root,[10.711,.606,-42.038],[16.528,.633,-42.003],.061,0xc6bdb2)
 for(let x of [11.842,15.417])post(root,x,.325,-42.031,.041,.611,0x97968b)
 post(root,5.794,.042,-40.478,.331,.045,0x434543)
 for(let k=-4;k<=4;k++)box(root,5.794+k*.065,.071,-40.478,.024,.024,2*Math.sqrt(.318**2-(k*.065)**2),0x1a2022)
 forecourt(root,11.342,-45.473,13.676,11.423,0xafa8a6,.04)
 face(root,[[3.341,.042,-39.313],[5.5,.042,-51.212],[6.814,.042,-51.204],[6.052,.042,-39.22]],0xb4aba7,'lane')
 for(let j=0;j<18;j++)box(root,15.914+j*.816,.614,-40.954,.053,1.201,.061,0x6f665c)
 fence(root,16.167,-40.92,30.286,-40.929,1.093,0x827263)
 const lean=home(51.671,31.662)
 house(lean,3.458,3.083,2.443,.416,0xece7d9,true,0x6b5649)
 box(lean,0,1.136,.038,1.817,2.173,.051,0xa9936a,'wood')
}
{
 const p=home(56.657,13.668,1,.005),d=14.274,w=5.751,c=0xdbe2e6
 walls(p,w,d,3.589,c,.573)
 const shape=[[-2.876,0],[-2.398,.322],[-1.505,2.046],[0,2.575],[1.601,2.055],[2.463,.286],[2.876,0]]
 longRoof(p,w,d,3.581,2.575,c,0x747780,shape)
 pane(p,-.914,2.416,.034,1.308,1.113,2)
 for(let x of [-1.434,-.395])box(p,x,2.425,.156,.179,1.021,.013,0x633136)
 pane(p,.025,4.763,.015,.816,1.013)
 for(let k=0;k<10;k++)box(p,.018,4.736+.056*k,.159,.776,.054,.013,0xaaa496)
 door(p,1.949,1.078,.013,0xecebe4)
 box(p,1.949,2.315,.176,.637,1.391,.044,0x565b5c,'glass')
 box(p,1.949,2.315,.211,.031,1.397,.028,white)
 box(p,1.949,2.198,.212,.64,.031,.034,white)
 lampBox(p,1.975,3.369)
 box(p,1.243,1.9,.147,.438,.23,.219,0x313438)
 label(p,1.309,2.536,.069,.129,.225,'4','#cdd7db','#171714')
 housePower(p,.741,5.486,1.968)
 box(p,1.97,.526,.732,1.425,.939,1.433,0xbcb9ac,'cement')
 for(let i=0;i<3;i++)box(p,1.97,.912-i*.258,1.602+i*.31,1.476,.206,.352,0xd8d6ce,'cement')
 for(let x of [1.297,2.633]){
  for(let z of [.132,1.241])post(p,x,1.451,z,.027,1.017,0x898c8d)
  for(let h of [1.172,1.949])beam(p,[x,h,.137],[x,h,1.22],.026,0x85898b)
  for(let z=.22;z<1.237;z+=.169)post(p,x,1.518,z,.016,.739,0x909596)
 }
 for(let i=0;i<27;i++)patch(root,7.323+i*.151,-(53.262+1.423*i/26),.174,.393+r()*.175,0xa4976b,'grass',.019)
 fence(root,6.826,-52.239,28.554,-52.531,.882,0x8a826d)
 for(let i=0;i<=8;i++)box(root,6.826+2.714*i,.541,-(52.239+.036*i),.111,1.069,.111,0x8f856d)
 chimney(p,.871,5.694,-6.307,1.932)
 let side=group(-w*.5,0,-d*.5,-pi*.5,p)
 for(let x of [-3.052,3.373])pane(side,x,2.597,.032,.886,.92,1)
 for(let x of [-d*.5+.083,d*.5-.057])drain(side,x,3.633)
 const rear=group(-7.038,0,.382,0,side)
 box(rear,0,2.286,.084,2.177,2.491,.995,c,'side')
 box(rear,0,3.678,.091,2.668,.122,1.34,0x908779,'roof')
 door(rear,-.184,.793,.616)
 deck(rear,-.19,1.74,.777,1.876,0xeae5d7,true,4)
}
{
 let p=home(65.382,31.674,1,-.023)
 house(p,7.913,6.196,3.351,.979,0xe6e3db,true,0xc4c4bc)
 studioDoor(p,1.895,.112,.068,3.254,2.759,0xe6e5de)
 box(p,-1.972,1.465,.078,3.306,2.891,.142,0x221c18)
 box(p,-1.972,2.799,.169,3.314,.194,.053,0x7d6d60)
 forecourt(root,19.842,-64.031,24.372,4.28,0xcfbca2,.038)
 patch(root,19.585,-64.031,23.744,4.157,0xffe4bc,'lot',.042)
 // Cracks branch away from two worn wheel tracks.
 for(let i=0;i<18;i++){
  let x=range(7.747,24.961),z=range(-65.916,-62.084),rad=range(-1.922,1.885)
  for(let j=0;j<8;j++){
   let nextX=x+Math.cos(rad)*.218,nextZ=z+Math.sin(rad)*.218
   if(nextZ<-65.94||nextZ>-62.07)break
   let w=range(.008,.023)
   face(root,[[x+w,.045,z],[x-w,.045,z],[nextX-w,.045,nextZ],[nextX+w,.045,nextZ]],0x6b6251)
   x=nextX;z=nextZ;rad+=range(-.841,.862)
  }
 }
}

// White cottage with an enclosed strip of glazing on the front and return steps.
{
 const p=home(73.703,16.027,1,.008),w=7.648,d=14.472,h=3.37,c=0xf5f4ed
 walls(p,w,d,h,c,.602)
 longRoof(p,w,d,h,3.137,c,0x56585f)
 chimney(p,-1.63,5.614,-6.841,2.633)
 box(p,.126,4.773,.017,.766,.847,.054,white)
 box(p,.126,4.773,.059,.604,.69,.04,0x252629)
 box(p,.126,4.772,.094,.629,.041,.031,white)
 box(p,.126,5.192,.103,.82,.13,.129,white)
 const enclosed=group(1.19,0,2.018,0,p)
 walls(enclosed,5.944,2.063,3.289,c,.721)
 for(let i=0;i<31;i++)box(enclosed,-2.972+.195*i,.361,.078,.135,.688,.069,i%3?0x8a5c43:0x724833,'wood')
 const sheet=group(0,3.615,-.964,0,enclosed)
 sheet.rotation.x=.315
 box(sheet,0,0,0,6.588,.129,2.543,0x4f5356,'sheet')
 for(let i=0;i<19;i++)box(sheet,-3.26+.364*i,.079,0,.024,.035,2.533,0x383632)
 box(enclosed,0,3.218,.204,6.66,.149,.14,white)
 box(enclosed,0,3.155,.03,6.569,.112,.398,0xd9dbd1)
 for(let x of [-2.968,2.968]){
  face(enclosed,[[x,3.232,0],[x,3.229,-2],[x,3.918,-2]],white,'side')
  drain(enclosed,x,3.231)
 }
 for(let x of [-2.228,-.367,2.119]){
  box(enclosed,x,1.811,.044,.718,2.18,.103,0xdddeda)
  box(enclosed,x,2.315,.113,.557,1.474,.042,0x22272b,'glass')
  box(enclosed,x,2.315,.125,.498,1.389,.047,0x29282d,'glass')
  for(let a of [-1,1]){
    box(enclosed,x+a*.324,1.844,.136,.046,2.352,.061,white)
    box(enclosed,x,2.315+.72*a,.138,.611,.072,.069,0x3b393c)
  }
  box(enclosed,x,1.541,.14,.693,.054,.059,white)
  for(let i=0;i<5;i++)box(enclosed,x-.281+.141*i,1.126,.124,.017,.708,.015,0xc1beb4)
 }
 const side=group(-2.959,0,-1.064,-pi*.5,enclosed)
 door(side,-.216,.768,.016,white,true)
 lampBox(side,.542,2.625)
 pane(p,-2.817,2.209,.016,1.124,.984,1,0xd8d5c7)
 let walk=group(-2.864,0,0,0,p)
 for(let k=0;k<11;k++)box(walk,0,.746,.144+k*.139,1.774,.058,.133,pick([0xbf9681,0xb88773,0x986e57]),'wood')
 for(let i=0;i<4;i++)box(walk,0,.621-.171*i,1.704+.292*i,1.659,.141,.304,0xbe8d7d,'wood')
 for(let a of [-1,1]){
  for(let z of [1.477,2.741])box(walk,a*.746,z>2?.612:.857,z,.114,z>2?1.151:1.657,.113,0x9e6e54,'wood')
  const rail=box(walk,a*.746,1.396,2.117,.114,.081,1.507,0xc39275,'wood')
  rail.rotation.x=.436
  if(a<0)box(walk,-.746,1.658,.728,.109,.097,1.513,0xb2866b,'wood')
 }
 housePower(p,-2.134,4.045,1.979)
 box(walk,.917,2.321,1.601,.133,.251,.351,0x454344)
 label(enclosed,-2.883,2.293,.119,.128,.168,'8','#e7e3e1','#232722')
 let right=group(w*.5,0,-d*.5,pi/2,p)
 for(let x of [-5.671,-1.544,3.086,5.968])drain(right,x,h)
 box(right,.37,.845,.272,.21,.981,.391,0xbc3326)
 pane(group(-w*.5,0,-d*.5,-pi/2,p),-2.22,1.911,0,1.04,.731)
 forecourt(root,18.861,-81.261,22.633,3.224,0xd5c9b9)
}
