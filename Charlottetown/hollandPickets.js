// Street View source: Wall of pickets by the asphalt (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=u02XmDigVDjAihl4_MDQAQ&heading=340&pitch=-2.5&fov=47.24
// Weathered timber beyond the two east bays and along the back of the
// staff lot. The near fence changes height twice. Sections lean forwards
// near the second lamp. The far board spacing follows the nearer panels.
{
 const p=euston,save=seed
 seed=284844
 const silver=[0x8d8b83,0x9c988e,0x777670,0x8f8880,0x81817b,0xa39c91,0x8a857e,0x75756d]
 // x,z,foot,rail top, sideways lean measured from the post foot.
 const east=[
  [284.599,44.511,.152,2.097,.041],[284.766,51.276,.24,2.209,.045],
  [284.926,61.165,.38,2.415,.117],[284.86,63.068,.446,2.436,.136],
  [285.471,65.771,.427,2.509,.423],[285.181,68.424,.434,2.573,.466],
  [284.779,71.631,.451,2.565,.411],[284.584,74.734,.465,2.518,.173],
  [284.5,80.745,.557,2.563,.09],[284.27,85.424,.566,2.575,.082],
  [284.231,89.475,.563,2.578,.024],[284.129,91.488,.573,2.608,.033],
  [284.078,96.047,.592,2.579,.017],[284.103,98.409,.605,2.548,-.042],
  [284.017,100.421,.638,2.579,.031],[283.965,103.577,.651,2.624,.065],
  [283.881,105.327,.653,2.542,.052],[283.869,107.631,.69,2.598,.028]
 ]
 const rear=[
  [250.973,43.445,.136,2.196,.007],[255.008,43.598,.146,2.111,-.03],
  [260.883,43.872,.146,2.121,.013],[266.094,43.853,.145,2.071,.031],
  [272.081,44.116,.145,2.109,.034],[278.729,44.352,.156,2.127,-.017],
  [281.992,44.438,.16,2.129,.012],east[0]]
 // Supporting rails run behind the boards on the lot side. Turn the
 // length of each panel into its own local X axis.
 function panel(a,b,back){
  const dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz)
  const rail=group(a[0],0,a[1],Math.atan2(-dz,dx),p)
  const at=(f,k)=>a[k]+(b[k]-a[k])*f
  const m=Math.ceil(L/2.433),pitch=back?.146:.161
  const y=(f,k)=>at(f,k)-.026*Math.sin(pi*m*f)**2
  function point(f,k,d,s){
   const h=at(f,3)-at(f,2)
   const t=k===2?d/h:1+d/h
   return [f*L,y(f,k)+d,t*at(f,4)+s]
  }
  for(let i=0;i<m;i++){
   const u=i/m,v=(i+1)/m
   for(let [k,d] of [[2,.274],[3,-.179]]){
    const A=point(u,k,d,-.054),B=point(v,k,d,-.054)
    const angle=Math.atan2(A[2]-B[2],B[0]-A[0])
    const q=group((A[0]+B[0])*.5,(A[1]+B[1])*.5,(A[2]+B[2])*.5,angle,rail)
    q.rotation.order='YXZ';q.rotation.z=Math.atan2(B[1]-A[1],L/m)
    box(q,0,0,0,L/m+.023,.121,.058,0x736d63,'wood')
   }
   const h=at(u,3)-at(u,2),d=at(u,4)
   const support=group(u*L,y(u,2)-.076,-.116,0,rail)
   support.rotation.x=Math.atan2(d,h)
   box(support,0,h*.5+.062,0,.108,h+.166,.094,pick(silver),'wood')
   const middle=at((u+v)*.5,4)
   recordParcel(rail,L*(u+v)*.5,.39*middle,L/m,.202+Math.abs(middle),false,1)
   const count=Math.round(L/m/pitch)
   for(let j=0;j<count;j++){
    const t=u+(j+.5)/(count*m),lean=at(t,4),h=y(t,3)-y(t,2)
    const z=at(t,1),x=at(t,0)
    const tilt=.036*Math.sin(t*5.81+i)+range(-.012,.009)
    const lowest=range(.013,.088),height=h-lowest+range(-.042,.047)
    const g=group(t*L,y(t,2)+lowest,range(-.012,.015),tilt*.32,rail)
    g.rotation.order='XZY';g.rotation.x=Math.atan2(lean,h)+range(-.013,.013)
    g.rotation.z=tilt*(back?.21:.48)
    const yellow=back&&x>281.613&&x<282.119
    const w=back?.133:z<91?.122:.116
    const shade=yellow?pick([0xc18957,0xb8824b,0xc48d58]):pick(silver)
    box(g,0,height*.5,0,w+range(-.005,.008),height,.037,shade,'wood')
    if(!back&&z>94){
     for(let y of [.218,h-.234])post(g,.013,y,.021,.006,.008,0x524a45).rotation.x=pi*.5
     if(r()<.395)box(g,range(-.041,.04),height*.87,.019,.006,range(.145,.386),.002,0x5c5550,'wood')
    }
   }
  }
  // The outer edge of the asphalt disappears into an uneven strip of
  // soil. It widens slightly at the crooked group of posts.
  const strip=(t,outer)=>{
   const x=at(t,0),z=at(t,1)
   if(back)return [x,outer?.111:.164,outer?z-.137:Math.max(z+.164,43.819)]
   const u=outer?x+.115:Math.min(x-.186,collegeRight(z)-.12)
   return [u,collegeH(u,z)+(outer?-.035:.006),z]
  }
  const count=Math.ceil(L/.644)
  for(let i=0;i<count;i++){
   const u=i/count,v=(i+1)/count
   face(p,[strip(u,true),strip(v,true),strip(v,false),strip(u,false)],pick([0x716046,0x7d644b,0x6b5844]),'lot')
  }
 }
 for(let i=1;i<east.length;i++)panel(east[i-1],east[i],false)
 for(let i=1;i<rear.length;i++)panel(rear[i-1],rear[i],true)
 // INCLUDE hollandScreen
 // INCLUDE hollandClimbers
 seed=save
}
