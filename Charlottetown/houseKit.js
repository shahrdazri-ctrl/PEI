// Pressed metal five-point ornament. The convex folds are separate faces.
function starMedallion(p,x,y,z,r,tone){
 const q=group(x,y,z,0,p)
 const pt=i=>[Math.sin(.2*pi*i)*(i%2?.405:1)*r,Math.cos(.2*pi*i)*(i%2?.405:1)*r,.019]
 for(let j=0;j<10;j++)face(q,[pt(j+1),pt(j),[0,0,r*.244]],j%2?tone:new T.Color(tone).multiplyScalar(.67).getHex())
}
// Small residential assemblies, all in a +Z-facing local frame.
function shutterPair(p,x,y,z,w,h,colour){
 for(let k of [-1,1]){
  const cx=x+k*(w*.5+.232)
  box(p,cx,y,z,.331,h+.124,.061,colour,'wood')
  for(let j=-2;j<=2;j++)box(p,cx+j*.052,y,z+.052,.021,h+.014,.029,colour)
  for(let j of [-1,1])box(p,cx,y+j*h*.49,z+.045,.333,.068,.069,colour)
 }
}
function steps(p,x,z,h,w=1.4,n=4,depth=.283,rail=iron,c=0xbcb6ac){
 const a=group(x,0,z,0,p)
 for(let j=0;j<n;j++){
  let d=j*depth+depth*.5,level=h*(n-j)/n
  if(c===0xbcb6ac)box(a,0,.5*level,d,w,level,depth+.004,c,'cement')
  else box(a,0,level-.038,d,w,.076,depth+.013,c,'wood')
 }
 for(let k of [-1,1]){
  let ax=k*(w*.5-.074)
  if(c!==0xbcb6ac)beam(a,[ax,h-.104,.008],[ax,.033,n*depth],.075,c)
  if(!rail)continue
  for(let z of [0,1])post(a,ax,.518+(1-z)*(h-.094),.06+z*(n*depth-.218),.034,1.018,rail)
  for(let j=1;j<2*n;j++){
   const v=j/(2*n),y=h+.421-v*(h-.087)
   post(a,ax,y,depth*n*v,.016,.817,rail)
  }
  for(let y of [.162,.894])beam(a,[ax,h+y,0],[ax,y+.017,n*depth],.027,rail)
 }
}
function sunPorch(p,x,d,w,y,rise,c,top,base=.24){
 let q=group(x,0,d,0,p)
 walls(q,w,d+.171,y,c,base)
 gable(q,w,d+.163,y,rise,c,top)
 for(let k of [-1,1])drain(q,(w/2+.025)*k,y)
 return q
}
function gableVent(q,x,y,diam,c=white){
 post(q,x,y,.06,.5*diam,.111,c).rotation.x=pi/2
 post(q,x,y,.123,.432*diam,.029,0x505352).rotation.x=pi/2
 for(let j=-3;j<=3;j++)box(q,x,y+j*.115*diam,.151,diam*Math.sqrt(.741-.051*j*j),.049*diam,.038,c)
}
function chimneypot(q,x,y,z,width,height,material=0xa35e38){
 box(q,x,y-height*.5,z,width,height,width*1.362,material,'redBlock')
 box(q,x,y+.015,z,width+.154,.126,width*1.362+.154,stone)
 box(q,x,y+.15,z,width*.699,.18,width,0x603d31)
}
function privacyPanels(p,x,z,a,len,h=1.877,color=0xab9378){
 let q=group(x,0,z,a,p)
 let n=Math.ceil(len/2.039)
 for(let i=0;i<=n;i++){
  let u=i*len/n
  box(q,u,.521*h,0,.117,1.042*h,.132,color,'wood')
  box(q,u,1.059*h,0,.152,.056,.157,color)
  if(i<n){
   let l=len/n
   for(let k=0;k<11;k++)box(q,u+l*(k+.5)/11,h*.496,-.002,l/11-.014,h*.968,.037,pick([color,color,0x9e886d,0xaa9476]),'wood')
   for(let v of [.185,.812])box(q,u+.5*l,h*v,.052,l,.109,.068,color,'wood')
  }
 }
 box(q,.5*len,h,0,len,.045,.102,color)
 return q
}
function borderPath(p,x,z,dx,dz,w=.8,tint=0xd1c9bc,y=.029){
 let d=Math.hypot(dx-x,dz-z),n=Math.max(1,Math.ceil(d/1.23))
 for(let k=0;k<n;k++){
  let f=k/n,g=(k+.988)/n
  ribbon(p,x+(dx-x)*f,z+(dz-z)*f,x+(dx-x)*g,z+(dz-z)*g,w,tint,'cement',y)
 }
}

