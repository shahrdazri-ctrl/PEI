// Small building and public-realm details shared between surveyed streets.
function onSite(p,x,z,callback){
 const q=p.localToWorld(v(x,0,z))
 return callback(q.x,-q.z)
}
function plant(p,x,z,w,h,c){
 onSite(p,x,z,(u,s)=>h>=3?tree(u,s,h,w,c):bush(u,s,w,h,c))
}
function container(p,x,z,c=0x343939){const u=p.localToWorld(v(x,0,z));bin(u.x,-u.z,c,u.y)}
function porchRoof(p,x,y,w,d,h,c=roof){
 const half=w*.5, inset=Math.min(.48*w,d*.91),back=-.18
 const l=[x-half,y,d],r=[x+half,y,d],a=[x-half+inset,y+h,back],b=[x+half-inset,y+h,back]
 face(p,[l,r,b,a],c,'roof')
 face(p,[l,a,[x-half,y,back]],c,'roof')
 face(p,[b,r,[x+half,y,back]],c,'roof')
 box(p,x,y-.07,d,w+.05,.149,.086,white)
 box(p,x,y-.138,d*.5,w,.065,d,0xe8e1d5)
 for(let i of [-1,1])box(p,x+half*i,y-.075,d*.5,.073,.164,d+.09,white)
}
function hip(p,w,d,y,h,col=roof){
 let a=w/2+.26,b=d/2+.26,s=Math.min(a,b),dx=a-s,dz=b-s
 let q=group(0,y,-d/2,0,p)
 for(let i of [-1,1]){
 let ll=[-a,0,b*i],rr=[a,0,b*i],u=[dx,h,dz*i],w=[-dx,h,dz*i]
 face(q,dx===0?[ll,rr,u]:[ll,rr,u,w],col,'roof')
 let m=[a*i,0,-b],n=[a*i,0,b],o=[dx*i,h,dz],l=[dx*i,h,-dz]
 face(q,dz===0?[m,n,o]:[m,n,o,l],col,'roof')
 box(q,0,-.076,b*i,a*2,.152,.075,white);box(q,a*i,-.076,0,.075,.152,b*2,white)
 for(let j of [-1,1])beam(q,[a*i,.015,b*j],[dx*i,h+.01,dz*j],.073,0x534b46)
 }
 box(q,0,-.143,0,a*2,.062,b*2,cream)
}
function finWindow(p,x,y,w,h,c=0x465148,split=1,grid=false,z=0){
 pane(p,x,y,z,w,h,split,white,grid)
 for(let a of [-1,1]){
 let u=x+a*(w/2+.302)
 box(p,u,y,z+.048,.418,h+.13,.09,c)
 for(let k=-3;k<=3;k++)box(p,u+.047*k,y,z+.1,.016,h+.058,.019,c)
 for(let i of [-1,1])box(p,u,y+i*(h*.46),z+.111,.389,.058,.02,c)
 }
}
function apron(p,x,z1,z2,w,c=0xe2ddcf,m='lot'){
 patch(p,x,(z1+z2)*.5,w,Math.abs(z1-z2),c,m,.0201)
}
function powerMeter(p,x,h=1.43,stop=3.46){
 box(p,x,h,.102,.25,.36,.171,0x8c8e87)
 post(p,x,h,.21,.099,.13,0xd1d1c0).rotation.x=pi/2
 box(p,x,h,.284,.097,.046,.013,iron)
 for(let j of [-1,1])beam(p,[x,h+j*.18,.104],[x,j===1?stop:.15,.104],.034,0x6b6967)
}
function heatPump(p,x,y,z=0){
 box(p,x,y,z+.246,.819,.65,.423,0xd7d6cd)
 post(p,x-.097,y,z+.468,.258,.043,0x4e5452).rotation.x=pi/2
 for(let i=-6;i<=6;i++)box(p,x-.097,y+i*.039,z+.494,Math.sqrt(.26**2-(i*.039)**2)*2,.014,.01,0xbfc4bc)
 for(let i of [-1,1]){
 box(p,x+.264*i,y-.37,z+.233,.086,.12,.43,stone)
 box(p,x+.264*i,y*.5,z+.061,.066,y,.086,0x999b91)
 }
}
function lightFixture(p,x,y,z=0){
 box(p,x,y,z+.053,.119,.248,.13,iron)
 post(p,x,y,z+.16,.071,.16,0xffe8b3)
 post(p,x,y+.102,z+.16,.108,.043,iron)
 post(p,x,y-.11,z+.16,.089,.049,iron)
}
function stackCones(p,x,z,w,h,c=0x38522c){
 onSite(p,x,z,(x,s)=>fir(x,s,w,h,c))
}
function signPost(p,x,z,a,streetName,other='QUEEN',second=pi*.5){
 const base=group(x,0,z,a,p)
 post(base,0,1.274,0,.038,2.548,0x949890)
 for(let k=0;k<2;k++){
 let q=group(0,2.69+k*.269,0,k*second,base),long=(k?streetName:other)
 if(!long)continue
 box(q,0,0,0,1.45,.258,.044,0x285647)
 for(let f of [0,pi])sign(q,0,0,.026*Math.cos(f),1.42,.24,'#266551',(g,txt)=>{
 txt(['WALTHEN','SPRING PARK'].includes(long)?'CH':'RUE',.16,.137,.096,.214,'#cfdbd0')
 txt(long,.728,.132,.176,.85)
 txt(['UNIVERSITY','HILLCREST','GAY'].includes(long)?'AVE':long==='SPRING PARK'?'RD':long==='WALTHEN'?'DR':long==='ELM'?'LN':'ST',1.29,.137,.108,.182,'#dbe4dd')
 },f)
 }
}
function cornerStop(p,x,z,rot,mounted=false){
 let q=group(x,0,z,rot,p)
 if(!mounted)post(q,0,1.14,0,.031,2.27,0x929998)
 for(let [radius,d,c] of [[.411,0,0xa6a7a5],[.401,.017,white],[.38,.026,0xa91f19]])
 part(q,new T.CylinderGeometry(radius,radius,.023,8,1,false,pi/8),0,2.03,d,1,1,1,c).rotation.x=pi/2
 decal(q,0,2.03,.045,.594,.253,'STOP','#a91f19')
}
function serviceLine(p,start,end,sag=.4,width=.014,col=0x262727){
 const at=t=>start.map((u,i)=>u+(end[i]-u)*t-(i===1?Math.sin(pi*t)*sag:0))
 for(let j=0;j<9;j++)beam(p,at(j/9),at((j+1)/9),width,col)
}
function utility(p,x,z,h=10.33,lamp=false,transformer=false,toward=z<0?1:-1){
 post(p,x,h*.5,z,.139,h,0x9b8a71,'barkpole')
 for(let y of [h-.46,h-.59,h-1.93,h-3.88])post(p,x,y,z,.151,.041,0x575855)
 if(transformer){
 let d=-toward
 post(p,x,h-2.04,z+d*.54,.299,.83,0x8d8e86)
 post(p,x,h-1.61,z+d*.54,.325,.066,0xb1b4ac)
 for(let i of [-1,1])post(p,x+i*.15,h-1.47,z+d*.54,.05,.22,iron)
 box(p,x,h-2.29,z+d*.14,.14,.292,.315,iron)
 }
 if(lamp){
 let dir=toward
 for(let i=0;i<5;i++){
 const pt=t=>[x,h-2.46+.73*Math.sin(t*1.57),z+dir*t*2.71]
 beam(p,pt(i/5),pt((i+1)/5),.043,0x888d8b)
 }
 box(p,x,h-1.73,z+dir*2.81,.296,.161,.73,0x515758)
 box(p,x,h-1.802,z+dir*2.84,.231,.044,.617,0xf7f9dd,"lamp")
 luminaire(p,x,h-2.056,z+dir*2.84)
 }
}
function hydrant(p,x,z){
 post(p,x,.391,z,.141,.78,0xbc342b)
 post(p,x,.672,z,.182,.132,0x871e1d)
 post(p,x,.797,z,.14,.117,0x9e2d27)
 post(p,x,.905,z,.072,.101,iron)
 for(let a of [-1,1])post(p,x+a*.164,.52,z,.087,.17,0xbbad89).rotation.z=pi/2
}
function ribbon(p,x1,z1,x2,z2,w,c=0xdad1bb,m='cement',y=.02){
 const d=Math.hypot(x2-x1,z2-z1)
 return patch(p,(x1+x2)*.5,(z1+z2)*.5,d,w,c,m,y).rotateZ(Math.atan2(z1-z2,x2-x1))
}
function grove(p,coords){
 for(let [x,z,h,w,c] of coords)plant(p,x,z,w,h,c)
}
function pavedPath(p,coords,w=.74,c=0xe4ddce,m='road',y=.031){
 for(let j=1;j<coords.length;j++){
 let [a,b]=coords[j-1],[u,d]=coords[j]
 ribbon(p,a,b,u,d,w,c,m,y+.0001*j)
 }
}
function frontage(p,x,z,w,d,h,rise,col,cross=false,mat=roof,base=.23,cover='roof'){
 const q=group(x,0,z,z>0?pi:0,p)
 house(q,w,d,h,rise,col,cross,mat,base,cover)
 return q
}


