// Street View source: College Life sign and walk (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=0aK0Ir1yn50yAQcqXTFU_w&heading=329&pitch=-1&fov=49.28
{
 const p=euston,save=seed
 seed=295285
 function path(x,a,b,width){
  const n=Math.ceil((b-a)/.674)
  for(let j=0;j<n;j++)patch(p,x,a+(j+.5)*(b-a)/n,width,(b-a)/n-.009,j%2?0xcebcac:0xcbb7a6,'cement',.069)
  walkLot(p,x-width/2,x+width/2,a,b+.77)
 }
 path(291.014,233.411,239.924,1.172)
 for(let s of [-1,1]){
  const x=291.01+s*.691
  for(let j=0;j<=4;j++){
   const z=233.583+j*1.256
   post(p,x,.504,z,.031,.971,iron)
   if(j)for(let y of [.312,.968])beam(p,[x,y,z-1.256],[x,y,z],.023,iron)
  }
  for(let j=0;j<20;j++)post(p,x,.642,233.706+j*.246,.011,.614,iron)
 }
 const sc=group(294.266,0,236.47,.012,p)
 for(let k of [-1,1])box(sc,k*.734,.832,0,.081,1.703,.091,iron)
 box(sc,0,1.549,0,1.484,.736,.099,0xedece3)
 sign(sc,0,1.549,.056,1.467,.715,'#f0eee6',(g,t)=>{
  t('COLLEGE',.413,.354,.153,.698,'#244c40')
  t('Life',1.051,.313,.308,.619,'#276655','italic')
 })
 recordParcel(sc,0,0,1.539,.117,false,2)
 const seat=group(288.012,0,233.698,.02,p)
 for(let j of [-1,1]){
  const x=j*.687
  for(let z of [-.297,.248])box(seat,x,.227,z,.053,.459,.072,iron)
  box(seat,x,.537,-.304,.055,.915,.071,iron)
  box(seat,x,.414,-.036,.06,.079,.682,iron)
 }
 for(let j=0;j<4;j++){
  for(let [x,w,c] of [[-.659,.411,0x255786],[0,.911,0xe8e6d8],[.659,.411,0xac3632]]){
   box(seat,x,.513+j*.139,-.244,w,.121,.063,c,'wood')
   box(seat,x,.451,-.131+j*.126,w,.041,.109,c,'wood')
  }
 }
 recordParcel(seat,0,0,1.729,.632,false,2)
 for(let [x,z,w] of [[288.001,232.72,3.366],[293.906,232.59,3.222],[294.302,236.853,1.686]]){
  patch(p,x,z,w,.979,0x523829,'plain',.04)
  gardenFringe(p,[x-w/2,z],[x+w/2,z],.38,.342,223,[0x67833b,0x647c42,0x819f4b])
  for(let j=0;j<Math.floor(w*5);j++){
   let h=range(.244,.725),a=x+range(-.466,.466)*w,b=z+range(-.341,.341)
   clippedShrub(p,a,0,b,.537,h,.471,0x57712d)
   clippedShrub(p,a,h-.088,b,.203,.132,.184,x>294?0xece7b9:pick([0xd05957,0xd18676,0x8e4057]))
  }
 }
 for(let [x,z,h,r,c,g] of [[298.08,238.86,13.41,5.417,0x82813c,1.593],[279.86,233.59,12.767,4.271,0x757232,1.17],[276.92,238.71,13.647,4.818,0x616b32,1.658],[271.62,233.64,14.515,5.638,0x566731,1.446]]){
  onSite(p,x,z,(u,v)=>tree(u,v,h,r,c,26,g))
  recordParcel(p,x,z,h*.04*g,h*.04*g,false,2)
 }
 seed=save
}