// Sloping shingle skirt between the eave line and a shallower upper hip.
// Each dormer opens through the plane and has two actual returned cheeks.
function skirtRoof(f,w,d,top,band,push,hipRise,tone,openings){
 const X=w*.5,D=d*.5,delta=push+.087
 for(let j=0;j<4;j++){
  let a=[X,D,X,D][j]
  let s=group([0,X,0,-X][j],top,-D+[D,0,-D,0][j],j*pi*.5,f)
  let fill=(l1,l2,r1,r2)=>face(s,[[l1,0,0],[l2,-band,delta],[r2,-band,delta],[r1,0,0]],tone,'roof')
  let l=-a,b=-a-delta
  for(let [x,width,h] of openings[j]||[]){
   const t=x-width*.5,u=x+width*.5,k=-band+h,z=-delta*k/band
   fill(l,b,t,t)
   face(s,[[t,0,0],[t,k,z],[u,k,z],[u,0,0]],tone,'roof')
   for(let v of [t,u])face(s,[[v,k,z],[v,-band,.021],[v,-band,delta]],0xcec7b6,'side')
   box(s,x,-band,.341,width,.057,.777,0xe6e0ce)
   pane(s,x,-band+h*.5,.022,width-.111,h-.101,width>1.43?2:1)
   l=b=u
  }
  fill(l,b,a,a+delta)
  beam(s,[-a,0,0],[-a-delta,-band,delta],.035,0x6e6055)
  box(s,0,-band-.047,delta,2*a+2*delta,.101,.081,0x68564c)
  box(s,0,-band-.069,.5*delta,2*a,.073,delta,0xc8bdac)
 }
 hip(f,w-.303,d-.331,top+.117,hipRise,tone)
 box(f,0,top-.027,-D,w+.267,.135,d+.267,0x4f4844)
}
function windowStack(p,x,w,y1=1,y2=3.858,h1=1.195,h2=1.257,trim=0x929497,panel=0xe6d7b9,split=1){
 let a=y1+h1*.5,b=y2-h2*.5
 box(p,x,(y1+y2)*.5,.054,w+.134,y2-y1+.5*(h1+h2)+.112,.112,0x555455)
 pane(p,x,y1,.087,w,h1,split,trim)
 pane(p,x,y2,.087,w,h2,split,trim)
 box(p,x,.5*(a+b),.133,w+.036,b-a,.085,panel,'side')
 for(let s of [-1,1])box(p,x+s*(w*.5+.031),.5*(a+b),.149,.042,b-a,.069,trim)
}

// A thin curtain sits just inside the moulding. Gathered folds break up
// reflections while the centre of the window is left clear.
function drape(p,x,y,w,h,z,col=0xb3a191,side=.283){
 for(let k of [-1,1]){
  for(let j=0;j<6;j++){
   let u=x+k*(w*.5-w*side*(j+.68)/6)
   let c=new T.Color(col).multiplyScalar(.862+.167*Math.cos(1.65*j))
   box(p,u,y+.021,z+.093+j%2*.004,side*w*.171,h-.125,.012,c.getHex())
  }
 }
}
function entryGlass(p,x,y,z,c=white,paneColor=0x505355){
 door(p,x,y,z,c)
 box(p,x,y+1.41,z+.148,.703,.812,.032,paneColor,'glass')
 for(let j of [-1,1]){
  box(p,x+j*.119,y+1.41,z+.175,.026,.803,.022,c)
  box(p,x,y+1.41+j*.139,z+.175,.714,.028,.025,c)
 }
 box(p,x,y+.706,z+.169,.712,.876,.027,c)
}
function porchSeat(p,x,z,w=1.329,metal=0x43484d,canvas=0xbcb3a2){
 let seat=group(x,0,z,0,p)
 for(let k of [-1,1]){
  let u=k*(w/2-.041)
  for(let j of [-1,1])beam(seat,[u,.046,.346*j],[u,.54,-.175*j],.026,metal)
  box(seat,u,.639,-.035,.055,.062,.632,metal)
  beam(seat,[u,.046,-.34],[u,1.026,-.277],.025,metal)
 }
 box(seat,0,.469,0,w,.089,.477,canvas)
 box(seat,0,.82,-.246,w,.348,.047,canvas).rotation.x=-.224
 return seat
}
function cheek(p,a,w,d,h,windows){
 let f=group(a*w/2,0,-d/2,a*pi/2,p)
 for(let [x,y,b,t] of windows)pane(f,x,y,0,b,t)
 return f
}
function timberBalcony(p,x,w){
 box(p,x,3.26,.99,w,.21,2.03,white)
 box(p,x,4.31,1.94,w,.068,.061,white)
 for(let u=x-w/2;u<x+w/2;u+=.147)box(p,u,3.83,1.94,.027,.99,.027,white)
 for(let u=x-w/2;u<x+w/2;u+=3.62)box(p,u,1.67,1.84,.14,3.34,.142,cream)
}