// Community mailboxes, with the fronts along local +Z.
function communityPost(p,x,z,yaw,count=3){
 const mail=group(x,0,z,yaw,p)
 for(let j=-(count-1)*.5;j<=(count-1)*.5;j++){
  let q=group(j*.921,0,0,0,mail)
  box(q,0,.041,0,.793,.077,.928,0xd1c5b3,'cement')
  post(q,0,.269,0,.123,.466,0x999a96)
  box(q,0,1.006,0,.884,1.214,.537,0xa7a69d)
  box(q,0,1.606,0,.92,.031,.567,0x6f7478)
  sign(q,0,1.539,.274,.868,.127,'#b53b39',(g,t)=>{
   t('CANADA',.187,.062,.083,.366,'#f2ece9')
   t('POST',.517,.061,.084,.22)
   g.fillStyle='#36467c';g.fillRect(.643,.004,.219,.118)
   t('POSTES',.752,.061,.047,.197)
  })
  for(let i of [-1,1])for(let k=0;k<7;k++){
   box(q,i*.207,.511+.149*k,.288,.402,.134,.044,0xc9c4b9)
   box(q,i*.209,.543+.149*k,.318,.125,.031,.025,k===3?0x423d54:0x9f978b)
   box(q,i*.209,.476+.149*k,.315,.032,.032,.011,iron)
  }
  sign(q,.448,1.003,-.004,.505,1.031,'#b0aca2',(g,t)=>{
   g.fillStyle='#ba3e37';g.beginPath();g.arc(.243,.585,.192,0,tau);g.fill();t('➤',.246,.576,.277,.343)
  },pi*.5)
 }
}
// A westbound bicycle and two short chevrons in white road paint.
function sharedLaneSymbol(p,x,z,yaw,cream){
 const bike=group(x,.0456,z,yaw,p)
 function paint(x,z,u,t,width=.052){ribbon(bike,x,z,u,t,width,cream,'plain',.0037)}
 for(let s of [-1,1]){
  const hub=s*.382
  for(let j=0;j<26;j++){
   const rim=(k,r)=>[.107+r*Math.cos(k*tau/26),.004,hub+r*Math.sin(k*tau/26)]
   face(bike,[rim(j,.187),rim(j,.249),rim(j+1,.249),rim(j+1,.187)],cream)
  }
  for(let x of [-1.026,-1.438])paint(x,0,x+.237,s*.536,.141)
 }
 paint(.106,-.395,-.179,-.171)
 paint(-.179,-.171,.091,.036)
 paint(.091,.036,.106,-.395)
 paint(.089,.035,-.188,.217)
 paint(-.178,-.172,-.188,.217)
 paint(-.187,.216,.095,.397)
 paint(-.101,-.218,-.283,-.238)
 paint(-.284,-.318,-.284,-.143,.079)
 paint(-.194,.217,-.321,.349)
 paint(-.314,.338,-.315,.181)
}
