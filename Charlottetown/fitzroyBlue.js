// Street View source: Twin dormer lights (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=GOP_PC7ggKNX4a7tmhfF2Q&heading=47&pitch=10&fov=86.08
// Broad low roof with an inset dormer and a timber porch on Hillsborough.
// The other elevation faces Fitzroy and has an exterior masonry stack.
function lowDormer(p,x,y,z,w,h,d,rise,siding,top,build){
 const a=group(x,y,z,0,p)
 box(a,0,h*.5,-d*.5,w,h,d,siding,'cedar')
 hip(a,w-.121,d-.12,h,rise,top)
 box(a,0,h-.023,.146,w+.136,.095,.115,white)
 build(a)
}
{
 const p=hillsborough,q=group(-138.29,0,12.612,pi,p),save=seed
 seed=7862088
 const w=11.62,d=9.511,h=6.37,split=3.712
 const shale=0x373e4a,pearl=0xcacac2,snow=0xefece4,top=0x795748,darkStone=0x434343
 const side=group(-w*.5,0,-d*.5,-pi*.5,q)
 const other=group(w*.5,0,-d*.5,pi*.5,q)
 const back=group(0,0,-d,pi,q)
 box(q,0,.286,-d*.5,w,.584,d,darkStone,'cement')
 box(q,0,(split+.582)*.5,-d*.5,w,split-.578,d,pearl,'side')
 box(q,0,(h+split)*.5,-d*.5,w+.042,h-split,d+.044,shale,'cedar')
 for(let [a,span] of [[q,w],[back,w],[side,d],[other,d]]){
  for(let s of [-1,1])box(a,s*(span*.5-.037),h*.5,.054,.134,h,.106,snow)
  box(a,0,split,.028,span+.041,.082,.122,snow)
  box(a,0,h-.158,.207,span+.644,.174,.462,0xbfbeb1)
  box(a,0,h-.069,.443,span+.872,.146,.143,snow)
  box(a,0,h+.009,.459,span+.919,.049,.191,0xc5c1ba)
 }
 hip(group(0,0,.183,0,q),w+.386,d+.342,h,3.071,top)
 lowDormer(q,.169,7.084,-.235,3.067,1.359,2.429,1.091,shale,top,a=>{
  for(let s of [-1,1]){
   pane(a,s*.691,.593,.094,.872,.891)
   box(a,s*.691,.68,.209,.824,.068,.045,snow)
  }
 })
 lowDormer(other,-2.409,6.712,-.688,2.398,1.216,2.503,.992,shale,top,a=>{
  for(let s of [-1,1])pane(a,s*.528,.593,.079,.779,.843)
 })
 chimneypot(q,3.718,8.716,-4.996,.628,2.416,0x55443c)
 const chimney=group(2.421,0,.113,0,side)
 box(chimney,0,2.025,.142,1.266,4.05,.513,0x895946,'redBlock')
 box(chimney,0,6.529,.142,1.148,5.001,.513,0x875847,'redBlock')
 box(chimney,0,7.605,-.214,1.136,2.856,.482,0x977965,'redBlock')
 box(chimney,0,6.593,.151,1.274,.185,.762,0x5f5149)
 box(chimney,0,9.031,.031,1.242,.15,1.004,0x867361)
 post(chimney,-.193,9.186,.021,.093,.196,0x79726b)
 post(chimney,-.193,9.305,.021,.152,.082,0x454644)
 function cant(a,x,w,mid){
  facetedWindows(a,x,w,mid,.477,.691,h-.15,pearl,snow,(j,width,broad)=>{
   box(j,0,(split+h-.156)*.5,.02,width,h-split-.145,.059,shale,'cedar')
   box(j,0,split,.067,width+.055,.082,.079,snow)
   for(let y of [2.496,5.435]){
    const pw=width-(broad?.284:.302),ph=y<4?1.759:1.506
    pane(j,0,y,.096,pw,ph,1,snow)
    box(j,0,y+.338,.22,pw-.056,ph*.468,.011,0x879195,'glass')
    drape(j,0,y,pw,ph,.13,0xb3b3a8,.141)
    if(broad)for(let i=0;i<8;i++)box(j,(i-3.5)*(pw-.091)/8,y+ph*.35,.245,(pw-.128)/8,.16,.025,0xc7c4b8)
   }
  })
 }
 cant(q,-3.552,3.983,1.731)
 cant(side,-2.293,3.719,1.664)
 for(let x of [.413,4.428])pane(q,x,5.374,.067,.824,1.626)
 for(let x of [-2.309,1.081,2.947])pane(other,x,5.205,.073,.748,1.401)
 for(let x of [1.496,-2.661])pane(other,x,2.372,.076,.858,1.417)
 // The veranda has a low hip, fieldstone bases and curved shoulders.
 porchRoof(q,2.143,3.821,6.899,2.407,.728,top)
 box(q,2.138,.443,1.061,6.357,.902,2.129,0x645446,'wood')
 box(q,2.138,.918,1.066,6.439,.071,2.185,0x947966,'wood')
 for(let j=0;j<=44;j++)box(q,-.965+j*.141,.52,2.145,.134,.741,.042,pick([0x8b705e,0x7c6550,0x846954]),'wood')
 box(q,2.117,3.535,2.052,6.366,.213,.229,snow)
 for(let s of [-1,1]){
  let x=2.117+s*3.052
  box(q,x,1.01,2.036,.625,1.969,.658,darkStone,'block')
  box(q,x,2.044,2.036,.722,.087,.741,0x626161)
  box(q,x,2.763,2.036,.262,1.422,.239,snow)
  for(let y of [2.167,3.167])box(q,x,y,2.036,.37,.129,.324,white)
  box(q,x,3.552,1.016,.168,.215,2.053,snow)
  for(let angle of [s<0?0:pi,pi*.5]){
   const arm=group(x,3.073,2.036,angle,q)
   for(let i=0;i<9;i++){
    const t=(i+.5)/9,dy=.337*Math.sqrt(t)
    box(arm,.1+i*.054,(dy+.412)*.5,0,.057,.436-dy,.172,snow)
   }
  }
  pane(q,3.217+s*1.034,2.409,.033,.501,1.725)
  redGardenSeat(group(0,.942,0,0,q),3.315+s*.653,1.279,-s*.074,0x8b3938)
 }
 pane(q,3.217,2.409,.039,1.407,1.74)
 drape(q,3.217,2.409,1.381,1.694,.069,0xb4b1a6,.34)
 const a=group(.157,.943,.062,0,q)
 box(a,0,1.129,0,1.161,2.34,.134,snow)
 box(a,0,1.288,.08,.872,1.663,.051,0x1c2023,'glass')
 box(a,0,1.382,.13,.915,.073,.061,snow)
 box(a,0,.283,.086,.88,.331,.068,0xe2e1d8)
 post(a,.43,1.317,.176,.048,.081,0x8d7b5c).rotation.x=pi*.5
 steps(q,.181,2.127,.97,1.484,5,.316,0x997d67,0xa58c74)
 function guard(x,z,span,rot){
  const g=group(x,.938,z,rot,q),n=Math.ceil(span/.124)
  for(let j=0;j<=n;j++)box(g,j*span/n,.465,0,.068,.922,.069,pick([0x957b62,0x846856,0x927464]),'wood')
  for(let y of [.118,.888])box(g,span*.5,y,0,span+.041,.08,.099,0x715644,'wood')
  box(g,span*.5,.946,0,span+.046,.042,.166,0x9b7e65,'wood')
 }
 guard(1.082,2.028,3.819,0)
 for(let x of [-.913,5.153]){
  guard(x,.045,1.878,-pi*.5)
  box(q,x,.926,1.016,.061,.101,1.948,0x8a7161)
 }
 box(q,.977,.992,2.031,.551,1.937,.634,darkStone,'block')
 box(q,.977,1.993,2.031,.673,.129,.726,0x65615d)
 seed=save
}
{
 const p=euston,save=seed
 seed=4792946
 const chalk=0xe3e2dc,stoneBlue=0x828895
 const h=(x,z)=>.113+.192*softstep(128.986,133.052,z)*softstep(6.374,10.459,x)*softstep(23.751,21.986,x)
 gardenSurface(p,6.362,23.717,128.916,145.175,(x,z)=>[h(x,z),.134+.06*Math.sin(x*2.74+z),0,.017],.467)
 pathSlope(p,6.337,138.489,9.207,138.479,1.516,h,'cement',0x928576,4)
 // Painted rails meet the two bare timber replacements along Fitzroy.
 function threeRail(x,z,u,t,n,plain=[]){
  const len=Math.hypot(u-x,t-z),a=group(x,0,z,Math.atan2(z-t,u-x),p)
  for(let j=0;j<=n;j++){
   let b=j*len/n,c=plain.includes(j)?0x986c4d:chalk
   box(a,b,.57,0,.128,1.139,.121,c,'wood')
   if(plain.includes(j))continue
   box(a,b,1.135,0,.102,.081,.098,c)
   box(a,b,1.19,0,.079,.053,.08,c)
  }
  for(let i=0;i<n;i++)for(let j=0;j<3;j++){
   const f=k=>.361+.277*j+.048*Math.sin(k*1.476-.4)
   let l=i*len/n,r=l+len/n,dy=f(i+1)-f(i)
   box(a,(l+r)*.5,(f(i)+f(i+1))*.5,.058,len/n-.065,.109,.053,chalk,'wood').rotation.z=Math.atan2(dy,r-l)
  }
 }
 threeRail(6.958,129.628,22.206,129.306,5,[2,4])
 threeRail(6.966,129.746,6.993,137.401,3)
 for(let [x,z,w,h] of [[10.872,131.487,1.379,2.816],[14.945,131.14,1.328,2.742],[18.577,131.212,1.27,2.682],[21.547,130.968,1.228,2.641]]){
  onSite(p,x,z,(u,s)=>{
   const old=treeSeed(u,-s)
   bush(u,s,w*.897,h*.882,0x2f4026)
   sprays.push([u,h*.526,-s,w*.953,h*.48,w*.983,0x30412e])
   shade(root,u,-s,w*2.94,w*2.89)
   for(let j=0;j<121;j++){
    const y=.173+.861*j/121,r=w*Math.sqrt(1-Math.pow(Math.max(0,y-.541)*1.92,2))
    const a=j*2.399963,dx=Math.cos(a)*r,dz=Math.sin(a)*r,lum=range(.763,1.526)*(.653+.47*y)
    const b=v(u+dx*.903,h*y,-s+dz*.92)
    pushFrond(b.clone().sub(v(dx*.338,y>.91?.496:.296,dz*.338)),b,.697,0x334629,lum,2,range(-1.1,1.1))
   }
   seed=old
  })
 }
 stackCones(p,10.473,133.907,1.126,3.446,0x283817)
 clippedHedge(p,9.906,134.563,9.801,137.037,.968,.477,0x293a1b)
 clippedHedge(p,7.328,143.333,7.251,153.132,1.828,.726,0x31451e)
 clippedHedge(p,7.587,148.172,18.772,148.147,1.758,.579,0x364d25)
 plant(p,10.347,145.298,.846,2.185,0x55682d)
 onSite(p,10.361,150.576,(u,s)=>tree(u,s,8.826,3.745,0x455820,28,.873,.312))
 gardenPickets(p,6.764,153.422,6.713,154.619,.782,white,.145)
 gardenFringe(p,[7.06,149.129],[6.9,154.672],.295,.313,111,[0x8d7134,0xa89253,0x787135])
 // Rear balcony, bracketed from below, and the low shed down the lane.
 const rear=group(22.124,0,138.29,pi*.5,p)
 pane(rear,3.694,2.468,.028,1.236,.922)
 for(let s of [-1,1]){
  pane(rear,.882+s*1.152,5.19,.068,.69,1.388)
  const x=.861+s*1.153
  beam(rear,[x,2.774,.082],[x,3.914,.962],.067,stoneBlue)
  for(let i=0;i<=5;i++)box(rear,x,4.469,.027+i*.17,.041,.916,.039,0xc1c4c7)
  box(rear,x,4.913,.54,.077,.076,1.14,chalk)
 }
 box(rear,.881,3.949,.573,2.637,.166,1.242,0xd2d1ce)
 box(rear,.881,4.966,.078,1.027,2.181,.087,chalk)
 pane(rear,.881,5.107,.129,.832,1.763)
 for(let i=0;i<=20;i++)box(rear,-.332+i*.121,4.461,1.117,.037,.947,.038,0xc2c5c9)
 box(rear,.881,4.923,1.123,2.492,.077,.075,chalk)
 powerMeter(rear,.19,1.785,3.866)
 door(rear,-3.786,.89,.091,0xa1a199,true)
 steps(rear,-3.724,.183,.907,1.297,5,.271,white,0x8f7c67)
 drain(rear,4.719,6.16)
 for(let [z,c] of [[134.724,0x262830],[135.447,0x264824],[136.193,0x3a5174]])container(p,22.836,z,c)
 const shed=group(25.308,0,150.611,pi,p)
 house(shed,4.331,4.294,2.648,.954,0x73808b,false,0x4b5153)
 for(let s of [-1,1]){
  box(shed,s*.801,1.137,.047,1.572,2.065,.113,0x78808a,'tin')
  pane(shed,s*.804,1.716,.103,1.219,.689,2)
  beam(shed,[0,1.206,.161],[1.47*s,.214,.163],.042,chalk)
  for(let x of [.034,1.544])box(shed,x*s,1.13,.151,.066,2.117,.052,white)
 }
 box(shed,0,2.233,.162,3.378,.119,.136,white)
 for(let y of [.149,1.275])box(shed,0,y,.166,3.24,.081,.066,white)
 pathSlope(p,25.515,126.027,25.303,150.537,3.227,.022,'road',0x77757a,21)
 for(let k of [-1,1])ribbon(p,25.504+1.562*k,128.843,25.282+1.562*k,150.566,.098,0x827f74,'cement',.05)
 for(let x of [22.925,24.068,25.157])ribbon(p,x,126.572,x+.562,126.746,.006,0x3a372d,'plain',.052)
 seed=save
}