// Each board on the short garden fences has an individual bevel and tint.
// This also lets light pass between the pickets at grazing angles.
function gardenPickets(p,x,z,u,t,top=1.067,col=0xd8c6ae,spacing=.158){
 const d=Math.hypot(u-x,t-z),q=group(x,0,z,Math.atan2(z-t,u-x),p)
 const n=Math.round(d/spacing),m=Math.ceil(d/2.505),w=d/n*.607
 for(let i=0;i<=m;i++){
  box(q,i*d/m,top*.508,.044,.124,top*1.023,.119,col,'wood')
  box(q,i*d/m,top*1.026,.044,.127,.04,.127,col,'wood')
 }
 for(let h of [.212,.787])box(q,d*.5,h*top,.038,d,.116,.065,col,'wood')
 for(let j=0;j<n;j++){
  let at=(j+.5)*d/n,high=top+range(-.023,.027)-.048
  const color=new T.Color(col).multiplyScalar(range(.89,1.023)).getHex()
  box(q,at,high*.5+.021,-.027,w,high-.042,.047,color,'wood')
  for(let s of [-1,1])face(q,[[at-w*.5,high,-.027+s*.024],[at+w*.5,high,-.027+s*.024],[at,high+.075,-.027+s*.024]],color)
  for(let a of [-1,1])face(q,[[at+w*.5*a,high,-.051],[at+w*.5*a,high,-.003],[at,high+.075,-.003],[at,high+.075,-.051]],color)
 }
}
// Timber platform guard with wide horizontal boards and visible posts.
function plankGuard(p,x,y,z,w,angle,tone=0xe8dbc5){
 const q=group(x,y,z,angle,p),n=Math.ceil(w/1.891)
 for(let j=0;j<=n;j++)box(q,(j/n-.5)*w,.465,0,.099,1.023,.099,tone,'wood')
 for(let h of [.236,.576,.934])box(q,0,h,.052,w+.092,.104,.061,tone,'wood')
 box(q,0,1.014,0,w+.152,.04,.169,tone,'wood')
}
function redGardenSeat(p,x,z,rot,c){
 let q=group(x,.045,z,rot,p)
 for(let s of [-1,1]){
  box(q,s*.31,.318,.214,.059,.619,.088,c,'wood')
  box(q,s*.307,.186,-.228,.074,.411,.072,c,'wood').rotation.x=.207
  box(q,s*.321,.622,-.023,.155,.051,.717,c,'wood')
  box(q,s*.263,.302,.006,.046,.099,.72,c,'wood').rotation.x=-.174
 }
 for(let j=0;j<7;j++)box(q,0,.337+.019*j,-.201+.084*j,.548,.038,.078,c,'wood').rotation.x=-.212
 for(let i=-3;i<=3;i++){
  let h=.807-.015*i*i
  const o=box(q,i*.088,.309+h*.5,-.337,.075,h,.037,c,'wood')
  o.rotation.x=-.288
  o.rotation.z=-i*.029
 }
 for(let y of [.521,.908])box(q,0,y,-.266-(y-.33)*.319,.713,.075,.047,c,'wood')
 shade(p,x,z,1.316,1.312)
}

function clippedHedge(p,x,z,u,t,h=1.096,w=.431,col=0x4d6026){
 const length=Math.hypot(x-u,z-t),n=Math.ceil(length/(w*1.214))
 for(let j=0;j<n;j++){
  let s=(j+.5)/n,dx=x+(u-x)*s,dz=z+(t-z)*s
  onSite(p,dx,dz,(a,b)=>{
   let high=h*range(.969,1.051)
   for(let m=0;m<3;m++){
    let y=high*(.266+.251*m)
    const shade=new T.Color(col).multiplyScalar((.74+.169*m)*range(.912,1.123))
    spray(a+range(-.037,.037),y,-b+range(-.038,.038),w*(m<2?1.1:1.06),high*.346,w*1.162,shade.getHex())
   }
  })
 }
}
function netRail(p,x,z,u,v,h=1.045,tint=0xf0eddb,net=true){
 let len=Math.hypot(x-u,z-v),q=group(x,0,z,Math.atan2(z-v,u-x),p)
 let n=Math.ceil(len/2.873)
 for(let i=0;i<=n;i++){
  box(q,i*len/n,h*.561,0,.103,1.124*h,.119,tint,'wood')
  box(q,i*len/n,h*1.123,0,.114,.069,.131,tint)
 }
 for(let y of [h*.26,h*.939])box(q,len*.5,y,.074,len,.086,.052,tint,'wood')
 if(net){
  for(let y=.214;y<h;y+=.14)box(q,len*.5,y,-.037,len,.009,.007,0x83867a)
  for(let x=.05;x<len;x+=.139)box(q,x,h*.591,-.037,.008,.787*h,.008,0x9fa08e)
 }
}

