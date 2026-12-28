// Street View source: Holland College pedestrian mall (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=lhKy8q9p0mlKd9aFH4RgQQ&heading=94&pitch=5&fov=74.91
{
 const p=euston,save=seed
 seed=308954
 for(let j=0;j<21;j++)for(let i=0;i<5;i++)patch(p,304.85+i*1.48,263.84+j*1.52,1.469,1.507,0xd1c3ae,'cement',.089)
 for(let j=0;j<6;j++)for(let i=0;i<19;i++)patch(p,312.179+i*1.532,271.439+j*1.527,1.518,1.516,0xbba995,'cement',.082)
 for(let x of [304.31,308.95]){
  const q=group(x,0,274.39,pi,p)
  post(q,0,.282,0,.199,.547,0xa39380,'cement')
  post(q,0,3.26,0,.051,6.49,0x9d9a8c)
  for(let h of [2.941,6.354])box(q,.47,h,0,1.081,.039,.053,iron)
  box(q,.51,4.657,0,.901,3.368,.044,x<306?0xd5843c:0x872936)
  if(x>306){
   sign(q,.51,4.657,.034,.897,3.352,'#923544',(g,t)=>{
    g.save();g.translate(.451,1.67);g.rotate(-pi/2)
    t('W E L C O M E',0,0,.381,2.916,'#f1dfd1')
    g.restore()
   })
  }
 }
 onSite(p,314.067,261.107,(u,s)=>tree(u,s,7.42,2.399,0x566328,23,.79))
 for(let i=0;i<10;i++){
  const x=315.26+i*.429,z=266.07+i*.014,h=.271+i*.159
  box(p,x,h/2,z,.437,h,2.504,0xd8cdbb,'cement')
 }
 for(let s of [-1,1]){
  const rail=(x,h)=>[x,h,266.16+s*1.094]
  for(let i of [0,4,9]){
   const y=.271+i*.159,x=315.26+i*.429
   beam(p,rail(x,y),rail(x,y+.867),.027,0x999a91)
  }
  for(let h of [.53,.856]){
   beam(p,rail(315.26,.271+h),rail(319.121,1.702+h),.026,0x91938b)
   beam(p,rail(319.121,1.702+h),rail(321.26,1.702+h),.026,0x91938b)
  }
 }
 box(p,320.293,.852,266.087,1.975,1.704,2.554,0xb09c82,'cement')
 seed=save
}
