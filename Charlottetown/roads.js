// Survey frames. +X follows the road, +Z points to the right when travelling forward.
// Distances are local metres, avoiding precision loss from geographic coordinates.
const paths=[],junctions=[],walkStrips=[]
const eden=group(225.94,0,-11,-1.5793)
const university=group(223.49,0,252.33,-.025)
function axis(p,x,z){const a=p.localToWorld(v(x,0,z));return [a.x,a.z]}
function corridor(name,p,coords,half=3.9,speed=35){
 let points=coords.map(([x,z,w=half])=>[...axis(p,x,z),w])
 let distance=0
 for(let j=0;j<points.length;j++){
  let a=points[j-1],b=points[j]
  if(j)distance+=Math.hypot(b[0]-a[0],b[1]-a[1])
  b[3]=distance
 }
 const street={name,points,half,speed,distance}
 paths.push(street)
 return street
}
function powerRun(p,pts,levels=[6.03,6.64,7.02,9.52],sag=.66,toward){
 pts.forEach(([x,z,h=10.81,l=false,t=false],i)=>{
  if(l!==null)utility(p,x,z,h,l,t,toward)
  if(!i)return
  const [u,w,y=10.81]=pts[i-1]
  for(let k=0;k<levels.length;k++){
   let d=levels[k]-10.81
   serviceLine(p,[u,y+d,w],[x,h+d,z],sag*(1+k*.089),k===0?.029:.015,0x2f302d)
  }
 })
}
function apronLot(p,a,b,l,u,c=0xe8dece,m='lot',h=.019){
 return patch(p,(a+b)*.5,(l+u)*.5,Math.abs(a-b),Math.abs(l-u),c,m,h)
}
function park(p,x,z,rotation,c,kind=0){return car(x,-z,rotation,c,kind,p)}
function promenade(p,a,b,z,width=1.43,breaks=[],height=.132,side=Math.sign(z)){
 const count=Math.ceil((b-a)/1.55),len=(b-a)/count
 for(let i=0;i<count;i++){
  const x=a+(i+.5)*len
  if(breaks.some(([start,end])=>x>=start&&x<=end))continue
  let c=pick([0xe3dbca,0xddd6c8,0xe4e0d5,0xe5dfd0,0xe1ddcd])
  box(p,x,(height-.04)*.5,z+width*.5*side,len-.013,height+.04,width,c,'cement')
  box(p,x,height*.5,z,len-.007,height+.03,.167,0xc9c3b8,'cement')
 }
 walkStrips.push([axis(p,a,z+width*.5*side),axis(p,b,z+width*.5*side),width])
}
function roadRun(p,a,b,left,right,col=0xc4bfb8,fray=[true,true],y=.028,edges=null){
 // Ragged shoulders, with a gravel fringe under the surface at the grass edge.
 let count=Math.ceil((b-a)*1.9),len=(b-a)/count
 const shoulder=i=>{
  const t=a+len*i,noise=.032*Math.sin(t*4.55)+Math.sin(.61*t)*.065+range(-.085,.085)
  const [l,r]=edges?edges(t,left,right):[left,right]
  return [t,l+(fray[0]?noise:0),r+(fray[1]?noise:0)]
 }
 let [x,l,u]=shoulder(0),depths=[.18,.23]
 for(let i=1;i<=count;i++){
  let [xx,ll,uu]=shoulder(i)
  face(p,[[x,y,l],[x,y,u],[xx,y,uu],[xx,y,ll]],col,'road')
  for(let j=0;j<2;j++){
   if(!fray[j])continue
   let e=j?u:l,f=j?uu:ll,dir=j?1:-1,depth=range(.06,.283)
   let shade=pick([0xc9b69b,0xc8b59c,0xc9b59a])
   let d=depths[j],mid=(x+xx)*.5
   let e1=e+d*dir,e2=f+depth*dir,h=y-.009
   let ridge=(e1+e2)*.5+dir*range(-.07,.071)
   face(p,[[x,h,e-.023*dir],[x,h,e1],[mid,h,ridge],[mid,h,(e+f)*.5-.023*dir]],shade,'lot')
   face(p,[[mid,h,(e+f)*.5-.023*dir],[mid,h,ridge],[xx,h,e2],[xx,h,f-.023*dir]],shade,'lot')
   depths[j]=depth
   for(let k=0;k<5;k++){
    const q=r(),cx=x+q*len,cz=e+(f-e)*q+range(.72,1.41)*(d+(depth-d)*q)*dir
    let w=range(.015,.051),h=y-.004+r()*.002
    face(p,[[cx-w,h,cz-.61*w],[cx+.64*w,h,cz-.51*w],[cx+w,h,cz+.43*w],[cx-.2*w,h,cz+w]],pick([0x968678,0xb9b2a3,0x967e61]),'lot')
   }
  }
  x=xx;l=ll;u=uu
 }
}
function meterRail(p,x,y,count=3,high=6.5){
 box(p,x,y,.13,count*.265,.29,.134,0x767871)
 for(let i=0;i<count;i++){
  const u=x+(i-(count-1)/2)*.258
  post(p,u,y,.217,.098,.15,0xccccbe).rotation.x=pi*.5
  post(p,u,y,.301,.066,.025,0x393f43).rotation.x=pi*.5
  box(p,u,y+.018,.315,.091,.038,.025,0xebe9da)
  beam(p,[u,y-.14,.129],[u,y-.55,.129],.021,0x505253)
 }
 box(p,x,y-.56,.13,count*.26,.05,.075,iron)
 box(p,x-.12,(high+y)*.5,.135,.06,high-y,.065,0x6e7276)
 box(p,x+.116,(y-.55)*.5,.135,.034,y-.55,.041,0x5b5757)
}
function permitSign(p,x,z,a=0,existing=false){
 let q=group(x,existing?-.637:0,z,a,p)
 if(!existing)post(q,0,1.31,0,.029,2.63,0x868c8d)
 box(q,0,2.34,0,.366,.546,.033,0xb1b4b4)
 sign(q,0,2.34,.021,.35,.53,'#f1f1e5',(g,txt)=>{
  txt('P',.175,.167,.226,.255,'#272828')
  g.strokeStyle='#9e3025';g.lineWidth=.026;g.beginPath();g.arc(.175,.17,.13,0,tau);g.moveTo(.083,.078);g.lineTo(.267,.261);g.stroke()
  txt('←   →',.175,.407,.126,.32,'#8b181c')
 })
}
function gambrel(p,w,d,h,rise,col,shingles=roof,r=.323,f=.662,base=.22){
 walls(p,w,d,h,col,base)
 gable(p,w,d,h,rise,col,shingles,[[-w/2,0],[-w*r,rise*f],[0,rise],[w*r,rise*f],[w/2,0]])
}
function serviceBay(p,x,y,z,w,h,c=0xd9d9d8,windows=1){
 let base=group(x,y,z,0,p)
 box(base,0,h/2,0,w+.16,h+.079,.071,0x3e3e3e)
 let count=Math.round(h/.58)
 for(let i=0;i<count;i++){
  let d=h/count,z=i*d+d*.5
  box(base,0,z,.041,w,d-.022,.052,c)
  if(i>=count-windows-1&&i<count-1)for(let u of [-1,0,1]){
   box(base,u*w*.31,z,.08,w*.245,d*.68,.042,0x989895)
   box(base,u*w*.31,z,.107,w*.225,d*.574,.023,0x333d41,'glass')
  }
 }
 for(let a of [-1,1])box(base,a*(w*.5+.066),h*.5,.074,.078,h,.16,0x9c9794)
 return base
}