function pumpkin(q,x,y,z,r){
 for(let j=0;j<9;j++){
  let a=j*tau/9
  part(q,new T.IcosahedronGeometry(1,1),x+r*.5*Math.sin(a),y+r*.807,z+r*.509*Math.cos(a),r*.505,r*.768,r*.602,pick([0xd57827,0xc66624,0xbd5521]))
 }
 post(q,x,y+r*1.569,z,r*.106,r*.315,0x6e522d)
}

// Two cottages have a central wall gable flanked by narrow dormers.
// Cut the main roof under the wall gable to leave the windows clear.
// Use the separate eave, centre gable, flank and ridge heights from
// each survey. The rear slope length is an estimate from the side lane.
function threeGables(p,w,d,top,ridge,peak,cheek,main,sides,body,board,trim,shingle){
 const eave=top+.041,drop=top-.985,half=w/2,end=main*.5
 const depth=d*.411
 box(p,0,.211,-d*.5,w,.42,d,0x89877e,'cement')
 box(p,0,(drop+.419)*.5,-d*.5,w,drop-.419,d,body,board)
 box(p,0,(drop+top)*.5,-.094,w-.018,top-drop,.188,body,board)
 const peakZ=-depth
 function sheet(x,u,z0,y0,z1,y1,c){
  let a=group((x+u)/2,(y0+y1)/2,(z0+z1)/2,0,p)
  a.rotation.x=Math.atan2(y0-y1,z1-z0)
  box(a,0,0,0,u-x,.148,Math.hypot(y1-y0,z1-z0)+.011,c,'roof')
 }
 const depthAt=y=>(top-y)*depth/(ridge-top)
 for(let s of [-1,1]){
  for(let [z,h] of [[0,top],[-d,drop]])box(p,s*half,h*.5,z,.112,h,.119,trim)
  face(p,[[s*half,drop,0],[s*half,top,0],[s*half,ridge,peakZ],[s*half,drop,-d]],body,board)
  const a=s===1?end-.051:-half-.219,b=s===1?half+.219:-end+.051
  sheet(a,b,peakZ,ridge,.265,eave,shingle)
  box(p,(a+b)*.5,top-.055,.265,b-a,.156,.107,trim)
  box(p,(a+b)*.5,top-.121,.142,b-a,.054,.281,trim)
  box(p,(a+b)*.5,top+.022,.32,b-a,.053,.101,0xf9f7ef)
  for(let [z0,y0,z1,y1] of [[peakZ,ridge,.269,eave],[-d-.189,drop,peakZ,ridge]]){
   let x=s*(half+.217),a=group(x,(y0+y1)*.5,(z0+z1)*.5,0,p)
   a.rotation.x=Math.atan2(y0-y1,z1-z0)
   box(a,0,-.032,0,.103,.156,Math.hypot(y1-y0,z1-z0)+.103,trim)
  }
 }
 sheet(-end+.051,end-.051,peakZ,ridge,depthAt(peak),peak,shingle)
 sheet(-half-.214,half+.214,-d-.189,drop,peakZ,ridge,shingle)
 box(p,0,ridge+.061,peakZ,w+.448,.08,.184,shingle,'roof')
 box(p,0,drop,-d-.194,w+.474,.191,.091,trim)
 function dormer(x,y0,apex,edge,front,span,overhang){
  const f=group(x,0,front,0,p)
  const run=front-depthAt(apex)+.263,mid=span*.5
  face(f,[[-mid,y0,0],[mid,y0,0],[mid,edge,0],[0,apex,0],[-mid,edge,0]],body,board)
  for(let s of [-1,1]){
   face(f,[[s*mid,y0,0],[s*mid,edge,0],[s*mid,edge,-run],[s*mid,y0,-run]],body,board)
   box(f,s*mid,(y0+edge)/2,.018,.082,edge-y0+.026,.071,trim)
   const g=group(s*mid*.5,(apex+edge)*.5,-run*.5,0,f)
   g.rotation.z=-s*Math.atan2(apex-edge,mid)
   const length=Math.hypot(mid,apex-edge)
   box(g,s*.096,.055,.096,length+.229,.119,run+.314,shingle,'roof')
   box(g,s*.078,.001,run*.5+overhang,length+.257,.172,.102,trim)
   box(g,s*.079,.063,run*.5+overhang+.059,length+.263,.059,.06,0xf5f4ed)
   box(g,s*.066,-.084,run*.5+overhang*.494,length+.239,.043,overhang,0xe8e3d9)
  }
 }
 dormer(0,top-.163,peak,cheek,.101,main,.211)
 for(const [x,y0,apex,edge,front,span] of sides)dormer(x,y0,apex,edge,front,span,.222)
 shade(p,0,-d*.5,w+3.073,d+3.918)
}

