// Cross sections in street coordinates. The two edges and any walks are
// interpolated independently. The same sections constrain the drive route.
function curvingRoad(p,cuts,tone=0xb3a49d,h=.031,fray=[true,true],interruptions=[[],[]],strips=1){
 const interp=(x,i)=>{
  let j=1
  while(j<cuts.length-1&&cuts[j][0]<x)j++
  let a=cuts[j-1],b=cuts[j],t=Math.max(0,Math.min(1,(x-a[0])/(b[0]-a[0])))
  return a[i]+t*(b[i]-a[i])
 }
 const test=(i,x)=>interruptions[i].some(([l,r])=>x>l&&x<r)
 const sample=x=>[0,1].map(i=>interp(x,i+1)+(fray[i]&&!test(i,x)?range(-.052,.056)+.033*Math.sin(x*3.91)+.047*Math.cos(x*1.002):0))
 let x=cuts[0][0],edge=sample(x),grit=[.138,.137]
 for(let k=1;k<cuts.length;k++){
  let a=x,b=cuts[k][0],n=Math.ceil((b-a)*2.011)
  for(let j=1;j<=n;j++){
   const u=a+(b-a)*j/n,next=sample(u)
   const y=typeof h==='function'?h(u):h,prev=typeof h==='function'?h(x):h
   // The cross grade can change inside a wide lane at a loading cut.
   // Sample it under the paint instead of spanning both curbs in one face.
   const cut=(a,k)=>k===0?a[0]:k===strips?a[1]:a[0]+(a[1]-a[0])*k/strips
   for(let k=0;k<strips;k++)
    face(p,[[x,prev,cut(edge,k)],[x,prev,cut(edge,k+1)],[u,y,cut(next,k+1)],[u,y,cut(next,k)]],tone,'road')
   for(let i of [0,1])if(fray[i]&&!test(i,(x+u)*.5)){
    let sign=i?1:-1,t=h-.009,d=range(.072,.249),e=edge[i],f=next[i],g=grit[i]
    face(p,[[x,t,e-sign*.022],[x,t,e+g*sign],[u,t,f+d*sign],[u,t,f-sign*.022]],pick([0xbdae9a,0xb6a698,0xc3b39f,0xc5b69b]),'lot')
    grit[i]=d
    for(let k=0;k<3;k++){
     let l=r(),sz=range(.013,.054)
     patch(p,x+l*(u-x),e+l*(f-e)+range(.7,1.41)*sign*(g+l*(d-g)),sz,sz*.64,pick([0x766750,0xac936c,0xb6a08a]),'lot',t+.0016)
    }
   }
   x=u;edge=next
  }
 }
 // Sloped lips for asphalt drives. Points at every panel edge keep the
 // paving flush with the street as its crown and width change.
 const walk=(i,a,b,width,drives=[],gaps=[],max=.116,panel=1.499,joints=null)=>{
  let dir=i===1?1:-1,n=Math.ceil((b-a)/panel),len=(b-a)/n
  function slice(x){
   let inner=interp(x,i+1),outer=inner+dir*(typeof width==='function'?width(x):width)
   let y=max
   for(let [l,u] of drives)y=Math.min(y,.047+(max-.047)*Math.max(l-x,0,x-u)/1.37)
   return [[x,y,inner-dir*.011],[x,.059+y*.597,outer]]
  }
  // Measured joints can be skewed. Replace only their two adjoining
  // edges, keeping the panel count and the random sequence unchanged.
  const ends=(j,x,delta)=>{
   const pair=joints?.[j]
   return pair?[slice(pair[0]+delta)[0],slice(pair[1]+delta)[1]]:slice(x)
  }
  let low=P=>[P[0],.003,P[2]]
  for(let j=0;j<n;j++){
   let x=a+j*len,u=x+len-.012
   if(gaps.some(([s,e])=>(x+u)*.5>s&&(x+u)*.5<e))continue
   let [v1,v2]=ends(j,x,0),[v3,v4]=ends(j+1,u,-.012)
   let quad=[v1,v2,v4,v3]
   face(p,quad,pick([0xddcebd,0xdfd0bb,0xd9cdbe,0xe5dbce,0xd9cdb7]),'cement')
   for(let k=0;k<4;k++){
    let c=quad[k],d=quad[(k+1)%4]
    face(p,[c,d,low(d),low(c)],k%2?0xb4ab9d:0x968b7e,'cement')
   }
   if(j%8===0){
    let end=Math.min(b,x+len*8),[v,w]=slice(end)
    walkStrips.push([axis(p,x,(v1[2]+v2[2])/2),axis(p,end,(v[2]+w[2])/2),Math.abs(v2[2]-v1[2])])
   }
  }
 }
 return {walk,edge:interp}
}
function limitBoard(p,x,y,z,angle,value){
 let pole=group(x,y,z,angle,p)
 box(pole,0,0,0,.613,.797,.035,0x878583)
 sign(pole,0,0,.022,.597,.779,'#f3f1e8',(g,t)=>{
  t('MAXIMUM',.299,.121,.113,.551,'#212122')
  t(String(value),.299,.468,.519,.538,'#161719')
 })
}
