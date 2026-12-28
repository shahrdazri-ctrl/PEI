// Street View source: Garden steps at 285 Kent (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=3_cyaoqMgAShxLQL4KfwDA&heading=331&pitch=5&fov=55.9
{
 const p=euston,save=seed,ink='#e5c685',background='#211f20',black=0x282424
 seed=281285
 // Two flights are separated by the narrow walk through the perennial beds.
 for(let [x,a,b,w] of [[226.553,233.226,239.179,1.654],[252.084,232.697,236.912,1.257]]){
  const n=Math.ceil((b-a)/.636)
  for(let i=0;i<n;i++)patch(p,x,a+(b-a)*(i+.5)/n,w,(b-a)/n-(x<240?.078:.012),0xd2bfa7,'cement',.064)
  walkLot(p,x-w/2,x+w/2,a-1.969,240.52)
 }
 function railing(x,z,u,t,n){
  for(let s of [-1,1]){
   const a=i=>[x+s*u,.056+(i===n?-.048:0),z+t*i/n]
   for(let i=0;i<=n;i++){
    const [X,Y,Z]=a(i)
    post(p,X,Y+.437,Z,.024,.923,black)
    if(i===n)continue
    for(let h of [.151,.901])beam(p,[X,Y+h,Z],[X,h+a(i+1)[1],Z+t/n],.024,black)
    for(let j=1;j<6;j++)post(p,X,.576,Z+j*t/(6*n),.012,.736,black)
   }
  }
 }
 railing(252.084,236.905,.704,2.573,3)
 for(let [x,z,y,w,h,vice] of [[255.923,234.876,1.949,1.578,.679,false],[229.61,235.092,1.41,1.973,1.093,true]]){
  const signpost=group(x,0,z,-.012,p)
  for(let k of [-1,1]){
   box(signpost,w*k*.518,(y+h*.5)/2,0,.099,y+h*.5+.085,.12,black)
   box(signpost,w*k*.518,y+h*.5+.051,0,.127,.047,.157,0x4c4140)
  }
  box(signpost,0,y,0,w,h,.081,black)
  sign(signpost,0,y,.046,w,h,background,(g,t)=>{
   const line=(s,r,size,max=w*.872,face='bold')=>t(s,w/2,r*h,size,max,ink,face)
   if(vice){
    line('HOLLAND',.152,.201,1.127)
    line('C O L L E G E',.317,.087)
    line('Foundation and Alumni',.473,.118,w*.84,'italic')
    line('VICE PRESIDENT',.777,.13)
    line('CORPORATE SERVICES',.91,.081)
   }else{
    line('HOLLAND COLLEGE',.121,.064)
    line('PRESIDENT’S',.389,.139)
    line('O F F I C E',.596,.103)
    line('PRINCE OF WALES CAMPUS',.902,.068)
   }
   g.fillStyle=ink
   for(let r of vice?[.593,.697]:[.212,.754])g.fillRect(0,h*r,w,.014)
  })
  recordParcel(signpost,0,0,w+.176,.129,false,2)
  for(let i=0;i<17;i++){
   const a=x+range(-1.288,1.288),b=z+range(.114,1.014)
   if(!vice)clippedShrub(p,a,.025,b,.463,range(.194,.459),.447,pick([0x907237,0xb48d4f,0x9e7943]))
  }
 }
 for(let [x,z,h,r,c,g] of [[248.81,238.28,3.423,.563,0x72833b,.387],[232.616,238.207,11.602,5.217,0x79682b,1.666]]){
  onSite(p,x,z,(u,v)=>tree(u,v,h,r,c,25,g,x<240?1.42:.21))
  recordParcel(p,x,z,h*.04*g,h*.04*g,false,2)
 }
 for(let s of [-1,1]){
  post(p,248.807+s*.376,.862,238.276,.019,1.682,0x314e30)
  beam(p,[248.807,1.021,238.276],[248.807+s*.376,1.12,238.276],.016,0x6dba53)
  for(let j=0;j<23;j++){
   const x=252.067+s*range(.921,1.702),z=range(232.391,236.457)
   clippedShrub(p,x,.021,z,.519,range(.23,.589),.433,pick([0x788544,0x798043,0x774b3a,0x817454]))
  }
  gardenFringe(p,[252.06+s,231.32],[252.06+s,235.646],.441,.563,284,[0x895442,0xbd8065,0x9c824e])
 }
 for(let [a,b,z] of [[246.016,250.74,231.366],[253.697,257.587,231.249],[229.115,234.32,231.833],[235.426,237.363,231.717],[224.419,225.555,232.263]]){
  patch(p,(a+b)/2,z,b-a,1.153,0x674934,'plain',.036)
  gardenFringe(p,[a,z],[b,z],.43,.511,219,[0x5a652a,0x716930,0x9a874e])
  for(let x=a+.375;x<b;x+=.584)clippedShrub(p,x,0,z,.928,range(.327,.799),.821,pick([0x5d6529,0x5f702d,0x667b37]))
 }
 for(let [x,z,h] of [[241.493,231.884,1.012]]){
  const q=group(x,0,z,.042,p)
  post(q,0,h/2,0,.027,h,0x81796e)
  {
   const y=h
   box(q,0,y,.046,.291,.411,.024,white)
   decal(q,0,y+.056,.064,.253,.241,'Ⓟ','#f5edde','#9a2428')
   beam(q,[-.073,y+.132,.068],[.073,y-.017,.068],.01,0xaa2927)
   box(q,0,y-.112,.064,.154,.013,.009,iron)
  }
 }
 seed=save
}