// Thin curved canopy with a boarded face, rolled edge and a dark
// four-lobed plaque. The front and side doors have different projections.
function archCanopy(p,x,y,z,w,d,h,board,top){
 const q=group(x,y,z,0,p),r=w*.5
 const line=(k,z,rise=0)=>[Math.cos(k*pi/28)*r,Math.sin(k*pi/28)*(h+rise),z]
 for(let k=0;k<28;k++){
  const l=line(k,d),b=line(k+1,d)
  face(q,[[0,0,d],l,b],board)
  face(q,[l,line(k,0),line(k+1,0),b],top,'roof')
  face(q,[l,line(k,d,.057),line(k+1,d,.057),b],0x695f4f)
  beam(q,l,b,.022,0x867f73)
 }
 box(q,0,-.029,d*.5,w,.078,d+.034,board)
 box(q,0,-.016,d+.015,w,.059,.052,0xe1d8c8)
 const count=Math.ceil(w/.114)
 for(let j=1;j<count;j++){
  const t=2*j/count-1,g=h*Math.sqrt(1-t*t)
  box(q,t*r,g*.5,d+.013,.012,g-.02,.013,0xc2b49c)
 }
 const badge=group(0,h*.461,d+.049,0,q)
 for(let [x,y,r] of [[0,0,.183],[-.16,.003,.094],[.16,.003,.094],[0,.156,.089],[0,-.15,.102]]){
  post(badge,x,y,0,r,.047,0x926f44).rotation.x=pi*.5
  post(badge,x,y,.025,r*.86,.017,0x513826).rotation.x=pi*.5
 }
 box(badge,0,.034,.042,.28,.019,.018,0xe2c990)
 box(badge,0,-.021,.042,.208,.014,.017,0xc6aa78)
 post(badge,0,-.114,.047,.029,.026,0xb6935f).rotation.x=pi*.5
}
function duplexWindow(p,x,y,z,w,h,parts,style=0){
 const trim=0xf1efe5
 box(p,x,y,z+.044,w+.124,h+.113,.113,trim)
 box(p,x,y,z+.096,w+.007,h+.001,.053,0x928c7d)
 box(p,x,y,z+.136,w-.039,h-.051,.048,style===1?0x738088:0x43525f,'glass')
 box(p,x,y+h*.5+.058,z+.075,w+.162,.036,.11,0xe5dbca)
 box(p,x,y-h*.5-.058,z+.104,w+.14,.056,.17,trim)
 let left=x-w*.5
 for(let [j,s] of parts.entries()){
  let b=w*s,u=left+b*.5
  if(j)box(p,left,y,z+.186,.068,h,.057,trim)
  if(s<=.31&&h>1.06){
   box(p,u,y+.048,z+.193,b-.031,.044,.061,trim)
  }
  if(style===0&&s>.36){
   for(let k=-6;k<=6;k++)box(p,u+(b-.071)*k/13,y,z+.174,(b-.063)/13,h-.099,.015,[0xd1cfbf,0xe3ddcf,0xc4c1b0][(k+6)%3])
  }
  if(style===5){
   for(let i=0;i<27;i++)box(p,u,y+h*.465-(h-.116)*i/26,z+.176,b-.059,h*.036,.017,0xc2c1b4).rotation.x=-.162
  }
  if(style===2||style===3&&j===0){
   for(let i=0;i<14;i++)box(p,u,y+h*.444-(h-.119)*i/14,z+.177,b-.066,h*.051,.017,0xaca99a).rotation.x=-.387
  }
  if(style===1&&j===0)box(p,u,y-.346*h,z+.178,b-.073,h*.172,.021,0x959690)
  left+=b
 }
}
