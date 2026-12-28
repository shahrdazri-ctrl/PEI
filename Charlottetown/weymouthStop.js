// Street View source: Weymouth and Fitzroy street signs (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=uOYu0332Cq_PF_LPX2SmZA&heading=162&pitch=-7&fov=76.84
// The two black posts on the incoming Fitzroy lane each carry a stop
// octagon on the east face and a no-entry disc on the west face.
// The pole beside the large tree carries just the red octagon.
function cornerFittings(p){
 const dull=0x777874,ink=0x303137,silver=0xe4e4e1,red=0xb52727
 const stop=(pole,y,back=false,all=false)=>{
  const d=back?.101:.047
  for(let [r,z,c] of [[.403,0,dull],[.39,.019,silver],[.369,.035,red]]){
   part(pole,new T.CylinderGeometry(r,r,.018,8,1,false,pi/8),0,y,d+z,1,1,1,c).rotation.x=pi*.5
  }
  sign(pole,0,y,d+.046,.559,.324,'rgba(0,0,0,0)',(g,t)=>t('STOP',.28,.174,.327,.536,'#f2f1e9'))
  for(let s of [-1,1]){
   post(pole,0,y+s*.297,d+.05,.012,.017,dull).rotation.x=pi*.5
   box(pole,0,y+s*.272,.013,.057,.044,back?.185:.081,dull)
  }
  if(back){
   const q=group(0,y,-.057,pi,pole)
   box(q,0,0,.018,.693,.724,.031,dull)
   sign(q,0,0,.04,.675,.706,'#f6f1e6',g=>{
    g.strokeStyle='#232226';g.lineWidth=.016
    g.beginPath();g.roundRect(.014,.016,.647,.674,.022);g.stroke()
    g.fillStyle='#b31c24';g.beginPath();g.arc(.338,.351,.298,0,tau);g.fill()
    g.fillStyle='#f7f4ea';g.fillRect(.07,.317,.535,.068)
   })
  }
  if(all){
   box(pole,0,y-.604,.066,.478,.379,.033,dull)
   sign(pole,0,y-.604,.089,.46,.366,'#ebe8e1',(g,t)=>{
    g.strokeStyle='#7f2220';g.lineWidth=.013
    g.beginPath();g.roundRect(.012,.012,.436,.342,.031);g.stroke()
    t('ALL WAY',.23,.106,.086,.391,'#a02222')
    t('TOUS SENS',.23,.26,.084,.4,'#a02222')
    g.fillStyle='#a02222';g.fillRect(.036,.178,.388,.011)
   })
  }
 }
 function metal(x,z,h,rot){
  const pole=group(x,0,z,rot,p)
  post(pole,0,h*.5,0,.032,h,ink)
  for(let level of [.679,1.671])post(pole,0,level,0,.034,.127,0xd9d8d4)
  post(pole,0,.062,0,.058,.11,dull)
  return pole
 }
 function arrow(pole,y,angle,label){
  const plate=group(0,y,0,angle,pole)
  const w=label?1.063:1.057,h=label?.389:.332
  box(plate,0,0,0,w,h,.124,0xc0c2ba)
  for(let [a,s] of [[0,1],[pi,-1]]){
   sign(plate,0,0,.067*s,w,h,'#edece4',(g,t)=>{
    g.fillStyle='#1a1b1e';g.beginPath();g.roundRect(.018,.015,w-.036,h-.03,.047);g.fill()
    g.beginPath()
    for(let [x,z] of [[.071,.096],[.727,.096],[.727,.026],[.984,.5],[.727,.974],[.727,.904],[.071,.904]]){
     g.lineTo(s===1?x:w-x,h*(label?z:(.5+(z-.5)*.734)))
    }
    g.fillStyle='#eeeeea';g.fill()
    if(label)t('ONE WAY',s===1?.404:w-.404,h*.525,.136,.595,'#141418')
   },a)
  }
 }
 function blade(pole,y,angle,title,dir=1){
  const a=group(0,y,0,angle,pole),width=title==='CUMBERLAND'?1.218:title==='WEYMOUTH'?1.072:.933
  const c=dir*width*.529
  box(a,c,-.011,0,width,.201,.047,0x443333)
  box(a,c,-.123,0,width*.976,.027,.038,0x77766d)
  for(let s of [-1,1]){
   const u=group(0,0,.029*s,s===1?0:pi,a)
   const x=c*s,l=dir*s
   sign(u,x,-.014,.004,width,.196,'#422e32',(g,t)=>{
    const b=l===1?.199:0,end=width-.199
    t('rue',b+end*.118,.105,.06,end*.19,'#f1e4ce')
    t(title,b+end*.561,.11,.141,end*.664,'#e9ddd1','normal')
    t('ST',b+end*.935,.1,.065,end*.123,'#e6d9bc')
   })
   const crest=group(l*.171,.048,.027,0,u)
   for(let [r,z,col] of [[.135,.001,0x30232c],[.122,.011,0xe4d9c7],[.112,.023,0x233134]]){
    post(crest,0,0,z,r,.012,col).rotation.x=pi*.5
   }
   sign(crest,0,0,.036,.161,.157,'rgba(0,0,0,0)',(g,t)=>{
    g.fillStyle='#dfcfb4'
    for(let j=0;j<3;j++){
     g.beginPath();g.arc(.043+.037*j,.058-.014*(j%2),.024,0,tau);g.fill()
     g.fillRect(.039+.037*j,.079,.007,.029)
    }
    g.fillRect(.023,.104,.113,.008)
   })
  }
 }
 function threeWay(pole,y){
  const plate=group(0,y,.05,.033,pole)
  box(plate,0,0,0,.365,.323,.018,0x85877f)
  sign(plate,0,0,.012,.356,.317,'#eeeee6',(g,t)=>{
   g.strokeStyle='#993235';g.lineWidth=.007
   g.beginPath();g.roundRect(.008,.008,.339,.3,.025);g.stroke()
   t('3',.178,.062,.072,.086,'#a32f31')
   t('WAY',.178,.153,.098,.282,'#a32f31')
   t('STOP',.178,.251,.093,.276,'#a32f31')
  })
 }
 return {metal,stop,arrow,blade,threeWay}
}
{
 const save=seed
 seed=398992
 const {metal,stop,arrow,blade}=cornerFittings(weymouth)
 const dull=0x777874
 const p=weymouth
 const nw=metal(-112.566,-3.178,3.404,pi*.5-.041)
 stop(nw,2.433,false,true)
 arrow(nw,3.221,0,false)
 blade(nw,3.017,pi*.5,'WEYMOUTH',-1)
 blade(nw,2.884,0,'FITZROY')
 const ne=metal(-117.558,12.352,3.617,.038)
 stop(ne,2.761,true)
 blade(ne,3.262,-.038,'WEYMOUTH',-1)
 blade(ne,3.263,pi*.5-.038,'FITZROY',1)
 const se=metal(-127.774,12.484,3.292,-.047)
 stop(se,2.694,true,true)
 arrow(se,3.19,pi*.5+.021,true)
 const sw=group(-135.204,0,7.946,-pi*.5+.057,p)
 stop(sw,2.194)
 for(let h of [2.013,2.344])post(sw,0,h,-.153,.157,.036,dull)
 seed=save
}
