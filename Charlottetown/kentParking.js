// Street View source: Accessible parking at the Kent atrium (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=TKcfAtuMoqAF4aoG0Pyrzg&heading=139&pitch=-24&fov=100
// Kent at Holland College. The double accessible bay is wider than
// the sedan stalls. The two poles stand inside the diagonal strip.
{
 const p=euston,ivory=0xe4dfd7,yellow=0xefbd58,blue=0x5994c5
 function stripe(q,x,z,u,t,c=ivory,w=.104,y=.047){
  const dx=u-x,dz=t-z
  const length=Math.hypot(dx,dz)
  const n=q===p&&x<247&&x>173?Math.ceil(length/.39):1
  const b=group((x+u)/2,0,(z+t)/2,-Math.atan2(dz,dx),q)
  // Shared vertices at the slope changes keep the stripe continuous.
  part(b,n>1?new T.PlaneGeometry(1,1,n,1):plane,0,y,0,length,w,1,c,'mark').rotation.x=-pi/2
 }
 function symbol(x,z,a,access,slash=1){
  const q=group(x,0,z,a,p)
  if(access)patch(q,0,0,1.412,1.412,0x385b91,'mark',.049)
  const r=access?.381:.578
  const at=t=>[Math.cos(t)*r+(access?-.087:0),Math.sin(t)*r+(access?.146:0)]
  for(let i=0;i<30;i++){
   if(access&&i>21)continue
   stripe(q,...at(i*pi/15),...at((i+1)*pi/15),ivory,.08,.053)
  }
  if(access){
   post(q,-.097,.054,-.493,.108,.008,ivory)
   for(let seg of [[-.097,-.352,-.036,.065],[-.044,.05,.344,.05],[.32,.05,.476,.402],[.456,.4,.581,.343]])
    stripe(q,...seg,ivory,.079,.056)
  }else{
   stripe(q,-.399,slash*.399,.399,-slash*.399,ivory,.085,.055)
   for(let [x1,z1,x2,z2] of [[-.16,.36,-.16,-.36],[-.18,-.33,.152,-.33],[.15,-.33,.15,.013],[.15,.01,-.14,.01]])
    stripe(q,x1,z1,x2,z2,ivory,.081,.053)
  }
 }
 const kerb=x=>256.46+(x-180.5)*.0097
 const lane=x=>251.31+(x-180.5)*.0083
 const starts=[294.76,291.92,288.54,285.19,281.72,278.38,274.87,271.22,265.23,262.02,
  258.48,254.87,251.49,248.06,244.56,241.16,237.76,234.25,230.77,227.38,223.88,
  220.33,216.78,213.42,209.96]
 for(let [i,x] of starts.entries()){
  if(i>=17&&i<=21)continue
  const u=i===0?291.2:i===7?266.85:i===9?257.5:i===24?205.653:x-4.44
  const clear=[0,8,9].includes(i)
  stripe(p,x,kerb(x)-.076,u,lane(u),clear?yellow:ivory,clear?.145:.107,i===15?.063:.048)
 }
 for(let [x,u,c] of [[257.5,260.79,yellow],[260.79,266.85,blue]])
  stripe(p,x,lane(x),u,lane(u),c,.119)
 // Beside the pole opposite the park the white circle has a
 // diagonal stroke. There is a short yellow return over the white T.
 symbol(137.911,250.934,-pi/2,false,-1)
 stripe(p,135.996,249.96,135.62,249.953)
 stripe(p,135.896,250.663,135.842,249.969)
 stripe(p,135.891,250.659,135.996,249.962,yellow,.102,.051)
 stripe(p,135.996,249.962,136.211,249.955,yellow,.098,.051)
 // The circle opposite the drain marks the dropped driveway.
 symbol(221.008,242.433,pi/2,false,-1)
 for(let [u,z,w,t,dir] of [[218.71,243.446,218.767,241.43,1],[223.148,243.422,223.161,241.457,-1]]){
  stripe(p,w,t,u,z,yellow,.095)
  stripe(p,u,z,u+dir*.374,z,yellow,.1,.05)
 }
 grate(p,223.225,255.519,.221)
 for(let row of [[233.922,256.551,229.715,251.781],[230.5,256.483,226.432,251.639],
  [227.06,256.464,222.835,251.591],[223.538,256.378,219.505,251.661],
  [220.077,256.35,216.012,251.622]])stripe(p,...row)
 // Four oblique bays turn to a much steeper angle between the pole
 // and the stays. White edges show outside the later yellow strips.
 for(let row of [[204.668,256.61,200.796,251.499],[200.17,256.37,196.258,251.418],
  [196.369,256.216,192.722,251.347]])stripe(p,...row)
 stripe(p,196.258,251.418,205.653,251.565,blue,.121,.052)
 for(let [a,b,c,d] of [
  [[192.739,256.147],[188.977,251.219],[188.602,256.056],[187.503,251.209]],
  [[184.956,256],[183.785,251.231],[183.156,255.948],[182.115,251.21]]]){
  for(let [s,[x,z],[u,t]] of [[1,a,b],[-1,c,d]]){
   stripe(p,x+s*.089,z,u+s*.092,t,ivory,.102,.049)
   stripe(p,x,z,u,t,yellow,.104,.052)
  }
  stripe(p,...b,...d,yellow,.097,.053)
 }
 for(let [x,z] of [[265.77,254.32],[205.2,253.53],[200.092,253.546]])symbol(x,z,pi+.699,true)
 for(let [x,z] of [[293.8,253.93],[259.97,254.38]])symbol(x,z,.699,false)
 for(let [x,z,w,access] of [[184.12,241.54,4.57,false],[281.35,242.55,7.62,false],[250.04,242.44,7.38,true],
  [243.67,242.61,5.36,false]]){
  symbol(x,z,pi/2,access)
  for(let s of [-1,1]){
   const u=x+w*s*.5
   stripe(p,u,z-1.453,u,z+1.193,access?ivory:yellow)
   stripe(p,u,z+1.193,u-s*.4,z+1.193,access?ivory:yellow)
  }
  if(access)stripe(p,x-w/2,z+1.193,x+w/2,z+1.193,blue)
 }
 for(let [x,z] of [[271,259.08],[207.81,258.56],[202.66,258.34],[252.994,240.054]]){
  const q=group(x,0,z,z<245?0:pi,p)
  post(q,0,1.122,0,.028,2.244,0xaaa49b)
  if(z<245){
   box(q,0,2.374,0,.323,.383,.037,iron)
   decal(q,0,2.374,.023,.308,.36,"Ⓟ","#fff6ed","#992b26")
   beam(q,[-.08,2.454,.031],[.08,2.294,.031],.012,0xa93531)
  }
  box(q,0,2.027,0,.332,.517,.034,iron)
  sign(q,0,2.027,.022,.32,.505,'#ecece5',(g,t)=>{
   t('P',.16,.125,.18,.172,'#272d34')
   for(let [y,c] of [[.13,'#c62928'],[.372,'#12735b']]){
    g.strokeStyle=c;g.lineWidth=.021;g.beginPath();g.arc(.16,y,.108,0,2*pi);g.stroke()
   }
   g.beginPath();g.strokeStyle='#c62928';g.moveTo(.085,.055);g.lineTo(.235,.205);g.stroke()
   t('♿',.161,.368,.146,.154,'#236399')
  })
 }
 car(278.84,-254.53,.693,0x57606e,0,p)
 car(274.97,-254.21,.725,0xe4e4df,7,p)
 car(251.43,-254.39,.764,0x192939,0,p)
 car(204.11,-242.452,pi/2-.018,0x24394f,8,p)
}
